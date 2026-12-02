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
    titre: "Venir en transport",
    categorie: "Vie pratique",
    texte: "Évitez le bus de 8h, il est toujours plein. Partez 15 minutes plus tôt pour arriver à l'heure en cours.",
    auteur: "Iskander"
  },

  {

    titre: "Revoir ses cours régulièrement",
    categorie: "Études",
    texte: "Relisez vos notes d'Analyse et d'Algèbre le soir même pour ancrer les définitions et théorèmes           dans votre mémoire à long terme.",
    auteur: "zitouna"
  },
  {
    titre: "Acitivité dans les clubs",
    categorie: "Vie asso",
    texte: "Veillez à rester actif dans les clubs que vous avez rejoint pour ne pas vous faire exclure.",
    auteur: "Adli"
  },

  {
    titre: "Réserver une salle de travail",
    categorie: "Vie pratique",
    texte: "Anticipez la réservation d'une salle en groupe via l'administration pour vos sessions de révisions intensives au calme.",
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
    texte: "Faut faire du sport.",
    auteur: "Amir"
  },

 {
    titre: "Révisions",
    catégorie: "Travail régulier",
    texte: "Toujours travailles, révises toujours pour être à jour",
    auteur: "Youssef"
  },

  {
    titre: "Révision",
    categorie: "Bons plans",
    texte: "faut etre à jour",
    auteur: "Amir"
  },
  {
    titre: "CONFIANCE",
    categorie: "Vie pratique",
    texte: "Il faut etre confiant.",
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
    texte: "Toujours rester perseverant.",
    auteur: "Adli"
  },
  
  {
    titre: "wikimasters",
    categorie: "Jeux",
    texte: "Si vous avez Charlie Kirk, appelez-moi",
    auteur: "Adli"
  },

  {
    titre: "Le premier rang n'est pas un piège",
    categorie: "Études",
    texte: "On y comprend mieux, on y pose plus de questions, et on y sort avec moins de choses à revoir le soir.",
    auteur: "L'équipe pédagogique"
  },

  {
    titre: "Les intéractions sociales",
    categorie: "Vie pratique",
    texte: "Ne sois pas timide, interagis avec les autres et agrandit ton cercle sociale",
    auteur: "Youssef"
  },

  {
    titre: "Sortir au tableau n'est pas un piège",
    categorie: "La participation en classe",
    texte: "N'aies pas peur pour sortir au tableau, car tu vas apprendre mieux.",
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

  // ===== AJOUTEZ VOS FICHES CI-DESSOUS =====
  {
    titre: "Education",
    categorie: "Comportement",
    texte: "Faut etre dicsipliné et à jour ",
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
    texte: "Il faut toujours poser des questions si une notions est n'est pas comprise",
    auteur: "Youssef"
  },
  {
    titre: "Attention!",
    categorie: "protection et sécurité",
    texte: "Les escaliers à l'entrée sont glissants, faites gaffe ;)",
    auteur: "Adli"
  },
  {
    titre: "Développemnt personnel",
    categorie: "Confiance",
    texte: "N'aies jamais peur",
    auteur: "Youssef"
  },
  {
    titre: "Contact et interaction",
    categorie: "Social",
    texte: "N'hesite pas a communiquer agir, sociabiliser et surtout demander conseils aux etudiants plus grands.",
    auteur: "Zitouna"
  },
  {
    titre: "Vie sociale",
    categorie: "Clubs",
    texte: "Faut rejoindre des clubs.",
    auteur: "Amir"
  },
    
 

   // ===== FIN DE VOS FICHES =====

];
