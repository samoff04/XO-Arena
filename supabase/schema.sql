create table profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null,
  avatar_url text,
  wins integer default 0,
  losses integer default 0,
  draws integer default 0,
  elo integer default 1000,
  created_at timestamp with time zone default now()
);

create table games (
  id uuid default gen_random_uuid() primary key,
  player_x uuid references profiles(id),
  player_o uuid references profiles(id),
  winner uuid references profiles(id),
  is_draw boolean default false,
  moves jsonb,
  mode text,
  created_at timestamp with time zone default now()
);

alter table profiles enable row level security;
alter table games enable row level security;

create policy "profiles_select" on profiles for select using (true);
create policy "profiles_insert" on profiles for insert with check (auth.uid() = id);
create policy "profiles_update" on profiles for update using (auth.uid() = id);
create policy "games_select" on games for select using (true);
create policy "games_insert" on games for insert with check (true);

create view leaderboard as
  select p.id, p.username, p.avatar_url, p.wins, p.losses, p.draws, p.elo,
    rank() over (order by p.elo desc) as rank
  from profiles p order by p.elo desc limit 100;