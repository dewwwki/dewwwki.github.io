/* --------------------------------------------------------------------------
   PERSONAL CONFIGURATION
   Edit this file to personalise the website. Do not put secret API keys here.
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

  /* Stage 2 — your real public links. The channel name is filled from the API
     when the optional GitHub Actions updater has been configured. */
  creative: {
    youtube: {
      channelId: "UC6NBEtcHueUF8bz3uI_DqhA",
      channelUrl: "https://www.youtube.com/channel/UC6NBEtcHueUF8bz3uI_DqhA",
      postsUrl: "https://www.youtube.com/channel/UC6NBEtcHueUF8bz3uI_DqhA/posts?pvf=CAI%253D",
      channelName: "",
      featuredVideoId: "" // Optional manual fallback: paste the ID from a YouTube video URL.
    },
    spotify: {
      playlistUrl: "https://open.spotify.com/playlist/59rX67Ukv3nOEzBtZJvLo7?si=klVsPdDCQT-Q1PAJgoDa8A"
    }
  },

  /* Stage 3 project data will live here (or in a separate projects.js file). */
  engineering: {
    projects: []
  }
};
