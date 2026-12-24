# Seninle

![Seninle](img/og.jpg)

Seninle ("avec toi" en turc) est une app web pour apprendre le turc à deux. Je l'ai faite pour apprendre avec ma copine qui est turque : les phrases viennent de ce qu'elle dit vraiment, pas d'un manuel.

<p>
  <img src="img/accueil.jpg" width="250" alt="Accueil">
  <img src="img/lecon.jpg" width="250" alt="Leçon">
  <img src="img/jeu.jpg" width="250" alt="Jeu à deux">
</p>

## Fonctionnalités

**Cours**

- 14 cours écrits à la main, de l'alphabet au passé, au futur et aux phrases du cœur, avec des exemples à écouter
- Chaque cours se lit en pages à faire glisser, puis débloque un entraînement avec ses propres phrases
- Les suffixes sont mis en couleur (kitap → kitabım) pour voir la grammaire au lieu de l'apprendre par cœur
- Une expression turque par jour, avec le mot à mot et le vrai sens

**Apprendre**

- Leçon du jour qui mélange écoute, dictée, phrases à reconstruire, traduction et conjugaison
- Révision espacée : chaque phrase revient le lendemain, puis à 3 jours, 1 semaine, 2 semaines, 1 mois
- Atelier des verbes : radical + temps + personne en couleur, avec l'harmonie vocalique (présent, passé, futur, formes négatives)
- Révision éclair avec des cartes à glisser
- Exercices sur le son ı (kır / kir, dış / diş)
- Mode "pas d'écoute" pour le métro
- Quêtes du jour, badges, niveaux
- Séries de jours avec gels de série (gagnés aux paliers 3, 7, 14, 30 jours...), meilleure série, série à deux et calendrier du mois
- Rappel quotidien à l'heure choisie, notifications push sur le téléphone, ou par l'app ntfy si le navigateur refuse (voir [docs/notifications.md](docs/notifications.md))
- Parcours en 3 unités avec des coffres à ouvrir et des dessins d'Istanbul le long du chemin

**Comptes**

- Inscription avec code de confirmation à 6 chiffres reçu par e-mail
- Connexion, mot de passe oublié avec code, changement du mot de passe
- Indicateur de force du mot de passe, affichage du mot de passe, renvoi du code
- Interface en français ou en turc

**Voix**

- 7 personnages (Mira, Mert, Eylül, Yaman, Sude, Selim et Ender) avec chacun sa voix, sa hauteur et son débit
- Voix HD naturelles en option (Google Chirp 3 HD, gardées en cache), voir [docs/voix-hd.md](docs/voix-hd.md)
- Ou une seule voix au choix parmi celles installées sur l'appareil

**À deux**

- Un espace pour la personne qui aide, en turc : elle ajoute des phrases, des mots et des expressions qui arrivent dans les leçons
- Questions "comment on dit... ?" et corrections de phrases
- Petits mots qui s'affichent sur l'accueil
- Playlist partagée avec liens YouTube ou Spotify
- Petits messages en un geste : coucou, je t'aime, un çay virtuel, ou "au travail !" quand la leçon n'est pas faite
- Cloche des nouveautés avec tout ce que l'autre a fait
- **Sa voix** : Işınsu enregistre les phrases, et l'app les joue avec sa voix à la place de la voix de synthèse
- **Contrôle de prononciation** : Rayan s'enregistre pendant l'exercice "Répète", Işınsu écoute et note sur 3 étoiles avec un conseil
- 4 jeux en direct sur deux téléphones (ou sur un seul), avec réactions emoji en direct :
  - **Düello** : 10 questions chronométrées, plus on répond vite plus on marque, barres de score en direct
  - **Dil XOX** : un morpion où il faut traduire une phrase pour poser sa marque
  - **Adam Asmaca** : le pendu avec des ballons, un clavier turc et un indice payant
  - **Anlat Bakalım** : un Taboo de 60 secondes avec 30 cartes et 3 passes par manche

L'app s'installe sur le téléphone comme une vraie app (PWA) et marche hors ligne en mode solo.

## Lancer le projet

Pas de build, pas de dépendances. Il suffit de servir le dossier :

```bash
npx serve .
# ou
python3 -m http.server 8000
```

Sans configuration, l'app tourne en solo et garde la progression dans le navigateur.

## Mettre en place Supabase (pour jouer à deux)

1. Créer un projet sur [supabase.com](https://supabase.com)
2. Dans **SQL Editor**, coller le contenu de `supabase/schema.sql` et lancer
3. Récupérer l'URL du projet (**Settings > Data API**) et la clé `anon` (**Settings > API Keys > Legacy API Keys**)
4. Les coller dans `js/config.js`

```js
window.SENINLE = {
  supabaseUrl: "https://xxxx.supabase.co",
  supabaseKey: "eyJhbGciOi...",
};
```

La clé `anon` est publique, c'est normal qu'elle soit dans le code. La sécurité passe par les règles RLS du fichier SQL : chacun ne voit que son espace. Ne jamais mettre la clé `service_role` dans le projet.

Pour l'inscription avec code par e-mail et le mot de passe oublié, suis [docs/supabase-auth.md](docs/supabase-auth.md) (modèles d'e-mail, confirmation, SMTP, ou création des comptes par l'admin).

Ensuite :

- celui qui apprend crée son compte et choisit "J'apprends le turc", l'app donne un code à 6 caractères
- l'autre crée son compte, choisit "Je viens aider" et tape le code

Si la base a été créée avec une ancienne version du schéma, lancer `supabase/migrations/002_jeux.sql` pour ajouter les jeux.

Pour les messages, les voix et les notifications, lancer aussi `supabase/migrations/003_notifications_voix.sql` puis `004_voix_hd_ntfy.sql`, puis suivre [docs/notifications.md](docs/notifications.md).

## Déployer

**GitHub Pages** : Settings > Pages, branche `main`, dossier `/ (root)`.

**Vercel** : importer le dépôt, aucun réglage à changer.

## Structure

```
index.html
css/style.css
js/config.js        configuration Supabase et clé VAPID
js/courses.js       contenu des cours et expressions
js/app.js           cœur de l'app : leçons, révision, jeux, comptes
js/learn.js         lecteur de cours
js/home.js          pages d'accueil
js/streaks.js       séries, gels, paliers
js/notify.js        cloche, petits messages, rappels, push
js/voices.js        enregistrements et prononciation
js/duel.js          Düello et réactions dans les jeux
js/v2.js            parcours, voix HD, plan B ntfy, boutons
js/main.js          démarrage
sw.js               cache hors ligne
manifest.webmanifest
icons/              favicon et icônes de l'app
img/                captures et image de partage
supabase/           schéma SQL, migrations et fonction notify
docs/               réglages Supabase (comptes, e-mails, notifications)
```

## Stack

HTML, CSS et JavaScript sans framework, Supabase (auth, base Postgres, temps réel), Web Speech API pour la voix.

## Licence

MIT, voir [LICENSE](LICENSE).
