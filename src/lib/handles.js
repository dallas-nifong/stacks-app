// Handle (username) rules, shared by the sign-up and profile screens.
//
// The database enforces the same rules (see supabase/migrations/*profiles.sql);
// this copy only gives instant feedback while typing. The security tests
// check that both copies agree.

export const HANDLE_PATTERN = /^[a-z0-9_]{3,20}$/;

export const RESERVED_WORDS = new Set([
  "admin", "administrator", "admins", "root", "sysadmin", "superuser",
  "owner", "founder", "ceo", "staff", "team", "employee",
  "mod", "mods", "moderator", "moderators", "moderation",
  "support", "help", "helpdesk", "official", "verified",
  "security", "safety", "trust", "trustandsafety", "abuse",
  "report", "reports", "legal", "privacy", "terms", "billing",
  "system", "bot", "robot", "community", "announcements", "news",
  "stacks", "stacksapp", "stacksteam", "stackshq",
  "api", "www", "mail", "email", "noreply", "postmaster",
  "webmaster", "hostmaster", "info", "contact", "null", "undefined",
  "anonymous", "everyone", "user", "users",
  "account", "accounts", "settings", "login", "logout", "signin",
  "signup", "register", "auth", "password", "reset", "profile",
  "profiles", "discover", "talks", "clubs", "club", "voices",
  "shelves", "stats", "feed", "home", "about", "blog", "beta",
  "invite", "invites", "waitlist", "feedback", "guidelines",
]);

export function normalizeHandle(raw) {
  return raw.trim().toLowerCase();
}

export function isReservedHandle(raw) {
  const handle = normalizeHandle(raw);
  const core = handle.replace(/[0-9_]/g, "");
  return (
    RESERVED_WORDS.has(core) ||
    handle.startsWith("stacks") ||
    /(admin|moderator|official)/.test(core)
  );
}

// Returns a message explaining what's wrong, or null if the handle is fine.
export function handleProblem(raw) {
  const handle = normalizeHandle(raw);
  if (handle.length < 3) return "Handles need at least 3 characters.";
  if (handle.length > 20) return "Handles can be at most 20 characters.";
  if (!HANDLE_PATTERN.test(handle)) return "Use only lowercase letters, numbers, and underscores.";
  if (isReservedHandle(handle)) return "That handle is reserved. Please choose another.";
  return null;
}

export const MIN_PASSWORD_LENGTH = 10;
