# Notifications, rappels et voix

Sans cette configuration, l'app marche quand même : les rappels s'affichent quand l'app est ouverte, et la cloche
liste les nouveautés. Ce guide active les vraies notifications sur le téléphone, même app fermée.

## 1. La base

Dans Supabase > SQL Editor, lance `supabase/migrations/003_notifications_voix.sql`.
Elle crée les tables `nudges`, `voices`, `push_subs`, le stockage privé `voices` et les rappels toutes les 15 minutes.

Si Supabase refuse `pg_cron` ou `pg_net`, active-les dans Database > Extensions puis relance le fichier.

## 2. Les clés VAPID

Sur ton PC :

```
npx web-push generate-vapid-keys
```

Tu obtiens une clé publique et une clé privée. La publique va dans `js/config.js` (`vapidPublicKey`).
La privée ne va jamais dans le projet.

## 3. La fonction notify

```
npx supabase login
npx supabase link --project-ref TON_REF
npx supabase secrets set VAPID_PUBLIC_KEY=... VAPID_PRIVATE_KEY=... VAPID_SUBJECT=mailto:ton@mail.com NOTIFY_SECRET=un_mot_long_au_hasard
npx supabase functions deploy notify --no-verify-jwt
```

## 4. Relier la base à la fonction

Dans SQL Editor (remplace TON_REF et le secret, le même que `NOTIFY_SECRET`) :

```sql
insert into private.settings values
  ('notify_url', 'https://TON_REF.supabase.co/functions/v1/notify'),
  ('notify_secret', 'un_mot_long_au_hasard')
on conflict (key) do update set value = excluded.value;
```

## 5. Sur les téléphones

- Android : Réglages de l'app > Notifications > Activer.
- iPhone : il faut d'abord ouvrir le site dans Safari, Partager > Sur l'écran d'accueil, puis ouvrir Seninle depuis
  l'icône et activer les notifications dans les réglages.

## Ce qui envoie une notification

| Quoi                                                       | Qui est prévenu                                |
| ---------------------------------------------------------- | ---------------------------------------------- |
| Un coucou, un cœur, un çay, un "au travail"                | l'autre                                        |
| Un mot, une note, une question, une réponse                | l'autre                                        |
| Işınsu enregistre une phrase                               | Rayan                                          |
| Rayan s'enregistre pour être noté, et quand la note arrive | l'autre                                        |
| C'est ton tour dans un jeu                                 | celui qui doit jouer                           |
| L'heure du rappel et pas encore de leçon                   | Rayan, et Işınsu (pour lui envoyer un "Hadi!") |
