# Modifier le portfolio — guide pas à pas

La plupart des changements personnels se font dans **`site-config.js`**. Les textes de l’interface se trouvent dans `translations/` et les changements visuels dans `styles.css`.

## 1. Changer le nom et l’identifiant

Ouvre `site-config.js` et modifie la section `identity` :

```js
identity: {
  name: "Ton prénom et ton nom",
  shortName: "Ton nom court",
  username: "@tonpseudo",
  // ...
}
```

- `name` apparaît dans la présentation et la carte de profil.
- `shortName` apparaît dans le logo et le pied de page.
- `username` est ton identifiant public. Tu peux laisser le texte vide pour ne pas l’afficher.

Conserve les guillemets, les virgules et les accolades.

## 2. Remplacer la photo de profil

1. Prépare une image carrée au format WebP, JPG ou PNG.
2. Copie-la dans `assets/images/`.
3. Indique son chemin exact dans `site-config.js` :

   ```js
   profileImage: "assets/images/ma-photo.webp",
   ```

4. Enregistre et recharge le site. Si le chemin est incorrect, l’illustration provisoire est utilisée.

Une image carrée optimisée d’environ 300 à 600 pixels de côté suffit pour l’affichage actuel.

## 3. Modifier la phrase d’accroche et l’introduction

Dans `site-config.js`, modifie les deux versions linguistiques :

```js
tagline: {
  fr: "Ma phrase en français.",
  en: "My English tagline."
},
introduction: {
  fr: "Une courte présentation en français.",
  en: "A short introduction in English."
},
```

Le sélecteur de langue affiche automatiquement le texte correspondant. N’insère pas de balises HTML dans ces champs.

## 4. Modifier les liens YouTube et Publications

La chaîne fournie est déjà configurée dans `site-config.js` :

```js
creative: {
  youtube: {
    channelId: "UC6NBEtcHueUF8bz3uI_DqhA",
    channelUrl: "https://www.youtube.com/channel/UC6NBEtcHueUF8bz3uI_DqhA",
    postsUrl: "https://www.youtube.com/channel/UC6NBEtcHueUF8bz3uI_DqhA/posts?pvf=CAI%253D",
    channelName: "",
    featuredVideoId: ""
  },
  // ...
}
```

- `channelId` est l’identifiant public utilisé par le script automatique. Ne le change que si tu changes de chaîne.
- `channelUrl` ouvre la chaîne.
- `postsUrl` ouvre l’onglet Publications.
- `channelName` est facultatif. Tu peux le laisser vide : le script automatique pourra récupérer le nom affiché après une exécution réussie.

Si tu remplaces la chaîne, modifie ensemble les trois champs relatifs à la chaîne.

## 5. Choisir manuellement une vidéo à la une

Si tu n’utilises pas le script automatique, colle l’identifiant de 11 caractères de la vidéo dans :

```js
featuredVideoId: "IDENTIFIANT_DE_LA_VIDEO"
```

Pour une adresse comme `https://www.youtube.com/watch?v=abcdefghijk`, l’identifiant est `abcdefghijk`. Ne colle pas l’adresse entière dans ce champ. Cet identifiant sert de secours : une vidéo récupérée automatiquement est prioritaire lorsque le fichier JSON en contient une.

## 6. Activer la sélection automatique de la vidéo

Le site contient :

- `scripts/update-featured-video.mjs` — interroge l’API officielle YouTube Data API ;
- `.github/workflows/update-featured-video.yml` — exécute le script chaque semaine ou à la demande ;
- `data/featured-video.json` — fichier public lu par la page.

Pour activer la fonction :

