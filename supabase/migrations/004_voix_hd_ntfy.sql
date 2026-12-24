-- Seninle 004 : voix HD gardées en cache, notifications par l'app ntfy.
-- À lancer dans Supabase > SQL Editor, après 003.

-- Fichiers audio des voix HD : lisibles par tous (ce ne sont que des phrases du cours),
-- écrits uniquement par la fonction tts.
insert into storage.buckets (id, name, public) values ('tts', 'tts', true)
on conflict (id) do update set public = true;

-- Un nom ntfy par personne et par espace
create table if not exists public.ntfy (
  space_id uuid not null references public.spaces (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  role text not null,
  topic text not null,
  rem_on boolean not null default false,
  rem_h int not null default 20,
  rem_m int not null default 0,
  tz text not null default 'Europe/Paris',
  last_sent date,
  primary key (space_id, user_id)
);
alter table public.ntfy enable row level security;
create policy "lire" on public.ntfy for select using (is_member(space_id));
create policy "le mien" on public.ntfy for insert with check (user_id = auth.uid() and is_member(space_id));
create policy "modifier le mien" on public.ntfy for update using (user_id = auth.uid());
create policy "effacer le mien" on public.ntfy for delete using (user_id = auth.uid());
