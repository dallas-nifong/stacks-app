// Proves that readers can't see or change each other's data, signed-out
// visitors can't read anything, and sign-up rules are enforced by the
// database itself (not just the sign-up screen).
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  confirmEmail, createReader, deleteTestUsers, newClient, signUp,
  uniqueHandle, withDb, TEST_PASSWORD,
} from "./helpers";
import { isReservedHandle, MIN_PASSWORD_LENGTH } from "../../src/lib/handles";

let alice, bob;

beforeAll(async () => {
  alice = await createReader({ displayName: "Alice" });
  bob = await createReader({ displayName: "Bob" });
});

afterAll(deleteTestUsers);

const profileInDb = (id) =>
  withDb((db) => db.query("select * from public.profiles where id = $1", [id]).then((r) => r.rows[0]));

describe("signed-out visitors", () => {
  it("cannot read any profiles", async () => {
    const { data, error } = await newClient().from("profiles").select("*");
    expect(error?.code).toBe("42501"); // permission denied
    expect(data).toBeNull();
  });

  it("cannot read the reserved handles list", async () => {
    const { data, error } = await newClient().from("reserved_handles").select("*");
    expect(error).not.toBeNull();
    expect(data).toBeNull();
  });

  it("cannot write to profiles", async () => {
    const { error } = await newClient().from("profiles").update({ bio: "hi" }).eq("id", alice.id);
    expect(error?.code).toBe("42501");
    expect((await profileInDb(alice.id)).bio).toBe("");
  });

  it("cannot call internal database functions", async () => {
    const { error } = await newClient().rpc("is_reserved_handle", { handle: "admin" });
    expect(error).not.toBeNull();
  });
});

describe("a reader's own profile", () => {
  it("is created at sign-up, private by default", async () => {
    const { data, error } = await alice.client.from("profiles").select("*").eq("id", alice.id).single();
    expect(error).toBeNull();
    expect(data.handle).toBe(alice.handle);
    expect(data.display_name).toBe("Alice");
    expect(data.is_private).toBe(true);
  });

  it("can be edited by its owner", async () => {
    const { data, error } = await alice.client
      .from("profiles").update({ bio: "Reads on trains.", avatar: "🦉" }).eq("id", alice.id).select().single();
    expect(error).toBeNull();
    expect(data.bio).toBe("Reads on trains.");
    expect(data.avatar).toBe("🦉");
  });

  it("cannot have its id or creation date changed", async () => {
    const fakeId = "00000000-0000-0000-0000-000000000001";
    expect((await alice.client.from("profiles").update({ id: fakeId }).eq("id", alice.id)).error).not.toBeNull();
    expect((await alice.client.from("profiles").update({ created_at: "2000-01-01" }).eq("id", alice.id)).error).not.toBeNull();
    expect((await profileInDb(alice.id)).id).toBe(alice.id);
  });

  it("cannot be inserted or deleted through the app", async () => {
    const ins = await alice.client.from("profiles").insert({ id: alice.id, handle: uniqueHandle() });
    expect(ins.error?.code).toBe("42501");
    const del = await alice.client.from("profiles").delete().eq("id", alice.id);
    expect(del.error?.code).toBe("42501");
    expect(await profileInDb(alice.id)).toBeTruthy();
  });

  it("rejects values outside the allowed set", async () => {
    expect((await alice.client.from("profiles").update({ avatar: "<script>" }).eq("id", alice.id)).error).not.toBeNull();
    expect((await alice.client.from("profiles").update({ bio: "x".repeat(301) }).eq("id", alice.id)).error).not.toBeNull();
    expect((await alice.client.from("profiles").update({ spoiler_default: "always" }).eq("id", alice.id)).error).not.toBeNull();
  });
});

describe("one reader and another reader's data", () => {
  it("Bob cannot read Alice's profile", async () => {
    const { data, error } = await bob.client.from("profiles").select("*").eq("id", alice.id);
    expect(error).toBeNull();
    expect(data).toEqual([]);
  });

  it("Bob sees only his own profile when listing all", async () => {
    const { data } = await bob.client.from("profiles").select("id");
    expect(data.map((r) => r.id)).toEqual([bob.id]);
  });

  it("Bob cannot edit Alice's profile", async () => {
    const before = await profileInDb(alice.id);
    const { data } = await bob.client.from("profiles").update({ bio: "hacked", is_private: false }).eq("id", alice.id).select();
    expect(data).toEqual([]);
    const after = await profileInDb(alice.id);
    expect(after.bio).toBe(before.bio);
    expect(after.is_private).toBe(before.is_private);
  });

  it("Bob cannot move his row onto Alice's id", async () => {
    const { error } = await bob.client.from("profiles").update({ id: alice.id }).eq("id", bob.id);
    expect(error).not.toBeNull();
  });

  it("Bob cannot take Alice's handle", async () => {
    const { error } = await bob.client.from("profiles").update({ handle: alice.handle }).eq("id", bob.id);
    expect(error).not.toBeNull();
  });
});

