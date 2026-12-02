/* =============================================================
   LES FICHES DU GUIDE

   Chaque fiche est un bloc entre accolades { }, séparé du suivant
   par une virgule. Pour en ajouter une, copiez ce modèle :
     {
       titre: "Le titre de votre fiche",
       categorie: "Vie pratique",
       texte: "Votre conseil, en une ou deux phrases.",
       auteur: "Votre prénom"
     },

   Catégories disponibles :
     "Vie pratique"   "Études"   "Transport"   "Bons plans"

   ATTENTION
     - Ne supprimez ni le crochet [ du début, ni le ]; de la fin.
     - Chaque bloc se termine par une virgule, accolade comprise : },
     - Si votre texte contient une apostrophe, tout va bien :
       les guillemets utilisés ici sont des guillemets droits ".
   ============================================================= */

const FICHES = [

  {
    titre: "La salle de travail du premier",
    categorie: "Études",
    texte: "Silencieuse jusqu'à 16h, beaucoup moins après. Si vous avez un partiel à réviser, venez le matin.",
    auteur: "L'équipe pédagogique"
  },
  {
    titre: "Revoir ses cours régulièrement",
    categorie: "Études",
    texte: "Relisez vos notes d'Analyse et d'Algèbre le soir même pour ancrer les définitions et théorèmes dans votre mémoire à long terme.",
    auteur: "zitouna"
  },
  {
    titre: "Activité dans les clubs",
    categorie: "Vie asso",
    texte: "Veillez à rester actif dans les clubs que vous avez rejoints pour ne pas vous faire exclure.",
    auteur: "Adli"
  },
  {
    titre: "Réserver une salle de travail",
    categorie: "Vie pratique",
    texte: "Anticipez la réservation d'une salle en groupe via l'administration pour vos sessions de révision intensives au calme.",
    auteur: "zitouna"
  },
  {
    titre: "Le jardin du campus",
    categorie: "Endroits de repos",
    texte: "Prendre des pauses, c'est important : le jardin est le lieu parfait pour se ressourcer.",
    auteur: "zitouna"
  },
  {
    titre: "Le repaire de la buvette",
    categorie: "Bons plans",
    texte: "Profitez de la pause entre deux cours pour faire le plein d'énergie et échanger avec les autres étudiants autour d'un café.",
    auteur: "zitouna"
  },
  {
    titre: "Le distributeur du deuxième",
    categorie: "Vie pratique",
    texte: "Il rend la monnaie. Celui du rez-de-chaussée, non. L'information vaut son pesant de pièces jaunes.",
    auteur: "L'équipe pédagogique"
  },
  {
    titre: "Sport",
    categorie: "Vie pratique",
    texte: "Il faut faire du sport.",
    auteur: "Amir"
  },
  {
    titre: "Révision",
    categorie: "Bons plans",
    texte: "Il faut être à jour.",
    auteur: "Amir"
  },
  {
    titre: "Confiance",
    categorie: "Vie pratique",
    texte: "Il faut être confiant.",
    auteur: "Amir"
  },
  {
    titre: "Arriver avant 8h30",
    categorie: "Transport",
    texte: "Entre 8h30 et 9h, le trajet double de durée. Partir vingt minutes plus tôt vous en fait gagner quarante.",
    auteur: "L'équipe pédagogique"
  },
  {
    titre: "Tips",
    categorie: "Études",
    texte: "Toujours rester persévérant.",
    auteur: "Adli"
  },
  {
    titre: "Wikimasters",
    categorie: "Jeux",
    texte: "Si vous avez Charlie Kirk, appelez-moi.",
    auteur: "Adli"
  },
  {
    titre: "Le premier rang n'est pas un piège",
    categorie: "Études",
    texte: "On y comprend mieux, on y pose plus de questions, et on y sort avec moins de choses à revoir le soir.",
    auteur: "L'équipe pédagogique"
  },
  {
    titre: "Les interactions sociales",
    categorie: "Vie pratique",
    texte: "Ne sois pas timide, interagis avec les autres et agrandis ton cercle social.",
    auteur: "Youssef"
  },
  {
    titre: "Sortir au tableau n'est pas un piège",
    categorie: "La participation en classe",
    texte: "N'aie pas peur de sortir au tableau, car tu vas mieux apprendre.",
    auteur: "Youssef"
  },
  {
    titre: "Révisions",
    catégorie: "Travail régulier",
    texte: "Travaille toujours et révise régulièrement pour être à jour.",
    auteur: "Youssef"
  },
  {
    titre: "Manger sans se ruiner",
    categorie: "Bons plans",
    texte: "Les sandwicheries de la rue derrière sont deux fois moins chères qu'en face du campus, à cinq minutes à pied.",
    auteur: "L'équipe pédagogique"
  },
  {
    titre: "Poser sa question tout de suite",
    categorie: "Études",
    texte: "Une incompréhension non traitée en cours devient une heure de travail le soir. Le calcul est vite fait.",
    auteur: "L'équipe pédagogique"
  },
  {
    titre: "Éducation",
    categorie: "Comportement",
    texte: "Il faut être discipliné et à jour.",
    auteur: "Amir"
  },
  {
    titre: "Sois optimiste",
    categorie: "Comportement",
    texte: "Il faut toujours avoir le sourire.",
    auteur: "L'équipe pédagogique"
  },
  {
    titre: "Pose des questions",
    categorie: "Compréhension",
    texte: "Il faut toujours poser des questions si une notion n'est pas comprise.",
    auteur: "Youssef"
  },
  {
    titre: "Attention !",
    categorie: "Protection et sécurité",
    texte: "Les escaliers à l'entrée sont glissants, faites attention !",
    auteur: "Adli"
  },
  {
    titre: "Développement personnel",
    categorie: "Confiance",
    texte: "N'aie jamais peur.",
    auteur: "Youssef"
  },
  {
    titre: "Contact et interaction",
    categorie: "Social",
    texte: "N'hésite pas à communiquer, à agir, à sociabiliser et surtout à demander conseil aux étudiants des années supérieures.",
    auteur: "Zitouna"
  },
  {
    titre: "Vie sociale",
    categorie: "Clubs",
    texte: "Il faut rejoindre des clubs.",
    auteur: "Amir"
  },

  // ===== FIN DE VOS FICHES =====

];