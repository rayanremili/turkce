-- Seninle 003 : petits messages, voix enregistrées, notifications push et rappels.
-- À lancer dans Supabase > SQL Editor, après schema.sql et 002_jeux.sql.

-- Petits messages (coucou, je t'aime, un çay ?, au travail !)
create table if not exists public.nudges (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces (id) on delete cascade,
  author uuid not null default auth.uid(),
  kind text not null,
  t bigint not null default (extract(epoch from now()) * 1000)::bigint,
  created_at timestamptz not null default now()
);
alter table public.nudges enable row level security;
create policy "lire" on public.nudges for select using (is_member(space_id));
create policy "envoyer" on public.nudges for insert with check (is_member(space_id) and author = auth.uid());
create policy "effacer" on public.nudges for delete using (author = auth.uid());

-- Voix : kind = 'voice' (Işınsu enregistre une phrase) ou 'check' (Rayan s'enregistre pour être noté)
create table if not exists public.voices (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces (id) on delete cascade,
  author uuid not null default auth.uid(),
  kind text not null check (kind in ('voice', 'check')),
  key text not null,
  tr text not null,
  path text not null,
  dur real default 0,
  rating int default 0,
  comment text default '',
  rated_at bigint,
  t bigint not null default (extract(epoch from now()) * 1000)::bigint,
  created_at timestamptz not null default now()
);
alter table public.voices enable row level security;
create policy "lire" on public.voices for select using (is_member(space_id));
create policy "ajouter" on public.voices for insert with check (is_member(space_id) and author = auth.uid());
create policy "noter" on public.voices for update using (is_member(space_id));
create policy "effacer" on public.voices for delete using (author = auth.uid());

alter table public.nudges replica identity full;
alter table public.voices replica identity full;
alter publication supabase_realtime add table public.nudges, public.voices;

-- Stockage des enregistrements : un dossier par espace, privé
insert into storage.buckets (id, name, public) values ('voices', 'voices', false)
on conflict (id) do nothing;
create policy "voix lire" on storage.objects for select
  using (bucket_id = 'voices' and is_member(((storage.foldername(name))[1])::uuid));
create policy "voix ajouter" on storage.objects for insert
  with check (bucket_id = 'voices' and is_member(((storage.foldername(name))[1])::uuid));
create policy "voix effacer" on storage.objects for delete
  using (bucket_id = 'voices' and owner = auth.uid());

-- Abonnements push (un par téléphone)
create table if not exists public.push_subs (
  endpoint text primary key,
  user_id uuid not null default auth.uid(),
  space_id uuid not null references public.spaces (id) on delete cascade,
  role text not null,
  sub jsonb not null,
  rem_on boolean not null default false,
  rem_h int not null default 20,
  rem_m int not null default 0,
  tz text not null default 'Europe/Paris',
  last_sent date,
  updated_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;
create policy "mes abonnements" on public.push_subs for all
  using (user_id = auth.uid()) with check (user_id = auth.uid() and is_member(space_id));

-- Réglages privés pour appeler la fonction notify (jamais lisibles par l'app)
create schema if not exists private;
create table if not exists private.settings (key text primary key, value text not null);
revoke all on schema private from anon, authenticated;

create extension if not exists pg_net;
create extension if not exists pg_cron;

create or replace function private.call_notify(body jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare u text; s text;
begin
  select value into u from private.settings where key = 'notify_url';
  select value into s from private.settings where key = 'notify_secret';
  if u is null or s is null then return; end if;
  perform net.http_post(
    url := u,
    body := body,
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-seninle-secret', s)
  );
end $$;

create or replace function private.on_event() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform private.call_notify(jsonb_build_object(
    'type', 'event', 'table', tg_table_name, 'op', tg_op,
    'record', to_jsonb(new), 'old', case when tg_op = 'UPDATE' then to_jsonb(old) else null end
  ));
  return new;
end $$;

drop trigger if exists notify_words on public.words;
create trigger notify_words after insert on public.words for each row execute function private.on_event();
drop trigger if exists notify_notes on public.notes;
create trigger notify_notes after insert on public.notes for each row execute function private.on_event();
drop trigger if exists notify_asks on public.asks;
create trigger notify_asks after insert or update on public.asks for each row execute function private.on_event();
drop trigger if exists notify_nudges on public.nudges;
create trigger notify_nudges after insert on public.nudges for each row execute function private.on_event();
drop trigger if exists notify_voices on public.voices;
create trigger notify_voices after insert or update on public.voices for each row execute function private.on_event();
drop trigger if exists notify_games on public.games;
create trigger notify_games after update on public.games for each row execute function private.on_event();

-- Rappels : toutes les 15 minutes, la fonction regarde qui doit être rappelé
select cron.unschedule('seninle-rappels') where exists (select 1 from cron.job where jobname = 'seninle-rappels');
select cron.schedule('seninle-rappels', '*/15 * * * *', $$select private.call_notify('{"type":"cron"}'::jsonb)$$);
