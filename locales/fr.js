module.exports = {
  experience: require('./experience').fr,
  htmlLang: "fr",
  switchLabel: "English",
  switchTo: "en",
  meta: {
    home: {
      title: "Annotation de données image, texte et audio",
      description:
        "Service d’agence pour annoter des jeux de données image, texte et audio, avec pilote cadré, contrôles qualité et formats de livraison convenus."
    },
    about: {
      title: "À propos",
      description:
        "Découvrez le studio The Wealthy Walk et sa méthode pour vos projets d’automatisation, de contenu, de développement web et de données."
    },
    services: {
      title: "Services",
      description:
        "Production de vidéos courtes en volume, automatisation IA, création de sites web et traitement de données. Découvrez les prestations du studio."
    },
    contact: {
      title: "Contact",
      description:
        "Décrivez votre projet de site, de contenu, de données ou d’automatisation à The Wealthy Walk."
    },
    dataAnnotation: {
      title: "Annotation de données IA et transcription",
      description: "Portfolio d’annotation et de transcription. Découvrez un exemple fictif de classification en français et en darija algérienne, les règles appliquées et les exports CSV et JSONL."
    },
    blog: {
      title: "Blog",
      description: "Guides pratiques sur l'automatisation IA, la vidéo courte, la performance web et les opérations data — par le studio."
    },
    legal: {
      title: "Mentions légales",
      description: "Mentions légales et conditions d'utilisation du site thewealthywalk.com."
    },
    privacy: {
      title: "Politique de confidentialité",
      description: "Comment nous collectons, utilisons et protégeons vos données personnelles (RGPD)."
    },
    notFound: {
      title: "Page introuvable",
      description: "La page que vous recherchez n'existe pas."
    }
  },
  nav: { home: "Accueil", about: "À propos", services: "Services", dataLabeling: "Data Labeling", samples: "Exemples", security: "Qualité & sécurité", joinUs: "Pour les annotateurs", workWithUs: "Travailler avec nous", blog: "Blog", contact: "Demander un pilote" },
  consent: {
    text: "Nous utilisons Google Analytics (avec votre consentement) pour comprendre l'usage du site. Aucun cookie publicitaire.",
    accept: "Accepter les statistiques",
    decline: "Refuser",
    more: "Politique de confidentialité"
  },
  blog: {
    eyebrow: "Blog",
    title: "Ressources sur l'IA, la création et le web.",
    sub: "Guides pratiques sur l'IA, la vidéo, le web et la data — écrits par ceux qui font le travail.",
    readArticle: "Lire l'article →",
    backToBlog: "← Retour au blog",
    minRead: "min de lecture",
    latest: {
      label: "Derniers articles",
      title: "Depuis le blog.",
      sub: "Tactiques et retours d'expérience applicables cette semaine.",
      cta: "Voir tous les articles"
    },
    articles: [
      {
        slug: "how-to-plan-batch-short-videos",
        date: "2026-12-03",
        readTime: "3",
        title: "Comment organiser la production de vidéos courtes en série",
        category: "Production de vidéos courtes",
        excerpt: "Une méthode pour structurer un calendrier de Shorts, TikToks et Reels, préparer les sources et valider les premières vidéos avant la production en série.",
        body: [
          {
            h: "Commencez par le rythme de publication",
            p: "Partiez de la période que vous souhaitez couvrir et de votre cadence de publication. Définissez quels contenus doivent être originaux et lesquels peuvent être réutilisés sur plusieurs canaux. Notez les cas où une accroche, une durée ou un appel à l’action propre à une plateforme justifie une version séparée."
          },
          {
            h: "Répartissez les sujets avant de lancer le montage",
            p: "Pour une marque qui présente un produit, répartissez les sujets entre questions fréquentes, démonstrations, conseils d’utilisation et annonces. Plus votre public découvre le produit, plus les exemples d’usage peuvent aider à comprendre ce qu’il apporte. Gardez une ligne par vidéo dans le brief avec son objectif, son sujet et le média source."
          },
          {
            h: "Préparez un dossier de production",
            p: "Rassemblez la charte, les références de ton et les fichiers sources. Pour un podcast ou un webinaire, indiquez les passages intéressants avec leurs repères temporels. Précisez les droits d’utilisation des images, de la musique et des séquences fournies."
          },
          {
            h: "Faites valider quelques clips représentatifs",
            p: "Avant de lancer le reste, testez un exemple par format. Vérifiez sur un téléphone que le sujet est compris dès l’ouverture, que les sous-titres restent lisibles et que les éléments importants laissent de la place à l’interface de la plateforme."
          },
          {
            h: "Consignez les livrables et les variantes",
            p: "Dans le brief, indiquez le nombre de vidéos originales, les déclinaisons attendues, les formats de fichiers et la personne qui valide. Donnez des noms cohérents aux fichiers, par exemple produit-format-sujet-v01, pour retrouver la bonne version sans ouvrir chaque vidéo."
          },
          {
            h: "Utilisez les premiers retours pour affiner la suite",
            p: "Une fois les premiers clips publiés, comparez des vidéos qui poursuivent le même objectif. Selon le cas, observez la part regardée, les clics ou les demandes reçues. Testez une modification à la fois, comme une nouvelle accroche, pour interpréter plus facilement les résultats."
          }
        ]
      },
      {
        slug: "ai-automation-save-10-hours",
        title: "Automatisation IA : comment gagner plus de 10 h chaque semaine",
        date: "2026-11-12",
        category: "IA & Automation",
        readTime: "6",
        excerpt: "Un cadre pratique pour repérer, cadrer et déployer des automatisations qui suppriment vraiment du travail — sans en créer davantage.",
        body: [
          { h: "", p: "La plupart des équipes adoptent l'IA à l'envers : elles achètent un outil, l'utilisent deux semaines, puis retombent dans leurs habitudes. Les équipes qui gagnent traitent l'automatisation comme n'importe quel système — elles partent du travail, pas de l'outil." },
          { h: "1. Commencez par le répétitif, pas par l'impressionnant", p: "Listez chaque tâche répétée chaque semaine par l'équipe et chronométrez-la. La meilleure première automatisation n'est presque jamais un agent sophistiqué — c'est l'export copier-coller de 40 minutes refait cinq fois par semaine. Haute fréquence fois faible complexité égale retour rapide." },
          { h: "2. Cadrez avant de construire", p: "Écrivez une phrase : « Quand X se produit, fais Y, et informe Z. » Si vous ne pouvez pas écrire cette phrase, le processus n'est pas assez compris pour être automatisé. Corrigez d'abord le processus ; l'automatisation n'en copiera que les défauts." },
          { h: "3. Gardez un point de contrôle humain", p: "Livrez l'automatisation avec une étape de validation pour tout ce qui touche au client. Un humain qui approuve 100 % des sorties pendant une semaine, puis 10 %, puis des contrôles ponctuels, attrape les cas limites avant vos clients." },
          { h: "4. Mesurez les heures, pas le battage", p: "Suivez deux chiffres : heures gagnées par semaine et erreurs détectées par semaine. Si les heures gagnées n'augmentent pas au bout d'un mois, l'automatisation est du bruit. Supprimez-la et passez à la tâche suivante de la liste." },
          { h: "Par où commencer cette semaine", p: "Choisissez une tâche récurrente, écrivez la phrase « Quand X, fais Y, informe Z », et livrez une version d'abord manuelle avec un point de contrôle humain. Dix heures par semaine ne sont pas un chiffre magique — c'est ce qui arrive quand cinq tâches ennuyeuses cessent d'être manuelles." }
        ]
      },
      {
        slug: "short-form-video-strategy",
        title: "Vidéo courte : la stratégie qui convertit",
        date: "2026-11-26",
        category: "Production Créative",
        readTime: "5",
        excerpt: "Hooks, rythme et déclinaison — comment construire un moteur de vidéo courte qui génère des inscriptions plutôt que des vues vaniteuses.",
        body: [
          { h: "", p: "Les vues sont une métrique de vanité. La question n'est pas « est-ce que c'est devenu viral » mais « est-ce que la bonne personne a regardé jusqu'au bout et a fait la suite ». La vidéo courte qui convertit s'ingénie, elle ne dépend pas de la chance." },
          { h: "Les deux premières secondes décident de tout", p: "Ouvrez sur le résultat, le problème, ou une contradiction visuelle. N'ouvrez jamais par votre logo ni par une salutation. Si le spectateur ne comprend pas l'intérêt en deux secondes, le défilement continue — et aucun style de montage ne sauvera la vidéo." },
          { h: "Écrivez les scripts autour d'une seule promesse", p: "Une vidéo, une promesse, un appel à l'action. Les scripts qui couvrent trois points n'en délivrent aucun. Écrivez d'abord le hook, puis le dénouement, puis coupez tout ce qui ne sert pas ces deux lignes." },
          { h: "Déclinez, ne réinventez pas", p: "Une idée forte devient un format vertical, une carte citation sous-titrée et un post texte. La déclinaison n'est pas de la paresse — c'est ce qui permet à une petite équipe d'être présente sur quatre plateformes sans s'épuiser." },
          { h: "Judge by retention, then by action", p: "Regardez la courbe de rétention avant de lire le nombre de vues. Si les gens tombent à la troisième seconde, corrigez le hook. S'ils regardent jusqu'au bout mais ne cliquent pas, corrigez l'appel à l'action. Itérez une variable à la fois." },
          { h: "Construisez le moteur", p: "Trois vidéos par semaine, une réécriture de hook par sous-performeur, une déclinaison par gagnant. Ce rythme bat un pari « viral de la semaine » tous les mois." }
        ]
      },
      {
        slug: "website-that-converts",
        title: "Ce qui fait convertir un site web (et ce qui ne le fait pas)",
        date: "2026-12-01",
        category: "Web",
        readTime: "5",
        excerpt: "Vitesse, clarté et preuves — les trois leviers qui transforment un beau site en machine à réserver des rendez-vous.",
        body: [
          { h: "", p: "Un site beau qui ne convertit pas est une carte de visite chère. La conversion vient de trois leviers : la vitesse, la clarté et les preuves — par ordre d'impact." },
          { h: "La vitesse est la première impression", p: "Si la page met plus de trois secondes à afficher du contenu, vous avez déjà perdu le visiteur venu d'une publicité. Compressez les images, auto-hébergez les polices, supprimez les scripts inutiles. Chaque 100 ms est du vrai argent sur un site avec du trafic payant." },
          { h: "La clarté bat l'esprit", p: "Le visiteur doit comprendre en cinq secondes : ce que vous faites, pour qui, et quoi faire ensuite. Les titres malins qui demandent une seconde lecture vous coûtent des conversions. Dites d'abord la chose simple ; soyez malin dans les détails." },
          { h: "Les preuves portent la décision", p: "Des chiffres, des captures, des témoignages, de vrais noms. Les visiteurs font confiance aux autres visiteurs. Placez les preuves à côté des points de décision — près du formulaire, près des tarifs, près de l'appel à l'action — pas sur une page témoignage isolée." },
          { h: "Une page, un rôle", p: "Chaque page doit avoir une seule action principale. Quand une page propose cinq choix équivalents, la plupart des visiteurs n'en choisissent aucun. Supprimez, puis supprimez encore." },
          { h: "La checklist d'audit", p: "Ouvrez votre site sur un téléphone, sur une connexion normale, et comptez les secondes avant de comprendre l'offre. Si ce n'est pas en dessous de cinq, corrigez le titre. Si la page est lente, corrigez le poids. Tout le reste est de la décoration." }
        ]
      },
      // Semaine 1 articles
      {
        slug: "darija-french-transcription-sample",
        title: "Conventions de transcription en darija algérienne et en français",
        date: "2026-12-10",
        readTime: "5",
        category: "Annotation de données",
        excerpt: "Exemples fictifs de conventions pour conserver les mots prononcés, les changements de langue et les passages difficiles à vérifier.",
        body: [
          {
            "h": "Séparer transcription et normalisation",
            "p": "Si le projet demande un verbatim, conservez les mots et la langue utilisés. Une traduction ou une normalisation peut être livrée dans un champ séparé si la consigne le prévoit."
          },
          {
            "h": "Identifier les changements de langue",
            "p": "Dans un énoncé mixte, gardez la formulation originale. Convenez avec le client de signaler le changement par segment ou de conserver un seul champ pour l’énoncé."
          },
          {
            "h": "Marquer ce qui reste incertain",
            "p": "Suivez la notation du projet pour un passage inaudible ou un locuteur incertain. Vérifiez ensuite les horodatages, les identifiants et la cohérence des marqueurs."
          }
        ]
      },
      // Semaine 2 articles
      {
        slug: "spreadsheet-30-shorts",
        published: false,
        title: "Comment transformer une feuille de calcul en 30 Shorts",
        date: "2026-12-17",
        readTime: "7",
        category: "Production de vidéos",
        excerpt: "Enrichissez votre guide existant avec un modèle XLSX fictif et le processus de conversion des lignes en vidéos verticales.",
        body: [
          { h: "Structure du fichier source", p: "Un fichier XLSX avec des colonnes pour citation, style, plateforme et durée cible." },
          { h: "Processus de conversion", p: "Chaque ligne devient une vidéo verticale (9:16) avec sous-titres, musique et logo correspondants." },
          { h: "Modèle XLSX fictif", p: "Téléchargez la feuille de calcul d'exemple pour suivre le processus." }
        ]
      },
      {
        slug: "scope-paid-transcription-pilot",
        published: false,
        title: "Comment cadrer un pilote de transcription payant",
        date: "2026-12-17",
        readTime: "6",
        category: "Annotation de données",
        excerpt: "Critères d'acceptation, exigences d'échantillon et questions clés à clarifier avant de démarrer un pilote de transcription.",
        body: [
          { h: "Critères d'acceptation", p: "Rules de transcription convenues, format de segment et contrôles de qualité avant d'évoluer vers un lot plus grand." },
          { h: "Exigences d'échantillon", p: "Un échantillon audio représentatif avec des cas clairs de code-switching Darija–français." },
          { h: "Questions clés", p: "Clarifier le volume, l'échéance, le format et les livrables avant de s'engager dans le pilote complet." }
        ]
      },
      // Semaine 3 articles
      {
        slug: "bulk-video-brief",
        published: false,
        title: "Que inclure dans un brief de production vidéo en volume",
        date: "2026-12-24",
        readTime: "5",
        category: "Production de vidéos",
        excerpt: "Check-list pour responsables de contenu en charge de la production vidéo en volume.",
        body: [
          { h: "Matériel source du client", p: "Fichier Excel/CSV, logo ou charte graphique, exemples de style, plateforme, volume et délai." },
          { h: "Spécification des livrables", p: "MP4 vertical 9:16, texte lisible sur téléphone, fichiers numérotés correspondant aux lignes du tableau." },
          { h: "Processus de révision et de livraison", p: "Brief → lot représentatif à valider → production par lots → contrôle et livraison." }
        ]
      },
      {
        slug: "darija-french-code-switching",
        published: false,
        title: "Comment gérer le code-switching Darija–français dans les transcriptions",
        date: "2026-12-24",
        readTime: "6",
        category: "Annotation de données",
        excerpt: "Trois cas annotés et leurs règles pour gérer le code-switching entre Darija et français dans des datasets IA.",
        body: [
          { h: "Cas 1 : segment français", p: "Phrase française complète avec marquage cohérent." },
          { h: "Cas 2 : segment darija", p: "Phrase darija complète avec transcription phonétique le cas échéant." },
          { h: "Cas 3 : passage en code-switching", p: "Un passage où la langue bascule du français à la darija ; la règle suivie évite de deviner." }
        ]
      },
      // Semaine 4 articles
      {
        slug: "agencies-review-first-five",
        published: false,
        title: "Comment les agences examinent les cinq premières vidéos d'un lot",
        date: "2027-01-07",
        readTime: "5",
        category: "Production de vidéos",
        excerpt: "Grille d'approbation réutilisable pour les cinq premières vidéos d'un workflow de production par lots.",
        body: [
          { h: "Structure de la grille d'approbation", p: "Colonnes pour qualité visibilité, lisibilité des sous-titres, clarté audio et conformité plateforme." },
          { h: "Workflow de feedback", p: "Les notes sont collectées par vidéo, validées contre l'échantillon de référence et utilisées pour guider le reste du lot." },
          { h: "Réutilisation à travers les projets", p: "La même grille peut être adaptée pour différents clients en ajustant les seuils de critères." }
        ]
      },
      {
        slug: "transcription-qa-checklist",
        published: false,
        title: "Check-list QA de transcription pour datasets IA",
        date: "2027-01-07",
        readTime: "5",
        category: "Annotation de données",
        excerpt: "Check-list de contrôle qualité de transcriptions de datasets IA : précision des horodatages, segments manquants, langues et cas ambiguës.",
        body: [
          { h: "Précision des horodatages", p: "Vérifier que start_ms et end_ms correspondent au contenu audio pour chaque segment." },
          { h: "Segments manquants", p: "Vérifier qu'aucun intervalle n'est laissé non transcrit entre des segments étiquetés." },
          { h: "Détection de langue", p: "Confirmer que chaque segment est étiqueté avec la bonne langue (fr, dz, ou code-switching)." },
          { h: "Cas ambiguës", p: "Signaler tout passage où le changement de langue n'est pas clair et suivre la règle convenue." }
        ]
      }
    ]
  },
  studio: {
      menu: "Menu",
      breadcrumb: "Fil d’Ariane",
      skip: "Aller au contenu",
      portfolio: "Réalisations",
      insights: "Ressources",
      portfolioIntro: "Explorez un projet du studio et essayez les outils que nous avons développés.",
      internal: "Projet interne",
      demos: "Démonstrations interactives",
      labIntro: "Évaluez votre site, estimez le temps récupérable par l’automatisation et essayez un contrôle qualité de données.",
      viewLab: "Explorer les outils",
      briefTitle: "Préparer mon projet",
      briefIntro: "Choisissez un service, indiquez où vous en êtes et ajoutez ces informations à votre demande de devis.",
      stage: "Avancement du projet",
      chooseStage: "Sélectionnez une étape",
      stages: [
        "J’explore les possibilités",
        "J’ai une idée précise",
        "Je souhaite améliorer l’existant"
      ],
      continueText: "Continuer vers le devis",
      deliverables: "Ce que nous pouvons livrer",
      examples: "Exemples de projets",
      related: "Pour aller plus loin",
      nextSteps: "Après votre demande",
      nextStepsText: "Nous examinons votre objectif, les éléments disponibles et l’échéance. Nous vous recontactons pour préciser le périmètre et préparer une proposition.",
      privacyNote: "Vos coordonnées servent à répondre à votre demande.",
      pricing: "Comment nous établissons un devis",
      pricingText: "Le prix dépend du volume, des intégrations et des livrables. Nous précisons le périmètre, le calendrier et le prix dans une proposition écrite.",
      offerHeading: "Formats de projet",
      offerInput: "À préparer",
      offerOutput: "Livrables",
      offerLabel: "Format choisi",
      servicesOther: "Les autres prestations du studio",
      serviceIntroTitle: "Comment cadrer votre projet",
      details: {
        automation: [
          "Nous commençons par cartographier une tâche récurrente : son déclenchement, les informations qu’elle utilise et le résultat attendu. Le périmètre indique les outils à connecter et les cas où une validation humaine reste nécessaire.",
          "Pour la mise en service, nous testons des exemples représentatifs, les erreurs fréquentes et les droits d’accès. La remise comprend les étapes du workflow et les consignes pour intervenir si un traitement échoue."
        ],
        web: [
          "Nous partons des tâches que vos visiteurs doivent accomplir : comprendre vos offres, consulter une référence ou demander un devis. Nous définissons les pages, les contenus à préparer et les actions à rendre accessibles sur mobile.",
          "Avant la mise en ligne, nous vérifions les liens, le rendu et le parcours du formulaire. Le devis précise aussi la reprise de l’existant, les réglages de référencement et le périmètre de maintenance si nécessaire."
        ],
        data: [
          "Nous définissons les champs à extraire, les règles de validation et le format attendu à partir d’un échantillon anonymisé. Les cas ambigus sont signalés pour examen.",
          "Une fois les règles validées, nous traitons les données dans le format convenu. La livraison peut inclure les lignes à vérifier et un relevé des anomalies pour faciliter la relecture."
        ]
      },
      serviceExamples: [
        [
          "Relance des demandes entrantes",
          "Assistant interne connecté à vos outils",
          "Traitement automatique de tâches récurrentes"
        ],
        [
          "Série de vidéos courtes pour un lancement",
          "Déclinaisons d’une publicité pour plusieurs plateformes",
          "Montage à partir de vos images"
        ],
        [
          "Site vitrine avec formulaire de devis",
          "Refonte d’un parcours de conversion",
          "Page de présentation avec formulaire de contact"
        ],
        [
          "Extraction de données depuis des documents",
          "Annotation de textes ou d’images",
          "Contrôle qualité d’un jeu de données"
        ]
      ]
  },
  offers: {
    automation: [
      {
        name: "Automatiser une tâche récurrente",
        description: "Un processus identifié, de son déclenchement jusqu’au résultat dans votre outil.",
        input: "Un exemple de tâche, sa fréquence et les outils utilisés.",
        output: "Un workflow documenté, des essais et une procédure de reprise en cas d’erreur."
      },
      {
        name: "Assistant interne",
        description: "Un assistant pour retrouver des informations ou préparer une réponse.",
        input: "Des exemples de questions et les documents que l’équipe peut consulter.",
        output: "Un prototype, un jeu de tests et des consignes de prise en main."
      }
    ],
    video: [
      {
        name: "Série de vidéos courtes",
        description: "Des vidéos conçues pour une campagne ou une série éditoriale.",
        input: "Votre offre, le public cible, vos visuels et des exemples de ton.",
        output: "Des scripts, des montages sous-titrés et des fichiers prêts à publier dans les formats convenus."
      },
      {
        name: "Déclinaisons d’une publicité",
        description: "Plusieurs versions d’un message pour tester l’accroche ou le format.",
        input: "Le message, les images disponibles et les plateformes visées.",
        output: "Des variantes identifiées par angle et par format, prêtes à comparer."
      }
    ],
    web: [
      {
        name: "Site vitrine et devis",
        description: "Présentez vos services et guidez le visiteur vers une demande de devis.",
        input: "Vos offres, vos contenus existants et l’adresse qui recevra les demandes.",
        output: "Un site adapté au mobile, un formulaire testé et les réglages de référencement convenus."
      },
      {
        name: "Refonte d’un site existant",
        description: "Améliorez une page ou un parcours déjà en ligne.",
        input: "L’adresse du site et un problème à résoudre, comme un formulaire peu utilisé.",
        output: "Un parcours révisé, des vérifications sur mobile et une liste des changements livrés."
      }
    ],
    data: [
      {
        name: "Contrôle qualité d’un fichier",
        description: "Repérez les lignes incomplètes, les doublons et les formats incohérents.",
        input: "Un échantillon anonymisé, les champs obligatoires et un exemple de format attendu.",
        output: "Un fichier traité, un relevé des anomalies et les règles utilisées."
      },
      {
        name: "Extraction et structuration",
        description: "Transformez des documents ou des notes en données prêtes à exploiter.",
        input: "Des échantillons anonymisés et la liste des champs à extraire.",
        output: "Un tableau structuré avec les valeurs incertaines signalées pour vérification."
      }
    ]
  },
  videoSample: {
    label: "Démo du studio",
    name: "Vidéo produit verticale",
    caption: "Exemple fictif · 14 s · sans son",
    fallback: "Ouvrir la vidéo",
    intro: "Comment montrer en quelques secondes l’intérêt d’un outil de suivi des demandes ? Cette démo créée par le studio montre une accroche, une interface animée et une conclusion lisible sur mobile.",
    transcriptLabel: "Lire le contenu de la vidéo",
    transcript: "Les demandes se dispersent. Trois demandes arrivent par e-mail, formulaire et message. Elles sont regroupées dans un tableau qui distingue les demandes à traiter, les demandes en cours et celles qui sont terminées. Une carte change de colonne pour montrer la prochaine étape.",
    watch: "Voir une démo vidéo",
    workText: "Découvrez une vidéo produit fictive et le parcours de devis que nous avons construit pour notre site.",
    workLink: "Voir les réalisations",
    finalTitle: "Quel type de vidéos voulez-vous produire ?",
    finalText: "Partagez vos plateformes, la cadence souhaitée et un exemple de vos sources. Nous vous proposerons un périmètre de production et un rythme de livraison."
  },
  gigShowcase: {
    title: "Une planche Excel. Des vidéos prêtes à publier.",
    intro: "Le showcase de notre service de création de vidéos : vous envoyez un fichier, vous recevez des vidéos verticales finies pour YouTube Shorts, Reels et TikTok — style, musique, logo et filigrane compris.",
    proof: "Noté 5,0 sur 5 · 16 avis clients · États-Unis, Allemagne, France",
    cta: "Décrire mon projet",
    samplesCta: "Demander des exemples",
    fiverr: "Aussi disponible sur Fiverr",
    fiverrNote: "avis et commandes du service de création de vidéos",
    fallback: "Ouvrir la vidéo",
    aria: "Showreel du service de création de vidéos · 1 min 4 · sans son · textes en anglais",
    transcriptLabel: "Lire le contenu de la vidéo",
    transcript: "Vidéo sans piste audio, textes affichés à l’écran en anglais. « One spreadsheet. One row = one finished video. » Un tableau Excel se remplit : chaque ligne devient une vidéo verticale affichée sur un téléphone, prête à publier. « You choose the look. » Huit styles visuels sont proposés — Rose, Cinematic, Modern, Parchment, Twilight, Editorial, Notebook — ainsi qu’un style personnalisé sur demande, avec le choix de votre musique, de vos rushes et de votre logo. « Made for TikTok, Reels & Shorts. » Format vertical 9:16 prêt à publier, texte grand et lisible, logo ou filigrane à la demande. « Viral, unique content for your social media. » Sept jours de vidéos prêtes à publier, puis « You just hit post. » La séquence finale affiche une note de 5,0 sur 16 avis de clients en Allemagne, aux États-Unis et en France, avant un appel à envoyer son fichier au vendeur sur Fiverr."
  },
  videoBrief: {
    request: "Votre demande",
    quote: "Discuter d’un projet",
    samples: "Recevoir des exemples disponibles",
    format: "Format envisagé",
    cadence: "Rythme souhaité",
    choose: "À définir",
    cadences: {
      once: "Campagne ponctuelle",
      recurring: "Production récurrente"
    }
  },
  videoMarketing: {
    meta: {
      title: "Production de vidéos courtes en volume",
      description: "Production en série de vidéos verticales pour TikTok, YouTube Shorts et Instagram Reels. Scripts, montage, sous-titres et livraisons par lots sur devis."
    },
    intro: "Nous produisons vos vidéos courtes en volume pour TikTok, YouTube Shorts et Instagram Reels. Qu’il s’agisse d’alimenter un calendrier éditorial, de décliner des campagnes ou d’exploiter une bibliothèque de contenus, nous cadrons les formats et livrons par lots.",
    homeIntro: "Confiez au studio la production récurrente de vos vidéos verticales. Nous définissons avec vous les séries à produire, les sources à exploiter et le rythme de livraison.",
    homeAction: "Découvrir la production vidéo",
    quote: "Parler de votre projet vidéo",
    deliverablesTitle: "Ce que comprend la production",
    deliverablesIntro: "Le devis précise les étapes confiées au studio, le niveau de montage et les formats à livrer pour chaque canal.",
    deliverables: [
      {
        title: "Sujets, scripts et accroches",
        text: "À partir du brief, nous répartissons les sujets par série. Chaque vidéo se concentre sur une question, une démonstration ou un message. Le script indique l’accroche, la progression et l’action attendue."
      },
      {
        title: "Montage vertical et sous-titres",
        text: "Nous sélectionnons les passages utiles, travaillons le rythme et préparons les textes à l’écran. Le cadrage et les sous-titres sont vérifiés en lecture mobile, avec des marges pour les interfaces des plateformes."
      },
      {
        title: "Exports et suivi des versions",
        text: "Les fichiers sont organisés par série, campagne ou canal. La livraison peut comprendre une version commune et des déclinaisons, avec des noms qui permettent d’identifier la bonne version rapidement."
      }
    ],
    useTitle: "Des contenus qui se prêtent à la production en série",
    uses: [
      {
        title: "Vidéos produit",
        text: "Présentez une fonctionnalité, une démonstration ou un usage concret en un clip vertical.",
        id: "product"
      },
      {
        title: "Extraits de podcasts",
        text: "Sélectionnez des passages qui se comprennent seuls, avec recadrage vertical et sous-titres.",
        id: "podcast"
      },
      {
        title: "Vidéos sans visage",
        text: "Combinez captures d’écran, texte animé et visuels adaptés au sujet, avec une voix off si elle est prévue au devis.",
        id: "faceless"
      },
      {
        title: "Citations animées",
        text: "Mettez en mouvement une phrase issue d’une interview, d’un témoignage autorisé ou d’un texte fourni.",
        id: "quotes"
      },
      {
        title: "Contenus motivationnels",
        text: "Structurez une courte séquence autour d’une idée, d’un récit ou d’un message à retenir.",
        id: "motivation"
      },
      {
        title: "Vidéos pédagogiques",
        text: "Expliquez une étape, un concept ou un geste à l’aide de courts exemples visuels.",
        id: "education"
      }
    ],
    processTitle: "Comment nous organisons un projet en volume",
    processIntro: "Une validation en amont permet de réutiliser les mêmes standards tout au long de la production et de limiter les reprises.",
    process: [
      {
        title: "Cadrer le brief",
        text: "Indiquez l’objectif, le public, les plateformes et le rythme de publication souhaité. Nous examinons un échantillon de vos sources, les droits d’utilisation et les éléments de marque disponibles."
      },
      {
        title: "Valider les premières vidéos",
        text: "Sur un lot représentatif, nous convenons avec vous du ton, du cadrage, du traitement des sous-titres et du circuit de retours. Cette référence guide le reste du montage."
      },
      {
        title: "Produire puis livrer par lots",
        text: "Les vidéos sont produites selon les priorités convenues. Nous regroupons les retours par livraison et vérifions notamment la lisibilité, l’audio et le bon export avant la remise."
      }
    ],
    faqTitle: "Questions sur la production de vidéos en volume",
    faq: [
      {
        q: "Qu’est-ce qui détermine le prix et le calendrier ?",
        a: "Le devis prend en compte le volume, l’état des sources, l’écriture, la voix off éventuelle, la complexité du montage et les versions par canal. Nous convenons des dates et du nombre de validations avant le lancement."
      },
      {
        q: "Puis-je utiliser mes podcasts, webinaires ou vidéos existantes ?",
        a: "Oui, si vous disposez des droits d’utilisation nécessaires. Partagez un échantillon représentatif ou des extraits déjà repérés pour que nous puissions évaluer les formats à produire."
      },
      {
        q: "Les contenus sont-ils adaptés à TikTok, Shorts et Reels ?",
        a: "Nous convenons des canaux à servir et préparons l’export vertical et le placement des sous-titres en conséquence. Les variantes d’accroche, de durée ou d’appel à l’action entrent dans le périmètre convenu."
      },
      {
        q: "Qui publie les vidéos ?",
        a: "La prestation couvre la production des fichiers définis au devis. Vous pouvez les publier depuis vos comptes. Mentionnez les besoins de planification ou de publication dans le brief pour en discuter séparément."
      }
    ],
    resources: "Guides sur la création de vidéos courtes",
    closingTitle: "Préparons votre série de vidéos",
    closingText: "Envoyez le type de contenu, les plateformes visées et le rythme souhaité. Si vous avez déjà des vidéos sources, joignez un lien vers un exemple.",
    sampleRequest: "Demander des exemples",
    sampleNote: "Indiquez le format et le style recherchés. Nous pourrons vous orienter vers les exemples disponibles qui correspondent à votre brief.",
    productionModesTitle: "Une production adaptée à votre organisation",
    productionModes: [
      {
        title: "Pour les marques et les créateurs",
        text: "Précisez le rythme de publication et vos sources. Nous pouvons cadrer une campagne ponctuelle ou une production régulière, avec la cadence et les livraisons définies au devis."
      },
      {
        title: "Pour les agences",
        text: "Indiquez si vos contenus doivent suivre la charte d’un client ou être remis en marque blanche. Le devis précise les règles de validation et les modalités de remise."
      }
    ]
  },
  siteOrganization: {
    "joinMeta": {
      "title": "Rejoindre le réseau d’annotateurs",
      "description": "Proposez votre profil pour de futurs projets d’annotation ou de transcription chez The Wealthy Walk."
    },
    "fiverrTitle": "Avis clients sur Fiverr",
    "fiverrText": "La prestation de vidéos courtes est évaluée sur Fiverr. Consultez les avis publics sur la fiche du service.",
    "fiverrLink": "Lire les avis sur Fiverr",
    "portfolioTitle": "Démonstration d’annotation",
    "webWork": "Projet web interne",
    "sourcesTitle": "Ce que vous pouvez fournir",
    "sources": [
      "Un tableur avec les sujets, scripts ou citations à produire.",
      "Des textes, rushes vidéo ou extraits audio dont vous avez les droits.",
      "Une charte graphique, un logo ou des références de style."
    ],
    "pilotTitle": "Commencer par un pilote",
    "pilotText": "Envoyez une description de la tâche et des règles. Si un pilote convient, nous fixons ensemble l’échantillon, les critères de contrôle et le format de sortie avant de traiter un lot plus large.",
    "afterVideo": "Autres prestations"
  },
  annotatorNetwork: {
    "intro": "Proposez votre profil pour être considéré pour de futurs projets d’annotation ou de transcription.",
    "progress": "Étape",
    "stepLabels": ["Identité", "Langues", "Spécialités", "Expérience", "Disponibilité", "Consentement"],
    "next": "Suivant",
    "back": "Retour",
    "submit": "Envoyer ma candidature",
    "addLanguage": "Ajouter une langue",
    "removeLanguage": "Supprimer",
    "requiredHint": "* Obligatoire",
    "adultLabel": "18 ans ou plus",
    "yes": "Oui",
    "no": "Non",
    "fileTooLarge": "Le CV doit faire 5 Mo ou moins.",
    "stepsForm": [
      { "title": "Identité", "fields": { "name": ["Nom complet", "Votre nom complet"], "email": ["Adresse e-mail", "vous@exemple.com"], "whatsapp": ["WhatsApp", "+00 000 000 000"], "country": ["Pays", "Votre pays"], "city": ["Ville", "Votre ville"], "timezone": ["Fuseau horaire", "Africa/Lagos ou UTC+1"] } },
      { "title": "Langues", "fields": {} },
      { "title": "Spécialités", "fields": {} },
      { "title": "Expérience", "fields": {} },
      { "title": "Disponibilité", "fields": {} },
      { "title": "Consentement", "fields": {} }
    ],
    "language": "Langue", "dialect": "Dialecte", "nativeLanguage": "Langue maternelle ?", "readLevel": "Niveau lu", "writtenLevel": "Niveau écrit", "spokenLevel": "Niveau oral",
    "levelPlaceholder": "Choisir A1–C2 ou natif", "levels": ["A1", "A2", "B1", "B2", "C1", "C2", "Natif"],
    "specialties": {
      "image": "Image", "image_classification": "Classification", "image_boxes": "Boîtes englobantes", "image_polygons": "Polygones", "image_segmentation": "Segmentation", "image_keypoints": "Points clés",
      "text": "Texte", "text_classification": "Classification", "text_ner": "NER", "text_sentiment": "Sentiment", "text_ai_evaluation": "Évaluation de réponses IA", "text_translation": "Traduction",
      "audio": "Audio", "audio_transcription": "Transcription", "audio_timestamps": "Horodatage", "audio_speakers": "Identification des locuteurs"
    },
    "experience": {
      "primarySpecialty": "Modalité de données principale",
      "primaryOptions": [["image", "Image"], ["text", "Texte"], ["audio", "Audio"]],
      "level": "Niveau d’expérience", "levels": [["beginner", "Débutant"], ["under2", "Moins de 2 ans"], ["2to5", "2 à 5 ans"], ["over5", "Plus de 5 ans"]],
      "platforms": "Plateformes utilisées", "tools": "Outils", "toolOptions": ["CVAT", "Label Studio", "Labelbox", "Autre"], "domains": "Domaines ou jeux de données traités",
      "annotationVolume": "Volume approximatif annoté ou nombre d’éléments", "annotationVolumePh": "ex. 5 000 images, 300 heures audio ou pas encore applicable",
      "educationTitle": "Études et parcours professionnel", "educationLevel": "Niveau d’études le plus élevé", "educationLevels": [["none", "Aucun diplôme"], ["secondary", "Secondaire / lycée"], ["vocational", "Formation professionnelle ou technique"], ["bachelor", "Licence / bachelor"], ["master", "Master"], ["doctorate", "Doctorat"], ["other", "Autre"]],
      "diploma": "Diplôme, titre ou qualification", "diplomaPh": "ex. Licence en génie mécanique", "fieldOfStudy": "Domaine d’études ou spécialité technique", "fieldOfStudyPh": "ex. cardiologie, mécanique automobile, génie civil", "institution": "École, université ou centre de formation", "graduationYear": "Année d’obtention (facultatif)", "certifications": "Certifications ou licences professionnelles",
      "professionalTitle": "Situation professionnelle actuelle", "workerType": "Statut de travail", "workerTypes": [["individual", "Particulier"], ["freelancer_registered", "Freelance déclaré"], ["company", "Entreprise ou agence"], ["student", "Étudiant(e)"], ["other", "Autre"]], "instructionFollowing": "Capacité à suivre des consignes détaillées", "instructionLevels": [["basic", "J’ai besoin d’un accompagnement"], ["good", "Je suis des guidelines détaillées de façon autonome"], ["excellent", "J’applique des règles complexes et signale les ambiguïtés"]], "professionalStatus": "Statut actuel", "professionalStatuses": [["student", "Étudiant(e)"], ["employed", "Salarié(e)"], ["self_employed", "Indépendant(e)"], ["freelancer", "Freelance"], ["job_seeking", "En recherche d’emploi"], ["other", "Autre"]],
      "currentOccupation": "Quel est votre métier ou activité actuelle ?", "currentOccupationPh": "ex. infirmier, mécanicien, traducteur, ingénieur, étudiant", "industryExpertise": "Expertise métier et secteurs maîtrisés", "industryExpertisePh": "ex. médecine, mécanique automobile, génie civil, finance, droit, agriculture ; indiquez les sous-spécialités et années si utile", "professionalExperience": "Expérience professionnelle et secteurs", "professionalExperiencePh": "Décrivez vos emplois actuels ou passés, secteurs, responsabilités et années de pratique.", "qualityExperience": "Expérience en contrôle, revue ou vérification", "qualityExperiencePh": "ex. relecture, inspection, double contrôle, tâches de référence, revue par un pair, contrôles de sécurité", "projectExample": "Projet ou expertise métier pertinente", "projectExamplePh": "Décrivez un projet, type de document, procédure ou sujet technique que vous comprenez, même sans expérience en annotation.",
      "portfolio": "Lien portfolio (facultatif)", "cv": "CV (PDF ou DOCX, 5 Mo maximum)"
    },
    "availability": { "hours": "Heures disponibles par semaine", "slots": "Créneaux préférés", "computer": "Ordinateur disponible", "internet": "Connexion internet", "headset": "Casque disponible", "rate": "Tarif horaire souhaité en USD", "paymentMethod": "Mode de paiement préféré", "paymentMethods": [["paypal", "PayPal"], ["payoneer", "Payoneer"], ["tipalti", "Tipalti"], ["bank_transfer", "Virement bancaire"], ["other", "Autre"], ["not_yet", "Pas encore décidé"]], "paymentNote": "C’est seulement une préférence. N’écrivez aucun numéro de compte ni coordonnée bancaire ici." },
    "consentDetails": "L’inscription est gratuite et aucun frais n’est demandé aux candidats. Elle ne garantit ni mission ni revenu. Une invitation de projet indiquera le périmètre, la rémunération et les conditions avant votre acceptation. Nous utiliserons ces informations pour examiner votre profil et vous contacter pour les projets pertinents. Créez un mot de passe pour vérifier votre e-mail et accéder à votre compte candidat.",
    "sensitiveContentConsent": "Je comprends que certains projets peuvent contenir des contenus sensibles ou réglementés. Je suivrai les consignes d’accès, de confidentialité et de traitement propres à chaque projet.",
    "password": "Mot de passe du compte",
    "passwordConfirmation": "Confirmer le mot de passe",
    "passwordRules": "Utilisez au moins 12 caractères avec une majuscule, une minuscule, un chiffre et un caractère spécial.",
    "privacyConsent": "J’accepte la politique de confidentialité et le traitement des données de ma candidature.",
    "honeypot": "Laissez ce champ vide",
    "stepsTitle": "Comment les profils sont examinés",
    "steps": [
      "Envoyez votre profil.",
      "Nous examinons les langues, les tâches et les disponibilités indiquées.",
      "Un court exercice de sélection peut être proposé si une mission correspond.",
      "Nous contactons les personnes retenues avec les détails du projet."
    ],
    "notice": "Cette inscription exprime un intérêt. Elle ne garantit ni mission, ni délai de réponse, ni revenu.",
    "formTitle": "Proposer mon profil",
    "fields": {
      "name": [
        "Nom",
        "Votre nom"
      ],
      "email": [
        "Adresse e-mail",
        "vous@exemple.com"
      ],
      "country": [
        "Pays",
        "Algérie"
      ],
      "zone": [
        "Fuseau horaire",
        "UTC+1 ou Africa/Algiers"
      ],
      "languages": [
        "Langues et niveaux déclarés",
        "Ex. français — courant"
      ],
      "availability": [
        "Disponibilité générale",
        "Ex. 10 heures par semaine"
      ],
      "experience": [
        "Expérience (facultatif)",
        "Décrivez brièvement une expérience ou un exercice pertinent"
      ],
      "portfolio": [
        "Lien vers un portfolio (facultatif)",
        "https://"
      ]
    },
    "tasksTitle": "Tâches recherchées ou déjà pratiquées",
    "tasks": {
      "transcription": "Transcription",
      "classification": "Classification de texte",
      "annotation": "Annotation de texte",
      "quality": "Contrôle qualité"
    },
    "consent": "J’accepte que The Wealthy Walk utilise ces informations pour examiner mon profil et me contacter au sujet de futurs projets.",
    "privacy": "Ces informations servent à l’examen des profils et à la prise de contact.",
    "unavailable": "Le formulaire est indisponible pour le moment. Écrivez au studio pour connaître la marche à suivre.",
    "success": "Votre candidature a bien été transmise. Consultez votre e-mail pour vérifier votre adresse. Nous examinerons votre profil si une mission correspond.",
    "candidateLoginLink": "Ouvrir la connexion candidat",
    "invalid": "Vérifiez les champs obligatoires, les niveaux de langue, les spécialités, le CV et le consentement.",
    "subject": "Candidature au réseau d’annotateurs"
  },
  candidateAuth: {
    loginTitle: "Connexion candidat",
    loginIntro: "Accédez à votre compte candidat après avoir vérifié votre adresse e-mail.",
    accountTitle: "Compte candidat",
    email: "Adresse e-mail",
    password: "Mot de passe",
    newPassword: "Nouveau mot de passe",
    passwordConfirmation: "Confirmer le mot de passe",
    passwordRules: "Utilisez au moins 12 caractères avec une majuscule, une minuscule, un chiffre et un caractère spécial.",
    login: "Se connecter",
    logout: "Se déconnecter",
    forgotPassword: "Mot de passe oublié ?",
    forgotTitle: "Réinitialiser votre mot de passe",
    forgotIntro: "Saisissez l’adresse utilisée pour votre candidature. Si un compte existe, nous enverrons un lien de réinitialisation.",
    sendReset: "Envoyer le lien",
    resetSent: "Si un compte existe pour cette adresse, un lien a été envoyé. Vérifiez votre boîte et vos courriers indésirables.",
    resetTitle: "Choisir un nouveau mot de passe",
    resetPassword: "Enregistrer le nouveau mot de passe",
    resetDone: "Votre mot de passe a été modifié. Vous pouvez maintenant vous connecter.",
    backToLogin: "Retour à la connexion",
    verified: "Votre adresse e-mail est vérifiée. Vous pouvez maintenant vous connecter.",
    invalidToken: "Ce lien est invalide ou expiré. Demandez-en un nouveau si nécessaire.",
    loginInvalid: "L’e-mail ou le mot de passe est incorrect, ou l’adresse n’est pas vérifiée.",
    passwordInvalid: "Le mot de passe ne respecte pas les règles ou les deux mots de passe sont différents.",
    unavailable: "Le service de compte est momentanément indisponible. Réessayez plus tard.",
    applicationStatus: "Statut de la candidature",
    score: "Score",
    emailVerified: "E-mail vérifié",
    emailNotVerified: "E-mail non vérifié",
  },
  annotatorTests: {
    eyebrow: "Test de démonstration",
    title: "Mini-tests par spécialité",
    description: "Ces tests de cinq questions sont des démonstrations. Les réponses sont corrigées côté serveur et ne figurent pas dans le code de la page.",
    specialties: { image: "Image", text: "Texte", audio: "Audio" },
    submit: "Corriger mes réponses",
    invalid: "Choisissez une spécialité valide.",
    result: "Score : {correct}/{total} ({percent} %).",
    saved: "Ce résultat a été enregistré dans la fiche du candidat."
  },
  admin: {
    title: "Candidatures d’annotateurs",
    description: "Espace d’administration privé",
    loginRequired: "L’authentification admin est requise.",
    databaseUnavailable: "La base de données n’est pas connectée. Définissez MONGODB_URI avant d’utiliser cet espace.",
    filters: "Filtres",
    language: "Langue",
    specialty: "Spécialité",
    level: "Niveau",
    country: "Pays",
    availability: "Disponibilité",
    status: "Statut",
    all: "Tous",
    apply: "Filtrer",
    clear: "Effacer",
    count: "candidatures",
    score: "Score",
    partial: "score partiel sur 60",
    full: "sur 100",
    details: "Voir la fiche",
    back: "Retour à la liste",
    identity: "Identité",
    emailVerification: "Vérification e-mail",
    verified: "Vérifié",
    notVerified: "Non vérifié",
    contact: "Contact",
    languages: "Langues",
    native: "maternelle",
    specialties: "Spécialités",
    primarySpecialty: "Modalité principale",
    experience: "Expérience",
    annotationExperience: "Expérience en annotation",
    workerType: "Statut de travail",
    instructionFollowing: "Suivi des consignes",
    annotationVolume: "Volume annoté",
    platforms: "Plateformes",
    domains: "Domaines",
    education: "Études",
    fieldOfStudy: "Domaine d’études",
    institution: "Établissement",
    certifications: "Certifications",
    currentWork: "Activité actuelle",
    industryExpertise: "Expertise métier",
    professionalExperience: "Expérience professionnelle",
    qualityExperience: "Expérience qualité",
    projectExample: "Projet ou expertise métier",
    portfolio: "Portfolio",
    availabilityDetails: "Disponibilité et matériel",
    hours: "Heures disponibles",
    slots: "Créneaux préférés",
    internet: "Internet",
    equipment: "Matériel",
    paymentMethod: "Mode de paiement",
    sensitiveContent: "Accord contenus sensibles",
    consented: "Accord donné",
    notConsented: "Pas d’accord",
    cv: "CV",
    downloadCv: "Télécharger le CV",
    noCv: "Pas de CV",
    notes: "Notes admin",
    addNote: "Ajouter une note",
    notePlaceholder: "Note interne",
    update: "Mettre à jour",
    delete: "Supprimer définitivement le candidat",
    deleteConfirm: "Supprimer définitivement ce candidat et toutes ses données ?",
    export: "Exporter en CSV",
    statusOptions: [["new", "Nouveau"], ["tested", "Testé"], ["validated", "Validé"], ["reserve", "En réserve"], ["rejected", "Refusé"]],
    noResults: "Aucune candidature ne correspond à ces filtres.",
    saved: "Enregistré.",
    scoreBreakdown: "Détail du score",
    test: "Test",
    tests: "Tests",
    takeTest: "Ouvrir le test",
    noTest: "Pas encore de test"
  },
  projectFields: {
    "video": [
      {
        "name": "platforms",
        "label": "Plateformes prévues",
        "placeholder": "TikTok, YouTube Shorts, Instagram Reels"
      },
      {
        "name": "videoVolume",
        "label": "Volume approximatif",
        "placeholder": "Nombre indicatif ou « à définir »"
      },
      {
        "name": "materials",
        "label": "Matériaux disponibles",
        "placeholder": "Tableur, textes, rushes, consignes de marque…"
      }
    ],
    "data": [
      {
        "name": "dataType",
        "label": "Type de données",
        "placeholder": "Texte, audio, transcriptions…"
      },
      {
        "name": "dataLanguages",
        "label": "Langues du projet",
        "placeholder": "Français, darija algérienne…"
      },
      {
        "name": "guidelines",
        "label": "Consignes disponibles",
        "placeholder": "Référentiel, conventions ou critères de contrôle"
      },
      {
        "name": "dataVolume",
        "label": "Volume estimé",
        "placeholder": "Nombre de lignes ou durée audio"
      },
      {
        "name": "outputFormat",
        "label": "Format de livraison attendu",
        "placeholder": "CSV, JSONL ou autre format convenu"
      }
    ],
    "web": [
      {
        "name": "siteGoal",
        "label": "Objectif du site",
        "placeholder": "Présenter une activité, recevoir des demandes…"
      },
      {
        "name": "sitePages",
        "label": "Pages souhaitées",
        "placeholder": "Accueil, services, contact…"
      },
      {
        "name": "siteExisting",
        "label": "Site existant (le cas échéant)",
        "placeholder": "Adresse du site"
      }
    ]
  },
  annotationPortfolio: {
    "view": "Voir un exemple d’annotation",
    "contact": "Me contacter pour un projet",
    "spotlight": "Annotation et transcription pour les équipes IA",
    "spotlightText": "Examinez un échantillon fictif en français et en darija algérienne, comparez les décisions d’annotation et téléchargez le résultat.",
    "sampleTitle": "Échantillon annoté de messages de support",
    "sampleIntro": "Ces messages fictifs illustrent une tâche de classification d’intention. L’export conserve le texte d’origine et l’identifiant de chaque ligne.",
    "languagesTitle": "Langues de l’échantillon",
    "languages": {
      "fr": "Français",
      "ar-DZ": "Darija algérienne"
    },
    "rulesTitle": "Consignes de l’exercice",
    "rules": [
      {
        "label": "track_order",
        "text": "Demande d’information sur l’état ou la livraison d’une commande."
      },
      {
        "label": "return_request",
        "text": "Intention explicite de renvoyer un article."
      },
      {
        "label": "account_access",
        "text": "Difficulté à se connecter à un compte."
      },
      {
        "label": "needs_review",
        "text": "Plusieurs intentions ou informations insuffisantes. La ligne est signalée pour vérification."
      }
    ],
    "oneLabel": "Une étiquette par ligne. Si le message ne permet pas un choix unique, appliquez la règle de revue.",
    "recordsTitle": "Décisions d’annotation",
    "reasons": {
      "A01": "Le message demande où en est la commande.",
      "A02": "« Où est ma commande ? » La question porte sur le suivi.",
      "A03": "Le retour de l’article est explicitement demandé.",
      "A04": "« Je veux retourner cet article. » La demande de retour est claire.",
      "A05": "« Je n’ai pas pu accéder à mon compte. » Le problème concerne la connexion.",
      "A06": "Le retour et l’accès au compte sont tous deux mentionnés. La règle demande de signaler la ligne.",
      "A07": "Le message ne précise pas la raison de la demande d’aide."
    },
    "review": "À vérifier",
    "downloadTitle": "Jeu de données de démonstration",
    "downloadText": "Les fichiers contiennent les mêmes lignes que la page, avec la langue, le texte d’origine, l’étiquette et le statut de revue.",
    "csv": "Télécharger le CSV",
    "jsonl": "Télécharger le JSONL",
    "transcriptionTitle": "Méthode de transcription",
    "transcriptionText": "Avant de transcrire, je vérifie si le projet demande un verbatim ou un texte nettoyé, des horodatages et des identifiants de locuteurs. Les passages inaudibles ou les changements de langue sont signalés selon la convention du projet.",
    "formHint": "Indiquez le type de tâche, les langues, les consignes disponibles et le format de livraison attendu."
  },
  dataDemo: {
    title: "Contrôle qualité de données",
    intro: "Essayez les contrôles sur un jeu de données fictif. Repérez les adresses manquantes, les doublons et les formats invalides.",
    start: "Vérifier les lignes",
    reset: "Réinitialiser",
    issues: "Afficher les anomalies",
    row: "Ligne",
    name: "Nom",
    email: "E-mail",
    status: "État",
    pending: "À vérifier",
    valid: "Valide",
    missing: "E-mail manquant",
    duplicate: "Doublon",
    invalid: "Format invalide",
    result: "{issues} lignes à vérifier sur {total}.",
    contact: "Demander un contrôle qualité"
  },
  dataAnnotation: {
    navLabel: "Annotation de données",
    eyebrow: "Annotation de données",
    title: "Annotation d’images, de texte et audio",
    intro: "Un service d’agence pour préparer des jeux de données annotés avec un périmètre défini, des consignes documentées et des points de contrôle.",
    heroPanelKicker: "Un workflow vérifiable",
    heroPanelTitle: "Du brief à l’export convenu",
    heroPanelIntro: "Le projet est contrôlé à trois étapes avant une livraison plus importante.",
    heroPanelSteps: ["Brief et référentiel", "Pilote représentatif", "Lot revu et export convenu"],
    modalitiesTitle: "Trois modalités de données",
    modalities: [
      { title: "Image", text: "Classification, boîtes, polygones, segmentation et points clés pour les workflows de vision par ordinateur." },
      { title: "Texte", text: "Classification, NER, sentiment, évaluation de réponses IA et traduction selon votre référentiel." },
      { title: "Audio", text: "Transcription, horodatage et identification des locuteurs, y compris pour des enregistrements multilingues ou mixtes." }
    ],
    methodTitle: "Une méthode cadrée et vérifiable",
    methodIntro: "Nous commençons par un échantillon représentatif, alignons les règles, puis élargissons après validation des premiers contrôles.",
    deliveryTitle: "Formats de livraison",
    delivery: ["CSV", "JSONL", "Un format défini dans le brief", "L’export de l’outil d’annotation utilisé pour le projet"],
    privacyTitle: "Confidentialité",
    privacy: "Les accès, le canal de transfert, la durée de conservation et les étapes de suppression sont convenus avant tout transfert de données client. Les démonstrations publiques de cette page n’utilisent pas de données client.",
    pilotTitle: "Commencer par un pilote",
    pilotText: "Partagez la tâche, un échantillon représentatif et le résultat attendu. Nous définissons les critères d’acceptation et la revue avant un lot plus important.",
    pilotCta: "Démarrer un pilote",
    joinCta: "Rejoindre le réseau",
    demosTitle: "Démonstrations",
    demosIntro: "Exemples synthétiques uniquement. Ils illustrent le format d’annotation et ne constituent ni un travail client ni une promesse de performance.",
    demoLabel: "Démonstration",
    imageDemoTitle: "Boîtes et polygones sur image",
    imageDemoAlt: "Exemple synthétique d’annotation d’image avec une boîte et un polygone",
    imageDemoText: "La boîte et le polygone sont des exemples synthétiques simples pour expliquer les exports géométriques.",
    audioDemoTitle: "Transcription audio, locuteurs et horodatage",
    audioDemoSynthetic: "Audio de repérage synthétique généré par cette page ; il contient des tonalités, pas de voix humaine ni de données client.",
    audioTestCta: "Essayer le mini-test audio",
    modalityPages: {
      image: {
        meta: { title: "Annotation d’images | The Wealthy Walk", description: "Classification d’images, boîtes, polygones, segmentation et points clés avec pilote cadré et exports revus." },
        eyebrow: "Annotation d’images", title: "Annotation d’images pour les workflows de vision", promise: "Préparez vos jeux d’images avec des classes, règles géométriques et points de contrôle convenus avant livraison.",
        useCasesTitle: "Cas d’usage", useCases: ["Classification d’images", "Boîtes englobantes", "Polygones et segmentation", "Points clés lorsque le brief le prévoit"],
        tasksTitle: "Tâches à cadrer", tasks: ["Définir ou appliquer un référentiel", "Annoter des lots représentatifs", "Signaler les images ambiguës ou incomplètes", "Vérifier les champs obligatoires et identifiants"],
        controlsTitle: "Contrôles", controls: ["Les omissions et chevauchements de classes sont signalés", "Les contours des boîtes et polygones suivent la règle écrite", "Les cas incertains sont séparés pour revue"],
        formatsTitle: "Formats de livraison", formats: ["COCO", "YOLO", "CSV ou JSONL si convenu", "Export de l’outil d’annotation choisi"],
        exampleTitle: "Boîtes et polygones : exemple synthétique", exampleText: "L’image ci-dessous est une démonstration créée pour ce site. Ce ne sont pas des données client ni une promesse de performance.",
        faqTitle: "Questions sur l’annotation d’images", faq: [{ q: "Pouvez-vous utiliser notre référentiel ?", a: "Oui. Nous partons des classes, exclusions et exemples fournis, puis testons les règles sur un échantillon représentatif." }, { q: "Comment démarrer ?", a: "Envoyez une description de la tâche et un échantillon sûr via la demande de pilote. Nous convenons du périmètre et de l’export avant un lot plus important." }],
        cta: "Demander un pilote", sampleLink: "Voir l’exemple image", ctaTitle: "Vous avez des images à annoter ?", ctaText: "Indiquez la tâche, les classes et l’export attendu pour cadrer un pilote représentatif."
      },
      text: {
        meta: { title: "Annotation de texte | The Wealthy Walk", description: "Classification de texte, entités, sentiment, évaluation de réponses IA et traduction avec règles documentées et exports revus." },
        eyebrow: "Annotation de texte", title: "Annotation de texte pour vos jeux de données langage et IA", promise: "Appliquez un référentiel documenté au texte en conservant la source, les langues et les marqueurs d’incertitude.",
        useCasesTitle: "Cas d’usage", useCases: ["Classification d’intention et de catégorie", "Reconnaissance d’entités", "Sentiment", "Évaluation de réponses IA et traduction"],
        tasksTitle: "Tâches à cadrer", tasks: ["Définir les étiquettes et exemples", "Conserver les champs sources obligatoires", "Marquer les ambiguïtés pour une seconde revue", "Préparer des exports CSV ou JSONL"],
        controlsTitle: "Contrôles", controls: ["Une étiquette ou la règle multi-étiquette convenue par ligne", "Les changements de langue et le texte source sont conservés", "Champs manquants, doublons et incertitudes repérables"],
        formatsTitle: "Formats de livraison", formats: ["CSV", "JSONL", "Texte source avec étiquettes et marqueurs de revue", "Format défini dans le brief"],
        exampleTitle: "Français et darija algérienne : exemple synthétique", exampleText: "L’exemple de texte utilise des messages fictifs de support client pour montrer une règle, une étiquette et un marqueur de revue.",
        faqTitle: "Questions sur l’annotation de texte", faq: [{ q: "Pouvez-vous travailler sur du français et de la darija ?", a: "La démonstration publique montre le français et la darija algérienne. Pour un projet, nous confirmons les règles, les relecteurs et les champs attendus pendant le pilote." }, { q: "La traduction est-elle incluse par défaut ?", a: "Non. La traduction est une tâche séparée, incluse lorsque le brief définit la langue cible et les critères d’acceptation." }],
        cta: "Demander un pilote", sampleLink: "Voir l’exemple texte", ctaTitle: "Vous avez du texte à annoter ?", ctaText: "Indiquez les langues, les étiquettes et les champs de sortie. Nous proposerons un pilote représentatif."
      },
      audio: {
        meta: { title: "Annotation audio | The Wealthy Walk", description: "Transcription audio, locuteurs et horodatages avec conventions convenues et formats de livraison revus." },
        eyebrow: "Annotation audio", title: "Annotation audio pour les jeux de données vocaux", promise: "Structurez l’audio avec transcription, tours de parole, horodatages et conventions propres au projet.",
        useCasesTitle: "Cas d’usage", useCases: ["Transcription verbatim ou nettoyée", "Identification des locuteurs", "Horodatages et segments", "Enregistrements multilingues ou mixtes"],
        tasksTitle: "Tâches à cadrer", tasks: ["Transcrire un échantillon représentatif", "Marquer les passages inaudibles ou incertains", "Séparer locuteurs et limites de segments", "Préparer des exports TXT, SRT ou JSON"],
        controlsTitle: "Contrôles", controls: ["Les limites de segments et horodatages sont vérifiés", "Les noms ou IDs des locuteurs suivent la convention", "L’audio incertain est signalé plutôt que deviné"],
        formatsTitle: "Formats de livraison", formats: ["TXT", "SRT", "JSON", "CSV ou autre format convenu dans le brief"],
        exampleTitle: "Transcription, locuteurs et horodatages : exemple synthétique", exampleText: "L’exemple audio du site utilise des tonalités synthétiques et une transcription fictive. Ce n’est ni une voix humaine ni un audio client.",
        faqTitle: "Questions sur l’annotation audio", faq: [{ q: "Gérez-vous le code-switching ?", a: "Oui, lorsque le brief définit les langues et la convention. Les passages incertains restent visibles pour revue." }, { q: "Fournissez-vous des fichiers audio ?", a: "L’exemple public est synthétique. Pour un pilote client, vous fournissez un échantillon autorisé et le format attendu." }],
        cta: "Demander un pilote", sampleLink: "Voir l’exemple audio", ctaTitle: "Vous avez de l’audio à annoter ?", ctaText: "Partagez un échantillon autorisé, les langues et la convention d’horodatage via une demande de pilote."
      }
    },
    miniTest: "Passer le mini-test",
    ctaClient: "Je cherche des annotateurs",
    ctaAnnotator: "Je veux annoter",
    tasksTitle: "Modalités et types de tâches",
    tasks: [
      {
        "title": "Annotation d’images",
        "text": "Classer les images ou dessiner boîtes, polygones, masques de segmentation et points clés selon le référentiel."
      },
      {
        "title": "Annotation de texte",
        "text": "Appliquer les consignes de classification, NER, sentiment, évaluation de réponses ou traduction et signaler les incertitudes."
      },
      {
        "title": "Annotation audio",
        "text": "Transcrire, horodater et identifier les locuteurs en respectant les conventions prévues pour les passages incertains."
      }
    ],
    processTitle: "Méthode de travail et contrôle qualité",
    processIntro: "Nous vérifions les règles sur un petit lot avant de traiter le reste.",
    process: [
      {
        "title": "Lire et appliquer les consignes",
        "text": "Repérer les étiquettes, les exceptions, le traitement des doublons et les champs obligatoires. Valider quelques exemples si une règle est ouverte à interprétation."
      },
      {
        "title": "Signaler les cas incertains",
        "text": "Conserver le texte source et indiquer le motif de revue. En transcription, marquer les passages inaudibles selon la convention convenue."
      },
      {
        "title": "Vérifier puis livrer",
        "text": "Comparer les cas similaires, vérifier les identifiants et les champs obligatoires, puis ouvrir l’export pour vérifier le format et l’encodage."
      }
    ],
    qualityTitle: "Points de vérification",
    quality: [
      "Étiquettes conformes au référentiel",
      "Lignes ambiguës repérables dans le fichier",
      "Identifiants et champs obligatoires vérifiés",
      "CSV ou JSONL selon le cahier des charges"
    ],
    formsTitle: "Deux façons de démarrer",
    formsIntro: "Les clients utilisent le premier formulaire, les annotateurs le second. Les deux arrivent directement au studio.",
    privacyNote: "Vos coordonnées servent uniquement à répondre à votre demande.",
    demoTitle: "Transcription arabe algérienne et française pour jeux de données IA.",
    demoSubtitle: "Commencez par un petit pilote payant. Nous convenons des règles de transcription, du format des segments et des contrôles de qualité avant d’évoluer vers un lot plus grand.",
    beforeAfterLabel: "Extrait avant/après",
    outputFormatLabel: "Format de sortie (CSV / JSONL fictif)",
    exampleCase: "Exemple de cas : un passage bascule du français à la darija ; le marquage suit la règle convenue au lieu de deviner.",
    agreementsBeforeTitle: "Ce qui sera convenu avant tout transfert :",
    agreementsItems: [
      "Accès aux données et confidentialité",
      "Canal de transfert et méthode",
      "Durée de conservation des données",
      "Format de livraison"
    ],
    noCertification: "Pas de certification ni de taux de précision non mesuré promis",
    clients: {
      title: "Vous cherchez des annotateurs ?",
      intro: "Décrivez la tâche. Nous répondons avec un périmètre, un calendrier et un prix — généralement sous un jour ouvré.",
      company: "Entreprise",
      companyPh: "Votre entreprise ou équipe",
      name: "Nom *",
      namePh: "Votre nom",
      email: "E-mail *",
      emailPh: "vous@entreprise.com",
      tasksLabel: "Type de tâche *",
      tasksPh: "Choisissez une tâche",
      volume: "Volume estimé",
      volumePh: "ex. 5 000 images par mois",
      deadline: "Échéance",
      deadlinePh: "Choisissez une échéance",
      message: "Détails du projet *",
      messagePh: "Type de données, guidelines existantes, format de livraison, langues…",
      submit: "Demander des annotateurs",
      success: "Merci — votre demande est bien arrivée. Nous répondons avec un périmètre, un calendrier et un prix.",
      taskTypes: [
        { id: "image", label: "Annotation d’images" },
        { id: "text", label: "Classification de texte / NER" },
        { id: "audio", label: "Étiquetage audio / transcription" },
        { id: "video", label: "Annotation vidéo" },
        { id: "llm", label: "Évaluation de LLM / RLHF" },
        { id: "collection", label: "Collecte de données" },
        { id: "other", label: "Autre / pipeline mixte" }
      ],
      deadlines: [
        { id: "asap", label: "Dès que possible" },
        { id: "month", label: "Sous un mois" },
        { id: "quarter", label: "Ce trimestre" },
        { id: "exploring", label: "Je suis encore en réflexion" }
      ]
    },
    annotators: {
      title: "Vous voulez travailler comme annotateur ?",
      intro: "Rejoignez le pool. Nous vous contactons quand un projet correspond à vos langues et à votre expérience — rémunération à la pièce livrée.",
      name: "Nom *",
      namePh: "Votre nom",
      email: "E-mail *",
      emailPh: "vous@exemple.com",
      country: "Pays ou fuseau horaire",
      countryPh: "ex. Maroc (UTC+1)",
      languages: "Langues dans lesquelles vous pouvez annoter *",
      languagesPh: "ex. français, anglais, arabe",
      experience: "Expérience en annotation *",
      experiencePh: "Choisissez votre niveau",
      availability: "Disponibilité *",
      availabilityPh: "Choisissez votre disponibilité",
      portfolio: "Lien CV ou profil",
      portfolioPh: "LinkedIn, portfolio ou CV (facultatif)",
      message: "Qu’avez-vous déjà annoté ? *",
      messagePh: "Types de tâches, outils, volumes…",
      submit: "Postuler comme annotateur",
      success: "Candidature reçue — nous l’étudions et vous contactons quand un projet correspond à votre profil.",
      requirementsTitle: "Ce que nous recherchons",
      requirements: [
        "Un travail soigné et régulier — guidelines respectées à la lettre",
        "Au moins quelques heures par semaine, de manière fiable",
        "Une communication claire écrite dans la langue du projet",
        "Être prêt à réaliser une courte tâche d’essai rémunérée avant d’intégrer un projet",
        "18 ans révolus"
      ],
      poolTitle: "Fonctionnement du pool",
      poolSteps: [
        {
          title: "1. Candidater",
          text: "Envoyez le formulaire avec vos langues, votre expérience et votre disponibilité. Chaque profil est étudié."
        },
        {
          title: "2. Test d’essai rémunéré",
          text: "Vous annotez un petit échantillon selon les guidelines. Il est payé et met en valeur vos points forts."
        },
        {
          title: "3. Être associé aux projets",
          text: "Quand un projet correspond à vos langues et à votre planning, nous vous invitons — avec la tâche, le taux et le calendrier en clair."
        }
      ],
      experienceLevels: [
        { id: "none", label: "Pas encore d’expérience" },
        { id: "some", label: "Moins d’un an" },
        { id: "year", label: "1 à 3 ans" },
        { id: "senior", label: "3 ans ou plus" }
      ],
      availabilityOptions: [
        { id: "few-hours", label: "Quelques heures par semaine" },
        { id: "parttime", label: "Temps partiel (10–20 h/semaine)" },
        { id: "fulltime", label: "Temps plein" }
      ]
    },
    faqTitle: "Questions sur l’annotation de données",
    faq: [
      {
        q: "Comment est tarifée l’annotation ?",
        a: "À la pièce, à l’heure ou en pipeline mensuel, selon la tâche. Vous recevez un devis écrit avec le prix unitaire et le volume estimé avant le démarrage."
      },
      {
        q: "Comment garantissez-vous la qualité ?",
        a: "Des guidelines avec exemples, un jeu de référence pour calibrer les annotateurs, un suivi de l’accord et une seconde revue sur chaque lot. Les lignes incertaines sont signalées plutôt que devinées."
      },
      {
        q: "Quelles langues et quels formats prenez-vous en charge ?",
        a: "Des tâches texte, image, audio et vidéo dans les langues nécessaires à votre projet. La livraison suit votre format — CSV, JSON, JSONL ou l’export de votre outil d’annotation."
      },
      {
        q: "Pouvez-vous travailler dans notre outil d’annotation ?",
        a: "Oui. Si vous utilisez déjà une plateforme d’étiquetage, indiquez laquelle dans le brief et nous y travaillons ou livrons un fichier d’import."
      },
      {
        q: "Comment être recruté comme annotateur ?",
        a: "Utilisez le formulaire de candidature de cette page. Nous étudions chaque profil et vous contactez quand un projet correspond à vos langues et à votre expérience — en commençant par une courte tâche d’essai rémunérée."
      }
    ],
    cta: {
      title: "Un jeu de données à labelliser ?",
      sub: "Parlez-nous de la tâche, du volume et de l’échéance. Nous répondons avec un périmètre et un prix.",
      btn: "Discuter de votre projet d'annotation"
    },
    videoPage: {
      title: "Production de vidéos courtes en volume",
      whatClientSends: "Ce que le client envoie",
      whatReceives: "Ce que reçoit le client",
      howItWorks: "Comment ça fonctionne",
      results: {
        title: "Résultats",
        simpleQuoteVideoExamples: "Exemples simples de vidéos citations",
        styleBoard: "Planche de styles — 4 styles de la même citation",
        deliveryCaption: "Capture d’un fichier de livraison fictif — 023 → 023_boundaries.mp4"
      },
      objections: [
        "Puis-je fournir mes propres vidéos ?",
        "Peut-on reproduire ma charte graphique ?",
        "Comment valider avant le lot entier ?",
        "Comment commander sur Fiverr ?"
      ],
      caseStudyTitle: "Étude de cas",
      caseStudyIntro: "Comment nous avons remis 150 vidéos de citations pour un créateur TikTok",
      caseStudyWhatClientProvided: "Ce que le client a fourni",
      caseStudyStyleValidation: "Validation des styles",
      caseStudyExportOrganization: "Organisation des exports",
      caseStudyWhatWasDelivered: "Ce qui a été livré",
      caseStudyResult: "Livraison et avis, pas des vues ou des ventes que vous n'avez pas mesurées."
    },
    errors: {
      required: "Merci de remplir les champs obligatoires.",
      email: "Merci de saisir une adresse e-mail valide.",
      send: "Votre demande n’a pas pu être envoyée. Réessayez ou écrivez-nous directement.",
      rateLimit: "Trop de tentatives depuis votre connexion. Attendez quelques minutes et réessayez, ou écrivez-nous directement."
    }
  },
  audit: {
    incomplete: "Répondez à toutes les questions pour voir vos priorités.",
    title: "Auto-évaluation de votre site",
    intro: "Vérifiez si un visiteur peut comprendre votre offre et vous contacter facilement. Répondez selon ce que vous avez vérifié sur votre site.",
    yes: "Oui",
    no: "Non",
    unknown: "À vérifier",
    submit: "Voir mes priorités",
    score: "Points confirmés",
    fix: "Commencez par ces corrections",
    verify: "Points à vérifier",
    complete: "Vous avez confirmé tous les points de cette évaluation.",
    contact: "Être accompagné pour améliorer mon site",
    link: "Évaluer mon site",
    checks: [
      {
        question: "Votre offre est-elle claire dès le premier écran ?",
        advice: "Expliquez en une phrase ce que vous faites, pour qui et ce que le client obtient."
      },
      {
        question: "Le bouton de contact ou de devis est-il facile à trouver ?",
        advice: "Placez un bouton d’action principal sur l’accueil et les pages de services."
      },
      {
        question: "Avez-vous vérifié qu’une demande de test arrive dans votre boîte ?",
        advice: "Envoyez un test depuis une autre adresse et vérifiez la réception et la réponse."
      },
      {
        question: "Peut-on utiliser la navigation et le formulaire sur téléphone ?",
        advice: "Ouvrez le site sur un téléphone et suivez le parcours de l’accueil au formulaire."
      },
      {
        question: "Présentez-vous un exemple de réalisation pertinent ?",
        advice: "Ajoutez un projet avec le besoin initial, le livrable et un résultat vérifiable."
      }
    ]
  },
  samples: {
    meta: { title: "Exemples d’annotation de données", description: "Démonstrations de formats d’annotation d’image, de texte et audio. Tous les exemples sont synthétiques, fictifs ou autorisés pour la démonstration." },
    eyebrow: "Démonstrations",
    title: "Voir comment un lot revu peut être livré",
    intro: "Découvrez de petits exemples image, texte et audio avant de demander un pilote. Chaque exemple est identifié et n’utilise pas de données client non déclarées.",
    modalitiesTitle: "Image, texte et audio",
    modalitiesIntro: "Chaque modalité possède ses règles, ses points de revue et ses formats de livraison.",
    demoLabel: "Démonstration",
    viewDetail: "Voir le détail",
    start: "Début", end: "Fin", speaker: "Locuteur", transcript: "Transcription",
    ctaTitle: "Vous avez un jeu de données à annoter ?",
    ctaText: "Envoyez la tâche, un échantillon représentatif sûr et l’export attendu. Nous cadrerons un pilote avant un lot plus important.",
    cta: "Demander un pilote",
    serviceLink: "Découvrir le service data"
  },
  home: {
    slogan: "Where technology meets ambition",
    titleA: "Annotation d’images, de texte et audio pour les équipes IA",
    titleAccent: "",
    sub: "Des consignes claires, des lots revus et des exports propres pour vos jeux de données image, texte et audio.",
    dataAnnotationTitle: "Annotation d’images, de texte et audio",
    dataAnnotationSub: "Commencez par un échantillon représentatif, validez les règles et convenez de l’export avant un lot plus important.",
    ctaPrimary: "Demander un pilote",
    ctaSecondary: "Voir les exemples",
    processTitle: "Un parcours clair du brief à la livraison",
    process: [
      { title: "Brief", text: "Partagez la tâche, les langues, des exemples et le résultat attendu." },
      { title: "Pilote", text: "Nous testons les règles sur un échantillon représentatif avant d’élargir." },
      { title: "Revue", text: "Nous vérifions les étiquettes, les incertitudes, les champs et les contrôles convenus." },
      { title: "Livraison", text: "Vous recevez le lot revu dans le format défini dans le brief." }
    ],
    qualityTitle: "Qualité et confidentialité sont cadrées en amont",
    qualityText: "Les consignes écrites, les marqueurs d’incertitude et les points de seconde revue sont définis avec la tâche. Les accès, transferts, conservation et suppression sont discutés avant tout transfert de données client.",
    visual: {
      eyebrow: "OPÉRATIONS DATA",
      title: "Un jeu de données revu vaut mieux qu’une pile d’étiquettes.",
      text: "Chaque lot commence par une tâche claire, un petit échantillon test et une trace de revue visible.",
      image: "IMAGE",
      textLabel: "TEXTE",
      audio: "AUDIO",
      status: "LOT REVU",
      statusValue: "Prêt pour l’export",
      fields: ["consignes_v2", "marqueur_revue", "export_propre"]
    },
    proof: ["Image · texte · audio", "Français · darija algérienne", "Lots revus · exports propres"],
    work: {
      heading: "Réalisations",
      title: "The Wealthy Walk",
      desc: "Refonte du parcours de demande de devis de notre propre site bilingue.",
      details: "Découvrir les changements",
      before: "Avant",
      beforeText: "Les cartes de service menaient toutes à la même page et le formulaire demandait au prospect de préciser son besoin.",
      after: "Après",
      afterText: "Chaque offre mène à un devis avec le service déjà sélectionné. Le prospect peut répondre aux autres questions sans ressaisir ce choix.",
      demo: "Essayer le parcours"
    },
    lab: {
      title: "Combien de temps pourriez-vous économiser ?",
      intro: "Estimez le temps récupérable chaque mois en automatisant une tâche répétitive.",
      hours: "Heures consacrées à la tâche par semaine",
      share: "Part automatisable estimée (%)",
      result: "Heures récupérables par mois",
      method: "Estimation basée sur 52 semaines par an. Le temps de mise en place et de maintenance reste à prendre en compte.",
      action: "Discuter d’une automatisation"
    },
    learnMore: "Voir le service →",
    blogCta: {
      label: "Regards",
      title: "Depuis le blog.",
      sub: "Tactiques et retours d'expérience applicables cette semaine.",
      btn: "Voir tous les articles"
    },
    cta: {
      title: "Prêt à accélérer ?",
      sub: "Parlez-nous du projet. Nous échangeons avec vous pour définir le périmètre et le calendrier.",
      btn: "Démarrer un projet"
    },
    audience: {
      label: "Choisissez votre parcours",
      title: "Un site, deux parcours clairs",
      intro: "Les clients découvrent les services et démarrent un pilote. Les annotateurs consultent le processus, créent leur compte et déposent leur profil.",
      clientTitle: "J’ai besoin d’un service data ou numérique",
      clientText: "Découvrez l’annotation de données, la sécurité, la vidéo, le web et l’automatisation, puis envoyez un brief ou une demande de pilote.",
      clientLink: "Voir l’espace clients",
      clientCta: "Démarrer un pilote",
      annotatorTitle: "Je veux travailler comme annotateur",
      annotatorText: "Découvrez les informations examinées, remplissez le profil détaillé et accédez à votre compte candidat.",
      annotatorLink: "Aller à l’espace annotateurs",
      accountLink: "Ouvrir la connexion candidat"
    }
  },
  about: {
    groupAlt: "Portrait de groupe devant une façade moderne",
    groupCaption: "Portrait de groupe · Visuel d’illustration",
    portraitAlt: "Portrait de Benabderrahmane Lahouari",
    founderRole: "Fondateur de The Wealthy Walk",
    eyebrow: "Le studio",
    title: "Un studio pour vos projets numériques.",
    sub: "The Wealthy Walk accompagne les PME et les équipes marketing dans leurs projets d’automatisation, de contenu, de développement web et de données.",
    copyTitle: "Une méthode centrée sur votre besoin",
    paragraphs: [
      "The Wealthy Walk est le studio de Benabderrahmane Lahouari. Nous commençons par comprendre votre objectif et ce que vous avez déjà en place.",
      "Pour chaque projet, nous identifions les livrables utiles, les outils à conserver et les étapes qui vous permettront de valider le travail."
    ],
    values: [
      { t: "Objectif défini ensemble", d: "Nous convenons du résultat attendu avant de choisir la solution." },
      { t: "Périmètre écrit", d: "La proposition précise les livrables, le calendrier et le prix." },
      { t: "Livraison adaptée à vos outils", d: "Nous préparons la remise du projet pour que vous puissiez l’utiliser et le faire évoluer." }
    ],
    cta: { title: "Parlons de votre projet", sub: "Présentez votre objectif et ce que vous souhaitez améliorer.", btn: "Nous contacter" }
  },
  forAnnotators: {
    meta: {
      title: "Pour les annotateurs",
      description: "Découvrez comment The Wealthy Walk examine les profils, compétences et disponibilités pour ses futurs projets data."
    },
    eyebrow: "Réseau d’annotateurs",
    title: "Vos compétences font avancer l’IA.",
    intro: "Mettez vos langues et votre expertise métier au service de projets rémunérés en image, texte et audio. Rejoignez notre réseau pour être considéré pour les missions adaptées à votre profil.",
    signupNote: "Inscription gratuite. Les missions dépendent des besoins et de votre qualification ; aucun revenu n’est garanti.",
    apply: "S’inscrire comme annotateur",
    account: "Connexion candidat",
    processLabel: "Le parcours de sélection",
    processTitle: "Du profil à l’invitation projet",
    steps: [
      { title: "Présentez vos compétences", text: "Le profil couvre les langues, dialectes, études, expériences professionnelles, domaines et outils — y compris une expertise extérieure à l’annotation." },
      { title: "Nous examinons le profil", text: "Nous regardons les informations fournies, les disponibilités, le matériel et les types de missions possibles. Un profil ne garantit ni mission ni revenu." },
      { title: "Passez un test pertinent", text: "Lorsqu’un projet correspond, nous pouvons proposer un court test de qualification. L’invitation précise le périmètre, les conditions et la rémunération avant acceptation." },
      { title: "Rejoignez un projet cadré", text: "Les annotateurs retenus reçoivent les consignes du projet, les règles d’accès et les attentes qualité avant tout travail sur les données client." }
    ],
    opportunitiesLabel: "Avant de s’inscrire",
    opportunitiesTitle: "À quoi l’opportunité peut ressembler",
    opportunities: [
      { title: "Des missions rémunérées possibles", text: "Les contributeurs retenus peuvent être invités à des missions rémunérées d’annotation ou de transcription. Chaque invitation précise le périmètre, la disponibilité attendue, la rémunération et les conditions de paiement avant acceptation." },
      { title: "Les connaissances métier comptent", text: "Une expertise médicale, juridique, financière, mécanique, en ingénierie ou dans un autre domaine peut être utile, même si l’annotation est nouvelle pour vous." },
      { title: "Inscription gratuite, sans promesse", text: "Créer un profil ne coûte rien. Cela ne garantit ni mission, ni réponse, ni revenu ; nous contactons les profils lorsqu’ils correspondent à un besoin réel." }
    ],
    transparencyTitle: "Des attentes claires",
    transparencyText: "L’inscription est gratuite. Nous ne demandons ni pièce d’identité ni coordonnées bancaires dans ce formulaire, et aucun frais n’est nécessaire pour être considéré.",
    securityText: "Les données des candidats et les CV sont traités dans l’espace de recrutement protégé. Consultez la politique de confidentialité pour la collecte, l’usage, la conservation et la suppression.",
    heroPanelTitle: "Vos compétences servent aussi hors annotation",
    heroPanelText: "Nous cherchons des langues, des connaissances professionnelles et un travail soigneux — pas uniquement des années sur une plateforme.",
    heroPanelItems: ["Français et darija algérienne", "Médical · juridique · mécanique · ingénierie", "Tâches image · texte · audio"],
    paymentTitle: "Comment la rémunération fonctionne",
    paymentText: "Une invitation précise le périmètre, la charge attendue, le tarif et les conditions de paiement avant votre acceptation. Vous pouvez refuser une invitation. Les missions et revenus dépendent des projets disponibles et de la qualification.",
    requirementsTitle: "Ce qu’il faut prévoir",
    requirements: ["Un ordinateur adapté à la tâche", "Une connexion internet fiable", "Un casque pour les tâches audio", "La capacité à suivre des consignes écrites et protéger les données du projet"],
    testsLabel: "Voir le format",
    testsTitle: "Courtes démonstrations par spécialité",
    testsIntro: "Ces mini-tests montrent le type de qualification possible. Ils sont corrigés côté serveur et ne garantissent pas une mission.",
    testCardText: "Répondez à quelques questions sur la tâche. Le résultat reste une démonstration tant qu’aucun test lié à un projet réel n’est proposé.",
    testCta: "Ouvrir le mini-test"
  },
  services: {
    eyebrow: "Services",
    title: "Vidéo, automatisation, web et données",
    otherIntro: "Le studio accompagne aussi vos projets d’automatisation, de développement web et de traitement de données.",
    quote: "Demander un devis →",
    faqLabel: "FAQ",
    faqTitle: "Questions fréquentes.",
    cta: {
      title: "Pas sûr de vos besoins ?",
      sub: "Décrivez votre besoin et nous vous orienterons vers le service adapté.",
      btn: "Nous parler"
    },
    list: [
      {
        id: "automation",
        name: "IA & Automatisation",
        desc: "Connectez vos outils et automatisez vos tâches récurrentes, de la collecte des informations à leur transmission à la bonne personne.",
        features: ["Agents IA sur mesure", "Automatisation de workflows", "Intégrations API", "Audit de process"]
      },
      {
        id: "video",
        name: "Production de vidéos courtes",
        desc: "Production en série de TikToks, YouTube Shorts et Instagram Reels. Scripts, montage vertical, sous-titres et livraisons par lots selon votre besoin.",
        features: ["Écriture de scripts", "Montage & motion", "Hooks & sous-titres", "Formats multi-plateformes"]
      },
      {
        id: "web",
        name: "Sites vitrine et pages de présentation",
        desc: "Création de sites vitrine et de pages de présentation, intégration de formulaires et amélioration de parcours existants.",
        features: ["Sites vitrine", "Pages de présentation", "Formulaires de contact", "Amélioration de parcours"]
      },
      {
        id: "data",
        name: "Annotation et transcription IA",
        desc: "Classification de texte, transcription selon consignes et contrôle qualité. Consultez l’échantillon en français et en darija algérienne.",
        features: ["Classification de texte", "Transcription", "Contrôle qualité"]
      }
    ],
    faq: [
      { q: "En combien de temps peut-on démarrer ?", a: "Nous convenons d’une date de démarrage après avoir défini les livrables et validé le devis." },
      { q: "Comment sont structurés les tarifs ?", a: "Nous préparons un devis au forfait lorsque les livrables sont définis, et une proposition de suivi pour les besoins récurrents. Les livrables et les conditions figurent dans la proposition avant le démarrage." },
      { q: "Travaillez-vous avec nos outils existants ?", a: "Oui. Nous nous intégrons à la stack que vous utilisez déjà (Slack, Notion, HubSpot, Google Workspace, API maison) au lieu de forcer une migration." },
      { q: "Et si le projet est petit ?", a: "Petit, très bien. Nous vous disons honnêtement au premier appel si le projet est trop petit pour nous et vous orientons vers mieux quand c'est le cas." }
    ]
  },
  contact: {
    eyebrow: "Contact",
    title: "Parlez-nous du projet.",
    sub: "Décrivez votre objectif, le résultat attendu et votre échéance si vous en avez une.",
    form: {
      service: "Service souhaité",
      serviceOptional: "À déterminer",
      emailDirect: "Écrire à",
      unavailable: "Pour discuter de votre projet, envoyez-nous un e-mail.",
      errFieldLength: "Limitez chaque détail du projet à 300 caractères.",
      errSend: "Le message n’a pas pu être envoyé. Réessayez ou écrivez-nous par e-mail.",
      name: "Nom *",
      namePh: "Votre nom",
      email: "Email *",
      emailPh: "vous@entreprise.com",
      company: "Entreprise (facultatif)",
      companyPh: "Votre entreprise ou équipe",
      dataType: "Type de données",
      dataTypeOptional: "Choisissez un type",
      dataTypeOptions: ["Image", "Texte", "Audio", "Vidéo", "Mixte ou autre"],
      volume: "Volume estimé",
      volumePh: "ex. 5 000 images ou 300 heures audio",
      languages: "Langues",
      languagesPh: "ex. français, darija algérienne",
      outputFormat: "Format attendu",
      outputFormatPh: "ex. CSV, JSONL, COCO, SRT",
      timeline: "Calendrier",
      timelinePh: "Date cible ou fenêtre de livraison",
      sensitiveNote: "N’envoyez pas de données sensibles via ce formulaire. Partagez uniquement un échantillon sûr et autorisé après accord du périmètre.",
      subject: "Sujet",
      subjectPh: "De quoi s'agit-il ?",
      message: "Message *",
      messagePh: "Objectifs, délais, budget indicatif — tout ce qui est utile.",
      submit: "Envoyer le message",
      errRequired: "Merci de renseigner nom, email et message.",
      errEmail: "Merci de saisir une adresse email valide."
    },
    info: [
      { h: "Types de mission", p: "Forfait projet, retainer ou équipe dédiée — ce qui correspond à l'objectif." },
      { h: "Organisation", p: "Collaboration à distance. Les accès, les échanges et la livraison sont définis pour chaque projet." }
    ]
  },
  sent: {
    title: "Message envoyé",
    text: "Merci{comma} — votre message a bien été reçu et nous vous recontacterons.",
    back: "Retour à l'accueil",
    services: "Voir les services"
  },
  notFound: {
    title: "404 — Page introuvable",
    text: "La page que vous cherchez n'existe pas ou a été déplacée.",
    back: "Retour à l'accueil",
    contact: "Nous contacter"
  },
  footer: {
    text: "Studio de services numériques piloté par l'IA. Nous construisons systèmes, contenus et produits qui font avancer les entreprises.",
    company: "Entreprise",
    services: "Services",
    rights: "Tous droits réservés."
  },
  securityPage: {
    eyebrow: "Pour les clients",
    title: "Sécurité et conformité",
    meta: { title: "Sécurité et conformité | The Wealthy Walk", description: "Notre approche du contrôle des accès, de la confidentialité, de la qualité et des opérations de données." },
    intro: "Lorsque vous confiez des données sensibles, vous devez savoir qui y accède, comment le travail est contrôlé et ce que deviennent les fichiers. Nous cadrons ces contrôles avec vous avant le pilote.",
    lastUpdated: "Page de travail · validation opérationnelle et juridique requise avant tout engagement de production",
    sections: [
      { h: "1. Cadrer les accès avant le travail", p: "Nous commençons par le jeu de données, la tâche, les utilisateurs, les livrables et la durée de conservation réellement nécessaires. Les données client ne doivent pas être envoyées via un formulaire public. Un NDA, un accord de traitement des données ou un addendum sécurité propre au projet peut être conclu avant l’accès. Point à documenter avant de s’appuyer sur ce contrôle : publier les modèles contractuels et les sous-traitants définitifs après validation de la configuration de production." },
      { h: "2. Contrôles d’accès pratiques", p: "L’application actuelle conserve les CV hors du répertoire public, protège l’administration par authentification, limitation de débit et protection CSRF, et ne stocke pas les mots de passe dans la fiche candidat. En production, l’accès doit utiliser HTTPS, des secrets privés et le moindre privilège nécessaire à la tâche. Point à documenter avant de s’appuyer sur ce contrôle : documenter l’hébergement, la base, le stockage, les sauvegardes et la revue des accès de production." },
      { h: "3. Qualification des candidats", p: "Nous recueillons les langues, la langue maternelle, l’expertise métier, l’expérience, la capacité à suivre des consignes détaillées, la disponibilité et les éléments d’adéquation au projet avant le test. La vérification de l’e-mail confirme le contrôle de l’adresse ; elle ne remplace pas une vérification d’identité. Si un projet l’exige, l’identité ou le paiement doivent être vérifiés par un parcours sécurisé séparé, pas par ce formulaire public." },
      { h: "4. Contenus sensibles ou réglementés", p: "Les candidats reconnaissent explicitement que certains projets peuvent contenir des contenus sensibles ou réglementés et doivent suivre les règles d’accès, de confidentialité et de traitement fournies pour le projet. L’accès doit être limité aux personnes qualifiées qui acceptent ces consignes. Point à documenter avant de s’appuyer sur ce contrôle : définir la procédure finale d’escalade et de notification d’incident dans chaque contrat client." },
      { h: "5. Qualité et revue", p: "Un pilote peut définir le schéma, les exemples, les cas limites, les éléments de référence, les étapes de revue et le format d’export avant un lot plus important. Nous pouvons appliquer une seconde revue et signaler l’incertitude plutôt que deviner. Le site n’invente ni précision, ni délai, ni taille d’équipe, ni certification ; toute preuve de projet doit être réelle et approuvée avant publication." },
      { h: "6. Livraison, conservation et suppression", p: "Le format de livraison et le mode de transfert doivent être convenus par écrit. Évitez les liens publics pour les jeux de données client. Les fichiers, fiches candidats et supports de test doivent être conservés uniquement pour la finalité et la durée approuvées, puis supprimés. Point à documenter avant de s’appuyer sur ce contrôle : confirmer le calendrier de suppression, la suppression des sauvegardes et la preuve de suppression destinée au client." },
      { h: "7. Position de conformité", p: "Les contrôles décrits ici sont des mesures opérationnelles ; ils ne constituent pas une déclaration de certification RGPD, CCPA, ISO ou SOC. Le droit applicable, les rôles responsable/sous-traitant, les transferts internationaux et les garanties contractuelles doivent être examinés pour chaque mission. Point à documenter avant de s’appuyer sur ce contrôle : terminer la revue juridique avant toute promesse formelle de conformité." },
      { h: "8. Discuter de vos exigences", p: "Indiquez-nous ce que contiennent les données, où elles peuvent être traitées, qui doit y accéder, combien de temps elles doivent être conservées et quelles preuves votre revue exige. Nous pourrons alors cadrer un pilote et les contrôles contractuels nécessaires." }
    ]
  },
  legal: {
    eyebrow: "Légal",
    title: "Mentions légales",
    lastUpdated: "Version publiée en décembre 2026 · Relecture juridique requise",
    sections: [
      { h: "1. Éditeur et contact", p: "Le présent site est exploité par The Wealthy Walk. Directeur de la publication : Benabderrahmane Lahouari. Contact : hello@thewealthywalk.com. Point à confirmer avant de s’appuyer sur cette page : forme juridique, adresse officielle, numéro d’immatriculation et représentant éventuel selon les pays concernés." },
      { h: "2. Hébergement", p: "Le site est hébergé par Hostinger International Ltd, 61 Lordou Vironos, 6023 Larnaca, Chypre, selon les informations d’hébergement actuellement enregistrées pour ce projet. Point à vérifier avant de s’appuyer sur cette page : l’entité et l’adresse de l’hébergement de production." },
      { h: "3. Objet du site", p: "Le site présente des services numériques, des démonstrations de data labeling, un parcours de contact et une candidature volontaire au réseau d’annotateurs. Les descriptions et démonstrations sont générales ; le périmètre, le prix, le délai ou la mission n’existent qu’après confirmation écrite." },
      { h: "4. Propriété intellectuelle", p: "Sauf source ou licence indiquée, les textes, l’identité visuelle, la mise en page et le code du site appartiennent à The Wealthy Walk ou sont utilisés avec autorisation. Toute reproduction, adaptation ou réutilisation commerciale nécessite une autorisation écrite préalable. Les noms et outils de tiers restent la propriété de leurs titulaires." },
      { h: "5. Contenus transmis", p: "Ne transmettez que des informations que vous êtes autorisé à partager et qui sont nécessaires à votre demande ou candidature. N’envoyez pas de données client confidentielles, de pièce d’identité ou de coordonnées bancaires via les formulaires publics. La politique de confidentialité explique le traitement des données personnelles transmises." },
      { h: "6. Liens externes et disponibilité", p: "Le site peut renvoyer vers des services, outils ou ressources de tiers. The Wealthy Walk ne contrôle pas ces sites et ne répond pas de leurs contenus ni de leurs politiques de confidentialité. Nous faisons des efforts raisonnables pour maintenir le site disponible et exact, sans garantir une disponibilité ininterrompue." },
      { h: "7. Responsabilité", p: "Dans la mesure permise par le droit applicable, The Wealthy Walk ne répond pas des pertes indirectes liées à l’utilisation du site, à la confiance accordée à une information générale ou à une interruption indépendante de sa volonté. Rien dans cette section ne limite une responsabilité qui ne peut légalement l’être." },
      { h: "8. Droit applicable et juridiction", p: "Point à confirmer avant de s’appuyer sur cette page : droit applicable, juridictions compétentes et règles impératives de protection des consommateurs ou des données avant publication en production. Cette section ne constitue pas encore un choix définitif de juridiction." },
      { h: "9. Mises à jour", p: "Ces mentions peuvent évoluer lorsque le site, les services ou les informations légales changent. La date affichée identifie la version actuellement publiée." }
    ]
  },
  privacy: {
    eyebrow: "Légal",
    title: "Politique de confidentialité",
    lastUpdated: "Version publiée en décembre 2026 · Relecture juridique requise",
    sections: [
      { h: "Responsable du traitement et relecture juridique", p: "Cette politique doit être relue selon les pays dans lesquels The Wealthy Walk exerce avant sa publication en production. Le responsable identifié pour ce site est The Wealthy Walk. Contact : hello@thewealthywalk.com. Point à confirmer avant de s’appuyer sur cette page : entité juridique, adresse et nécessité d’un contact ou représentant chargé de la protection des données." },
      { h: "1. Périmètre", p: "Cette politique concerne les visiteurs du site, les personnes qui contactent le studio, les prospects ou clients qui envoient une demande de projet et les personnes qui candidatent au réseau d’annotateurs. Elle ne remplace pas un accord de traitement spécifique pour les données que The Wealthy Walk annote sur instruction d’un client." },
      { h: "2. Données collectées", p: "Une demande de contact peut contenir nom, e-mail, sujet, message et détails du projet. Une candidature peut contenir nom, e-mail, WhatsApp, pays, ville, fuseau horaire, confirmation d’âge, langues, déclarations de langue maternelle et niveaux, modalité principale et spécialités, plateformes, outils, domaines, volume annoté, niveau d’études, diplôme, domaine d’études, établissement, année d’obtention, certifications, statut de travail, statut professionnel, activité actuelle, expertise métier, auto-évaluation du suivi des consignes, expérience professionnelle, expérience de contrôle qualité, exemples de projets, portfolio, CV, disponibilité, matériel, détails de connexion, mode de paiement préféré, reconnaissance des contenus sensibles, tarif horaire souhaité, réponses et résultats de test, statut et notes internes. Un compte candidat contient aussi l’adresse e-mail, un hash de mot de passe, les hash des jetons de vérification e-mail et de réinitialisation avec leurs dates d’expiration, le statut de vérification et un cookie de session signé à durée limitée. Nous recevons aussi des informations techniques comme l’adresse IP, l’heure de la requête, le navigateur ou l’appareil et les signaux de sécurité ou d’antispam. Nous ne demandons pas de pièce d’identité ni de coordonnées bancaires dans cette candidature." },
      { h: "3. Finalités et bases", p: "Les données de contact servent à répondre à une demande et préparer une éventuelle discussion de projet. Les données de candidature servent à examiner un profil, rapprocher langues et compétences des projets futurs, organiser un test volontaire, calculer un score interne, contacter la personne et gérer le réseau. Le compte candidat sert à vérifier l’adresse e-mail, permettre la connexion et traiter les demandes de réinitialisation du mot de passe. Les données de sécurité servent à protéger les formulaires et l’administration. Les bases envisagées sont les démarches à la demande de la personne pour une demande, le consentement pour la candidature et le test, et l’intérêt légitime pour la sécurité et l’administration du service. Point à confirmer avant de s’appuyer sur cette page : la qualification juridique définitive." },
      { h: "4. Score et revue humaine", p: "Le score de candidature applique le barème publié pour les tests, les langues, l’expérience, la disponibilité et le matériel. Il sert au tri, ne promet ni mission ni revenu et ne constitue pas une décision prise uniquement par un traitement automatisé. Une personne doit examiner le profil avant toute invitation, mise en réserve ou décision de refus. La personne peut demander une explication ou une revue humaine du score." },
      { h: "5. Destinataires et transferts", p: "L’accès est limité aux administrateurs autorisés du studio. Les données peuvent être traitées par les prestataires d’hébergement, de base de données, d’envoi d’e-mails, de stockage de fichiers et de sécurité configurés pour le site, selon leur rôle. Point à confirmer avant de s’appuyer sur cette page : noms définitifs, pays, mécanismes de transfert et garanties contractuelles après choix des comptes de production. Les données de candidature ne sont pas vendues." },
      { h: "6. Conservation et suppression", p: "Les données doivent être conservées uniquement pendant la durée nécessaire à leur finalité. Les jetons de vérification expirent après 24 heures, les jetons de réinitialisation après 1 heure et le cookie de session candidat signé après 7 jours. L’application permet actuellement la suppression manuelle de la fiche, du compte, des langues, compétences, tests, notes admin et du CV privé. Point à confirmer avant de s’appuyer sur cette page : durées exactes et calendrier de suppression automatique avant production. Une personne peut demander une suppression anticipée, sous réserve des obligations légales et d’une vérification proportionnée." },
      { h: "7. Sécurité", p: "Les CV sont stockés hors du répertoire web public et leur signature est vérifiée avant stockage. Les formulaires utilisent une validation serveur, un honeypot et une limite de débit. L’administration, les téléchargements de CV, les exports et les actions sur les candidats exigent une authentification. Ces mesures réduisent les risques sans garantir une sécurité absolue." },
      { h: "8. Droits et réclamation", p: "Sous réserve du droit applicable, vous pouvez demander l’accès, la rectification, l’effacement, la limitation, la portabilité ou des informations sur le traitement ; vous opposer lorsque la base le permet ; et retirer votre consentement sans remettre en cause les traitements antérieurs licites. Écrivez à hello@thewealthywalk.com. Des informations proportionnées peuvent être demandées pour vérifier votre identité. Vous pouvez aussi saisir l’autorité compétente. Point à confirmer avant de s’appuyer sur cette page : autorité compétente et délais de réponse applicables." },
      { h: "9. Cookies et statistiques", p: "Le site utilise un cookie de préférence de langue nécessaire au changement de langue et un cookie de session candidat HttpOnly strictement nécessaire après la connexion. Les statistiques facultatives ne sont chargées qu’après le choix de consentement prévu par le site. Aucun cookie publicitaire n’est volontairement installé. Point à confirmer avant de s’appuyer sur cette page : prestataire, noms des cookies et durée si les statistiques sont activées en production." },
      { h: "10. Modifications et contact", p: "Cette politique peut évoluer lorsque le site, les services, les prestataires ou les obligations légales changent. La version applicable sera identifiée par sa date de mise à jour. Les questions et demandes de confidentialité doivent être envoyées à hello@thewealthywalk.com." }
    ]
  }
};
