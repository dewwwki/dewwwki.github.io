/* ==========================================================================
   TRANSLATIONS.JS  -  every sentence of the website, in French and in English
   (FR) Toutes les phrases du site, en français et en anglais.

   HOW TO EDIT / COMMENT MODIFIER
   - Each line looks like   "key": "The text shown on the page",
     Chaque ligne ressemble à   "clé": "Le texte affiché sur la page",
   - Change only the text on the RIGHT of the colon, between the quotes.
     Ne change que le texte à DROITE des deux-points, entre les guillemets.
   - Never change the key on the left: the pages look the text up by that key.
     Ne change jamais la clé à gauche : les pages cherchent le texte avec cette clé.
   - {name} and {year} are filled in automatically. Keep them as they are.
     {name} et {year} sont remplis automatiquement. Garde-les tels quels.
   - To write a quote mark inside a sentence, put a backslash before it:  \"
     Pour écrire un guillemet dans une phrase, mets une barre oblique inverse devant :  \"
   - Keep the same keys in "fr" and in "en".
     Garde les mêmes clés dans "fr" et dans "en".
   - Your name, tagline and introduction are NOT here: they are in site-config.js.
     Ton nom, ta phrase d'accroche et ta présentation ne sont PAS ici : ils sont dans site-config.js.
   ========================================================================== */

