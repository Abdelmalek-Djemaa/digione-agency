-- =============================================================================
-- DigiOne Agency — optional backend: initial schema
-- =============================================================================
-- Run once in the Supabase SQL Editor, or with `supabase db push`.
-- Re-runnable: tables and indexes use IF NOT EXISTS, functions use CREATE OR
-- REPLACE, triggers and policies are dropped before being recreated, buckets
-- are upserted. (Re-running does not alter columns or constraints of tables
-- that already exist.)
--
-- Security model
--   * Row Level Security is enabled on every table.
--   * Visitors (anon) may only INSERT requests (never read them back) and read
--     published content.
--   * Everything else requires a user listed in public.admin_users
--     (checked by public.is_admin()).
--
-- Column names match src/lib/backend/types.ts exactly; length limits match
-- src/admin/lib/constants.ts.
-- =============================================================================


-- -----------------------------------------------------------------------------
-- 1. Administrators
-- -----------------------------------------------------------------------------

create table if not exists public.admin_users (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

comment on table public.admin_users is
  'Accounts allowed to use the /admin dashboard. Managed from the SQL editor only (see the end of this file).';

alter table public.admin_users enable row level security;

-- An admin may check their own row; nobody can write through the API.
drop policy if exists "admin_users: read own row" on public.admin_users;
create policy "admin_users: read own row"
  on public.admin_users for select
  to authenticated
  using (user_id = (select auth.uid()));

revoke all on table public.admin_users from anon, authenticated;
grant select on table public.admin_users to authenticated;

-- True when the signed-in user is an administrator (false for visitors).
-- SECURITY DEFINER so it can read admin_users regardless of RLS.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated, service_role;


-- -----------------------------------------------------------------------------
-- 2. Helpers
-- -----------------------------------------------------------------------------

-- Validates translated texts stored as {"fr": "…", "ar": "…", "en": "…"}.
-- Never returns NULL (a NULL result would let a CHECK constraint pass).
create or replace function public.is_localized(doc jsonb, max_len integer)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select coalesce(
    jsonb_typeof(doc) = 'object'
      and jsonb_typeof(doc -> 'fr') = 'string'
      and jsonb_typeof(doc -> 'ar') = 'string'
      and jsonb_typeof(doc -> 'en') = 'string'
      and char_length(doc ->> 'fr') <= max_len
      and char_length(doc ->> 'ar') <= max_len
      and char_length(doc ->> 'en') <= max_len,
    false
  );
$$;

grant execute on function public.is_localized(jsonb, integer) to anon, authenticated, service_role;

-- Generic "updated_at = now()" trigger (no elevated privileges needed).
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;


-- -----------------------------------------------------------------------------
-- 3. Requests (service request form + contact form)
-- -----------------------------------------------------------------------------

create table if not exists public.requests (
  id              uuid primary key default gen_random_uuid(),
  source          text not null,
  full_name       text not null,
  phone           text not null,
  email           text,
  wilaya          text,
  category        text,
  service         text,
  subject         text,
  message         text not null,
  contact_method  text not null,
  lang            text not null,
  attachment_path text,
  attachment_name text,
  status          text not null default 'new',
  admin_notes     text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),

  constraint requests_source_check          check (source in ('request_form', 'contact_form')),
  constraint requests_full_name_check       check (char_length(btrim(full_name)) >= 2 and char_length(full_name) <= 120),
  constraint requests_phone_check           check (char_length(phone) between 6 and 30),
  constraint requests_email_check           check (char_length(email) <= 160),
  constraint requests_wilaya_check          check (char_length(wilaya) <= 20),
  constraint requests_category_check        check (char_length(category) <= 40),
  constraint requests_service_check         check (char_length(service) <= 80),
  constraint requests_subject_check         check (char_length(subject) <= 200),
  constraint requests_message_check         check (char_length(btrim(message)) >= 1 and char_length(message) <= 4000),
  constraint requests_contact_method_check  check (contact_method in ('whatsapp', 'phone', 'email')),
  constraint requests_lang_check            check (lang in ('fr', 'ar', 'en')),
  constraint requests_attachment_path_check check (char_length(attachment_path) <= 300),
  constraint requests_attachment_name_check check (char_length(attachment_name) <= 200),
  constraint requests_status_check          check (status in ('new', 'contacted', 'in_progress', 'waiting_customer', 'completed', 'cancelled')),
  constraint requests_admin_notes_check     check (char_length(admin_notes) <= 4000)
);

