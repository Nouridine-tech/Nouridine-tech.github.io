// Version anglaise des données
const PORTFOLIO_DATA_EN = {
  // Informations personnelles
  profile: {
    name: "Idrissa Soumana Nouridine",
    role: "Junior Full-Stack Developer",
    location: "Dakar, Senegal",
    status: "Available: internship / work-study / first job",
    availabilityShort: "Available immediately",
    educationShort: "BSc Computer Science for Management, ISI Dakar",
    cvUrl: "CV_Idrissa_Soumana_Nouridine_EN.pdf",
    githubUrl: "https://github.com/nouridine-tech",
    linkedinUrl: "https://www.linkedin.com/in/nouridine-idrissa-soumana-9029a1367",
    email: "nouridineidrissa6@gmail.com",
    phone: "+221 77 845 97 08",
    heroSub: "Idrissa Soumana Nouridine, junior full-stack developer in Dakar. Laravel, Flutter and React for code, with Big Data, Cloud and data management in the background. Creator of KauriPay, a mobile money platform built from scratch.",
    bioParagraphs: [
      "I hold a Bachelor’s degree (Licence) in Computer Science Applied to Management (ISI Dakar) and a DUT in Business Computing (IUT of Tahoua). I enjoy projects where software meets real business needs, which led me to design KauriPay.",
      "My main field is full-stack development (Laravel, Flutter, React/Angular), database modelling (MERISE, SQL) and API design. I am also interested in Big Data and Cloud to understand how systems scale.",
      "During my internship in the IT department of ANSI Niger, I designed and built a prototype application to manage partnerships with Technical and Financial Partners."
    ],
    facts: [
      { label: "Based in", value: "Dakar, Senegal" },
      { label: "Degree", value: "BSc Computer Science for Management" },
      { label: "Main stack", value: "Laravel · Flutter · React/Angular" },
      { label: "Data & Modelling", value: "PostgreSQL · MERISE · Access/VBA" },
      { label: "Languages", value: "French (fluent) · English (intermediate)" },
      { label: "Availability", value: "Immediate" }
    ],
    // Types de postes recherchés
    contactNote: "Open to on-site, hybrid and remote opportunities in web and software development, data management, Big Data, Cloud, IT support or office work. I reply quickly."  },

  // Bandeau défilant
  ticker: [
    { text: "+ 2 500 FCFA — deposit received · Awa D.", type: "in" },
    { text: "API REST · Laravel 13 · role-based auth", type: "" },
    { text: "− 1 200 FCFA — withdrawal sent · Boutique Teranga", type: "out" },
    { text: "OTP verified · anti-fraud on", type: "" },
    { text: "Flutter · KauriPay mobile app", type: "" },
    { text: "+ 8 000 FCFA — transfer received · M. Ba", type: "in" },
    { text: "PostgreSQL · transaction integrity", type: "" },
    { text: "− 3 400 FCFA — payment sent · Librairie Sahel", type: "out" },
    { text: "React · admin panel", type: "" }
  ],

  // Projets
  projects: [
    {
      title: "KauriPay",
      role: "Full-Stack Designer & Developer, Capstone Project",
      statusText: "In active development",
      statusClass: "live",
      description: "A mobile money platform inspired by Wave and Orange Money, designed like a real product: deposits, withdrawals and transfers, with security and reliability first, not just a CRUD.",
      specs: [
        { label: "Backend", value: "Laravel 13 · API REST" },
        { label: "Mobile", value: "Flutter" },
        { label: "Web admin", value: "React" },
        { label: "Database", value: "PostgreSQL" },
        { label: "Security", value: "Anti-fraud OTP" },
        { label: "Reliability", value: "Concurrent access management" }
      ],
      // Mets ici la vraie adresse du dépôt
      repoUrl: "https://github.com",
      repoLabel: "Code on GitHub →"
    },
    {
      title: "Book Management",
      role: "Academic project, Jakarta EE",
      statusText: "Academic project",
      statusClass: "academic",
      description: "A library management system built without an MVC framework, to understand what Laravel or Spring do behind the scenes: hand-written servlets, filters and repositories.",
      specs: [
        { label: "Stack", value: "Servlets · JSP/JSTL" },
        { label: "Persistence", value: "Hibernate / JPA" },
        { label: "Database", value: "PostgreSQL" },
        { label: "Auth", value: "Roles: Admin / Librarian / User" },
        { label: "Features", value: "CRUD, search, pagination" },
        { label: "Extra", value: "ISBN-13 generation · audit" }
      ],
      repoUrl: "https://github.com/Nouridine-tech/book-management-jee.git",
      repoLabel: "Code on GitHub →"
    }
  ],

  // Compétences
  skills: [
    { category: "Web & Mobile Development", items: ["PHP", "Laravel", "JavaScript", "Flutter", "React", "Angular", "Java (Jakarta EE)", "C#", "HTML/CSS"] },
    { category: "Databases & Design", items: ["SQL", "PostgreSQL", "Hibernate / JPA", "MERISE method (MCD/MLD)", "Microsoft Access"] },
    { category: "Cloud & Big Data", items: ["AWS", "Amazon S3", "IaaS / PaaS / SaaS", "Virtualization", "Hadoop", "Distributed architectures"] },
    { category: "Office & Business Tools", items: ["Microsoft Excel (tables, tracking)", "Microsoft Word (technical reports)", "VBA (Visual Basic)", "Git / GitHub"] }
  ],

  // Expérience et formation
  experiences: [
    {
      year: "2026",
      title: "Bachelor’s degree in Computer Science Applied to Business Management (IAGE)",
      org: "Higher Institute of Computer Science (ISI), Dakar, Senegal",
      bullets: []
    },
    {
      year: "2025",
      title: "IT Intern, Application Development",
      org: "ANSI Niger (National Agency for the Information Society), IT Department",
      bullets: [
        "Designed and built a partnership management application (tracking agreements and financial commitments with partners)",
        "Fully modelled the information system with the MERISE method (data dictionary, data and process models)",
        "Implemented the database, secure forms and monitoring reports with Microsoft Access and VBA"
      ]
    },
    {
      year: "2025",
      title: "Two-year University Diploma of Technology (DUT) in Business Computing",
      org: "University Institute of Technology, Djibo Hamani University of Tahoua, Niger",
      bullets: []
    },
    {
      year: "2023",
      title: "Professional Baccalaureate in Business Computing",
      org: "School of Management and Engineering (EGI), Niger",
      bullets: []
    }
  ]
};