# Comment modifier le site

## Trois règles avant de commencer

1. Ne change que ce qui est **entre guillemets** `"..."`. Garde les virgules, les accolades `{ }` et les crochets `[ ]`.
2. N'écris pas de guillemet `"` à l'intérieur d'un texte : utilise plutôt « ces guillemets ».
3. Les noms de fichiers : sans espaces ni accents, et les majuscules comptent (`Photo.JPG` et `photo.jpg` sont deux fichiers différents). Sous Windows, affiche les extensions : Explorateur de fichiers, **Affichage**, **Afficher**, **Extensions de noms de fichiers**.

Pour modifier un fichier : sur ton ordinateur avec le **Bloc-notes**, ou directement sur GitHub une fois le site en ligne (ouvre le fichier, clique sur le crayon ✏️, puis **Commit changes**).

Une erreur ? **Ctrl+Z** annule. Si un bandeau orange « Erreur dans … » apparaît sur le site, une virgule ou un guillemet a disparu dans le fichier indiqué.

---

## 1. Changer le nom et le pseudo

Fichier : `site-config.js`, champs `name` et `username`.

```js
  name: "Prénom Nom",
  username: "Dewwwki",
```

`name` s'affiche en grand. `username` s'affiche dessous avec un `@` (écris-le sans le `@`). Si `name` reste à `YOUR_NAME`, le pseudo prend sa place.

## 2. Changer la photo de profil

1. Copie ta photo dans le dossier `assets/images/`, par exemple `moi.jpg`. Une image carrée d'environ 600 × 600 pixels et de moins de 300 Ko est idéale.
2. Dans `site-config.js`, champ `profileImage` :

```js
  profileImage: "assets/images/moi.jpg",
```

## 3. Changer le lien de la chaîne YouTube

Fichier : `site-config.js`, bloc `youtube`.

```js
    channelUrl: "https://www.youtube.com/@Dewwwki_x",
    channelName: "Dewwwki",
    channelLogo: "",
```

Pour afficher le logo de ta chaîne, mets l'image dans `assets/images/`, puis écris `channelLogo: "assets/images/logo.jpg",`.

## 4. Changer la playlist Spotify

Dans Spotify : **···** à côté de la playlist, **Partager**, **Copier le lien de la playlist**. La playlist doit être **publique** pour que les visiteurs la voient.

Fichier : `site-config.js`, bloc `spotify`.

```js
    playlistUrl: "https://open.spotify.com/playlist/59rX67Ukv3nOEzBtZJvLo7"
```

La musique ne démarre jamais toute seule : le visiteur appuie sur lecture.

## 5. Changer la vidéo à la une

### Façon simple : choisir la vidéo toi-même

Dans `site-config.js`, colle l'adresse de la vidéo (les liens `youtu.be`, `youtube.com/watch` et Shorts marchent). Le titre est facultatif.

```js
    featuredVideo: "https://youtu.be/XXXXXXXXXXX",
    featuredVideoTitle: { fr: "Titre de ma vidéo", en: "Title of my video" },
```

Remplace `XXXXXXXXXXX` par l'identifiant de ta vidéo (ou colle l'adresse entière).

### Façon automatique : ta meilleure vidéo, mise à jour chaque jour

Une fois par jour, GitHub demande à YouTube tes vidéos publiques et affiche celle qui a le meilleur score : **vues + 5 × mentions J'aime**. Le `5` se change dans `site-config.js` (`likeWeight`). Quand elle est active, elle remplace la vidéo choisie à la main.

C'est gratuit, et il faut une « clé API » Google (un mot de passe réservé à cette tâche). Les noms des menus Google peuvent changer un peu.