comment on table public.requests is
  'Requests sent from the website. Visitors can insert only; admins read, update and delete.';

create index if not exists requests_status_created_at_idx on public.requests (status, created_at desc);
create index if not exists requests_created_at_idx on public.requests (created_at desc);
-- Used by the anti-spam check below (same phone, whatever its formatting).
create index if not exists requests_phone_digits_created_at_idx
  on public.requests ((regexp_replace(phone, '\D', '', 'g')), created_at desc);

-- Visitors cannot choose the status, notes or dates; basic anti-spam limits.
-- SECURITY DEFINER: the counts must see rows that visitors cannot read.
create or replace function public.requests_before_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  phone_digits     text;
  recent_for_phone integer;
  recent_total     integer;
begin
  new.status      := 'new';
  new.admin_notes := null;
  new.created_at  := now();
  new.updated_at  := now();

  phone_digits := regexp_replace(coalesce(new.phone, ''), '\D', '', 'g');

  select count(*) into recent_for_phone
  from public.requests r
  where r.created_at > now() - interval '1 hour'
    and regexp_replace(r.phone, '\D', '', 'g') = phone_digits;

  if recent_for_phone >= 5 then
    -- PT429: PostgREST answers with HTTP 429 Too Many Requests.
    raise exception 'Too many requests from this phone number. Please try again later.'
      using errcode = 'PT429', hint = 'rate_limit_phone';
  end if;

  select count(*) into recent_total
  from public.requests r
  where r.created_at > now() - interval '10 minutes';

  if recent_total >= 60 then
    raise exception 'Too many requests at the moment. Please try again in a few minutes.'
      using errcode = 'PT429', hint = 'rate_limit_global';
  end if;

  return new;
end;
$$;

drop trigger if exists requests_before_insert on public.requests;
create trigger requests_before_insert
  before insert on public.requests
  for each row execute function public.requests_before_insert();

drop trigger if exists requests_set_updated_at on public.requests;
create trigger requests_set_updated_at
  before update on public.requests
  for each row execute function public.set_updated_at();

alter table public.requests enable row level security;

-- The website inserts without reading the row back (no RETURNING), so no
-- SELECT right is needed for visitors. The CHECK constraints validate the data.
drop policy if exists "requests: anyone can submit" on public.requests;
create policy "requests: anyone can submit"
  on public.requests for insert
  to anon, authenticated
  with check (true);

drop policy if exists "requests: admins read" on public.requests;
create policy "requests: admins read"
  on public.requests for select
  to authenticated
  using ((select public.is_admin()));

drop policy if exists "requests: admins update" on public.requests;
create policy "requests: admins update"
  on public.requests for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "requests: admins delete" on public.requests;
create policy "requests: admins delete"
  on public.requests for delete
  to authenticated
  using ((select public.is_admin()));

revoke all on table public.requests from anon, authenticated;
grant insert on table public.requests to anon, authenticated;
grant select, update, delete on table public.requests to authenticated;


-- -----------------------------------------------------------------------------
-- 4. Website content managed from the dashboard
-- -----------------------------------------------------------------------------

create table if not exists public.testimonials (
  id             uuid primary key default gen_random_uuid(),
  author_name    text not null,
  author_context text,
  quote          text not null,
  lang           text not null default 'fr',
  rating         smallint,
  category       text,
  published      boolean not null default false,
  sort_order     integer not null default 0,
  created_at     timestamptz not null default now(),

  constraint testimonials_author_name_check    check (btrim(author_name) <> '' and char_length(author_name) <= 120),
  constraint testimonials_author_context_check check (char_length(author_context) <= 160),
  constraint testimonials_quote_check          check (btrim(quote) <> '' and char_length(quote) <= 1500),
  constraint testimonials_lang_check           check (lang in ('fr', 'ar', 'en')),
  constraint testimonials_rating_check         check (rating between 1 and 5),
  constraint testimonials_category_check       check (char_length(category) between 1 and 40)
);

