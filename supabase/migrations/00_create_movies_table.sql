-- Create movies table
create table public.movies (
    id uuid default gen_random_uuid() primary key,
    title text not null,
    description text not null,
    video_url text not null,
    thumbnail_url text not null,
    genre text not null,
    release_year integer not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Set up Row Level Security (RLS)
alter table public.movies enable row level security;

-- Create policies (for now, allow all read and write since auth isn't fully set up yet)
-- WARNING: In production, restrict the INSERT/UPDATE/DELETE to authenticated admins only.
create policy "Enable read access for all users" on public.movies for select using (true);
create policy "Enable insert for all users" on public.movies for insert with check (true);
create policy "Enable update for all users" on public.movies for update using (true);
create policy "Enable delete for all users" on public.movies for delete using (true);