1. Va sur [console.cloud.google.com](https://console.cloud.google.com) avec ton compte Google et crée un projet.
2. **API et services**, **Bibliothèque**, cherche **YouTube Data API v3**, puis **Activer**.
3. **API et services**, **Identifiants**, **Créer des identifiants**, **Clé API**.
4. Ouvre la clé, **Restrictions relatives aux API**, **Restreindre la clé**, coche **YouTube Data API v3**, puis **Enregistrer**.
5. Sur GitHub, dans ton dépôt : **Settings**, **Secrets and variables**, **Actions**, **New repository secret**. Nom : `YOUTUBE_API_KEY`. Valeur : ta clé. Puis **Add secret**.
6. Onglet **Actions**, **YouTube featured video**, **Run workflow**. Ensuite, ça tourne tout seul chaque matin.

**N'écris jamais la clé dans un fichier du site** : tout le monde pourrait la lire.

GitHub met la tâche en pause après 60 jours sans activité sur le dépôt. Pour la relancer : onglet **Actions**, **Enable workflow**.

Pour revenir à la vidéo choisie à la main : onglet **Actions**, **YouTube featured video**, **···**, **Disable workflow**, puis remets dans `data/youtube.json` :

```json
{"updatedAt": null, "channel": null, "video": null}
```

## 6. Ajouter un projet d'ingénierie

1. Dans `assets/projects/`, copie le dossier `exemple-projet` et renomme la copie, par exemple `bras-robot`.
2. Ouvre `content/projects.js` et colle ce bloc **juste sous la ligne** `window.PROJECTS = [` :

```js
  {
    id: "bras-robot",
    status: "in-progress",
    date: "2026-12",
    category: { fr: "Robotique", en: "Robotics" },
    title: { fr: "Bras robotisé", en: "Robot arm" },
    summary: {
      fr: "Une ou deux phrases qui résument le projet.",
      en: "One or two sentences that sum up the project."
    },
    cover: "couverture.svg",
    coverAlt: { fr: "Description de l'image", en: "Description of the picture" },
    sections: [
      {
        title: { fr: "Objectif", en: "Goal" },
        text: { fr: ["Première phrase.", "Deuxième phrase."], en: ["First sentence.", "Second sentence."] }
      }
    ],
    gallery: [
      { file: "vue-cao.svg", caption: { fr: "Modèle CAO", en: "CAD model" } }
    ]
  },
```

3. Remplace les textes. `id` doit être **exactement** le nom du dossier.

Bon à savoir :

- `status` : `"idea"` (idée), `"in-progress"` (en cours), `"done"` (terminé) ou `""` (rien).
- `date` : année et mois, comme `"2026-12"`, ou `""`.
- Les filtres par catégorie apparaissent dès qu'il y a au moins deux catégories.
- Pour ajouter un chapitre, copie un bloc `{ title: ..., text: ... }` dans `sections`, avec une virgule entre les deux.
- Une ligne de texte qui commence par `- ` devient une puce de liste.

## 7. Ajouter des photos et des GIF

1. Copie les fichiers dans le dossier du projet, par exemple `assets/projects/bras-robot/`.
2. Dans `content/projects.js`, ajoute-les à la galerie (une virgule entre chaque ligne) :

```js
    gallery: [
      { file: "photo1.jpg", alt: { fr: "Le prototype sur la table", en: "The prototype on the table" }, caption: { fr: "Premier prototype", en: "First prototype" } },
      { file: "montage.gif", caption: { fr: "Montage", en: "Assembly" } }
    ]
```

Pour placer une image **dans un chapitre**, ajoute `media` après `text` (avec une virgule entre les deux) :

```js
      {
        title: { fr: "Conception", en: "Design" },
        text: { fr: ["Mon schéma de principe."], en: ["My block diagram."] },
        media: [
          { file: "schema.png", caption: { fr: "Schéma de principe", en: "Block diagram" } }
        ]
      }
```

`alt` décrit l'image aux personnes qui ne la voient pas.

Conseils : JPG pour les photos, PNG pour les captures d'écran, SVG pour les schémas. Vise 1600 pixels de large au maximum et moins de 500 Ko par image. Les GIF sont lourds : pour une longue animation, préfère une vidéo MP4.

## 8. Ajouter une vidéo

Deux possibilités, à mettre dans `gallery` (ou `media`) :

```js
      { file: "essai.mp4", poster: "essai.jpg", caption: { fr: "Premier essai", en: "First test" } },
      { youtube: "https://youtu.be/XXXXXXXXXXX", caption: { fr: "Démonstration", en: "Demo" } }
```

- Fichier : format MP4 (H.264), dans le dossier du projet, **25 Mo maximum** pour l'envoyer par le site de GitHub. `poster` (facultatif) est l'image affichée avant la lecture.
- YouTube : idéal pour les vidéos longues. Remplace `XXXXXXXXXXX` par ta vidéo.

## 9. Écrire les textes dans les deux langues

Tout texte qui ressemble à `{ fr: "...", en: "..." }` a une version française et une version anglaise. Rien n'est traduit automatiquement.

- **Ta phrase et ta présentation**, dans `site-config.js` :

```js
  tagline: {
    fr: "Ta phrase courte en français",
    en: "Your short sentence in English"
  },
  intro: {
    fr: "Deux ou trois phrases sur toi.",
    en: "Two or three sentences about you."
  },
```

- **Les projets** : les champs `fr` et `en` de `content/projects.js`. S'il manque une langue, l'autre s'affiche.
- **Les boutons et menus** : `content/translations.js`. Change seulement le texte à **droite** des deux-points, dans le bloc `fr` et dans le bloc `en`.

## 10. Supprimer ou remplacer du contenu

| Tu veux | Comment |
| --- | --- |
| remplacer une image | donne à la nouvelle le même nom que l'ancienne, ou change le nom écrit dans le fichier |
| cacher un projet sans le perdre | ajoute la ligne `hidden: true,` dans son bloc |
| supprimer un projet | efface son bloc de `{` jusqu'à `},` puis son dossier |
| supprimer l'exemple | pareil avec le bloc `id: "exemple-projet"` (après avoir ajouté le tien) |
| supprimer une photo | efface sa ligne dans `gallery` |

Liens en bas de page (dans `site-config.js`) :

```js
  links: [
    { label: { fr: "GitHub", en: "GitHub" }, url: "https://github.com/ton-pseudo" }
  ]
```

## 11. Mettre le site sur GitHub Pages

1. Ouvre ton dépôt `ton-pseudo.github.io` sur github.com.
2. **Add file**, puis **Upload files**.
3. Ouvre le dossier extrait du ZIP, sélectionne **tout** (Ctrl+A) et glisse le **contenu** dans la page, pas le dossier lui-même. `index.html` doit se retrouver à la racine du dépôt.
4. **Commit changes**.
5. Vérifie que le dossier `.github` et le fichier `.nojekyll` sont bien là (sur Mac, les fichiers cachés s'affichent avec Cmd+Maj+point). S'il manque `.github` : **Add file**, **Create new file**, écris comme nom `.github/workflows/update-youtube.yml`, colle le contenu de ce fichier, puis **Commit changes**. Il ne sert qu'à la vidéo automatique.
6. **Settings**, **Pages** : la source doit être **Deploy from a branch**, branche `main`, dossier `/ (root)`.
7. Attends une à deux minutes, ouvre `https://ton-pseudo.github.io` et recharge avec **Ctrl+F5**.

Pour les changements suivants, modifie directement le fichier sur GitHub (crayon ✏️) ou renvoie seulement les fichiers modifiés. Si tu renvoies tout le dossier alors que la vidéo automatique est active, relance la tâche (tâche 5, étape 6).

---

## Si quelque chose ne marche pas

| Problème | À vérifier |
| --- | --- |
| Bandeau orange « Erreur dans … » | une virgule ou un guillemet manque dans le fichier indiqué. Sur GitHub, **History** permet de retrouver la version d'avant |
| Une image n'apparaît pas | le nom exact (majuscules et extension) et le bon dossier |
| Le site en ligne ne change pas | attends deux minutes, **Ctrl+F5**, puis regarde l'onglet **Actions** |
| La vidéo ne joue pas sur ton ordinateur | normal, voir [COMMENCER-ICI.md](COMMENCER-ICI.md) |
| Le lecteur Spotify reste vide | playlist publique ? un bloqueur de publicités peut aussi le bloquer |
| La tâche YouTube est en rouge | ouvre-la et lis le message : clé refusée (refais l'étape 5) ou API non activée (étape 2) |
