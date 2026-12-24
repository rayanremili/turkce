# Voix HD

Par défaut, l'app utilise les voix installées sur le téléphone. Avec les voix HD, Mira, Mert, Eylül, Yaman, Sude,
Selim et Ender parlent avec des voix turques de synthèse très naturelles (Google, voix "Chirp 3 HD").
Chaque phrase est générée une seule fois puis gardée dans Supabase : la deuxième écoute est instantanée et ne coûte
plus rien.

## 1. La clé Google

1. Va sur [console.cloud.google.com](https://console.cloud.google.com) et crée un projet "Seninle".
2. Active la facturation (Google demande une carte, mais un quota gratuit est offert chaque mois ;
   pour deux personnes qui apprennent, on reste en général dedans).
3. APIs et services > Bibliothèque > **Cloud Text-to-Speech API** > Activer.
4. APIs et services > Identifiants > Créer des identifiants > **Clé API**.
5. Clique sur la clé > Restrictions d'API > ne garde que **Cloud Text-to-Speech API**. Enregistre.

Cette clé ne va jamais dans le projet ni dans `config.js`.

## 2. La fonction tts

```
npx supabase login
npx supabase link --project-ref TON_REF
npx supabase secrets set GOOGLE_TTS_KEY=ta_cle_google
npx supabase functions deploy tts
```

Puis lance `supabase/migrations/004_voix_hd_ntfy.sql` dans SQL Editor (si ce n'est pas déjà fait).

## 3. Allumer

Dans `js/config.js` :

```js
hdVoices: true,
```

Chacun peut ensuite couper les voix HD dans Réglages. Si le réseau ou la fonction ne répond pas,
l'app reprend automatiquement les voix du téléphone.

## Qui parle avec quelle voix

| Personnage | Voix Google            |
| ---------- | ---------------------- |
| Mira       | tr-TR-Chirp3-HD-Aoede  |
| Mert       | tr-TR-Chirp3-HD-Puck   |
| Eylül      | tr-TR-Chirp3-HD-Kore   |
| Yaman      | tr-TR-Chirp3-HD-Fenrir |
| Sude       | tr-TR-Chirp3-HD-Leda   |
| Selim      | tr-TR-Chirp3-HD-Charon |
| Ender      | tr-TR-Chirp3-HD-Gacrux |

Ce sont des voix de synthèse, pas celles des acteurs. Pour une vraie voix humaine, il y a celle d'Işınsu :
elle enregistre les phrases dans l'onglet "Sesler" et l'app les joue à la place.
