# Réglages Supabase pour les comptes

L'app gère l'inscription avec un code reçu par e-mail, la connexion et le mot de passe oublié. Il faut régler 4 choses dans Supabase.

## 1. Activer la confirmation par e-mail

**Authentication > Sign In / Providers > Email**

- `Enable Email provider` : activé
- `Confirm email` : activé
- `Email OTP Length` : 6 (l'app accepte de 6 à 10 chiffres)

## 2. Mettre le code dans les e-mails

Par défaut, Supabase envoie un lien. L'app attend un code, donc il faut ajouter `{{ .Token }}` dans deux modèles.

**Authentication > Emails > Templates**

### Confirm signup

Sujet : `Ton code Seninle`

```html
<h2>Bienvenue sur Seninle</h2>
<p>Voici ton code pour confirmer ton adresse :</p>
<p style="font-size:32px;font-weight:bold;letter-spacing:6px">{{ .Token }}</p>
<p>Il est valable une heure. Si tu n'as pas créé de compte, ignore ce message.</p>
<p>Hoş geldin! Doğrulama kodun yukarıda.</p>
```

### Reset password

Sujet : `Changer ton mot de passe Seninle`

```html
<h2>Mot de passe oublié</h2>
<p>Voici ton code pour choisir un nouveau mot de passe :</p>
<p style="font-size:32px;font-weight:bold;letter-spacing:6px">{{ .Token }}</p>
<p>Si tu n'as rien demandé, ignore ce message, ton mot de passe ne change pas.</p>
<p>Yeni şifre kodun yukarıda.</p>
```

## 3. Adresse du site

**Authentication > URL Configuration**

- `Site URL` : l'adresse de l'app en ligne, par exemple `https://rayanremili.github.io/seninle/`

## 4. Envoi des e-mails

Le service d'e-mail intégré à Supabase est fait pour tester : il envoie peu de messages par heure. Pour un vrai usage, branche ton propre SMTP (Resend, Brevo, Gmail...) dans **Authentication > Emails > SMTP Settings**.

## Variante : c'est l'admin qui crée les comptes

Si tu préfères créer les comptes toi-même :

1. **Authentication > Users > Add user > Create new user**, mets l'e-mail et un mot de passe, coche `Auto Confirm User`
2. Désactive les inscriptions : **Authentication > Sign In / Providers**, décoche `Allow new users to sign up`

La personne se connecte avec ces identifiants, puis peut changer son mot de passe dans les réglages de l'app. Si quelqu'un essaie de s'inscrire, l'app affiche que les inscriptions sont fermées.

## Erreur "Invalid path specified in request URL"

L'URL dans `js/config.js` n'est pas la bonne. Il faut l'URL du projet, du type `https://xxxx.supabase.co`, pas l'adresse du tableau de bord ni une URL qui finit par `/rest/v1`. L'app corrige ces cas toute seule maintenant, et affiche un message si l'URL ou la clé ne vont pas.
