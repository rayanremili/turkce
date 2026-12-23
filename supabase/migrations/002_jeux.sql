-- Migration 002 : jeux à deux. Seulement si tu as lancé une ancienne version de schema.sql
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