create table if not exists public.portfolio_items (
  id          uuid primary key default gen_random_uuid(),
  title       jsonb not null,
  description jsonb not null default '{"fr": "", "ar": "", "en": ""}'::jsonb,
  category    text not null,
  image_url   text,
  project_url text,
  published   boolean not null default false,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),

  constraint portfolio_items_title_check       check (public.is_localized(title, 200) and btrim(title ->> 'fr') <> ''),
  constraint portfolio_items_description_check check (public.is_localized(description, 2000)),
  constraint portfolio_items_category_check    check (char_length(category) between 1 and 40),
  constraint portfolio_items_image_url_check   check (char_length(image_url) <= 1000 and image_url ~* '^https?://'),
  constraint portfolio_items_project_url_check check (char_length(project_url) <= 300 and project_url ~* '^https?://')
);

create table if not exists public.faqs (
  id         uuid primary key default gen_random_uuid(),
  faq_group  text not null default 'general',
  question   jsonb not null,
  answer     jsonb not null,
  published  boolean not null default true,
  sort_order integer not null default 0,

  constraint faqs_group_check    check (faq_group in ('general', 'requests', 'pricing', 'privacy', 'guarantees')),
  constraint faqs_question_check check (public.is_localized(question, 300) and btrim(question ->> 'fr') <> ''),
  constraint faqs_answer_check   check (public.is_localized(answer, 4000) and btrim(answer ->> 'fr') <> '')
);

-- Per-service settings layered over the static catalogue (src/data/catalog.ts).
-- A missing row means: visible, catalogue "featured" value, catalogue price.
create table if not exists public.service_overrides (
  service_id   text primary key,
  hidden       boolean not null default false,
  featured     boolean,
  price_type   text not null default 'quote',
  price_amount integer,

  constraint service_overrides_service_id_check   check (char_length(service_id) between 1 and 80),
  constraint service_overrides_price_type_check   check (price_type in ('quote', 'from', 'fixed')),
  -- "is not null" keeps the expression from evaluating to NULL (which would pass).
  constraint service_overrides_price_amount_check check (
    (price_type = 'quote' and price_amount is null)
    or (price_type <> 'quote' and price_amount is not null and price_amount between 1 and 100000000)
  )
);

-- Contact details shown on the website (single row, id = 1). Empty values
-- fall back to src/config/site.ts.
create table if not exists public.site_settings (
  id              smallint primary key default 1 check (id = 1),
  whatsapp_number text,
  phone           text,
  email           text,
  instagram_url   text,
  facebook_url    text,
  tiktok_url      text,
  linkedin_url    text,
  location        jsonb,
  hours           jsonb,

  constraint site_settings_whatsapp_number_check check (whatsapp_number ~ '^[1-9][0-9]{7,14}$'),
  constraint site_settings_phone_check           check (char_length(phone) <= 40),
  constraint site_settings_email_check           check (char_length(email) <= 160),
  constraint site_settings_instagram_url_check   check (char_length(instagram_url) <= 300 and instagram_url ~* '^https?://'),
  constraint site_settings_facebook_url_check    check (char_length(facebook_url) <= 300 and facebook_url ~* '^https?://'),
  constraint site_settings_tiktok_url_check      check (char_length(tiktok_url) <= 300 and tiktok_url ~* '^https?://'),
  constraint site_settings_linkedin_url_check    check (char_length(linkedin_url) <= 300 and linkedin_url ~* '^https?://'),
  constraint site_settings_location_check        check (location is null or public.is_localized(location, 200)),
  constraint site_settings_hours_check           check (hours is null or public.is_localized(hours, 300))
);

-- Row Level Security: published content is public, writes are for admins only.
alter table public.testimonials      enable row level security;
alter table public.portfolio_items   enable row level security;
alter table public.faqs              enable row level security;
alter table public.service_overrides enable row level security;
alter table public.site_settings     enable row level security;

