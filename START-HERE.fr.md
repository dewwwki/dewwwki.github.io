# Bienvenue — commencer ici

Ce dossier contient les deux premières étapes de ton portfolio personnel. Il est construit avec **HTML, CSS et JavaScript natifs**. Aucun framework, aucune installation npm ni aucun hébergement payant ne sont nécessaires.

## 1. Ouvrir le site

1. Décompresse l’archive ZIP complète.
2. Ouvre le dossier extrait. Le fichier `index.html` doit être directement visible à sa racine.
3. Pour une prévisualisation fiable, ouvre un terminal dans ce dossier et lance :

   ```bash
   python -m http.server 8000
   ```

4. Dans ton navigateur, ouvre `http://localhost:8000`.
5. Pour arrêter le serveur, retourne dans le terminal et appuie sur `Ctrl + C`.

Un serveur local est conseillé, car les informations de la vidéo mise en avant sont chargées depuis un fichier JSON.

## 2. Où modifier les informations

Le fichier principal à personnaliser est **`site-config.js`**. Tu peux y modifier ton nom, ton identifiant, ta photo, ton texte de présentation, tes liens YouTube et l’URL de ta playlist Spotify.

Les traductions de l’interface se trouvent dans :

- `translations/fr.js` — textes français ;
- `translations/en.js` — textes anglais.

Le style visuel se trouve dans `styles.css`. Le comportement des interactions se trouve dans `app.js`.

## 3. Organisation des fichiers

```text
portfolio/
├── index.html
├── creative.html
├── engineering.html
├── project.html
├── styles.css
├── app.js
├── site-config.js
├── translations/
│   ├── fr.js
│   └── en.js
├── data/
│   └── featured-video.json
├── scripts/
│   └── update-featured-video.mjs
├── .github/workflows/
│   └── update-featured-video.yml
├── assets/
│   ├── favicon.svg
│   └── images/profile-placeholder.svg
├── START-HERE.fr.md
├── START-HERE.en.md
├── HOW-TO-EDIT.fr.md
├── HOW-TO-EDIT.en.md
├── QA-REPORT.md
└── README.md
```

**Ne renomme pas les fichiers ou les dossiers** sans mettre à jour tous les chemins qui les utilisent dans le HTML ou le JavaScript.

## 4. Fonctionnalités incluses

- Interface française et anglaise, détection de la langue du navigateur et mémorisation du choix FR / EN.
- Présentation personnelle configurable et photo remplaçable.
- Deux panneaux en verre bleu/violet sur la page d’accueil.
- Console de mixage à cinq canaux et trois engrenages en prise.
- Navigation responsive et pages accessibles Créatif / Ingénierie.
- Page Créatif avec les liens vers ta chaîne YouTube et ses publications.
- Zone de vidéo mise en avant, avec sélection automatique facultative ou identifiant manuel de secours.
- Lecteur officiel de playlist Spotify. Le visiteur choisit quand la lecture commence ; le site ne lance pas la musique automatiquement.

## 5. Activer la sélection automatique d’une vidéo YouTube (facultatif)

Le site fonctionne sans cette option. Pour mettre automatiquement en avant ta vidéo publique qui possède le plus de vues :

1. Ouvre la [Google Cloud Console](https://console.cloud.google.com/).
2. Crée ou sélectionne un projet et active **YouTube Data API v3**.
3. Crée une clé API. Restreins-la à YouTube Data API v3 lorsque les restrictions proposées dans ton projet Google Cloud le permettent.
4. Ouvre le dépôt GitHub de ton site.
5. Va dans **Settings → Secrets and variables → Actions**.
6. Clique sur **New repository secret**.
7. Donne exactement le nom `YOUTUBE_API_KEY` et colle la clé comme valeur.
8. Ouvre l’onglet **Actions** et lance **Refresh featured YouTube video** avec **Run workflow** pour tester.

Le workflow s’exécute également une fois par semaine. Il parcourt la playlist des vidéos mises en ligne sur la chaîne à l’aide de l’API officielle, sélectionne la vidéo qui a le plus de vues publiques (les mentions J’aime départagent une égalité), met à jour `data/featured-video.json` et enregistre ce fichier dans le dépôt. La clé reste dans les secrets GitHub : elle n’est jamais publiée dans les fichiers du site.

Sans ce secret, le workflow ignore la mise à jour sans supprimer les données existantes. Tu peux toujours définir un identifiant vidéo manuel dans `site-config.js`, ou laisser la zone vide jusqu’à ce que tu choisisses une vidéo.

## 6. Publier avec GitHub Pages

1. Crée ou ouvre le dépôt GitHub qui hébergera le site. Pour une adresse comme `https://TON-PSEUDO.github.io`, le dépôt s’appelle généralement `TON-PSEUDO.github.io`.
2. Copie **le contenu** de ce dossier dans la racine du dépôt. Ne place pas le site dans un sous-dossier supplémentaire.
3. Vérifie que `index.html` est directement à la racine du dépôt.
4. Envoie les fichiers avec GitHub Desktop ou avec les commandes suivantes :

   ```bash
   git add .
   git commit -m "Build personal portfolio stage 2"
   git push
   ```

5. Dans GitHub, ouvre **Settings → Pages** et vérifie que la bonne branche et le dossier `/ (root)` sont sélectionnés.
6. Après le déploiement, ouvre l’adresse GitHub Pages de ton dépôt.

## 7. Prochaines étapes prévues

- **Étape 3 — Ingénierie :** catalogue de projets filtrable, données de projet, pages d’étude réutilisables et galeries de médias.
- **Étape 4 — Finition :** compatibilité des navigateurs, accessibilité, performances et vérification visuelle aux tailles d’écran demandées.

## 8. Avant de partager le site

- Remplace `YOUR NAME` et `@YOUR_USERNAME` dans `site-config.js`.
- Ajoute une vraie photo ou conserve l’illustration provisoire.
- Relis les deux versions de ton introduction.
- Teste le site en français et en anglais.
- Vérifie les versions mobile et ordinateur.
- Ne place jamais une clé API secrète dans le JavaScript public et ne l’ajoute pas au dépôt.
