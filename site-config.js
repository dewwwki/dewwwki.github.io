/* --------------------------------------------------------------------------
   PERSONAL CONFIGURATION
   Edit this file to personalise the website. You do not need to edit app.js.
   Keep the French and English versions of tagline and introduction in sync.
   -------------------------------------------------------------------------- */
window.SITE_CONFIG = {
  identity: {
    name: "YOUR NAME",
    shortName: "YOUR NAME",
    username: "@YOUR_USERNAME",
    profileImage: "assets/images/profile-placeholder.svg",
    tagline: {
      fr: "rendue concrète.",
      en: "made tangible."
    },
    introduction: {
      fr: "Un espace personnel pour présenter mes projets créatifs, mes expérimentations et mon parcours technique.",
      en: "A personal space to share creative projects, experiments and a technical journey."
    },
    location: "",
    email: ""
  },

  /* Stage 2 settings. YouTube and Spotify only; no Twitch or TikTok. */
  creative: {
    youtube: {
      channelUrl: "",
      channelName: "",
      featuredVideoId: ""
    },
    spotify: {
      playlistUrl: ""
    }
  },

  /* Stage 3 project data will live here (or in a separate projects.js file). */
  engineering: {
    projects: []
  }
};
