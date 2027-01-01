-- ACES website CMS schema.
-- Public visitors read published rows with the publishable key; editors on the
-- allow-list sign in from the desktop app and edit everything.

-- ─── Editors allow-list ──────────────────────────────────────────────────────
create table public.editors (
  email text primary key check (email = lower(email)),
  role text not null default 'editor' check (role in ('admin', 'editor')),
  added_at timestamptz not null default now()
);
alter table public.editors enable row level security;

-- Helpers live in a schema the Data API does not expose.
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

-- Email claim is verified (OTP), so it is safe to authorise on. Never use user_metadata here.
create function private.current_email() returns text
language sql stable security invoker set search_path = ''
as $$ select lower(coalesce(auth.jwt() ->> 'email', '')) $$;

-- security definer so the check can read editors without recursing through its RLS.
create function private.is_editor() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.editors e where e.email = private.current_email())
$$;

create function private.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.editors e where e.email = private.current_email() and e.role = 'admin'
  )
$$;

revoke execute on all functions in schema private from public, anon;
grant execute on all functions in schema private to authenticated;

create policy "editors can see the editor list" on public.editors
  for select to authenticated using ((select private.is_editor()));
create policy "admins add editors" on public.editors
  for insert to authenticated with check ((select private.is_admin()));
create policy "admins change roles" on public.editors
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admins remove editors" on public.editors
  for delete to authenticated using ((select private.is_admin()));

grant select, insert, update, delete on public.editors to authenticated;

-- ─── Sign-up allow-list hook (before-user-created) ───────────────────────────
create function public.hook_editor_allowlist(event jsonb) returns jsonb
language plpgsql stable set search_path = ''
as $$
begin
  if exists (
    select 1 from public.editors where email = lower(event -> 'user' ->> 'email')
  ) then
    return '{}'::jsonb;
  end if;
  return jsonb_build_object('error', jsonb_build_object(
    'http_code', 403,
    'message', 'This email is not an ACES editor. Ask an admin to add you.'
  ));
end;
$$;

grant execute on function public.hook_editor_allowlist to supabase_auth_admin;
revoke execute on function public.hook_editor_allowlist from authenticated, anon, public;
grant select on public.editors to supabase_auth_admin;
create policy "auth hook reads the allow-list" on public.editors
  for select to supabase_auth_admin using (true);

-- ─── Content tables ──────────────────────────────────────────────────────────
create function private.touch_updated_at() returns trigger
language plpgsql set search_path = ''
as $$ begin new.updated_at := now(); return new; end; $$;

create table public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null default '',
  year text not null default '',
  image_url text,
  links jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  published boolean not null default true,
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.faculty (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  position text not null default '',
  note text not null default '',
  image_url text,
  links jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  published boolean not null default true,
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null default 'Event',
  date_label text not null default '',
  event_date date,
  description text not null default '',
  image_url text,
  register_url text,
  sort_order int not null default 0,
  published boolean not null default true,
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  tags text[] not null default '{}',
  icon text,
  image_url text,
  github_url text,
  website_url text,
  app_url text,
  sort_order int not null default 0,
  published boolean not null default true,
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.clubs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  icon text,
  description text not null default '',
  sort_order int not null default 0,
  published boolean not null default true,
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  detail text not null default '',
  icon text,
  year text not null default '',
  sort_order int not null default 0,
  published boolean not null default true,
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.stats (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  value int not null default 0,
  suffix text not null default '',
  sort_order int not null default 0,
  published boolean not null default true,
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Same access model for every content table.
do $$
declare t text;
begin
  foreach t in array array['team_members','faculty','events','projects','clubs','achievements','stats'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create index on public.%I (sort_order)', t);
    execute format(
      'create trigger touch_updated_at before update on public.%I
         for each row execute function private.touch_updated_at()', t);

    execute format($p$create policy "visitors read published" on public.%I
      for select to anon using (published)$p$, t);
    execute format($p$create policy "editors read everything" on public.%I
      for select to authenticated using (published or (select private.is_editor()))$p$, t);
    execute format($p$create policy "editors insert" on public.%I
      for insert to authenticated with check ((select private.is_editor()))$p$, t);
    execute format($p$create policy "editors update" on public.%I
      for update to authenticated using ((select private.is_editor())) with check ((select private.is_editor()))$p$, t);
    execute format($p$create policy "editors delete" on public.%I
      for delete to authenticated using ((select private.is_editor()))$p$, t);

    execute format('grant select on public.%I to anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

-- ─── Media storage ───────────────────────────────────────────────────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/png','image/jpeg','image/webp','image/avif','image/gif'])
on conflict (id) do nothing;

-- Public bucket: anyone can read by URL. Editors manage files (upsert needs insert+select+update).
create policy "editors list media" on storage.objects
  for select to authenticated using (bucket_id = 'media' and (select private.is_editor()));
create policy "editors upload media" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and (select private.is_editor()));
create policy "editors replace media" on storage.objects
  for update to authenticated
  using (bucket_id = 'media' and (select private.is_editor()))
  with check (bucket_id = 'media' and (select private.is_editor()));
create policy "editors delete media" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and (select private.is_editor()));
