# Modifier le portfolio — guide pas à pas

Ce guide concerne la première version du site. La plupart des changements personnels se font dans `site-config.js` ou dans les fichiers du dossier `translations/`.

## 1. Changer le nom et l’identifiant

Ouvre `site-config.js` et modifie :

```js
identity: {
  name: "Ton prénom et ton nom",
  shortName: "Ton nom court",
  username: "@tonpseudo",
  // ...
}
```

- `name` apparaît dans la présentation.
- `shortName` apparaît dans le logo et le pied de page. Tu peux y mettre un prénom ou un nom court.
- `username` est ton identifiant public. Tu peux laisser une chaîne vide si tu ne veux pas l’afficher.

Garde les guillemets autour des textes. Une virgule sépare chaque propriété, sauf la dernière.

## 2. Remplacer la photo de profil

1. Prépare une image carrée, idéalement en WebP, JPG ou PNG.
2. Copie-la dans `assets/images/`.
3. Dans `site-config.js`, remplace le chemin :

   ```js
   profileImage: "assets/images/ma-photo.webp",
   ```

4. Respecte exactement le nom et les majuscules du fichier.

Si le chemin est incorrect, l’illustration provisoire est réaffichée. Évite les images énormes : une image carrée optimisée d’environ 300 à 600 pixels de côté suffit généralement pour cette présentation.

## 3. Modifier la phrase d’accroche et l’introduction

Toujours dans `site-config.js` :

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

Renseigne les deux langues. Le sélecteur FR / EN affiche automatiquement la bonne version.

## 4. Ajouter des liens YouTube et Spotify plus tard

La configuration est déjà réservée à l’étape 2 dans `site-config.js` :

```js
creative: {
  youtube: {
    channelUrl: "https://www.youtube.com/@tonchaine",
    channelName: "Nom de ta chaîne",
    featuredVideoId: "ID_DE_LA_VIDEO"
  },
  spotify: {
    playlistUrl: "https://open.spotify.com/playlist/ID_DE_LA_PLAYLIST"
  }
}
```

Ces champs préparent la future intégration ; **ils ne créent pas encore de lecteur dans cette première étape**. La sélection automatique de vidéo nécessitera un workflow GitHub Actions et une clé YouTube Data API conservée dans les secrets GitHub, jamais dans `app.js` ni dans `site-config.js`.

Le périmètre prévu est YouTube et Spotify. N’ajoute pas Twitch ou TikTok à cette configuration.

## 5. Modifier les textes de l’interface

Ouvre `translations/fr.js` ou `translations/en.js`. Les textes sont classés par page et par composant : `home`, `creative`, `engineering`, `project`, etc.

Exemple :

```js
home: {
  hero: {
    greeting: "Bonjour, je suis"
  }
}
```

Ne modifie que la valeur entre guillemets. Conserve les noms des propriétés, les accolades et les virgules : le JavaScript s’appuie sur ces clés pour retrouver les textes. Après une modification, recharge la page et teste les deux langues.

## 6. Ajouter des médias

- Images de profil : `assets/images/`.
- Pour les médias des futurs projets, crée un dossier dédié à chaque projet, par exemple `assets/images/projets/nom-du-projet/`.
- Les GIF peuvent être ajoutés comme des images ordinaires dans une future galerie.
- Les vidéos volumineuses doivent être intégrées depuis un service adapté plutôt que commitées directement dans le dépôt GitHub.

Cette structure de médias est une convention de préparation ; la galerie de projets sera construite à l’étape 3.

## 7. Modifier les couleurs et les effets

Dans `styles.css`, commence par le bloc `:root` tout en haut du fichier :

- `--bg` : fond général ;
- `--blue` et `--blue-strong` : accents bleus ;
- `--violet` et `--violet-strong` : accents violets ;
- `--ink` : texte principal ;
- `--muted` : texte secondaire.

Les espacements, rayons et ombres sont également définis par des variables. Change une variable à la fois, puis regarde le rendu sur ordinateur et sur mobile.

## 8. Comprendre les interactions

- Les cinq faders de la console sont dans `index.html`. Leurs valeurs initiales sont les attributs `value` des éléments `input`.
- Les engrenages sont dessinés en SVG dans `index.html`. `app.js` génère leur profil denté et gère la vitesse et la pause.
- Les animations de révélation et les effets lumineux des cartes sont gérés par `app.js` et `styles.css`.

Pour respecter l’accessibilité, ne supprime pas les labels des curseurs ni les styles `:focus-visible`. Les animations doivent continuer à respecter `prefers-reduced-motion`.

## 9. Ajouter un projet à l’étape 3

La configuration contient déjà `engineering.projects: []`, mais le catalogue n’est pas encore activé. À l’étape 3, chaque projet devra pouvoir recevoir un identifiant unique, un titre, une catégorie, un statut, un résumé, des textes détaillés et des chemins vers ses médias.

N’ajoute pas un lien vers un projet tant que sa page ou sa donnée n’existe pas : cela éviterait les liens cassés.

## 10. Dépannage courant

**La page n’utilise pas les nouveaux textes.** Vérifie les guillemets, les virgules et les accolades dans le fichier modifié. Recharge ensuite complètement la page.

**La photo de profil ne s’affiche pas.** Vérifie que le fichier est bien dans `assets/images/` et que le chemin correspond exactement à celui de `profileImage`.

**Le bouton FR / EN ne semble pas mémoriser le choix.** Vérifie que le navigateur n’interdit pas le stockage local. Le changement de langue doit malgré tout fonctionner pendant la page ouverte.

**Les styles ou les scripts semblent absents.** Vérifie que `styles.css` et `app.js` sont à côté de `index.html`, et que les dossiers `assets/` et `translations/` n’ont pas été déplacés.

**La police ne ressemble pas à la maquette.** Les polices Bricolage Grotesque et Instrument Sans sont chargées depuis Google Fonts. Sans accès à leur CDN, les polices système de remplacement sont utilisées.

**La console du navigateur affiche une erreur.** Ouvre les outils de développement (`F12`), regarde l’onglet Console et vérifie en priorité le nom du fichier et la ligne indiquée.
