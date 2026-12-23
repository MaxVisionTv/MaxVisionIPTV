-- Admin dashboard: editable site content, its history, uploaded pictures and the people allowed in.
create schema if not exists private;

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.site_content (
  page text not null check (page ~ '^[a-z-]{1,40}$'),
  section text not null check (section ~ '^[a-zA-Z-]{1,40}$'),
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 400000),
  updated_at timestamptz not null default now(),
  updated_by text,
  primary key (page, section)
);

create table if not exists public.site_content_history (
  id bigint generated always as identity primary key,
  page text not null,
  section text not null,
  data jsonb not null,
  saved_at timestamptz not null,
  saved_by text
);
create index if not exists site_content_history_lookup on public.site_content_history (page, section, id desc);

create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  file_id text not null unique,
  url text not null unique,
  name text not null,
  width int not null,
  height int not null,
  bytes int not null,
  created_at timestamptz not null default now(),
  created_by text
);

create table if not exists public.login_attempts (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  created_at timestamptz not null default now()
);
create index if not exists login_attempts_lookup on public.login_attempts (ip_hash, created_at);

create or replace function private.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

-- Stamps who changed a section and keeps its last 20 versions.
create or replace function private.stamp_content() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and new.data is distinct from old.data then
    insert into public.site_content_history (page, section, data, saved_at, saved_by)
      values (old.page, old.section, old.data, old.updated_at, old.updated_by);
    delete from public.site_content_history h
      where h.page = old.page and h.section = old.section
        and h.id not in (
          select k.id from public.site_content_history k
          where k.page = old.page and k.section = old.section
          order by k.id desc limit 20
        );
  end if;
  new.updated_at := now();
  new.updated_by := coalesce(auth.jwt() ->> 'email', new.updated_by);
  return new;
end;
$$;

drop trigger if exists stamp_content on public.site_content;
create trigger stamp_content before insert or update on public.site_content
  for each row execute function private.stamp_content();

revoke all on schema private from public;
grant usage on schema private to authenticated;
revoke all on all functions in schema private from public;
grant execute on function private.is_admin() to authenticated;

alter table public.admins enable row level security;
alter table public.site_content enable row level security;
alter table public.site_content_history enable row level security;
alter table public.media enable row level security;
alter table public.login_attempts enable row level security;

revoke all on public.admins, public.site_content, public.site_content_history, public.media, public.login_attempts from anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;
grant select on public.admins, public.site_content_history to authenticated;
grant select, insert, delete on public.media to authenticated;
grant all on public.admins, public.site_content, public.site_content_history, public.media, public.login_attempts to service_role;

drop policy if exists "read own admin row" on public.admins;
create policy "read own admin row" on public.admins for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists "anyone reads content" on public.site_content;
create policy "anyone reads content" on public.site_content for select to anon, authenticated using (true);
drop policy if exists "admins add content" on public.site_content;
create policy "admins add content" on public.site_content for insert to authenticated with check ((select private.is_admin()));
drop policy if exists "admins change content" on public.site_content;
create policy "admins change content" on public.site_content for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

drop policy if exists "admins read history" on public.site_content_history;
create policy "admins read history" on public.site_content_history for select to authenticated using ((select private.is_admin()));

drop policy if exists "admins read media" on public.media;
create policy "admins read media" on public.media for select to authenticated using ((select private.is_admin()));
drop policy if exists "admins add media" on public.media;
create policy "admins add media" on public.media for insert to authenticated with check ((select private.is_admin()));
drop policy if exists "admins delete media" on public.media;
create policy "admins delete media" on public.media for delete to authenticated using ((select private.is_admin()));
