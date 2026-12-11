-- Club Connect – Supabase PostgreSQL Schema, RLS Policies & Storage Setup
-- Run this script in your Supabase SQL Editor when enabling live Supabase mode.

-- 1. Profiles Table (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text unique not null,
  role text not null default 'student' check (role in ('student', 'clubhead', 'admin')),
  student_id text not null,
  department text not null,
  academic_year text not null,
  phone text default '',
  bio text default '',
  avatar_url text default '',
  status text not null default 'active' check (status in ('active', 'suspended')),
  created_at timestamptz not null default now()
);

-- 2. Clubs Table
create table if not exists public.clubs (
  id text primary key,
  name text not null,
  category text not null,
  tagline text default '',
  description text not null,
  mission text default '',
  activities jsonb not null default '[]'::jsonb,
  available_positions jsonb not null default '[]'::jsonb,
  head_id uuid references public.profiles(id) on delete set null,
  meeting_schedule text default '',
  cover_image text default '',
  founded_year integer default 2024,
  featured boolean default false,
  created_at timestamptz not null default now()
);

-- 3. Memberships Table
create table if not exists public.memberships (
  id text primary key,
  club_id text not null references public.clubs(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  member_role text not null default 'Member',
  status text not null default 'active',
  joined_at timestamptz not null default now(),
  unique (club_id, user_id)
);

-- 4. Membership Applications Table
create table if not exists public.applications (
  id text primary key,
  club_id text not null references public.clubs(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  preferred_position text default 'Member',
  motivation text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  review_note text default '',
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

-- 5. Events Table
create table if not exists public.events (
  id text primary key,
  club_id text not null references public.clubs(id) on delete cascade,
  title text not null,
  date date not null,
  time text not null,
  venue text not null,
  description text not null,
  capacity integer not null default 100,
  banner text default '',
  category text default 'Event',
  created_at timestamptz not null default now()
);

-- 6. Event Registrations Table
create table if not exists public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id text not null references public.events(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (event_id, user_id)
);

-- 7. Announcements Table
create table if not exists public.announcements (
  id text primary key,
  club_id text references public.clubs(id) on delete cascade,
  author_id uuid references public.profiles(id) on delete set null,
  type text not null default 'Club Announcement',
  title text not null,
  content text not null,
  pinned boolean default false,
  created_at timestamptz not null default now()
);

-- 8. Attendance Sessions Table
create table if not exists public.attendance_sessions (
  id text primary key,
  club_id text not null references public.clubs(id) on delete cascade,
  title text not null,
  date date not null,
  records jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- 9. Notifications Table
create table if not exists public.notifications (
  id text primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  message text not null,
  link text default '',
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- 10. Contact Messages Table
create table if not exists public.contact_messages (
  id text primary key,
  name text not null,
  email text not null,
  subject text not null,
  category text default 'General Inquiry',
  message text not null,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.clubs enable row level security;
alter table public.memberships enable row level security;
alter table public.applications enable row level security;
alter table public.events enable row level security;
alter table public.event_registrations enable row level security;
alter table public.announcements enable row level security;
alter table public.attendance_sessions enable row level security;
alter table public.notifications enable row level security;
alter table public.contact_messages enable row level security;

-- Helper function to check admin role safely
create or replace function public.is_admin()
returns boolean
language sql
security definer
as $$
  select exists (
    select 1 from public.profiles where id = auth.uid() and role = 'admin'
  );
$$;

-- Profiles Policies (prevent self-escalation to admin on insert/update)
create policy "Public profiles readable by authenticated users"
  on public.profiles for select using (true);

create policy "Users can insert own student profile"
  on public.profiles for insert
  with check (auth.uid() = id and role = 'student');

create policy "Users can update own profile without escalating role"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin())
  with check (
    public.is_admin()
    or (auth.uid() = id and role = (select p.role from public.profiles p where p.id = auth.uid()))
  );

-- Clubs Policies
create policy "Clubs are publicly readable" on public.clubs for select using (true);
create policy "Admins manage clubs" on public.clubs for all using (public.is_admin());

-- Memberships Policies
create policy "Memberships readable by authenticated" on public.memberships for select using (auth.role() = 'authenticated');
create policy "Club heads and admins manage club memberships" on public.memberships for all
  using (
    public.is_admin()
    or exists (select 1 from public.clubs c where c.id = club_id and c.head_id = auth.uid())
  );

-- Applications Policies
create policy "Users see own applications or club heads/admins see club apps" on public.applications for select
  using (
    auth.uid() = user_id
    or public.is_admin()
    or exists (select 1 from public.clubs c where c.id = club_id and c.head_id = auth.uid())
  );

create policy "Students submit own applications" on public.applications for insert
  with check (auth.uid() = user_id);

create policy "Club heads and admins review applications" on public.applications for update
  using (
    public.is_admin()
    or exists (select 1 from public.clubs c where c.id = club_id and c.head_id = auth.uid())
  );

-- Events & Registrations Policies
create policy "Events publicly readable" on public.events for select using (true);
create policy "Club heads and admins manage events" on public.events for all
  using (
    public.is_admin()
    or exists (select 1 from public.clubs c where c.id = club_id and c.head_id = auth.uid())
  );

create policy "Registrations readable" on public.event_registrations for select using (auth.role() = 'authenticated');
create policy "Students register themselves" on public.event_registrations for insert with check (auth.uid() = user_id);
create policy "Students cancel own registration" on public.event_registrations for delete using (auth.uid() = user_id);

-- Announcements Policies
create policy "Announcements publicly readable" on public.announcements for select using (true);
create policy "Club heads and admins manage announcements" on public.announcements for all
  using (
    public.is_admin()
    or (club_id is not null and exists (select 1 from public.clubs c where c.id = club_id and c.head_id = auth.uid()))
  );

-- Attendance Policies
create policy "Club heads and admins manage attendance" on public.attendance_sessions for all
  using (
    public.is_admin()
    or exists (select 1 from public.clubs c where c.id = club_id and c.head_id = auth.uid())
  );

-- Notifications Policies
create policy "Users read and update own notifications" on public.notifications for select using (auth.uid() = user_id);
create policy "Users mark own notifications read" on public.notifications for update using (auth.uid() = user_id);

-- Contact Messages
create policy "Anyone can submit contact inquiry" on public.contact_messages for insert with check (true);
create policy "Admins view contact inquiries" on public.contact_messages for select using (public.is_admin());

-- Storage Bucket for Profile Pictures
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

create policy "Avatar images are publicly accessible"
  on storage.objects for select using (bucket_id = 'avatars');

create policy "Authenticated users can upload their own avatar"
  on storage.objects for insert
  with check (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Users can update their own avatar"
  on storage.objects for update
  using (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);