describe("sign-up rules enforced by the database", () => {
  it.each(["admin", "Support", "stacks", "stacks_team", "stacksofficial", "the_admin", "official_reads", "moderator7", "mod_1", "_help_"])(
    "rejects reserved handle %s",
    async (handle) => {
      const { error, data } = await signUp({ handle });
      expect(error).not.toBeNull();
      expect(data.user).toBeNull();
    },
  );

  it.each(["ab", "has space", "way_too_long_for_a_handle", "emoji📚", ""])("rejects badly formed handle %j", async (handle) => {
    const { error } = await signUp({ handle });
    expect(error).not.toBeNull();
  });

  it("rejects a sign-up with no handle at all", async () => {
    const { error } = await newClient().auth.signUp({ email: `nohandle-${Date.now()}@stacks.test`, password: TEST_PASSWORD });
    expect(error).not.toBeNull();
  });

  it("rejects a handle someone already has", async () => {
    const { error } = await signUp({ handle: alice.handle });
    expect(error).not.toBeNull();
  });

  it(`rejects passwords shorter than ${MIN_PASSWORD_LENGTH} characters`, async () => {
    const { error } = await signUp({ password: "a".repeat(MIN_PASSWORD_LENGTH - 1) });
    expect(error?.code).toBe("weak_password");
  });

  it(`accepts a password of exactly ${MIN_PASSWORD_LENGTH} characters`, async () => {
    const { error } = await signUp({ password: "abcdefghij".slice(0, MIN_PASSWORD_LENGTH) });
    expect(error).toBeNull();
  });

  it("does not let someone log in before confirming their email", async () => {
    const s = await signUp();
    expect(s.error).toBeNull();
    const before = await s.client.auth.signInWithPassword({ email: s.email, password: s.password });
    expect(before.error?.code).toBe("email_not_confirmed");
    await confirmEmail(s.email);
    const after = await s.client.auth.signInWithPassword({ email: s.email, password: s.password });
    expect(after.error).toBeNull();
  });

  it("allows ordinary handles that merely resemble reserved words", async () => {
    for (const handle of ["bookstacks", "modern_reads", "helpful_hannah", "teamwork42"]) {
      const { error } = await signUp({ handle: `${handle}`.slice(0, 20) });
      expect(error, handle).toBeNull();
    }
  });

  it("the sign-up screen's reserved-handle check matches the database's", async () => {
    const samples = [
      "admin", "admin_", "adm1n", "support", "supportive", "stacks", "stacksfan", "bookstacks",
      "the_admin", "officially_me", "moderator", "modern", "mod", "help", "helpful", "trust",
      "trusty", "team", "teamwork", "reader_42", "news", "newsy", "ceo", "c_e_o",
    ];
    const db = await withDb(async (c) => {
      const results = [];
      for (const h of samples) results.push((await c.query("select public.is_reserved_handle($1) as r", [h])).rows[0].r);
      return results;
    });
    samples.forEach((h, i) => expect(isReservedHandle(h), h).toBe(db[i]));
  });
});

describe("database-wide guarantees", () => {
  it("every table has Row Level Security turned on", async () => {
    const { rows } = await withDb((db) =>
      db.query(`select c.relname from pg_class c join pg_namespace n on n.oid = c.relnamespace
                where n.nspname = 'public' and c.relkind in ('r', 'p') and not c.relrowsecurity`),
    );
    expect(rows.map((r) => r.relname)).toEqual([]);
  });

  it("signed-out visitors have no permissions on any table", async () => {
    const { rows } = await withDb((db) =>
      db.query(`select table_name, privilege_type from information_schema.role_table_grants
                where grantee = 'anon' and table_schema = 'public'`),
    );
    expect(rows).toEqual([]);
  });

  it("no app table stores emails or passwords", async () => {
    const { rows } = await withDb((db) =>
      db.query(`select table_name, column_name from information_schema.columns
                where table_schema = 'public' and (column_name ilike '%email%' or column_name ilike '%password%')`),
    );
    expect(rows).toEqual([]);
  });

  it("app tables hold no copy of any test reader's email", async () => {
    const { rows } = await withDb((db) =>
      db.query(`select * from public.profiles where id = any($1)`, [[alice.id, bob.id]]),
    );
    const dump = JSON.stringify(rows);
    expect(dump).not.toContain(alice.email);
    expect(dump).not.toContain(bob.email);
  });
});
