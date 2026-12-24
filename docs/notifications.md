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

## Plan B : l'app ntfy

Si le navigateur refuse les notifications (navigateur intégré à WhatsApp ou Instagram, iPhone sans installation,
autorisation bloquée), il y a une solution qui marche partout :

1. Lance `supabase/migrations/004_voix_hd_ntfy.sql`.
2. Chacun installe l'app gratuite **ntfy** (Android ou iPhone).
3. Dans Seninle : Réglages > Plan B : app ntfy > Utiliser > Activer ntfy. L'app crée un nom secret et le copie.
4. Dans ntfy : + > colle le nom > S'abonner.

Les coucous, les mots, les questions, les voix et les tours de jeu arrivent alors sur le téléphone, sans clé VAPID
et sans rien déployer. Les rappels quotidiens par ntfy passent par la fonction `notify` (étapes 3 et 4 ci-dessus).

Le nom est long et tiré au hasard : garde-le pour toi, toute personne qui le connaît peut lire ces notifications.
