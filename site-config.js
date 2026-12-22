/* ==========================================================================
   SITE-CONFIG.JS  -  the ONE file that holds your personal information
   (FR) Le seul fichier où tu écris tes informations personnelles.

   HOW TO EDIT / COMMENT MODIFIER
   - Only change the text between the quotes "...".
     Change seulement le texte entre les guillemets "...".
   - Do NOT delete the quotes, the commas or the braces { }.
     Ne supprime pas les guillemets, les virgules ni les accolades { }.
   - Anything that still says YOUR_... has not been filled in yet.
     Tout ce qui dit encore YOUR_... n'est pas encore rempli.
   - Save the file, then reload the page in your browser (F5).
     Enregistre le fichier, puis recharge la page dans ton navigateur (F5).
   ========================================================================== */

window.SITE_CONFIG = {

  /* Language used when a visitor's browser is neither French nor English.
     Langue utilisée si le navigateur du visiteur n'est ni en français ni en anglais.
     Write "fr" or "en".  Écris "fr" ou "en". */
  fallbackLanguage: "fr",

  /* Your name, as it appears in big letters, in the footer and in the page title.
     Ton nom, tel qu'il apparaît en grand, en bas de page et dans le titre de l'onglet. */
  name: "YOUR_NAME",

  /* Your username: the handle you use online. Write it without the @ sign.
     Ton pseudo : celui que tu utilises en ligne. Écris-le sans le signe @.
     While "name" is not filled in, your username is shown as the big title.
     Tant que "name" n'est pas rempli, ton pseudo est affiché en grand. */
  username: "Dewwwki",

  /* Your profile picture. Put the picture file in the folder  assets/images/
     then write its path here, for example  "assets/images/me.jpg"
     Ta photo de profil. Mets le fichier image dans le dossier  assets/images/
     puis écris son chemin ici, par exemple  "assets/images/moi.jpg"
     (a square picture works best / une image carrée est idéale). */
  profileImage: "YOUR_PROFILE_IMAGE",

  /* The short sentence under your name.  La phrase courte sous ton nom.
     fr = shown to French visitors, en = shown to English visitors.
     fr = affichée aux visiteurs français, en = affichée aux visiteurs anglais. */
  tagline: {
    fr: "YOUR_TAGLINE_FR",
    en: "YOUR_TAGLINE_EN"
  },

  /* A short presentation of yourself (two or three sentences).
     Une courte présentation de toi (deux ou trois phrases). */
  intro: {
    fr: "YOUR_INTRO_FR",
    en: "YOUR_INTRO_EN"
  },

  /* -------------------------------------------------------------- YouTube */
  youtube: {
    /* The address of your channel.  L'adresse de ta chaîne. */
    channelUrl: "https://www.youtube.com/@Dewwwki_x",

    /* The name shown on the Creative page.  Le nom affiché sur la page Créatif. */
    channelName: "Dewwwki",

    /* A picture for your channel (file in assets/images/), or "" to show the first letter.
       Une image pour ta chaîne (fichier dans assets/images/), ou "" pour afficher l'initiale. */
    channelLogo: "",

    /* The video to feature: paste its YouTube address. Used when the automatic update is not set up.
       La vidéo à mettre en avant : colle son adresse YouTube. Utilisée tant que la mise à jour automatique n'est pas activée.
       Example / Exemple:  "https://youtu.be/XXXXXXXXXXX" */
    featuredVideo: "YOUR_VIDEO_URL",

    /* Its title, only for the manual video above (optional).
       Son titre, seulement pour la vidéo manuelle ci-dessus (facultatif). */
    featuredVideoTitle: { fr: "", en: "" },

    /* For the automatic update: score = views + likeWeight x likes.
       Pour la mise à jour automatique : score = vues + likeWeight x j'aime. */
    likeWeight: 5
  },

  /* -------------------------------------------------------------- Spotify */
  spotify: {
    /* The address of your playlist (Share > Copy link to playlist).
       L'adresse de ta playlist (Partager > Copier le lien de la playlist). */
    playlistUrl: "https://open.spotify.com/playlist/59rX67Ukv3nOEzBtZJvLo7"
  },

  /* ----------------------------------------------------- Other links */
  /* Extra links shown at the bottom of every page. Remove the two // to use the example.
     Liens supplémentaires en bas de chaque page. Enlève les deux // pour utiliser l'exemple. */
  links: [
    // { label: { fr: "GitHub", en: "GitHub" }, url: "https://github.com/YOUR_GITHUB_NAME" }
  ]
};
