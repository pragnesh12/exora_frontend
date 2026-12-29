-- =============================================================================
-- Exora Events — Supabase Database Schema & Storage Setup
-- Run this once in: Supabase Dashboard -> SQL Editor -> New query -> Run
-- =============================================================================

-- Keep updated_at fresh on every edit
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- 1. Site settings (single editable row, id = 1)
--    Controls brand details, contact email/phone/WhatsApp, social links,
--    logo/hero video URLs, SEO metadata, navigation, and every section's copy.
-- -----------------------------------------------------------------------------
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),

  -- Brand & contact
  name text not null default 'Exora Events',
  url text not null default '',
  city text not null default '',
  email text not null default '',
  phone text not null default '',
  whatsapp text not null default '',
  whatsapp_message text not null default 'Hi Exora Events, I would like to book a reel shoot for my function.',
  delivery_time text not null default '',

  -- Social links
  instagram_handle text not null default '',
  instagram_url text not null default '',
  facebook_label text not null default 'Facebook',
  facebook_url text not null default '',
  youtube_label text not null default 'YouTube',
  youtube_url text not null default '',
  -- Extra social links as JSON array: [{ "platform": "linkedin", "label": "LinkedIn", "url": "https://..." }]
  social_links jsonb not null default '[]'::jsonb,

  -- Branding & media (paste full Supabase Storage URL or keep local /path)
  logo_dark_url text,
  logo_light_url text,
  logo_animation_url text,
  og_image_url text,

  -- Hero video overrides (optional — lets you swap the hero phone video directly)
  hero_video_url text,
  hero_video_poster_url text,
  hero_video_title text,
  -- Optional: set to a reel id (e.g. 'reel-1') to feature that reel in the hero phone
  hero_featured_reel_id text,

  -- SEO
  seo_title text not null default 'Exora Events | Wedding and function reels',
  seo_description text not null default '',
  seo_og_alt text not null default '',

  -- Navigation: [{ "label": "Reels", "href": "#reels" }, ...]
  nav_items jsonb not null default '[]'::jsonb,
  nav_cta text not null default 'Book a Reel',

  -- Hero section (*word* renders in gold italic)
  hero_headline jsonb not null default '["Your moments,", "*reel* ready."]'::jsonb,
  hero_subline text not null default '',
  hero_primary_cta text not null default 'Book on WhatsApp',
  hero_secondary_cta text not null default 'Watch our reels',

  -- Occasions marquee & booking dropdown
  occasions jsonb not null default '[]'::jsonb,

  -- Reels section copy
  reels_heading text not null default '',
  reels_intro text not null default '',
  reels_placeholder_note text not null default 'This reel is on its way.',

  -- How it works section
  how_heading text not null default '',
  -- [{ "id": "book" | "plan" | "shoot" | "receive", "title": "...", "text": "..." }]
  how_steps jsonb not null default '[]'::jsonb,

  -- Why Exora section
  why_heading text not null default '',
  -- { "title": "...", "text": "...", "image_url"?: "..." }
  why_vertical jsonb not null default '{}'::jsonb,
  -- { "title": "...", "text": "...", "beats": ["Arrival", "Ritual", "Dance", "Farewell"] }
  why_story jsonb not null default '{}'::jsonb,
  why_music jsonb not null default '{}'::jsonb,
  why_delivery jsonb not null default '{}'::jsonb,

  -- Packages section copy
  packages_heading text not null default '',
  packages_intro text not null default '',

  -- Vision section copy
  vision_heading text not null default '',
  vision_intro text not null default '',
  vision_available_label text not null default 'Available now',
  vision_coming_soon_label text not null default 'Coming soon',

  -- FAQ section copy
  faq_heading text not null default '',
  faq_intro text not null default '',
  faq_cta text not null default 'Ask on WhatsApp',
  faq_review_label text not null default 'Draft answer, to be reviewed',

  -- Enquiry form copy
  form_heading text not null default '',
  form_intro text not null default '',
  form_submit text not null default 'Continue on WhatsApp',
  form_success_title text not null default 'Your message is ready',
  form_success_text text not null default '',
  form_success_cta text not null default 'Open WhatsApp',
  form_again text not null default 'Edit my details',

  -- Footer copy
  footer_line text not null default '',

  updated_at timestamptz not null default now()
);

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 2. Reels (all playable videos & posters — add, edit, reorder, or hide any reel)
-- -----------------------------------------------------------------------------
create table if not exists public.reels (
  id text primary key,
  title text not null,
  -- Full Supabase Storage URL, external MP4 URL, or local /reels/reel-1.mp4 path
  video_url text not null default '',
  -- Optional still frame URL or local /reels/reel-1.jpg path
  poster_url text not null default '',
  scene text not null default 'haldi'
    check (scene in ('haldi', 'mehendi', 'sangeet', 'wedding', 'reception', 'engagement')),
  -- Mark true on one reel to show it in the hero phone automatically
  is_featured_hero boolean not null default false,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_reels_active_order on public.reels (is_active, sort_order);

drop trigger if exists trg_reels_updated_at on public.reels;
create trigger trg_reels_updated_at
  before update on public.reels
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 3. Packages
-- -----------------------------------------------------------------------------
create table if not exists public.packages (
  id text primary key,
  name text not null,
  summary text not null default '',
  price text not null default '',
  inclusions jsonb not null default '[]'::jsonb,
  cta text not null default 'Book Now',
  message text not null default '',
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_packages_active_order on public.packages (is_active, sort_order);

drop trigger if exists trg_packages_updated_at on public.packages;
create trigger trg_packages_updated_at
  before update on public.packages
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 4. Services / Vision timeline
-- -----------------------------------------------------------------------------
create table if not exists public.services (
  id text primary key,
  name text not null,
  description text not null default '',
  status text not null default 'coming-soon'
    check (status in ('available', 'coming-soon')),
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_services_active_order on public.services (is_active, sort_order);

drop trigger if exists trg_services_updated_at on public.services;
create trigger trg_services_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 5. FAQs
-- -----------------------------------------------------------------------------
create table if not exists public.faqs (
  id text primary key,
  question text not null,
  answer text not null,
  needs_review boolean not null default false,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_faqs_active_order on public.faqs (is_active, sort_order);

drop trigger if exists trg_faqs_updated_at on public.faqs;
create trigger trg_faqs_updated_at
  before update on public.faqs
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 6. Enquiries (website booking form submissions)
-- -----------------------------------------------------------------------------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  occasion text not null,
  event_date date not null,
  city text not null,
  package_interest text,
  notes text,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'booked', 'archived')),
  source text not null default 'website',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_enquiries_status_created on public.enquiries (status, created_at desc);

drop trigger if exists trg_enquiries_updated_at on public.enquiries;
create trigger trg_enquiries_updated_at
  before update on public.enquiries
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 7. Row Level Security (RLS)
--    - Visitors can READ site content & active items.
--    - Visitors can INSERT enquiries, but CANNOT read/edit/delete enquiries.
--    - Manage/edit everything safely from Supabase Dashboard or service_role.
-- -----------------------------------------------------------------------------
alter table public.site_settings enable row level security;
alter table public.reels enable row level security;
alter table public.packages enable row level security;
alter table public.services enable row level security;
alter table public.faqs enable row level security;
alter table public.enquiries enable row level security;

drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read active reels" on public.reels;
create policy "Public can read active reels"
  on public.reels for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Public can read active packages" on public.packages;
create policy "Public can read active packages"
  on public.packages for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Public can read active services" on public.services;
create policy "Public can read active services"
  on public.services for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Public can read active faqs" on public.faqs;
create policy "Public can read active faqs"
  on public.faqs for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Public can submit enquiries" on public.enquiries;
create policy "Public can submit enquiries"
  on public.enquiries for insert
  to anon, authenticated
  with check (status = 'new');

-- Explicitly expose tables via the Data API (RLS above restricts rows/actions)
grant select on table public.site_settings to anon, authenticated;
grant select on table public.reels to anon, authenticated;
grant select on table public.packages to anon, authenticated;
grant select on table public.services to anon, authenticated;
grant select on table public.faqs to anon, authenticated;
grant insert on table public.enquiries to anon, authenticated;

-- -----------------------------------------------------------------------------
-- 8. Storage bucket for editable videos, posters & logos
--    Upload files to: Storage -> media -> reels/ or branding/ or posters/
-- -----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view media files" on storage.objects;
create policy "Public can view media files"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'media');

-- -----------------------------------------------------------------------------
-- 9. Admin Auth & Policies (checks app_metadata.role = 'admin', NEVER user_metadata)
-- -----------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce((select auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin';
$$;

grant select, insert, update, delete on table public.site_settings to authenticated;
grant select, insert, update, delete on table public.reels to authenticated;
grant select, insert, update, delete on table public.packages to authenticated;
grant select, insert, update, delete on table public.services to authenticated;
grant select, insert, update, delete on table public.faqs to authenticated;
grant select, update, delete on table public.enquiries to authenticated;

drop policy if exists "Public can read site settings" on public.site_settings;
drop policy if exists "Admin can manage site settings" on public.site_settings;
create policy "Public can read site settings"
  on public.site_settings for select to anon, authenticated using (true);
create policy "Admin can insert site settings"
  on public.site_settings for insert to authenticated with check (public.is_admin());
create policy "Admin can update site settings"
  on public.site_settings for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admin can delete site settings"
  on public.site_settings for delete to authenticated using (public.is_admin());

drop policy if exists "Public can read active reels" on public.reels;
drop policy if exists "Admin can manage reels" on public.reels;
create policy "Public can read active reels"
  on public.reels for select to anon, authenticated using (is_active = true or public.is_admin());
create policy "Admin can insert reels"
  on public.reels for insert to authenticated with check (public.is_admin());
create policy "Admin can update reels"
  on public.reels for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admin can delete reels"
  on public.reels for delete to authenticated using (public.is_admin());

drop policy if exists "Public can read active packages" on public.packages;
drop policy if exists "Admin can manage packages" on public.packages;
create policy "Public can read active packages"
  on public.packages for select to anon, authenticated using (is_active = true or public.is_admin());
create policy "Admin can insert packages"
  on public.packages for insert to authenticated with check (public.is_admin());
create policy "Admin can update packages"
  on public.packages for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admin can delete packages"
  on public.packages for delete to authenticated using (public.is_admin());

drop policy if exists "Public can read active services" on public.services;
drop policy if exists "Admin can manage services" on public.services;
create policy "Public can read active services"
  on public.services for select to anon, authenticated using (is_active = true or public.is_admin());
create policy "Admin can insert services"
  on public.services for insert to authenticated with check (public.is_admin());
create policy "Admin can update services"
  on public.services for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admin can delete services"
  on public.services for delete to authenticated using (public.is_admin());

drop policy if exists "Public can read active faqs" on public.faqs;
drop policy if exists "Admin can manage faqs" on public.faqs;
create policy "Public can read active faqs"
  on public.faqs for select to anon, authenticated using (is_active = true or public.is_admin());
create policy "Admin can insert faqs"
  on public.faqs for insert to authenticated with check (public.is_admin());
create policy "Admin can update faqs"
  on public.faqs for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admin can delete faqs"
  on public.faqs for delete to authenticated using (public.is_admin());

-- -----------------------------------------------------------------------------
-- 10. Testimonials (couple reviews — editable from /role/admin)
-- -----------------------------------------------------------------------------
create table if not exists public.testimonials (
  id text primary key,
  quote text not null,
  author text not null,
  occasion text not null default '',
  city text not null default '',
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_testimonials_active_order on public.testimonials (is_active, sort_order);

drop trigger if exists trg_testimonials_updated_at on public.testimonials;
create trigger trg_testimonials_updated_at
  before update on public.testimonials
  for each row execute function public.set_updated_at();

alter table public.testimonials enable row level security;

grant select on table public.testimonials to anon, authenticated;
grant insert, update, delete on table public.testimonials to authenticated;

drop policy if exists "Public can read active testimonials" on public.testimonials;
create policy "Public can read active testimonials"
  on public.testimonials for select to anon, authenticated
  using (is_active = true or public.is_admin());

drop policy if exists "Admin can insert testimonials" on public.testimonials;
create policy "Admin can insert testimonials"
  on public.testimonials for insert to authenticated
  with check (public.is_admin());

drop policy if exists "Admin can update testimonials" on public.testimonials;
create policy "Admin can update testimonials"
  on public.testimonials for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin can delete testimonials" on public.testimonials;
create policy "Admin can delete testimonials"
  on public.testimonials for delete to authenticated
  using (public.is_admin());

drop policy if exists "Admin can read enquiries" on public.enquiries;
create policy "Admin can read enquiries"
  on public.enquiries for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admin can update enquiries" on public.enquiries;
create policy "Admin can update enquiries"
  on public.enquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin can delete enquiries" on public.enquiries;
create policy "Admin can delete enquiries"
  on public.enquiries for delete
  to authenticated
  using (public.is_admin());

drop policy if exists "Admin can upload media files" on storage.objects;
create policy "Admin can upload media files"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "Admin can update media files" on storage.objects;
create policy "Admin can update media files"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'media' and public.is_admin())
  with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "Admin can delete media files" on storage.objects;
create policy "Admin can delete media files"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'media' and public.is_admin());
