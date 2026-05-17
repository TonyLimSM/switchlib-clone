-- SwitchLib Clone — Supabase Schema
-- Run this in the Supabase SQL editor

-- Profiles (extends auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null,
  display_name text,
  avatar_url text,
  bio text,
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
create policy "Public profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

-- Games
create table public.games (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  cover_url text,
  publisher text,
  developer text,
  genre text[],
  release_na date,
  release_eu date,
  release_jp date,
  release_as date,
  is_limited boolean default false,
  is_upcoming boolean default false,
  description text,
  created_at timestamptz default now()
);
alter table public.games enable row level security;
create policy "Games are public" on public.games for select using (true);

-- Collections (owned games)
create table public.collection_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  game_id uuid references public.games(id) on delete cascade not null,
  added_at timestamptz default now(),
  notes text,
  unique(user_id, game_id)
);
alter table public.collection_entries enable row level security;
create policy "Users can view own collection" on public.collection_entries for select using (auth.uid() = user_id);
create policy "Public collections viewable" on public.collection_entries for select using (true);
create policy "Users can manage own collection" on public.collection_entries for all using (auth.uid() = user_id);

-- Wishlists
create table public.wishlist_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  game_id uuid references public.games(id) on delete cascade not null,
  added_at timestamptz default now(),
  unique(user_id, game_id)
);
alter table public.wishlist_entries enable row level security;
create policy "Users can manage wishlist" on public.wishlist_entries for all using (auth.uid() = user_id);
create policy "Public wishlists viewable" on public.wishlist_entries for select using (true);

-- Pre-orders
create table public.preorder_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  game_id uuid references public.games(id) on delete cascade not null,
  added_at timestamptz default now(),
  unique(user_id, game_id)
);
alter table public.preorder_entries enable row level security;
create policy "Users can manage preorders" on public.preorder_entries for all using (auth.uid() = user_id);
create policy "Public preorders viewable" on public.preorder_entries for select using (true);

-- Trigger: auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
