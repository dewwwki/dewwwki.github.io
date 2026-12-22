/* ==========================================================================
   PROJECTS.JS  -  your engineering projects
   (FR) Tes projets d'ingénierie : un bloc { ... } par projet.

   TO ADD A PROJECT / POUR AJOUTER UN PROJET
   1. Copy the folder  assets/projects/exemple-projet  and rename it (no spaces, no accents,
      for example  bras-robot).  Put your pictures and videos in it.
      Copie le dossier  assets/projects/exemple-projet  et renomme-le (sans espaces ni accents,
      par exemple  bras-robot).  Mets-y tes photos et vidéos.
   2. Copy the whole block below, from  {  to  },  and paste it above the example.
      Copie tout le bloc ci-dessous, de  {  à  },  et colle-le au-dessus de l'exemple.
   3. Set  id  to the folder name, then change the texts. Delete the line  example: true .
      Mets dans  id  le nom du dossier, puis change les textes. Supprime la ligne  example: true .

   The full guide is in HOW-TO-EDIT.md / COMMENT-MODIFIER.md.
   Projects are shown in this order: the first one in the list comes first.
   Les projets s'affichent dans cet ordre : le premier de la liste en premier.
   ========================================================================== */

window.PROJECTS = [

  {
    /* The folder name in assets/projects/  -  also used in the page address.
       Le nom du dossier dans assets/projects/  -  utilisé aussi dans l'adresse de la page. */
    id: "exemple-projet",

    /* Shows an "Example" badge. Delete this line in your own projects.
       Affiche l'étiquette « Exemple ». Supprime cette ligne dans tes projets. */
    example: true,

    /* true = hidden from the website (kept here for later) / true = caché sur le site */
    hidden: false,

    /* "idea", "in-progress" or "done"  /  idée, en cours ou terminé. "" = no badge / pas d'étiquette */
    status: "in-progress",

    /* Year-month, for example "2026-09". "" = no date / pas de date */
    date: "2026-12",

    category: { fr: "CAO", en: "CAD" },

    title: {
      fr: "Projet exemple (à remplacer)",
      en: "Example project (replace me)"
    },

    summary: {
      fr: "Voici à quoi ressemblera un de tes projets. Remplace ces textes et ces images par les tiens.",
      en: "This is what one of your projects will look like. Replace these texts and pictures with yours."
    },

    /* The picture at the top and on the card: a file from the project's folder, 16:9 looks best.
       L'image en haut de la page et sur la carte : un fichier du dossier du projet, format 16:9 idéal. */
    cover: "couverture.svg",
    coverAlt: {
      fr: "Dessin d’exemple : plan isométrique d’un support mécanique",
      en: "Sample drawing: isometric plan of a mechanical bracket"
    },

    /* The chapters of the page. Each has a title and text; a line starting with "- " becomes a list.
       Les chapitres de la page. Chacun a un titre et un texte ; une ligne qui commence par "- " devient une liste. */
    sections: [
      {
        title: { fr: "Objectif et problème à résoudre", en: "Goal and problem to solve" },
        text: {
          fr: ["Écris ici ce que tu voulais construire et pourquoi.", "Décris le problème en une ou deux phrases, puis les contraintes (taille, budget, matériel)."],
          en: ["Write here what you wanted to build and why.", "Describe the problem in one or two sentences, then the constraints (size, budget, materials)."]
        }
      },
      {
        title: { fr: "Conception et développement", en: "Design and development" },
        text: {
          fr: ["Raconte les étapes : croquis, modèle CAO, prototype.", "Explique tes choix techniques."],
          en: ["Tell the steps: sketches, CAD model, prototype.", "Explain your technical decisions."]
        },
        media: [
          {
            file: "schema.svg",
            alt: { fr: "Schéma d’exemple : les trois étapes croquis, CAO et prototype", en: "Sample diagram: the three steps sketch, CAD and prototype" },
            caption: { fr: "Schéma d’exemple", en: "Sample diagram" }
          }
        ]
      },
      {
        title: { fr: "Difficultés et solutions", en: "Difficulties and solutions" },
        text: {
          fr: ["- Difficulté : ce qui n’a pas marché du premier coup.", "- Solution : ce que tu as changé.", "- Ce que tu as appris."],
          en: ["- Difficulty: what did not work at first.", "- Solution: what you changed.", "- What you learned."]
        }
      },
      {
        title: { fr: "Résultats et améliorations", en: "Results and improvements" },
        text: {
          fr: ["Montre le résultat, puis ce que tu améliorerais dans une prochaine version."],
          en: ["Show the result, then what you would improve in a next version."]
        }
      }
    ],

    /* Photos, CAD screenshots and diagrams (.jpg .png .webp .svg), animations (.gif),
       short videos (.mp4 .webm, with an optional poster picture) or YouTube videos.
       Photos, captures CAO et schémas, animations GIF, courtes vidéos ou vidéos YouTube.
       YouTube:  { youtube: "https://youtu.be/XXXXXXXXXXX", caption: { fr: "...", en: "..." } } */
    gallery: [
      {
        file: "vue-cao.svg",
        alt: { fr: "Capture d’exemple d’un modèle CAO", en: "Sample screenshot of a CAD model" },
        caption: { fr: "Capture CAO (exemple)", en: "CAD screenshot (sample)" }
      },
      {
        file: "engrenage.gif",
        alt: { fr: "Animation d’exemple : un engrenage qui tourne", en: "Sample animation: a turning gear" },
        caption: { fr: "Animation GIF (exemple)", en: "GIF animation (sample)" }
      },
      {
        file: "essai.mp4",
        poster: "essai.jpg",
        alt: { fr: "Vidéo d’exemple : un mécanisme en mouvement", en: "Sample video: a moving mechanism" },
        caption: { fr: "Courte vidéo (exemple)", en: "Short video (sample)" }
      }
    ]
  }

];