1. Ouvre la [Google Cloud Console](https://console.cloud.google.com/).
2. Crée ou sélectionne un projet et active **YouTube Data API v3**.
3. Crée une clé API et, si possible, limite-la à YouTube Data API v3.
4. Dans ton dépôt GitHub, ouvre **Settings → Secrets and variables → Actions**.
5. Choisis **New repository secret**.
6. Donne exactement le nom `YOUTUBE_API_KEY` et colle ta clé comme valeur.
7. Ouvre **Actions → Refresh featured YouTube video → Run workflow**.
8. Vérifie que l’exécution réussit et qu’un nouveau commit met à jour `data/featured-video.json`.

Le script parcourt la playlist des vidéos mises en ligne, récupère les statistiques publiques et sélectionne la vidéo qui a le plus de vues. Les mentions J’aime ne servent qu’à départager une égalité. Le workflow s’exécute une fois par semaine pour éviter d’interroger l’API à chaque visite du site.

**Sécurité :** ne colle jamais la clé API dans `site-config.js`, `app.js`, `data/featured-video.json`, le fichier du workflow, une capture d’écran ou un commit public. Si une clé est publiée par erreur, révoque-la dans Google Cloud et crée-en une nouvelle.

Sans ce secret, le script quitte sans modifier le fichier JSON. Le site reste utilisable avec un identifiant vidéo manuel ou avec l’emplacement de vidéo vide.

## 7. Modifier la playlist Spotify

Dans `site-config.js`, remplace l’adresse :

```js
spotify: {
  playlistUrl: "https://open.spotify.com/playlist/IDENTIFIANT_DE_LA_PLAYLIST"
}
```

Utilise une adresse normale de playlist Spotify. La page extrait son identifiant et construit le lecteur officiel. Il n’y a pas de lecture automatique : le visiteur garde le contrôle. Le lecteur doit garder au moins 280 pixels de largeur pour que son interface audio ne soit pas coupée.

## 8. Modifier les traductions de l’interface

Ouvre `translations/fr.js` ou `translations/en.js`. Les textes sont classés par page et par composant : `home`, `creative`, `engineering`, `project` et `footer`.

Exemple :

```js
home: {
  hero: {
    greeting: "Bonjour, je suis"
  }
}
```

Ne modifie que le texte entre guillemets. Conserve les noms des propriétés, les accolades et les virgules. Après une modification, recharge le site et vérifie les deux langues.

## 9. Ajouter des médias et de futurs projets

- Photo de profil : `assets/images/`.
- Médias de futurs projets : crée un dossier dédié, par exemple `assets/images/projects/nom-du-robot/`.
- Les GIF peuvent être stockés à côté des images du projet.
- Les vidéos volumineuses doivent généralement être intégrées depuis un service adapté plutôt qu’ajoutées directement au dépôt.

Le catalogue Ingénierie appartient à une étape ultérieure. Pour le moment, `engineering.projects` est seulement réservé dans `site-config.js` et `project.html` est un modèle provisoire. N’ajoute pas de lien vers un projet tant que ses données et sa page ne sont pas prêtes.

## 10. Modifier les couleurs et les effets

Dans `styles.css`, commence par les variables du bloc `:root` :

- `--bg` : fond général ;
- `--blue` / `--blue-strong` : accents bleus ;
- `--violet` / `--violet-strong` : accents violets ;
- `--ink` : texte principal ;
- `--muted` : texte secondaire ;
- `--radius-*` : rayons des coins.

Change une ou deux valeurs à la fois, puis vérifie le site sur ordinateur et mobile.

## 11. Dépannage courant

**Les nouveaux textes ne s’affichent pas.** Vérifie les guillemets, les virgules et les accolades, puis recharge complètement la page.

**La photo de profil n’apparaît pas.** Vérifie qu’elle se trouve dans `assets/images/` et que son chemin correspond exactement à `profileImage`.

**Le lien YouTube est masqué.** Vérifie que `channelUrl` est une adresse HTTPS complète sur le domaine `youtube.com`.

**La zone de vidéo mise en avant est vide.** Renseigne `featuredVideoId` manuellement ou configure le secret `YOUTUBE_API_KEY`, puis lance le workflow GitHub Actions. En cas d’échec, consulte les journaux de l’exécution.

**Le lecteur Spotify est vide.** Vérifie que `playlistUrl` est une adresse de playlist publique Spotify, que l’identifiant est correct et que le navigateur autorise les intégrations Spotify. Le lien direct reste disponible si le lecteur ne se charge pas.

**Le choix FR / EN n’est pas mémorisé.** Vérifie si le navigateur bloque le stockage local. Le changement de langue doit malgré tout fonctionner pendant la page ouverte.

**Les styles ou scripts manquent.** Garde `styles.css`, `app.js` et `site-config.js` à côté de `index.html` ; ne déplace pas les dossiers `assets/`, `data/` ou `translations/`.

**La console affiche une erreur.** Appuie sur `F12`, ouvre l’onglet Console et vérifie d’abord le fichier et la ligne indiqués.
