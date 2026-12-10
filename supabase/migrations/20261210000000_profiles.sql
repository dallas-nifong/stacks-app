-- =====================================================================
-- Phase 1: reader profiles
--
-- One row per account with the details readers choose to share.
-- Email addresses and passwords stay inside Supabase Auth (auth.users)
-- and are never copied into these tables.
-- =====================================================================


-- ---------------------------------------------------------------------
-- Safety net for every future table and function in this schema:
-- signed-out visitors ("anon") get no access unless a later migration
-- grants it on purpose, and new functions are not callable by default.
-- ---------------------------------------------------------------------
alter default privileges for role postgres in schema public revoke all on tables from anon;
alter default privileges for role postgres in schema public revoke all on sequences from anon;
alter default privileges for role postgres in schema public revoke execute on functions from public, anon, authenticated;


-- ---------------------------------------------------------------------
-- Reserved handles: words nobody can sign up with, so no one can pose
-- as Stacks staff. Kept in a table so it can grow without new code.
-- Nobody can read or change this table through the app.
-- ---------------------------------------------------------------------
create table public.reserved_handles (
  word text primary key check (word ~ '^[a-z]+$')
);

alter table public.reserved_handles enable row level security;
revoke all on public.reserved_handles from anon, authenticated;

insert into public.reserved_handles (word) values
  -- staff and roles
  ('admin'), ('administrator'), ('admins'), ('root'), ('sysadmin'), ('superuser'),
  ('owner'), ('founder'), ('ceo'), ('staff'), ('team'), ('employee'),
  ('mod'), ('mods'), ('moderator'), ('moderators'), ('moderation'),
  ('support'), ('help'), ('helpdesk'), ('official'), ('verified'),
  ('security'), ('safety'), ('trust'), ('trustandsafety'), ('abuse'),
  ('report'), ('reports'), ('legal'), ('privacy'), ('terms'), ('billing'),
  ('system'), ('bot'), ('robot'), ('community'), ('announcements'), ('news'),
  -- the product itself
  ('stacks'), ('stacksapp'), ('stacksteam'), ('stackshq'),
  -- email-style and technical names
  ('api'), ('www'), ('mail'), ('email'), ('noreply'), ('postmaster'),
  ('webmaster'), ('hostmaster'), ('info'), ('contact'), ('null'), ('undefined'),
  ('anonymous'), ('everyone'), ('user'), ('users'),
  -- words that are, or may become, page addresses
  ('account'), ('accounts'), ('settings'), ('login'), ('logout'), ('signin'),
  ('signup'), ('register'), ('auth'), ('password'), ('reset'), ('profile'),
  ('profiles'), ('discover'), ('talks'), ('clubs'), ('club'), ('voices'),
  ('shelves'), ('stats'), ('feed'), ('home'), ('about'), ('blog'), ('beta'),
  ('invite'), ('invites'), ('waitlist'), ('feedback'), ('guidelines');

-- A handle is reserved if:
--   * ignoring digits and underscores, it is a reserved word
--     (admin, admin_1, _support_ ...), or
--   * it starts with "stacks" (stacks_team, stacksofficial ...), or
--   * it contains admin, moderator, or official anywhere (the_admin ...).
create function public.is_reserved_handle(handle text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    exists (
      select 1 from public.reserved_handles r
      where r.word = regexp_replace(lower(handle), '[0-9_]', '', 'g')
    )
    or lower(handle) like 'stacks%'
    or regexp_replace(lower(handle), '[0-9_]', '', 'g') ~ '(admin|moderator|official)';
$$;

revoke execute on function public.is_reserved_handle(text) from public, anon, authenticated;


-- ---------------------------------------------------------------------
-- Profiles
-- ---------------------------------------------------------------------
create table public.profiles (
  id              uuid primary key references auth.users (id) on delete cascade,
  handle          text not null unique
                  check (handle ~ '^[a-z0-9_]{3,20}$'),
  display_name    text not null default ''
                  check (char_length(display_name) <= 50),
  avatar          text not null default '📖'
                  check (avatar in ('📖', '📚', '🌙', '🔮', '☕', '🎭', '🦉', '🌿', '🪶', '✨', '🐉', '🌊')),
  bio             text not null default ''
                  check (char_length(bio) <= 300),
  -- Private by default: a reader opts in to being visible.
  is_private      boolean not null default true,
  spoiler_default text not null default 'hide'
                  check (spoiler_default in ('hide', 'warn', 'show')),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

comment on table public.profiles is
  'Public-facing reader details. Never store email or password here; those live in auth.users.';


-- Reject reserved handles on sign-up and on later handle changes.
create function public.profiles_check_handle()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.is_reserved_handle(new.handle) then
    raise exception 'handle_reserved' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create trigger profiles_check_handle
  before insert or update of handle on public.profiles
  for each row execute function public.profiles_check_handle();


-- Keep updated_at current.
create function public.profiles_touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_touch_updated_at
  before update on public.profiles
  for each row execute function public.profiles_touch_updated_at();


-- Create the profile when someone signs up. The handle and display name
-- come from the sign-up form. If the handle is missing, taken, badly
-- formed, or reserved, this fails and the sign-up is rejected as a whole,
-- so there is never an account without a profile.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, handle, display_name)
  values (
    new.id,
    lower(trim(new.raw_user_meta_data ->> 'handle')),
    coalesce(left(trim(new.raw_user_meta_data ->> 'display_name'), 50), '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();


-- ---------------------------------------------------------------------
-- Row Level Security
--
-- Phase 1: a reader can see and edit only their own profile.
-- Signed-out visitors can see nothing. Rows are created only by the
-- sign-up trigger above and removed only when the account is deleted,
-- so the app gets no insert or delete permission at all.
-- Later phases will let readers see profiles others have made visible.
-- ---------------------------------------------------------------------
alter table public.profiles enable row level security;

revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (handle, display_name, avatar, bio, is_private, spoiler_default)
  on public.profiles to authenticated;

create policy "Readers can view their own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Readers can update their own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);
