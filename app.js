document.addEventListener("DOMContentLoaded", () => {
  // Lit la langue choisie (français par défaut)
  let lang = "fr";
  try { lang = localStorage.getItem("lang") || "fr"; } catch (e) {}

  // Vrai si le site est en anglais
  const en = lang === "en";

  // Choisit les données dans la bonne langue (le lien du CV change avec elles)
  const { profile, ticker, projects, skills, experiences } = en ? PORTFOLIO_DATA_EN : PORTFOLIO_DATA;
  const currentYear = new Date().getFullYear();

  // 1. Hero & Liens principaux
  document.getElementById("hero-status").textContent = profile.status;
  document.getElementById("hero-sub").textContent = profile.heroSub;
  document.getElementById("btn-cv").href = profile.cvUrl;
  document.getElementById("btn-github").href = profile.githubUrl;

  // 2. Reçu Candidat
  document.getElementById("receipt-ref").textContent = `${en ? "REF." : "RÉF."} ISN-${currentYear}`;
  const receiptRows = [
    // Libellés du reçu (dans receiptRows)
    { label: en ? "Name" : "Nom", value: profile.name },
    { label: en ? "Target role" : "Poste visé", value: profile.role },
    { label: en ? "Location" : "Localisation", value: profile.location },
    { label: en ? "Education" : "Formation", value: profile.educationShort },
    { label: en ? "Status" : "Statut", value: profile.availabilityShort, highlight: true }
  ];
  document.getElementById("receipt-body").innerHTML = receiptRows
    .map(
      (r) => `
      <div class="line-item">
        <span class="label">${r.label}</span>
        <span class="dots"></span>
        <span class="value ${r.highlight ? "gold" : ""}">${r.value}</span>
      </div>`
    )
    .join("");

  // 3. Bandeau défilant (dupliqué pour boucle infinie fluide)
  const tickerItems = [...ticker, ...ticker];
  document.getElementById("ticker-track").innerHTML = tickerItems
    .map((item) => `<span class="${item.type}">${item.text}</span>`)
    .join("");

  // 4. Section Profil
  document.getElementById("about-bio").innerHTML = profile.bioParagraphs
    .map((p) => `<p>${p}</p>`)
    .join("");

  document.getElementById("fact-list").innerHTML = profile.facts
    .map((f) => `<li><span>${f.label}</span><span>${f.value}</span></li>`)
    .join("");

  // 5. Section Projets
  document.getElementById("projects-container").innerHTML = projects
    .map(
      (proj) => `
      <article class="project-card">
        <div class="project-top">
          <div>
            <h3>${proj.title}</h3>
            <div class="project-role">${proj.role}</div>
          </div>
          <span class="project-status ${proj.statusClass}">${proj.statusText}</span>
        </div>
        <p class="project-desc">${proj.description}</p>
        <div class="stack-grid">
          ${proj.specs
            .map(
              (s) => `
            <div class="line-item">
              <span class="label">${s.label}</span>
              <span class="dots"></span>
              <span class="value">${s.value}</span>
            </div>`
            )
            .join("")}
        </div>
        <div class="project-links">
          <a href="${proj.repoUrl}" target="_blank" rel="noopener">${proj.repoLabel}</a>
        </div>
      </article>`
    )
    .join("");

  // 6. Section Compétences
  document.getElementById("skills-container").innerHTML = skills
    .map(
      (group) => `
      <div class="skill-group">
        <div class="cat">${group.category}</div>
        <div class="chip-row">
          ${group.items.map((item) => `<span class="chip">${item}</span>`).join("")}
        </div>
      </div>`
    )
    .join("");

  // 7. Section Expérience & Formation
  document.getElementById("experience-container").innerHTML = experiences
    .map(
      (exp) => `
      <div class="exp-item">
        <div class="exp-year mono">${exp.year}</div>
        <div class="exp-body">
          <h3>${exp.title}</h3>
          <div class="org">${exp.org}</div>
          ${
            exp.bullets.length
              ? `<ul>${exp.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
              : ""
          }
        </div>
      </div>`
    )
    .join("");

  // 8. Section Contact & Footer
  const contacts = [
    { k: "Email", label: profile.email, href: `mailto:${profile.email}` },
    { k: en ? "Phone" : "Téléphone", label: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, "")}` },    { k: "GitHub", label: "Nouridine-tech", href: profile.githubUrl, external: true },
    { k: "LinkedIn", label: "Nouridine Idrissa Soumana", href: profile.linkedinUrl, external: true }
  ];
  document.getElementById("contact-list").innerHTML = contacts
    .map(
      (c) => `
      <li>
        <a href="${c.href}" ${c.external ? 'target="_blank" rel="noopener"' : ""}>
          <span class="k">${c.k}</span>
          <span>${c.label}</span>
        </a>
      </li>`
    )
    .join("");

  document.getElementById("contact-note").textContent = profile.contactNote;
  document.getElementById("footer-year").textContent = currentYear;
  document.getElementById("footer-location").textContent = profile.location;

  // 9. Menu Mobile
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
    navToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.textContent = "☰";
    });
  });

  // 10. Apparition douce des sections au défilement

  // Vérifie si le visiteur a demandé de réduire les animations
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // On anime seulement si c'est permis et si le navigateur sait observer le défilement
  if (!reduceMotion && "IntersectionObserver" in window) {

    // Crée un observateur qui réagit quand une section entre dans l'écran
    const observer = new IntersectionObserver(
      (entries) => {
        // Parcourt les sections dont la visibilité a changé
        entries.forEach((entry) => {
          // Si la section est visible
          if (entry.isIntersecting) {
            // On l'affiche
            entry.target.classList.add("visible");
            // On arrête de la surveiller : l'animation ne joue qu'une fois
            observer.unobserve(entry.target);
          }
        });
      },
      // Déclenche un peu après l'entrée de la section par le bas de l'écran
      { rootMargin: "0px 0px -60px 0px" }
    );

    // Prend toutes les sections, sauf celle du haut de page
    document.querySelectorAll("section:not(.hero)").forEach((section) => {
      // Cache la section au départ
      section.classList.add("reveal");
      // Commence à la surveiller
      observer.observe(section);
    });
  }

  // Récupère le bouton de langue
  const langToggle = document.getElementById("lang-toggle");

  // Affiche la langue vers laquelle on peut passer
  langToggle.textContent = en ? "FR" : "EN";

  // Au clic : enregistre l'autre langue puis recharge la page
  langToggle.addEventListener("click", () => {
    try { localStorage.setItem("lang", en ? "fr" : "en"); } catch (e) {}
    location.reload();
  });
  
  // Traduit les textes écrits dans index.html
  if (en) {
    // Indique que la page est en anglais
    document.documentElement.lang = "en";
    document.title = "Idrissa Soumana Nouridine, Junior Full-Stack Developer";

    // Remplace le texte d'un élément
    const setText = (selector, text) => {
      document.querySelector(selector).textContent = text;
    };

    // Traduit le menu sans supprimer les points dorés
    const menu = ["Profile", "Projects", "Skills", "Experience", "Contact"];
    navLinks.querySelectorAll("a").forEach((link, i) => {
      link.lastChild.textContent = menu[i];
    });

    // Haut de page
    document.querySelector(".hero h1").innerHTML = 'I build financial products <span class="accent">that hold up.</span>';
    setText('.hero-cta a[href="#contact"]', "Contact me");
    setText("#btn-cv", "Download my CV");
    setText(".receipt-head .who", "CANDIDATE PROFILE RECEIPT");

    // Titres des sections
    setText("#profil .eyebrow", "Profile");
    setText("#profil .sec-title", "From the classroom to a mobile money app.");
    setText("#projets .eyebrow", "Projects");
    setText("#projets .sec-title", "Two projects, two different technical worlds.");
    setText("#projets .sec-lede", "A financial system built on my own, and a classic business application built without an MVC framework to learn the fundamentals.");
    setText("#competences .eyebrow", "Skills");
    setText("#competences .sec-title", "What I work with, grouped by what it helps build.");
    setText("#experience .eyebrow", "Experience");
    setText("#experience .sec-title", "Education & fieldwork.");
    setText("#contact .sec-title", "Let’s talk about your next project or my next job.");
  }
});