-- testimonials
drop policy if exists "testimonials: read published" on public.testimonials;
create policy "testimonials: read published"
  on public.testimonials for select
  to anon, authenticated
  using (published or (select public.is_admin()));

drop policy if exists "testimonials: admins insert" on public.testimonials;
create policy "testimonials: admins insert"
  on public.testimonials for insert
  to authenticated
  with check ((select public.is_admin()));

drop policy if exists "testimonials: admins update" on public.testimonials;
create policy "testimonials: admins update"
  on public.testimonials for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "testimonials: admins delete" on public.testimonials;
create policy "testimonials: admins delete"
  on public.testimonials for delete
  to authenticated
  using ((select public.is_admin()));

-- portfolio_items
drop policy if exists "portfolio_items: read published" on public.portfolio_items;
create policy "portfolio_items: read published"
  on public.portfolio_items for select
  to anon, authenticated
  using (published or (select public.is_admin()));

drop policy if exists "portfolio_items: admins insert" on public.portfolio_items;
create policy "portfolio_items: admins insert"
  on public.portfolio_items for insert
  to authenticated
  with check ((select public.is_admin()));

drop policy if exists "portfolio_items: admins update" on public.portfolio_items;
create policy "portfolio_items: admins update"
  on public.portfolio_items for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "portfolio_items: admins delete" on public.portfolio_items;
create policy "portfolio_items: admins delete"
  on public.portfolio_items for delete
  to authenticated
  using ((select public.is_admin()));

-- faqs
drop policy if exists "faqs: read published" on public.faqs;
create policy "faqs: read published"
  on public.faqs for select
  to anon, authenticated
  using (published or (select public.is_admin()));

drop policy if exists "faqs: admins insert" on public.faqs;
create policy "faqs: admins insert"
  on public.faqs for insert
  to authenticated
  with check ((select public.is_admin()));

drop policy if exists "faqs: admins update" on public.faqs;
create policy "faqs: admins update"
  on public.faqs for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "faqs: admins delete" on public.faqs;
create policy "faqs: admins delete"
  on public.faqs for delete
  to authenticated
  using ((select public.is_admin()));

-- service_overrides
drop policy if exists "service_overrides: public read" on public.service_overrides;
create policy "service_overrides: public read"
  on public.service_overrides for select
  to anon, authenticated
  using (true);

drop policy if exists "service_overrides: admins insert" on public.service_overrides;
create policy "service_overrides: admins insert"
  on public.service_overrides for insert
  to authenticated
  with check ((select public.is_admin()));

drop policy if exists "service_overrides: admins update" on public.service_overrides;
create policy "service_overrides: admins update"
  on public.service_overrides for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "service_overrides: admins delete" on public.service_overrides;
create policy "service_overrides: admins delete"
  on public.service_overrides for delete
  to authenticated
  using ((select public.is_admin()));

-- site_settings
drop policy if exists "site_settings: public read" on public.site_settings;
create policy "site_settings: public read"
  on public.site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "site_settings: admins insert" on public.site_settings;
create policy "site_settings: admins insert"
  on public.site_settings for insert
  to authenticated
  with check ((select public.is_admin()));

drop policy if exists "site_settings: admins update" on public.site_settings;
create policy "site_settings: admins update"
  on public.site_settings for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "site_settings: admins delete" on public.site_settings;
create policy "site_settings: admins delete"
  on public.site_settings for delete
  to authenticated
  using ((select public.is_admin()));

-- Explicit grants (RLS above still decides which rows are visible / writable).
revoke all on table
  public.testimonials, public.portfolio_items, public.faqs, public.service_overrides, public.site_settings
  from anon, authenticated;
grant select on table
  public.testimonials, public.portfolio_items, public.faqs, public.service_overrides, public.site_settings
  to anon, authenticated;
grant insert, update, delete on table
  public.testimonials, public.portfolio_items, public.faqs, public.service_overrides, public.site_settings
  to authenticated;


-- -----------------------------------------------------------------------------
-- 5. Everything the public website reads, in one call
-- -----------------------------------------------------------------------------
-- Shape: PublicContent in src/lib/backend/types.ts. SECURITY INVOKER: the
-- policies above apply, and only published rows are returned anyway.