window.SITE_TRANSLATIONS = {

  /* ------------------------------------------------------------------ Français */
  fr: {
    /* Navigation et commun / Navigation and shared */
    "skip": "Aller au contenu",
    "nav.label": "Navigation principale",
    "nav.home": "Accueil",
    "nav.creative": "Créatif",
    "nav.engineering": "Ingénierie",
    "lang.label": "Langue",
    "brand.home": "Retour à l’accueil",
    "link.newTab": "(nouvel onglet)",
    "motion.pause": "Mettre les animations en pause",
    "motion.resume": "Activer les animations",
    "footer.rights": "© {year} {name}",
    "footer.links": "Mes liens",

    /* Titres des onglets et moteurs de recherche / Tab titles and search results */
    "meta.home.title": "Portfolio de {name}",
    "meta.home.description": "Portfolio de {name} : créations et projets d’ingénierie.",
    "meta.creative.title": "Créatif, portfolio de {name}",
    "meta.creative.description": "Vidéos YouTube et playlist Spotify de {name}.",
    "meta.engineering.title": "Ingénierie, portfolio de {name}",
    "meta.engineering.description": "Projets d’ingénierie de {name} : CAO, conception et code.",
    "meta.project.title": "{title}, portfolio de {name}",
    "meta.notfound.title": "Page introuvable, portfolio de {name}",
    "meta.notfound.description": "Cette page n’existe pas.",

    /* Accueil / Home */
    "home.defaultTagline": "Vidéos, musique et projets d’ingénierie",
    "home.defaultIntro": "Bienvenue. D’un côté les vidéos et la musique, de l’autre les projets d’ingénierie : CAO, conception et code.",
    "home.avatarAlt": "Photo de profil de {name}",
    "home.creative.title": "Créatif",
    "home.creative.text": "La chaîne YouTube et la playlist Spotify.",
    "home.creative.cta": "Voir le côté créatif",
    "home.creative.figure": "Illustration interactive : une console de mixage à cinq voies dont les curseurs suivent le pointeur.",
    "home.engineering.title": "Ingénierie",
    "home.engineering.text": "Projets de CAO, de conception et de code.",
    "home.engineering.cta": "Voir les projets",
    "home.engineering.figure": "Illustration interactive : trois engrenages emboîtés sur une plaque, que le pointeur fait tourner.",

    /* Page Créatif / Creative page */
    "creative.title": "Créatif",
    "creative.lede": "Des vidéos à regarder et une playlist à écouter, tranquillement.",
    "creative.featured": "Vidéo à la une",
    "creative.playlist": "La playlist",
    "creative.openChannel": "Ouvrir la chaîne YouTube",
    "creative.subscribers.one": "{n} abonné",
    "creative.subscribers.other": "{n} abonnés",
    "creative.views.one": "{n} vue",
    "creative.views.other": "{n} vues",
    "creative.likes.one": "{n} mention J’aime",
    "creative.likes.other": "{n} mentions J’aime",
    "creative.video.play": "Lire la vidéo : {title}",
    "creative.video.watch": "Regarder sur YouTube",
    "creative.video.fallbackTitle": "Vidéo choisie",
    "creative.noVideo.title": "La vidéo à la une arrive bientôt",
    "creative.noVideo.text": "En attendant, toutes les vidéos sont sur la chaîne.",
    "creative.music.title": "Lecteur de la playlist Spotify",
    "creative.music.loading": "Chargement du lecteur Spotify…",
    "creative.music.open": "Ouvrir dans Spotify",
    "creative.noPlaylist.title": "La playlist arrive bientôt",
    "creative.noPlaylist.text": "Aucune playlist n’est encore choisie.",

    /* Ingénierie / Engineering */
    "engineering.title": "Ingénierie",
    "engineering.lede": "Des projets de CAO, de conception et de code, documentés étape par étape.",
    "engineering.projects": "Projets",
    "engineering.filterLabel": "Filtrer les projets par catégorie",
    "engineering.all": "Tous",
    "engineering.empty.title": "Aucun projet publié pour l’instant",
    "engineering.empty.text": "Les premiers projets arrivent bientôt.",

    /* Pages projet / Project pages */
    "project.open": "Voir le projet",
    "project.back": "Tous les projets",
    "project.example": "Exemple",
    "project.status.idea": "Idée",
    "project.status.in-progress": "En cours",
    "project.status.done": "Terminé",
    "project.coverAlt": "Image du projet {title}",
    "project.gallery": "Images et vidéos",
    "project.enlarge": "Agrandir",
    "project.gif.pause": "Mettre en pause",
    "project.gif.play": "Lire l’animation",
    "project.video.download": "Télécharger la vidéo",
    "project.others": "Autres projets",
    "project.previous": "Projet précédent",
    "project.next": "Projet suivant",
    "project.missing.title": "Projet introuvable",
    "project.missing.text": "Ce projet n’existe pas, ou il a été masqué.",

    /* Visionneuse d'images / Picture viewer */
    "viewer.title": "Image en grand",
    "viewer.previous": "Image précédente",
    "viewer.next": "Image suivante",
    "viewer.close": "Fermer",

    /* Page introuvable / Not found */
    "notfound.title": "Page introuvable",
    "notfound.text": "L’adresse est peut-être mal écrite, ou la page a été déplacée.",
    "notfound.back": "Retour à l’accueil"
  },

  /* ------------------------------------------------------------------- English */
  en: {
    /* Navigation et commun / Navigation and shared */
    "skip": "Skip to content",
    "nav.label": "Main navigation",
    "nav.home": "Home",
    "nav.creative": "Creative",
    "nav.engineering": "Engineering",
    "lang.label": "Language",
    "brand.home": "Back to home",
    "link.newTab": "(new tab)",
    "motion.pause": "Pause animations",
    "motion.resume": "Turn animations on",
    "footer.rights": "© {year} {name}",
    "footer.links": "My links",

    /* Titres des onglets et moteurs de recherche / Tab titles and search results */
    "meta.home.title": "{name}’s portfolio",
    "meta.home.description": "{name}’s portfolio: creative work and engineering projects.",
    "meta.creative.title": "Creative, {name}’s portfolio",
    "meta.creative.description": "{name}’s YouTube videos and Spotify playlist.",
    "meta.engineering.title": "Engineering, {name}’s portfolio",
    "meta.engineering.description": "{name}’s engineering projects: CAD, design and code.",
    "meta.project.title": "{title}, {name}’s portfolio",
    "meta.notfound.title": "Page not found, {name}’s portfolio",
    "meta.notfound.description": "This page does not exist.",

    /* Accueil / Home */
    "home.defaultTagline": "Videos, music and engineering projects",
    "home.defaultIntro": "Welcome. Videos and music on one side, engineering projects on the other: CAD, design and code.",
    "home.avatarAlt": "Profile picture of {name}",
    "home.creative.title": "Creative",
    "home.creative.text": "The YouTube channel and the Spotify playlist.",
    "home.creative.cta": "See the creative side",
    "home.creative.figure": "Interactive illustration: a five-channel mixing console whose faders follow the pointer.",
    "home.engineering.title": "Engineering",
    "home.engineering.text": "CAD, design and code projects.",
    "home.engineering.cta": "See the projects",
    "home.engineering.figure": "Interactive illustration: three meshed gears on a plate, turned by the pointer.",

    /* Page Créatif / Creative page */
    "creative.title": "Creative",
    "creative.lede": "Videos to watch and a playlist to listen to, at your own pace.",
    "creative.featured": "Featured video",
    "creative.playlist": "The playlist",
    "creative.openChannel": "Open the YouTube channel",
    "creative.subscribers.one": "{n} subscriber",
    "creative.subscribers.other": "{n} subscribers",
    "creative.views.one": "{n} view",
    "creative.views.other": "{n} views",
    "creative.likes.one": "{n} like",
    "creative.likes.other": "{n} likes",
    "creative.video.play": "Play the video: {title}",
    "creative.video.watch": "Watch on YouTube",
    "creative.video.fallbackTitle": "Selected video",
    "creative.noVideo.title": "The featured video is coming soon",
    "creative.noVideo.text": "Meanwhile, every video is on the channel.",
    "creative.music.title": "Spotify playlist player",
    "creative.music.loading": "Loading the Spotify player…",
    "creative.music.open": "Open in Spotify",
    "creative.noPlaylist.title": "The playlist is coming soon",
    "creative.noPlaylist.text": "No playlist has been chosen yet.",

    /* Ingénierie / Engineering */
    "engineering.title": "Engineering",
    "engineering.lede": "CAD, design and code projects, documented step by step.",
    "engineering.projects": "Projects",
    "engineering.filterLabel": "Filter projects by category",
    "engineering.all": "All",
    "engineering.empty.title": "No project published yet",
    "engineering.empty.text": "The first projects are coming soon.",

    /* Pages projet / Project pages */
    "project.open": "Open the project",
    "project.back": "All projects",
    "project.example": "Example",
    "project.status.idea": "Idea",
    "project.status.in-progress": "In progress",
    "project.status.done": "Finished",
    "project.coverAlt": "Picture of the project {title}",
    "project.gallery": "Pictures and videos",
    "project.enlarge": "Enlarge",
    "project.gif.pause": "Pause",
    "project.gif.play": "Play the animation",
    "project.video.download": "Download the video",
    "project.others": "Other projects",
    "project.previous": "Previous project",
    "project.next": "Next project",
    "project.missing.title": "Project not found",
    "project.missing.text": "This project does not exist, or it has been hidden.",

    /* Visionneuse d'images / Picture viewer */
    "viewer.title": "Enlarged picture",
    "viewer.previous": "Previous picture",
    "viewer.next": "Next picture",
    "viewer.close": "Close",

    /* Page introuvable / Not found */
    "notfound.title": "Page not found",
    "notfound.text": "The address may be mistyped, or the page has moved.",
    "notfound.back": "Back to home"
  }
};
