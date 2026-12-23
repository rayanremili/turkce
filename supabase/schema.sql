-- Seninle, schéma Supabase
-- À coller dans Supabase > SQL Editor > New query, puis Run. Une seule fois.

-- 1. Tables
create table public.spaces (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users on delete cascade,
  invite_code text not null unique default upper(substr(md5(random()::text), 1, 6)),
  created_at timestamptz not null default now()
);

create table public.members (
  space_id uuid not null references public.spaces on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  role text not null check (role in ('learner', 'partner')),
  name text,
  primary key (space_id, user_id)
);

create table public.progress (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  data jsonb not null,
  t bigint not null
);

create table public.stats (
  space_id uuid primary key references public.spaces on delete cascade,
  data jsonb not null,
  t bigint
);

create table public.words (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces on delete cascade,
  author uuid not null default auth.uid() references auth.users on delete cascade,
  kind text not null default 'phrase' check (kind in ('phrase', 'kelime', 'deyim')),
  tr text not null check (char_length(tr) <= 300),
  fr text default '' check (char_length(fr) <= 300),
  note text default '' check (char_length(note) <= 300),
  t bigint not null
);

create table public.songs (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces on delete cascade,
  author uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null check (char_length(title) <= 200),
  artist text default '',
  link text default '' check (link = '' or link like 'https://%'),
  note text default '',
  t bigint not null
);

create table public.notes (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces on delete cascade,
  author uuid not null default auth.uid() references auth.users on delete cascade,
  body text not null check (char_length(body) <= 600),
  t bigint not null
);

create table public.asks (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces on delete cascade,
  author uuid not null default auth.uid() references auth.users on delete cascade,
  type text not null check (type in ('how', 'fix')),
  q text not null check (char_length(q) <= 500),
  a text not null default '' check (char_length(a) <= 500),
  note text not null default '',
  answered_at bigint not null default 0,
  answered_by uuid,
  t bigint not null
);

-- 2. Qui fait partie de quel espace
create function public.is_member(s uuid) returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from members where space_id = s and user_id = auth.uid())
$$;

create function public.is_learner(s uuid) returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from members where space_id = s and user_id = auth.uid() and role = 'learner')
$$;

-- 3. Créer, rejoindre, retrouver son espace
create function public.create_space(p_name text) returns uuid
language plpgsql security definer set search_path = public as $$
declare s uuid;
begin
  select space_id into s from members where user_id = auth.uid() limit 1;
  if s is not null then return s; end if;
  insert into spaces (owner) values (auth.uid()) returning id into s;
  insert into members (space_id, user_id, role, name) values (s, auth.uid(), 'learner', left(p_name, 40));
  return s;
end $$;

create function public.join_space(p_code text, p_name text) returns uuid
language plpgsql security definer set search_path = public as $$
declare s uuid;
begin
  select id into s from spaces where invite_code = upper(trim(p_code));
  if s is null then raise exception 'code introuvable'; end if;
  insert into members (space_id, user_id, role, name) values (s, auth.uid(), 'partner', left(p_name, 40))
  on conflict (space_id, user_id) do nothing;
  return s;
end $$;

create function public.my_space() returns table (space_id uuid, role text, name text, invite_code text)
language sql security definer stable set search_path = public as $$
  select m.space_id, m.role, m.name, case when s.owner = auth.uid() then s.invite_code end
  from members m join spaces s on s.id = m.space_id
  where m.user_id = auth.uid() limit 1
$$;

-- 4. Sécurité : chacun ne voit que son espace
alter table public.spaces enable row level security;
alter table public.members enable row level security;
alter table public.progress enable row level security;
alter table public.stats enable row level security;
alter table public.words enable row level security;
alter table public.songs enable row level security;
alter table public.notes enable row level security;
alter table public.asks enable row level security;

create policy "voir son espace" on public.spaces for select using (is_member(id));
create policy "voir les membres" on public.members for select using (is_member(space_id));

create policy "sa progression" on public.progress for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "lire les stats" on public.stats for select using (is_member(space_id));
create policy "écrire les stats" on public.stats for insert with check (is_learner(space_id));
create policy "maj les stats" on public.stats for update using (is_learner(space_id));

-- mots, chansons, notes : tout le monde dans l'espace lit, chacun gère les siens
create policy "lire" on public.words for select using (is_member(space_id));
create policy "ajouter" on public.words for insert with check (is_member(space_id) and author = auth.uid());
create policy "modifier" on public.words for update using (author = auth.uid());
create policy "supprimer" on public.words for delete using (author = auth.uid());

create policy "lire" on public.songs for select using (is_member(space_id));
create policy "ajouter" on public.songs for insert with check (is_member(space_id) and author = auth.uid());
create policy "modifier" on public.songs for update using (author = auth.uid());
create policy "supprimer" on public.songs for delete using (author = auth.uid());

create policy "lire" on public.notes for select using (is_member(space_id));
create policy "ajouter" on public.notes for insert with check (is_member(space_id) and author = auth.uid());
create policy "supprimer" on public.notes for delete using (author = auth.uid());

-- questions : Rayan pose, Işınsu répond
create policy "lire" on public.asks for select using (is_member(space_id));
create policy "poser" on public.asks for insert with check (is_member(space_id) and author = auth.uid());
create policy "répondre" on public.asks for update using (is_member(space_id));
create policy "supprimer" on public.asks for delete using (author = auth.uid());

-- 5. Temps réel (les ajouts de l'autre arrivent sans recharger)
alter table public.words replica identity full;
alter table public.songs replica identity full;
alter table public.notes replica identity full;
alter table public.asks replica identity full;
alter table public.stats replica identity full;
alter publication supabase_realtime add table public.words, public.songs, public.notes, public.asks, public.stats;

-- 6. Jeux à deux (une partie en cours par espace)
create table public.games (
  space_id uuid primary key references public.spaces on delete cascade,
  state jsonb not null default '{}',
  t bigint
);
alter table public.games enable row level security;
create policy "lire" on public.games for select using (is_member(space_id));
create policy "créer" on public.games for insert with check (is_member(space_id));
create policy "jouer" on public.games for update using (is_member(space_id));

create function public.game_patch(p_space uuid, p_patch jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not is_member(p_space) then raise exception 'interdit'; end if;
  update games set state = state || p_patch, t = (extract(epoch from now()) * 1000)::bigint where space_id = p_space;
end $$;

alter table public.games replica identity full;
alter publication supabase_realtime add table public.games;
