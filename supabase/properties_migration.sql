-- Run this once in Supabase Dashboard -> SQL Editor
-- Creates public.properties for Builder / Agent submissions from bridl360.com/add-property

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  locality text not null,
  city text not null default 'Hyderabad',
  property_type text not null check (property_type in ('apartments', 'villas', 'commercial')),
  bhk_options text[] not null default '{}',
  specs text not null,
  price_lakhs integer not null default 0,
  price_label text not null default 'Price on Request',
  status text not null default 'New Launch' check (status in ('New Launch', 'Under Construction', 'Ready to Move')),
  builder text not null,
  rera_id text not null default 'On Request',
  possession text not null default 'On Request',
  land_area text not null default '',
  overview text not null default '',
  highlights text[] not null default '{}',
  image_url text not null default '',
  image_alt text not null default '',
  submitted_by_name text not null default '',
  submitted_by_phone text not null default '',
  submitted_by_role text not null default 'Builder' check (submitted_by_role in ('Builder', 'Agent', 'Owner')),
  approval_status text not null default 'pending' check (approval_status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_properties_approval on public.properties (approval_status, created_at desc);
create index if not exists idx_properties_locality on public.properties (locality);

alter table public.properties enable row level security;
