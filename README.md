# Seninle

![Seninle](img/og.jpg)

Seninle ("avec toi" en turc) est une app web pour apprendre le turc à deux. Je l'ai faite pour apprendre avec ma copine qui est turque : les phrases viennent de ce qu'elle dit vraiment, pas d'un manuel.

<p>
  <img src="img/accueil.jpg" width="250" alt="Accueil">
  <img src="img/lecon.jpg" width="250" alt="Leçon">
  <img src="img/jeu.jpg" width="250" alt="Jeu à deux">
</p>

## Fonctionnalités

**Apprendre**
- Leçon du jour qui mélange écoute, dictée, phrases à reconstruire, traduction et conjugaison
- Révision espacée : chaque phrase revient le lendemain, puis à 3 jours, 1 semaine, 2 semaines, 1 mois
- Atelier des verbes : radical + temps + personne en couleur, avec l'harmonie vocalique (présent, passé, futur, formes négatives)
- Révision éclair avec des cartes à glisser
- Exercices sur le son ı (kır / kir, dış / diş)
- Mode "pas d'écoute" pour le métro
- Quêtes du jour, badges, niveaux, séries de jours et calendrier de pratique

**Comptes**
- Inscription avec code de confirmation à 6 chiffres reçu par e-mail
- Connexion, mot de passe oublié avec code, changement du mot de passe
- Indicateur de force du mot de passe, affichage du mot de passe, renvoi du code
- Interface en français ou en turc

**Voix**
- 7 personnages (Ayşe, Mehmet, Zeynep, Can, Elif, Emre et Nene) avec chacun sa voix, sa hauteur et son débit
- Ou une seule voix au choix parmi celles installées sur l'appareil

**À deux**
- Un espace pour la personne qui aide, en turc : elle ajoute des phrases, des mots et des expressions qui arrivent dans les leçons
- Questions "comment on dit... ?" et corrections de phrases
- Petits mots qui s'affichent sur l'accueil
- Playlist partagée avec liens YouTube ou Spotify
- 3 jeux en direct sur deux téléphones (ou sur un seul) :
  - **Dil XOX** : un morpion où il faut traduire une phrase pour poser sa marque
  - **Adam Asmaca** : le pendu avec des ballons et un clavier turc
  - **Anlat Bakalım** : un Taboo de 60 secondes avec 30 cartes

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

## Déployer

**GitHub Pages** : Settings > Pages, branche `main`, dossier `/ (root)`.

**Vercel** : importer le dépôt, aucun réglage à changer.

## Structure

```
index.html
css/style.css
js/config.js        configuration Supabase
js/app.js           toute l'app
sw.js               cache hors ligne
manifest.webmanifest
icons/              favicon et icônes de l'app
img/                captures et image de partage
supabase/           schéma SQL et migrations
docs/               réglages Supabase (comptes, e-mails)
```

## Stack

HTML, CSS et JavaScript sans framework, Supabase (auth, base Postgres, temps réel), Web Speech API pour la voix.

## Licence

MIT, voir [LICENSE](LICENSE).