create or replace function public.get_public_content()
returns json
language sql
stable
security invoker
set search_path = ''
as $$
  select json_build_object(
    'settings', (
      select json_build_object(
        'whatsapp_number', s.whatsapp_number,
        'phone',           s.phone,
        'email',           s.email,
        'instagram_url',   s.instagram_url,
        'facebook_url',    s.facebook_url,
        'tiktok_url',      s.tiktok_url,
        'linkedin_url',    s.linkedin_url,
        'location',        s.location,
        'hours',           s.hours
      )
      from public.site_settings s
      where s.id = 1
    ),
    'services', coalesce((
      select json_agg(
        json_build_object(
          'service_id',   o.service_id,
          'hidden',       o.hidden,
          'featured',     o.featured,
          'price_type',   o.price_type,
          'price_amount', o.price_amount
        )
        order by o.service_id
      )
      from public.service_overrides o
    ), '[]'::json),
    'testimonials', coalesce((
      select json_agg(t order by t.sort_order, t.created_at desc)
      from public.testimonials t
      where t.published
    ), '[]'::json),
    'portfolio', coalesce((
      select json_agg(p order by p.sort_order, p.created_at desc)
      from public.portfolio_items p
      where p.published
    ), '[]'::json),
    'faqs', coalesce((
      select json_agg(f order by f.sort_order, f.id)
      from public.faqs f
      where f.published
    ), '[]'::json)
  );
$$;

revoke all on function public.get_public_content() from public;
grant execute on function public.get_public_content() to anon, authenticated, service_role;


-- -----------------------------------------------------------------------------
-- 6. Storage
-- -----------------------------------------------------------------------------

-- Private attachments of requests: requests/<request uuid>/<file name>.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'request-attachments',
  'request-attachments',
  false,
  10485760, -- 10 MB
  array[
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/webp',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
on conflict (id) do update set
  name               = excluded.name,
  public             = excluded.public,
  file_size_limit    = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Visitors may upload (never read, list, replace or delete) into requests/<uuid>/.
drop policy if exists "request-attachments: visitors upload" on storage.objects;
create policy "request-attachments: visitors upload"
  on storage.objects for insert
  to anon, authenticated
  with check (
    bucket_id = 'request-attachments'
    and (storage.foldername(name))[1] = 'requests'
    and array_length(storage.foldername(name), 1) = 2
    and (storage.foldername(name))[2] ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
  );

drop policy if exists "request-attachments: admins read" on storage.objects;
create policy "request-attachments: admins read"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'request-attachments' and (select public.is_admin()));

drop policy if exists "request-attachments: admins delete" on storage.objects;
create policy "request-attachments: admins delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'request-attachments' and (select public.is_admin()));

-- Public portfolio images (read through the public bucket URL, which bypasses RLS).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio',
  'portfolio',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  name               = excluded.name,
  public             = excluded.public,
  file_size_limit    = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Admin SELECT is required by the Storage API to delete or replace files.
drop policy if exists "portfolio: admins read" on storage.objects;
create policy "portfolio: admins read"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'portfolio' and (select public.is_admin()));

drop policy if exists "portfolio: admins upload" on storage.objects;
create policy "portfolio: admins upload"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio' and (select public.is_admin()));

drop policy if exists "portfolio: admins update" on storage.objects;
create policy "portfolio: admins update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio' and (select public.is_admin()))
  with check (bucket_id = 'portfolio' and (select public.is_admin()));

drop policy if exists "portfolio: admins delete" on storage.objects;
create policy "portfolio: admins delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio' and (select public.is_admin()));


-- Make the API aware of the new tables and functions right away.
notify pgrst, 'reload schema';


-- -----------------------------------------------------------------------------
-- 7. First administrator (run separately, after creating the user in
--    Authentication → Users; replace the e-mail address)
-- -----------------------------------------------------------------------------
-- insert into public.admin_users (user_id)
-- select id from auth.users where email = 'admin@example.com'
-- on conflict (user_id) do nothing;
--
-- Remove an administrator:
-- delete from public.admin_users
-- where user_id = (select id from auth.users where email = 'admin@example.com');
