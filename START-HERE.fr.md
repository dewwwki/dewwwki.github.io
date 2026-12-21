# Bienvenue — commencer ici

Ce dossier contient la première version structurée de ton portfolio personnel. Il est construit avec **HTML, CSS et JavaScript natifs** : aucun framework, aucune installation npm et aucun abonnement ne sont nécessaires.

## 1. Ouvrir le site

1. Décompresse l’archive complète.
2. Ouvre le dossier extrait. Le fichier `index.html` doit être directement visible à sa racine.
3. Pour une prévisualisation fiable, ouvre un terminal dans ce dossier et lance :

   ```bash
   python -m http.server 8000
   ```

4. Dans ton navigateur, ouvre `http://localhost:8000`.
5. Pour arrêter le serveur local, retourne dans le terminal et appuie sur `Ctrl + C`.

Tu peux également utiliser l’extension **Live Server** de Visual Studio Code. Le site étant statique, il fonctionne aussi sur GitHub Pages.

## 2. Où modifier les informations

Le fichier principal à personnaliser est **`site-config.js`**. C’est là que tu modifies ton nom, ton identifiant, ta photo et ton texte de présentation. Les versions française et anglaise de la présentation sont regroupées dans ce même fichier.

Les textes de l’interface sont dans :

- `translations/fr.js` — textes français ;
- `translations/en.js` — textes anglais.

Le style visuel se trouve dans `styles.css`. Le comportement des interactions se trouve dans `app.js`.

## 3. Organisation des fichiers

```text
portfolio/
├── index.html                 Accueil et deux cartes interactives
├── creative.html              Page d’attente de la section Créatif
├── engineering.html           Page d’attente de la section Ingénierie
├── project.html               Modèle de page projet pour l’étape 3
├── styles.css                 Identité visuelle, responsive et animations
├── app.js                     Langues, console de mixage et engrenages
├── site-config.js             Informations personnelles et configuration
├── translations/
│   ├── fr.js                  Traductions françaises
│   └── en.js                  Traductions anglaises
├── assets/
│   ├── favicon.svg            Icône du site
│   └── images/
│       └── profile-placeholder.svg
├── START-HERE.fr.md           Ce guide en français
├── START-HERE.en.md           Guide de démarrage en anglais
├── HOW-TO-EDIT.fr.md          Guide de modification en français
├── HOW-TO-EDIT.en.md          Guide de modification en anglais
└── README.md                  Vue d’ensemble du projet
```

**Ne renomme pas les fichiers ou les dossiers** sans mettre à jour les chemins qui les utilisent dans les fichiers HTML ou JavaScript.

## 4. Les fonctionnalités déjà présentes

- Site en français et en anglais, avec détection initiale de la langue du navigateur.
- Sélecteur FR / EN qui mémorise le choix sur le même navigateur.
- Présentation personnelle configurable et image de profil remplaçable.
- Deux panneaux en verre bleu/violet avec leurs propres illustrations interactives.
- Console de mixage à cinq canaux : chaque curseur est utilisable à la souris, au toucher et au clavier.
- Trois engrenages en prise : les roues voisines tournent dans des sens opposés ; le curseur règle la vitesse et le bouton permet la pause.
- Pages Créatif et Ingénierie accessibles, cohérentes visuellement et indiquant explicitement les prochaines étapes.
- Mise en page responsive, styles de focus clavier et prise en compte de `prefers-reduced-motion`.

## 5. Ce qui reste pour les prochaines étapes

Le développement est volontairement progressif :

- **Étape 2 — Créatif :** chaîne YouTube, vidéo mise en avant, sélection automatique facultative via l’API officielle YouTube et lecteur de playlist Spotify.
- **Étape 3 — Ingénierie :** catalogue de projets filtrable, données de projet, pages d’étude réutilisables et galeries de médias.
- **Étape 4 — Finition :** audit complet de compatibilité, d’accessibilité, de performance et tests visuels sur les différentes tailles d’écran.

Les pages Créatif et Ingénierie ne prétendent donc pas déjà proposer ces fonctions : elles servent de destinations fonctionnelles et annoncent clairement ce qui viendra ensuite.

## 6. Publier sur GitHub Pages

1. Crée ou ouvre le dépôt GitHub qui hébergera le site. Pour une adresse `https://TON-PSEUDO.github.io`, le dépôt doit normalement s’appeler `TON-PSEUDO.github.io`.
2. Copie **le contenu** de ce dossier dans la racine du dépôt. Ne place pas le site dans un sous-dossier supplémentaire.
3. Vérifie que `index.html` est directement à la racine du dépôt.
4. Envoie les fichiers avec GitHub Desktop ou avec les commandes suivantes :

   ```bash
   git add .
   git commit -m "Build personal portfolio foundation"
   git push
   ```

5. Dans GitHub, ouvre **Settings → Pages** et vérifie que la bonne branche et le dossier `/ (root)` sont sélectionnés.
6. Une fois le déploiement terminé, ouvre l’adresse GitHub Pages de ton dépôt.

Le site ne nécessite ni serveur payant ni base de données. Les polices Google Fonts sont une amélioration facultative chargée depuis leur CDN ; si le réseau est indisponible, les polices système de remplacement restent utilisées.

## 7. Avant de partager le lien

- Remplace `YOUR NAME` et `@YOUR_USERNAME`.
- Ajoute une vraie photo ou conserve l’illustration provisoire si tu ne souhaites pas encore en afficher.
- Relis les deux versions de ton introduction dans `site-config.js`.
- Parcours le site en français **et** en anglais.
- Vérifie les versions mobile et ordinateur.
- N’ajoute pas de clé API secrète dans un fichier JavaScript public.
