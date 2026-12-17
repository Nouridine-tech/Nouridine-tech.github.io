const PORTFOLIO_DATA = {
  profile: {
    name: "Idrissa Soumana Nouridine",
    role: "Développeur Full-Stack Junior",
    location: "Dakar, Sénégal",
    status: "Disponible : stage / alternance / premier poste",
    availabilityShort: "Disponible immédiatement",
    educationShort: "Licence Info. Appliquée à la Gestion, ISI Dakar",
    cvUrl: "CV_Idrissa_Soumana_Nouridine.pdf",
    githubUrl: "https://github.com/nouridine-tech",
    linkedinUrl: "https://www.linkedin.com/in/nouridine-idrissa-soumana-9029a1367",
    email: "nouridineidrissa6@gmail.com",
    phone: "+221 77 845 97 08",
    heroSub:
      "Idrissa Soumana Nouridine, développeur full-stack junior à Dakar. Laravel, Flutter et React côté code ; Big Data, Cloud et gestion de données en toile de fond. Concepteur de KauriPay, une plateforme de mobile money construite de zéro.",
    bioParagraphs: [
      "Titulaire d'une Licence en Informatique Appliquée à la Gestion (ISI Dakar) et d'un DUT en Informatique de Gestion (IUT de Tahoua). J'aime les projets où l'informatique résout des besoins métiers concrets, c'est ce qui m'a poussé à concevoir KauriPay.",
      "Mon terrain de jeu principal : le développement full-stack (Laravel, Flutter, React/Angular), la modélisation de bases de données (MERISE, SQL) et la conception d'API. En parallèle, je m'intéresse au Big Data et au Cloud pour comprendre comment faire évoluer un système à grande échelle.",
      "Lors de mon stage au service informatique de l'ANSI Niger, j'ai conçu et développé un prototype d'application de gestion des partenariats avec les Partenaires Techniques et Financiers (PTF)."
    ],
    facts: [
      { label: "Basé à", value: "Dakar, Sénégal" },
      { label: "Diplôme", value: "Licence Info. Appliquée à la Gestion" },
      { label: "Stack principale", value: "Laravel · Flutter · React/Angular" },
      { label: "Data & Modélisation", value: "PostgreSQL · MERISE · Access/VBA" },
      { label: "Langues", value: "Français (courant) · Anglais (intermédiaire)" },
      { label: "Disponibilité", value: "Immédiate" }
    ],
      // Types de postes recherchés
      contactNote: "Ouvert aux opportunités en présentiel, hybride et à distance : développement web/logiciel, gestion de données, Big Data, Cloud, support informatique ou bureautique. Réponse rapide garantie."
  },

  ticker: [
    { text: "+ 2 500 FCFA — dépôt reçu · Awa D.", type: "in" },
    { text: "API REST · Laravel 13 · auth par rôles", type: "" },
    { text: "− 1 200 FCFA — retrait envoyé · Boutique Teranga", type: "out" },
    { text: "OTP vérifié · anti-fraude actif", type: "" },
    { text: "Flutter · client mobile KauriPay", type: "" },
    { text: "+ 8 000 FCFA — transfert reçu · M. Ba", type: "in" },
    { text: "PostgreSQL · intégrité des transactions", type: "" },
    { text: "− 3 400 FCFA — paiement envoyé · Librairie Sahel", type: "out" },
    { text: "React · panneau admin", type: "" }
  ],

  projects: [
    {
      title: "KauriPay",
      role: "Concepteur & Développeur Full-Stack, Projet Capstone",
      statusText: "En développement actif",
      statusClass: "live",
      description:
        "Une plateforme de mobile money inspirée de Wave et Orange Money, pensée comme un vrai produit : dépôts, retraits, transferts, avec la sécurité et la fiabilité en priorité — pas juste un CRUD.",
      specs: [
        { label: "Backend", value: "Laravel 13 · API REST" },
        { label: "Mobile", value: "Flutter" },
        { label: "Admin web", value: "React" },
        { label: "Données", value: "PostgreSQL" },
        { label: "Sécurité", value: "OTP anti-fraude" },
        { label: "Fiabilité", value: "Gestion des accès concurrents" }
      ],
      repoUrl: "https://github.com",
      repoLabel: "Code sur GitHub →"
    },
    {
      title: "Book Management",
      role: "Projet académique, Jakarta EE",
      statusText: "Projet académique",
      statusClass: "academic",
      description:
        "Un système de gestion de bibliothèque construit sans framework MVC, pour comprendre ce que Laravel ou Spring font en coulisses : servlets, filtres et repositories écrits à la main.",
      specs: [
        { label: "Stack", value: "Servlets · JSP/JSTL" },
        { label: "Persistance", value: "Hibernate / JPA" },
        { label: "Données", value: "PostgreSQL" },
        { label: "Auth", value: "Rôles : Admin / Bibliothécaire / User" },
        { label: "Fonctions", value: "CRUD, recherche, pagination" },
        { label: "Extra", value: "Génération d'ISBN-13 · audit" }
      ],
      repoUrl: "https://github.com/Nouridine-tech/book-management-jee.git",
      repoLabel: "Code sur GitHub →"
    }
  ],

  skills: [
    {
      category: "Développement Web & Mobile",
      items: ["PHP", "Laravel", "JavaScript", "Flutter", "React", "Angular", "Java (Jakarta EE)", "C#", "HTML/CSS"]
    },
    {
      category: "Bases de données & Conception",
      items: ["SQL", "PostgreSQL", "Hibernate / JPA", "Méthode MERISE (MCD/MLD)", "Microsoft Access"]
    },
    {
      category: "Cloud & Big Data",
      items: ["AWS", "Amazon S3", "IaaS / PaaS / SaaS", "Virtualisation", "Hadoop", "Architectures distribuées"]
    },
    {
      category: "Bureautique & Outils Métiers",
      items: ["Microsoft Excel (tableaux, suivi)", "Microsoft Word (rapports techniques)", "VBA (Visual Basic)", "Git / GitHub"]
    }
  ],

  experiences: [
    {
      year: "2026",
      title: "Licence en Informatique Appliquée à la Gestion des Entreprises (IAGE)",
      org: "Institut Supérieur d'Informatique (ISI), Dakar Sénégal",
      bullets: []
    },
    {
      year: "2025",
      title: "Stagiaire en Informatique, Développement d'application",
      org: "ANSI Niger (Agence Nationale pour la Société de l'Information), Service Informatique",
      bullets: [
        "Conception et développement d'une application de gestion des partenariats (suivi des conventions et engagements financiers avec les PTF)",
        "Modélisation complète du système d'information selon la méthode MERISE (dictionnaire de données, MCD, MLD, MCT, MOT)",
        "Implémentation de la base de données, des formulaires sécurisés et des états de suivi sous Microsoft Access et VBA"
      ]
    },
    {
      year: "2025",
      title: "DUT en Informatique de Gestion (Bac+2)",
      org: "Institut Universitaire de Technologie (IUT) de l'Université Djibo Hamani de Tahoua, Niger",
      bullets: []
    },
    {
      year: "2023",
      title: "Baccalauréat Professionnel en Informatique de Gestion",
      org: "École de Gestion et d'Ingénierie (EGI), Niger",
      bullets: []
    }
  ]
};
