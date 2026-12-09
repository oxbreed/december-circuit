create table public.listing_reviews (
  id uuid primary key default gen_random_uuid(),
  subject_kind text not null check (subject_kind in ('event','place')),
  subject_slug text not null check (subject_slug ~ '^[a-z0-9][a-z0-9-]{0,199}$'),
  author_id uuid not null references auth.users(id) on delete cascade,
  score smallint not null check (score between 1 and 5),
  body text not null check (char_length(btrim(body)) between 10 and 800),
  status text not null default 'pending' check (status in ('pending','published','hidden')),
  revision uuid not null default gen_random_uuid(),
  updated_at timestamptz not null default now(),
  unique (subject_kind,subject_slug,author_id)
);
alter table public.listing_reviews enable row level security;
revoke all on public.listing_reviews from public, anon, authenticated;
grant select, insert, update on public.listing_reviews to service_role;
create index listing_reviews_public_idx on public.listing_reviews(subject_kind, subject_slug, updated_at desc) where status = 'published';
create index listing_reviews_admin_idx on public.listing_reviews(status, updated_at desc);
