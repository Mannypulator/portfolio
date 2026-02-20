-- Create the projects table
create table public.projects (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  slug text not null unique,
  description text,
  content text, -- Markdown content
  stack text[], -- Array of strings for tech stack
  cover_image text,
  gallery text[],
  live_link text,
  github_link text,
  featured boolean default false
);

-- Set up Row Level Security (RLS)
alter table public.projects enable row level security;

-- Policy: Everyone can read projects
create policy "Public projects are viewable by everyone"
  on public.projects for select
  using ( true );

-- Policy: Only authenticated users can insert/update/delete
create policy "Authenticated users can insert projects"
  on public.projects for insert
  with check ( auth.role() = 'authenticated' );

create policy "Authenticated users can update projects"
  on public.projects for update
  using ( auth.role() = 'authenticated' );

create policy "Authenticated users can delete projects"
  on public.projects for delete
  using ( auth.role() = 'authenticated' );

-- Create a storage bucket for project assets
insert into storage.buckets (id, name, public) 
values ('portfolio-assets', 'portfolio-assets', true);

-- Policy: Public can view assets
create policy "Public Access"
  on storage.objects for select
  using ( bucket_id = 'portfolio-assets' );

-- Policy: Authenticated users can upload assets
create policy "Authenticated users can upload"
  on storage.objects for insert
  with check ( bucket_id = 'portfolio-assets' and auth.role() = 'authenticated' );

-- =============================================================
-- Profile table (single row, singleton pattern)
-- =============================================================
create table public.profile (
  id uuid default gen_random_uuid() primary key,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null default 'Your Name',
  logo_url text,              -- Cloudinary URL for logo/avatar
  hero_text text not null default 'I build things for the web',
  hero_subtext text not null default 'Full-stack developer crafting fast, elegant, and accessible web experiences.',
  skills text[] not null default ARRAY['SvelteKit', 'TypeScript', 'Supabase', 'Tailwind', 'Node.js', 'PostgreSQL'],
  email text,
  github_url text,
  linkedin_url text
);

-- RLS
alter table public.profile enable row level security;

-- Everyone can read the profile
create policy "Public profile is viewable by everyone"
  on public.profile for select
  using ( true );

-- Only authenticated users can update
create policy "Authenticated users can update profile"
  on public.profile for update
  using ( auth.role() = 'authenticated' );

-- Insert the initial singleton row (run once)
insert into public.profile (name, hero_text, hero_subtext)
values (
  'Manny',
  'I build things for the web',
  'Full-stack developer crafting fast, elegant, and accessible web experiences. Focused on modern stacks — SvelteKit, TypeScript, and cloud-native backends.'
)
on conflict do nothing;

-- Add about fields if upgrading from earlier schema
alter table public.profile add column if not exists about_title text;
alter table public.profile add column if not exists about_text text;


