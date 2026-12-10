/**
 * Mit Prajapati — Portfolio Application Script
 * Modular, dependency-free Vanilla JavaScript with safe DOM construction.
 */

(function () {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || {};
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function isNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function isSafeExternalUrl(url) {
    if (!isNonEmptyString(url)) return false;
    try {
      const parsed = new URL(url, window.location.origin);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch (e) {
      return false;
    }
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function createSvgIcon(type) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.9");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    const paths = {
      code: ["M16 18l6-6-6-6", "M8 6l-6 6 6 6"],
      layers: ["M12 2L2 7l10 5 10-5-10-5z", "M2 17l10 5 10-5", "M2 12l10 5 10-5"],
      server: [
        "M2 4h20v6H2z",
        "M2 14h20v6H2z",
        "M6 7h.01",
        "M6 17h.01"
      ],
      database: [
        "M12 3c4.97 0 9 1.34 9 3s-4.03 3-9 3-9-1.34-9-3 4.03-3 9-3z",
        "M3 6v12c0 1.66 4.03 3 9 3s9-1.34 9-3V6",
        "M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"
      ],
      terminal: ["M4 17l6-6-6-6", "M12 19h8"],
      plug: ["M12 22v-5", "M9 8V2", "M15 8V2", "M18 8v5a6 6 0 0 1-12 0V8z"],
      cart: [
        "M6 6h15l-1.5 9h-12z",
        "M6 6L4 3H2",
        "M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
        "M18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"
      ],
      layout: ["M3 3h18v18H3z", "M3 9h18", "M9 21V9"],
      check: ["M9 11l3 3L22 4", "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"],
      wrench: [
        "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
      ],
      shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"]
    };

    const list = paths[type] || paths.code;
    list.forEach((d) => {
      const p = document.createElementNS(ns, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    return svg;
  }

  /* ========================================================================
     1. Optional SEO Verification / Analytics (Only when configured)
     ======================================================================== */
  function initOptionalAnalytics() {
    const seo = config.seo || {};
    if (isNonEmptyString(seo.googleSearchConsoleVerification)) {
      const meta = document.createElement("meta");
      meta.name = "google-site-verification";
      meta.content = seo.googleSearchConsoleVerification.trim();
      document.head.appendChild(meta);
    }

    if (isNonEmptyString(seo.googleAnalyticsId)) {
      const gaId = seo.googleAnalyticsId.trim();
      if (/^G-[A-Z0-9]+$/i.test(gaId)) {
        const gaScript = document.createElement("script");
        gaScript.async = true;
        gaScript.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaId);
        document.head.appendChild(gaScript);

        window.dataLayer = window.dataLayer || [];
        window.gtag = function () {
          window.dataLayer.push(arguments);
        };
        window.gtag("js", new Date());
        window.gtag("config", gaId);
      }
    }
  }

  /* ========================================================================
     2. Hydrate Profile, Resume, Contact Channels & Form Mode
     ======================================================================== */
  function hydrateConfiguration() {
    const profile = config.profile || {};
    const availability = config.availability || {};
    const contact = config.contact || {};
    const resume = config.resume || {};

    const textBindings = {
      fullName: profile.fullName,
      professionalTitle: profile.professionalTitle,
      positioningLine: profile.positioningLine,
      yearsOfExperience:
        typeof profile.yearsOfExperience === "number" ? String(profile.yearsOfExperience) : null,
      location: profile.location,
      languages: profile.languages,
      availabilityText: availability.badgeText
    };

    Object.keys(textBindings).forEach((key) => {
      const val = textBindings[key];
      if (!isNonEmptyString(val)) return;
      document.querySelectorAll('[data-config="' + key + '"]').forEach((node) => {
        node.textContent = val;
      });
    });

    // Resume buttons across Nav, Mobile Nav, Hero, and Contact
    const resumeIds = ["nav-resume-btn", "mobile-resume-btn", "hero-resume-btn", "contact-resume-btn"];
    const hasResume = isNonEmptyString(resume.path);
    resumeIds.forEach((id) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      if (hasResume) {
        btn.href = resume.path.trim();
        if (isNonEmptyString(resume.filename)) {
          btn.setAttribute("download", resume.filename.trim());
        }
        btn.hidden = false;
      } else {
        btn.hidden = true;
      }
    });

    // Profile image hydration
    const photoEl = document.getElementById("profile-photo");
    const webpSource = document.getElementById("profile-photo-webp");
    if (webpSource && isNonEmptyString(profile.photoWebpPath)) {
      webpSource.srcset = profile.photoWebpPath.trim();
    }
    if (photoEl && isNonEmptyString(profile.photoFallbackPath)) {
      photoEl.src = profile.photoFallbackPath.trim();
      if (isNonEmptyString(profile.photoAlt)) {
        photoEl.alt = profile.photoAlt.trim();
      }
    }

    // Contact Channels
    let visibleChannels = 0;

    if (isNonEmptyString(contact.email)) {
      const email = contact.email.trim();
      const mailHref = "mailto:" + email;

      const emailRow = document.getElementById("contact-email-row");
      const emailLink = document.getElementById("contact-email-link");
      if (emailRow && emailLink) {
        emailLink.href = mailHref;
        emailLink.textContent = email;
        emailRow.hidden = false;
      }

      const emailCta = document.getElementById("contact-email-cta");
      if (emailCta) {
        emailCta.href = mailHref;
        emailCta.hidden = false;
      }

      const heroEmail = document.getElementById("hero-email-link");
      if (heroEmail) {
        heroEmail.href = mailHref;
        heroEmail.hidden = false;
      }

      const footerEmailItem = document.getElementById("footer-email-item");
      const footerEmail = document.getElementById("footer-email");
      if (footerEmailItem && footerEmail) {
        footerEmail.href = mailHref;
        footerEmailItem.hidden = false;
      }

      visibleChannels += 1;
    }

    if (isSafeExternalUrl(contact.whatsappUrl)) {
      const waHref = contact.whatsappUrl.trim();
      const waDisplay = isNonEmptyString(contact.whatsappNumber)
        ? contact.whatsappNumber.trim()
        : "WhatsApp";

      const waRow = document.getElementById("contact-whatsapp-row");
      const waLink = document.getElementById("contact-whatsapp-link");
      if (waRow && waLink) {
        waLink.href = waHref;
        waLink.textContent = waDisplay;
        waRow.hidden = false;
      }

      const waCta = document.getElementById("contact-whatsapp-cta");
      if (waCta) {
        waCta.href = waHref;
        waCta.hidden = false;
      }

      const heroWa = document.getElementById("hero-whatsapp-link");
      if (heroWa) {
        heroWa.href = waHref;
        heroWa.hidden = false;
      }

      const footerWaItem = document.getElementById("footer-whatsapp-item");
      const footerWa = document.getElementById("footer-whatsapp");
      if (footerWaItem && footerWa) {
        footerWa.href = waHref;
        footerWaItem.hidden = false;
      }

      visibleChannels += 1;
    }

    const socialMappings = [
      {
        url: contact.linkedinUrl,
        heroId: "hero-linkedin-link",
        contactItem: "link-linkedin-item",
        contactLink: "link-linkedin",
        footerItem: "footer-linkedin-item",
        footerLink: "footer-linkedin"
      },
      {
        url: contact.githubUrl,
        heroId: "hero-github-link",
        contactItem: "link-github-item",
        contactLink: "link-github",
        footerItem: "footer-github-item",
        footerLink: "footer-github"
      },
      {
        url: contact.hubstaffTalentUrl,
        heroId: null,
        contactItem: "link-hubstaff-item",
        contactLink: "link-hubstaff",
        footerItem: null,
        footerLink: null
      }
    ];

    let visibleProfiles = 0;
    socialMappings.forEach((item) => {
      const valid = isSafeExternalUrl(item.url);
      if (item.heroId) {
        const heroEl = document.getElementById(item.heroId);
        if (heroEl) {
          if (valid) heroEl.href = item.url.trim();
          heroEl.hidden = !valid;
        }
      }
      if (!valid) return;

      const safeUrl = item.url.trim();
      const cItem = document.getElementById(item.contactItem);
      const cLink = document.getElementById(item.contactLink);
      if (cItem && cLink) {
        cLink.href = safeUrl;
        cItem.hidden = false;
      }

      if (item.footerItem && item.footerLink) {
        const fItem = document.getElementById(item.footerItem);
        const fLink = document.getElementById(item.footerLink);
        if (fItem && fLink) {
          fLink.href = safeUrl;
          fItem.hidden = false;
        }
      }

      visibleProfiles += 1;
      visibleChannels += 1;
    });

    const contactProfilesBlock = document.getElementById("contact-links-block");
    if (contactProfilesBlock && visibleProfiles > 0) {
      contactProfilesBlock.hidden = false;
    }

    const footerSocialList = document.getElementById("footer-social-list");
    if (footerSocialList && visibleChannels > 0) {
      footerSocialList.hidden = false;
    }

    // Contact Form mode copy
    const submitBtn = document.getElementById("contact-submit-btn");
    const modeNote = document.getElementById("contact-form-mode-note");
    if (isSafeExternalUrl(contact.formspreeEndpoint)) {
      if (submitBtn) submitBtn.textContent = "Send Message";
      if (modeNote) {
        modeNote.textContent = "Messages are delivered securely to Mit Prajapati.";
      }
    }
  }

  /* ========================================================================
     3. Light / Dark Theme Switcher
     ======================================================================== */
  function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (!toggleBtn) return;

    function syncThemeUi() {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const isLight = current === "light";
      toggleBtn.setAttribute("aria-pressed", String(isLight));
      toggleBtn.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
      if (themeMeta) {
        themeMeta.setAttribute("content", isLight ? "#F8FAFC" : "#0F172A");
      }
    }

    syncThemeUi();

    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (e) {
        // Ignore storage restrictions
      }
      syncThemeUi();
    });
  }

  /* ========================================================================
     4. Mobile Navigation & Scroll Spy
     ======================================================================== */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("mobile-menu-toggle");
    const mobilePanel = document.getElementById("mobile-nav-panel");
    const mobileLinks = document.querySelectorAll(".mobile-nav-panel a");
    const desktopLinks = document.querySelectorAll(".primary-nav .nav-link");
    const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

    function closeMobileMenu() {
      if (!menuToggle || !mobilePanel) return;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      mobilePanel.hidden = true;
    }

    if (menuToggle && mobilePanel) {
      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        if (isOpen) {
          closeMobileMenu();
        } else {
          menuToggle.setAttribute("aria-expanded", "true");
          menuToggle.setAttribute("aria-label", "Close navigation menu");
          mobilePanel.hidden = false;
        }
      });

      mobileLinks.forEach((link) => link.addEventListener("click", closeMobileMenu));

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
          closeMobileMenu();
          menuToggle.focus();
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth >= 1024) closeMobileMenu();
      });
    }

    function updateHeaderShadow() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
    updateHeaderShadow();
    window.addEventListener("scroll", updateHeaderShadow, { passive: true });

    const sectionIds = ["home", "about", "skills", "projects", "experience", "services", "contact"];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    function setActiveLink(activeId) {
      desktopLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + activeId);
      });
      mobileNavLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + activeId);
      });
    }

    if ("IntersectionObserver" in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveLink(entry.target.id);
          });
        },
        { rootMargin: "-28% 0px -58% 0px", threshold: 0 }
      );
      sections.forEach((section) => observer.observe(section));
    }
  }

  /* ========================================================================
     5. Categorized Technical Skills
     ======================================================================== */
  function initSkills() {
    const grid = document.getElementById("skills-grid");
    const groups = Array.isArray(config.skills) ? config.skills : [];
    if (!grid || groups.length === 0) return;

    grid.textContent = "";
    groups.forEach((group) => {
      const card = createEl("article", "skill-card");
      card.setAttribute("data-reveal", "");

      const head = createEl("div", "skill-card-head");
      const iconBox = createEl("span", "skill-icon-box");
      iconBox.appendChild(createSvgIcon(group.icon || "code"));
      head.appendChild(iconBox);
      head.appendChild(createEl("h3", "skill-card-title", group.category || ""));
      card.appendChild(head);

      const ul = createEl("ul", "tech-tag-list");
      (group.items || []).forEach((item) => {
        if (isNonEmptyString(item)) ul.appendChild(createEl("li", "tech-tag", item));
      });
      card.appendChild(ul);
      grid.appendChild(card);
    });
  }

  /* ========================================================================
     6. Data-Driven Featured Projects & Case Study Modal
     ======================================================================== */
  function initProjects() {
    const allProjects = Array.isArray(config.projects) ? config.projects : [];
    const published = allProjects.filter((p) => p && p.published === true);

    const gridEl = document.getElementById("projects-grid");
    const filtersEl = document.getElementById("project-filters");
    const emptyEl = document.getElementById("projects-empty-state");

    const modalEl = document.getElementById("case-modal");
    const modalTitleEl = document.getElementById("case-modal-title");
    const modalCategoryEl = document.getElementById("case-modal-category");
    const modalMetaEl = document.getElementById("case-modal-meta");
    const modalBodyEl = document.getElementById("case-modal-body");
    const modalCloseBtn = document.getElementById("case-modal-close");

    let lastFocusedBtn = null;

    if (!gridEl) return;

    function closeCaseModal() {
      if (!modalEl) return;
      modalEl.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedBtn && typeof lastFocusedBtn.focus === "function") {
        lastFocusedBtn.focus();
      }
    }

    function addModalText(container, heading, text) {
      if (!isNonEmptyString(text)) return;
      const sec = createEl("div", "case-modal-section");
      sec.appendChild(createEl("h4", "", heading));
      sec.appendChild(createEl("p", "", text));
      container.appendChild(sec);
    }

    function addModalList(container, heading, items) {
      if (!Array.isArray(items) || items.length === 0) return;
      const sec = createEl("div", "case-modal-section");
      sec.appendChild(createEl("h4", "", heading));
      const ul = createEl("ul", "");
      items.forEach((item) => {
        if (isNonEmptyString(item)) ul.appendChild(createEl("li", "", item));
      });
      sec.appendChild(ul);
      container.appendChild(sec);
    }

    function openCaseModal(project, triggerEl) {
      if (!modalEl || !modalBodyEl) return;
      lastFocusedBtn = triggerEl || null;

      modalCategoryEl.textContent = project.category || "Case Study";
      modalTitleEl.textContent = project.title || "Project Details";
      const metaParts = [project.industry, project.role, project.confidentialityStatus].filter(
        isNonEmptyString
      );
      modalMetaEl.textContent = metaParts.join(" · ");
      modalBodyEl.textContent = "";

      if (isNonEmptyString(project.screenshot)) {
        const thumb = createEl("div", "project-thumb");
        const img = document.createElement("img");
        img.src = project.screenshot.trim();
        img.alt = project.screenshotAlt || project.title || "Project screenshot";
        img.loading = "lazy";
        thumb.appendChild(img);
        modalBodyEl.appendChild(thumb);
      }

      addModalText(modalBodyEl, "Project Overview", project.overview);
      addModalText(modalBodyEl, "Business Requirements", project.businessRequirements);
      addModalList(modalBodyEl, "Responsibilities", project.responsibilities);
      addModalList(modalBodyEl, "Key Features", project.keyFeatures);
      addModalText(modalBodyEl, "Technical Challenges", project.technicalChallenges);
      addModalText(modalBodyEl, "Solutions Implemented", project.solutionsImplemented);
      addModalText(modalBodyEl, "Database & API Architecture", project.databaseAndApiArchitecture);
      addModalText(modalBodyEl, "Verified Achievements", project.verifiedAchievements);

      if (Array.isArray(project.techStack) && project.techStack.length > 0) {
        const stackSec = createEl("div", "case-modal-section");
        stackSec.appendChild(createEl("h4", "", "Technology Stack"));
        const ul = createEl("ul", "tech-tag-list");
        project.techStack.forEach((t) => {
          if (isNonEmptyString(t)) ul.appendChild(createEl("li", "tech-tag", t));
        });
        stackSec.appendChild(ul);
        modalBodyEl.appendChild(stackSec);
      }

      if (isSafeExternalUrl(project.liveUrl) || isSafeExternalUrl(project.githubUrl)) {
        const actions = createEl("div", "project-card-actions");
        if (isSafeExternalUrl(project.liveUrl)) {
          const live = createEl("a", "btn btn-primary btn-sm", "Live Demo");
          live.href = project.liveUrl.trim();
          live.target = "_blank";
          live.rel = "noopener noreferrer";
          actions.appendChild(live);
        }
        if (isSafeExternalUrl(project.githubUrl)) {
          const gh = createEl("a", "btn btn-secondary btn-sm", "View on GitHub");
          gh.href = project.githubUrl.trim();
          gh.target = "_blank";
          gh.rel = "noopener noreferrer";
          actions.appendChild(gh);
        }
        modalBodyEl.appendChild(actions);
      }

      modalEl.hidden = false;
      document.body.style.overflow = "hidden";
      if (modalCloseBtn) modalCloseBtn.focus();
    }

    if (modalCloseBtn && modalEl) {
      modalCloseBtn.addEventListener("click", closeCaseModal);
      modalEl.addEventListener("click", (event) => {
        if (event.target === modalEl) closeCaseModal();
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modalEl.hidden) closeCaseModal();
      });
    }

    function renderCards(category) {
      gridEl.textContent = "";
      const list =
        category === "All" ? published : published.filter((p) => p.category === category);

      if (emptyEl) emptyEl.hidden = list.length > 0;
      if (list.length === 0) return;

      list.forEach((project) => {
        const card = createEl("article", "project-card");
        card.setAttribute("data-reveal", "");

        if (isNonEmptyString(project.screenshot)) {
          const thumb = createEl("div", "project-thumb");
          const img = document.createElement("img");
          img.src = project.screenshot.trim();
          img.alt = project.screenshotAlt || project.title || "Project preview";
          img.loading = "lazy";
          img.decoding = "async";
          thumb.appendChild(img);
          card.appendChild(thumb);
        }

        const top = createEl("div", "project-card-top");
        top.appendChild(createEl("span", "project-category-tag", project.category || "Case Study"));
        if (isNonEmptyString(project.confidentialityStatus)) {
          const isPublic = project.confidentialityStatus.toLowerCase().includes("public");
          top.appendChild(
            createEl(
              "span",
              "project-conf-badge",
              isPublic ? "Open Source" : "Confidential"
            )
          );
        }
        card.appendChild(top);

        card.appendChild(createEl("h3", "project-card-title", project.title || ""));
        card.appendChild(createEl("p", "project-card-excerpt", project.overview || ""));

        if (Array.isArray(project.techStack) && project.techStack.length > 0) {
          const ul = createEl("ul", "project-stack-mini");
          project.techStack.slice(0, 5).forEach((tech) => {
            if (isNonEmptyString(tech)) ul.appendChild(createEl("li", "", tech));
          });
          card.appendChild(ul);
        }

        const actions = createEl("div", "project-card-actions");
        const detailsBtn = createEl("button", "btn btn-secondary btn-sm", "View Case Study");
        detailsBtn.type = "button";
        detailsBtn.addEventListener("click", () => openCaseModal(project, detailsBtn));
        actions.appendChild(detailsBtn);

        if (isSafeExternalUrl(project.githubUrl)) {
          const ghBtn = createEl("a", "btn btn-outline btn-sm", "GitHub");
          ghBtn.href = project.githubUrl.trim();
          ghBtn.target = "_blank";
          ghBtn.rel = "noopener noreferrer";
          actions.appendChild(ghBtn);
        }

        if (isSafeExternalUrl(project.liveUrl)) {
          const liveBtn = createEl("a", "btn btn-outline btn-sm", "Live Demo");
          liveBtn.href = project.liveUrl.trim();
          liveBtn.target = "_blank";
          liveBtn.rel = "noopener noreferrer";
          actions.appendChild(liveBtn);
        }

        card.appendChild(actions);
        gridEl.appendChild(card);
      });
    }

    const categories = ["All"].concat(
      Array.from(new Set(published.map((p) => p.category).filter(isNonEmptyString)))
    );

    if (filtersEl && categories.length > 2) {
      filtersEl.textContent = "";
      filtersEl.hidden = false;
      categories.forEach((cat, idx) => {
        const btn = createEl("button", "filter-btn" + (idx === 0 ? " is-active" : ""), cat);
        btn.type = "button";
        btn.setAttribute("aria-pressed", String(idx === 0));
        btn.addEventListener("click", () => {
          filtersEl.querySelectorAll(".filter-btn").forEach((other) => {
            other.classList.remove("is-active");
            other.setAttribute("aria-pressed", "false");
          });
          btn.classList.add("is-active");
          btn.setAttribute("aria-pressed", "true");
          renderCards(cat);
        });
        filtersEl.appendChild(btn);
      });
    }

    renderCards("All");
  }

  /* ========================================================================
     7. Experience Timeline (Reverse Chronological)
     ======================================================================== */
  function initExperienceTimeline() {
    const container = document.getElementById("experience-timeline");
    const entries = (Array.isArray(config.experience) ? config.experience : []).filter(
      (item) => item && item.published === true
    );
    if (!container || entries.length === 0) return;

    container.textContent = "";
    entries.forEach((entry) => {
      const article = createEl("article", "timeline-entry");
      article.setAttribute("data-reveal", "");

      const meta = createEl("div", "timeline-meta");
      if (isNonEmptyString(entry.employmentDuration)) {
        meta.appendChild(createEl("span", "", entry.employmentDuration));
      }
      if (isNonEmptyString(entry.location)) {
        meta.appendChild(createEl("span", "timeline-location", entry.location));
      }
      article.appendChild(meta);

      article.appendChild(createEl("h3", "timeline-role", entry.jobTitle || ""));
      if (isNonEmptyString(entry.companyName)) {
        article.appendChild(createEl("p", "timeline-company", entry.companyName));
      }

      if (Array.isArray(entry.responsibilities) && entry.responsibilities.length > 0) {
        const ul = createEl("ul", "timeline-list");
        entry.responsibilities.forEach((r) => {
          if (isNonEmptyString(r)) ul.appendChild(createEl("li", "", r));
        });
        article.appendChild(ul);
      }

      if (Array.isArray(entry.projectContributions) && entry.projectContributions.length > 0) {
        article.appendChild(
          createEl(
            "p",
            "timeline-sublabel",
            "Projects / Platforms: " + entry.projectContributions.join(", ")
          )
        );
      }

      if (Array.isArray(entry.verifiedAchievements) && entry.verifiedAchievements.length > 0) {
        const achUl = createEl("ul", "timeline-list");
        entry.verifiedAchievements.forEach((a) => {
          if (isNonEmptyString(a)) achUl.appendChild(createEl("li", "", a));
        });
        article.appendChild(achUl);
      }

      if (Array.isArray(entry.technologies) && entry.technologies.length > 0) {
        const techUl = createEl("ul", "tech-tag-list");
        entry.technologies.forEach((t) => {
          if (isNonEmptyString(t)) techUl.appendChild(createEl("li", "tech-tag", t));
        });
        article.appendChild(techUl);
      }

      container.appendChild(article);
    });
  }

  /* ========================================================================
     8. Technical Leadership & Engineering Practices
     ======================================================================== */
  function initLeadershipPractices() {
    const grid = document.getElementById("leadership-grid");
    const items = Array.isArray(config.leadershipPractices) ? config.leadershipPractices : [];
    if (!grid || items.length === 0) return;

    grid.textContent = "";
    items.forEach((item, index) => {
      const card = createEl("article", "practice-card");
      card.setAttribute("data-reveal", "");
      card.appendChild(
        createEl("span", "practice-num", String(index + 1).padStart(2, "0"))
      );
      card.appendChild(createEl("h3", "practice-title", item.title || ""));
      card.appendChild(createEl("p", "practice-desc", item.description || ""));
      grid.appendChild(card);
    });
  }

  /* ========================================================================
     9. Consolidated Freelance Services (6 Categories)
     ======================================================================== */
  function initServices() {
    const grid = document.getElementById("services-grid");
    const services = Array.isArray(config.services) ? config.services : [];
    if (!grid || services.length === 0) return;

    grid.textContent = "";
    services.forEach((svc) => {
      const card = createEl("article", "service-card");
      card.setAttribute("data-reveal", "");

      const iconBox = createEl("span", "service-icon-box");
      iconBox.appendChild(createSvgIcon(svc.icon || "code"));
      card.appendChild(iconBox);

      card.appendChild(createEl("h3", "service-title", svc.title || ""));
      card.appendChild(createEl("p", "service-desc", svc.description || ""));

      if (Array.isArray(svc.deliverables) && svc.deliverables.length > 0) {
        const ul = createEl("ul", "service-deliverables");
        svc.deliverables.forEach((d) => {
          if (isNonEmptyString(d)) ul.appendChild(createEl("li", "", d));
        });
        card.appendChild(ul);
      }

      if (Array.isArray(svc.technologies) && svc.technologies.length > 0) {
        const techUl = createEl("ul", "tech-tag-list");
        svc.technologies.forEach((t) => {
          if (isNonEmptyString(t)) techUl.appendChild(createEl("li", "tech-tag", t));
        });
        card.appendChild(techUl);
      }

      const footer = createEl("div", "service-card-footer");
      const cta = createEl("a", "btn btn-outline btn-sm", "Discuss Requirement");
      cta.href = "#contact";
      cta.addEventListener("click", () => {
        const subjectInput = document.getElementById("contact-subject");
        if (subjectInput && !isNonEmptyString(subjectInput.value)) {
          subjectInput.value = svc.title || "";
        }
      });
      footer.appendChild(cta);
      card.appendChild(footer);

      grid.appendChild(card);
    });
  }

  /* ========================================================================
     10. GitHub & Open Source Section (Public API + Static Fallback)
     ======================================================================== */
  async function initGitHubRepos() {
    const grid = document.getElementById("github-repos-grid");
    const statusNote = document.getElementById("github-status-note");
    const profileCta = document.getElementById("github-profile-cta");
    const ghCfg = config.github || {};
    const username = isNonEmptyString(ghCfg.username) ? ghCfg.username.trim() : "";

    if (!grid || !username) return;

    if (profileCta && isSafeExternalUrl(ghCfg.profileUrl)) {
      profileCta.href = ghCfg.profileUrl.trim();
    }

    function renderRepoCards(repos, sourceLabel) {
      grid.textContent = "";
      if (statusNote) statusNote.textContent = sourceLabel;

      repos.forEach((repo) => {
        if (!repo || !isSafeExternalUrl(repo.html_url)) return;
        const card = createEl("article", "repo-card");

        const top = createEl("div", "repo-card-top");
        const link = createEl("a", "repo-name", repo.name || "repository");
        link.href = repo.html_url.trim();
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        top.appendChild(link);
        card.appendChild(top);

        card.appendChild(
          createEl(
            "p",
            "repo-desc",
            isNonEmptyString(repo.description)
              ? repo.description
              : "PHP & Laravel repository on GitHub."
          )
        );

        const meta = createEl("div", "repo-meta-row");
        if (isNonEmptyString(repo.language)) {
          const langWrap = createEl("span", "repo-lang");
          langWrap.appendChild(createEl("span", "lang-dot"));
          langWrap.appendChild(document.createTextNode(repo.language));
          meta.appendChild(langWrap);
        }
        meta.appendChild(
          createEl("span", "", "Stars: " + String(repo.stargazers_count || 0))
        );
        meta.appendChild(createEl("span", "", "Forks: " + String(repo.forks_count || 0)));
        card.appendChild(meta);

        grid.appendChild(card);
      });
    }

    const fallback = Array.isArray(ghCfg.fallbackRepos) ? ghCfg.fallbackRepos : [];

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 4500);
      const response = await fetch(
        "https://api.github.com/users/" +
          encodeURIComponent(username) +
          "/repos?sort=updated&per_page=8",
        { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } }
      );
      window.clearTimeout(timeoutId);

      if (!response.ok) throw new Error("GitHub API status " + response.status);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Invalid GitHub API response");

      const selected = data
        .filter((r) => r && !r.fork && r.name !== username + ".github.io" && isNonEmptyString(r.language))
        .slice(0, 4);

      if (selected.length > 0) {
        renderRepoCards(selected, "Synced live from github.com/" + username);
        return;
      }
      throw new Error("No matching repositories returned");
    } catch (err) {
      if (fallback.length > 0) {
        renderRepoCards(fallback, "Showing verified repository snapshot for @" + username);
      } else if (statusNote) {
        statusNote.textContent = "Unable to load GitHub repositories right now.";
      }
    }
  }

  /* ========================================================================
     11. Education, Certifications & Optional Testimonials
     ======================================================================== */
  function initEducationAndTestimonials() {
    const eduGrid = document.getElementById("education-grid");
    const eduItems = (Array.isArray(config.education) ? config.education : []).filter(
      (e) => e && e.published === true
    );
    if (eduGrid && eduItems.length > 0) {
      eduGrid.textContent = "";
      eduItems.forEach((edu) => {
        const card = createEl("article", "edu-card");
        card.appendChild(createEl("h3", "edu-degree", edu.qualification || ""));
        card.appendChild(createEl("p", "edu-school", edu.institution || ""));
        if (isNonEmptyString(edu.completionYear)) {
          card.appendChild(createEl("p", "edu-meta", edu.completionYear));
        }
        eduGrid.appendChild(card);
      });
    }

    const certWrap = document.getElementById("certifications-wrap");
    const certGrid = document.getElementById("certifications-grid");
    const certs = (Array.isArray(config.certifications) ? config.certifications : []).filter(
      (c) => c && c.published === true
    );
    if (certWrap && certGrid && certs.length > 0) {
      certWrap.hidden = false;
      certGrid.textContent = "";
      certs.forEach((cert) => {
        const card = createEl("article", "edu-card");
        card.appendChild(createEl("h4", "edu-degree", cert.title || ""));
        card.appendChild(createEl("p", "edu-school", cert.issuer || ""));
        if (isSafeExternalUrl(cert.verificationUrl)) {
          const link = createEl("a", "btn btn-outline btn-xs", "Verify Certificate");
          link.href = cert.verificationUrl.trim();
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          card.appendChild(link);
        }
        certGrid.appendChild(card);
      });
    }

    const testSection = document.getElementById("testimonials");
    const testGrid = document.getElementById("testimonials-grid");
    const testimonials = (Array.isArray(config.testimonials) ? config.testimonials : []).filter(
      (t) => t && t.published === true
    );
    if (testSection && testGrid && testimonials.length > 0) {
      testSection.hidden = false;
      testGrid.textContent = "";
      testimonials.forEach((item) => {
        const card = createEl("blockquote", "testimonial-card");
        card.appendChild(createEl("p", "practice-desc", '"' + (item.recommendation || "") + '"'));
        const footer = createEl("footer", "edu-meta");
        footer.textContent = [item.personName, item.designation, item.company]
          .filter(isNonEmptyString)
          .join(" · ");
        card.appendChild(footer);
        testGrid.appendChild(card);
      });
    }
  }

  /* ========================================================================
     12. Contact Form Validation, Formspree / Mailto & Copy Email
     ======================================================================== */
  function initContactInteractions() {
    const copyBtn = document.getElementById("copy-email-btn");
    const copyFeedback = document.getElementById("copy-email-feedback");
    const contactCfg = config.contact || {};
    const email = isNonEmptyString(contactCfg.email) ? contactCfg.email.trim() : "";

    if (copyBtn && email) {
      let timer = null;
      copyBtn.addEventListener("click", async () => {
        let copied = false;
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          try {
            await navigator.clipboard.writeText(email);
            copied = true;
          } catch (e) {
            copied = false;
          }
        }
        if (copyFeedback) {
          copyFeedback.textContent = copied
            ? "Copied " + email + " to clipboard."
            : "Email address: " + email;
        }
        if (copied) {
          copyBtn.textContent = "Copied";
          if (timer) window.clearTimeout(timer);
          timer = window.setTimeout(() => {
            copyBtn.textContent = "Copy Email";
          }, 2200);
        }
      });
    }

    const form = document.getElementById("contact-form");
    if (!form) return;

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const typeSelect = document.getElementById("contact-inquiry-type");
    const subjectInput = document.getElementById("contact-subject");
    const messageInput = document.getElementById("contact-message");
    const submitBtn = document.getElementById("contact-submit-btn");
    const statusBox = document.getElementById("form-status");

    const fields = [
      {
        input: nameInput,
        errorEl: document.getElementById("error-contact-name"),
        validate: (v) => (!v ? "Please enter your full name." : v.length < 2 ? "Name is too short." : "")
      },
      {
        input: emailInput,
        errorEl: document.getElementById("error-contact-email"),
        validate: (v) =>
          !v
            ? "Please enter your email address."
            : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
              ? "Please enter a valid email address."
              : ""
      },
      {
        input: typeSelect,
        errorEl: document.getElementById("error-contact-inquiry-type"),
        validate: (v) => (!v ? "Please select an inquiry type." : "")
      },
      {
        input: subjectInput,
        errorEl: document.getElementById("error-contact-subject"),
        validate: (v) => (!v ? "Please enter a subject." : v.length < 3 ? "Subject is too short." : "")
      },
      {
        input: messageInput,
        errorEl: document.getElementById("error-contact-message"),
        validate: (v) =>
          !v
            ? "Please enter your message."
            : v.length < 15
              ? "Please provide at least 15 characters."
              : ""
      }
    ];

    function setError(field, msg) {
      if (!field.input || !field.errorEl) return;
      field.errorEl.textContent = msg;
      field.input.classList.toggle("is-invalid", Boolean(msg));
      if (msg) field.input.setAttribute("aria-invalid", "true");
      else field.input.removeAttribute("aria-invalid");
    }

    function showStatus(type, msg) {
      if (!statusBox) return;
      statusBox.className = "form-status is-" + type;
      statusBox.textContent = msg;
      statusBox.hidden = false;
    }

    fields.forEach((field) => {
      if (!field.input) return;
      const evt = field.input.tagName === "SELECT" ? "change" : "input";
      field.input.addEventListener(evt, () => {
        if (field.input.classList.contains("is-invalid")) {
          setError(field, field.validate(field.input.value.trim()));
        }
      });
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (statusBox) statusBox.hidden = true;

      let firstInvalid = null;
      let valid = true;

      fields.forEach((field) => {
        const err = field.validate((field.input ? field.input.value : "").trim());
        setError(field, err);
        if (err) {
          valid = false;
          if (!firstInvalid) firstInvalid = field.input;
        }
      });

      if (!valid) {
        showStatus("error", "Please review and complete the highlighted fields.");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const endpoint = isSafeExternalUrl(contactCfg.formspreeEndpoint)
        ? contactCfg.formspreeEndpoint.trim()
        : "";

      if (!endpoint) {
        if (!email) {
          showStatus(
            "info",
            "No form endpoint or direct email is configured yet in assets/js/config.js."
          );
          return;
        }

        const mailSubject =
          "[" + typeSelect.value.trim() + "] " + subjectInput.value.trim();
        const mailBody =
          "Name: " +
          nameInput.value.trim() +
          "\nEmail: " +
          emailInput.value.trim() +
          "\nInquiry Type: " +
          typeSelect.value.trim() +
          "\n\nMessage:\n" +
          messageInput.value.trim();

        const mailtoUri =
          "mailto:" +
          email +
          "?subject=" +
          encodeURIComponent(mailSubject) +
          "&body=" +
          encodeURIComponent(mailBody);

        showStatus(
          "info",
          "Opening your email client addressed to " +
            email +
            ". If it does not open automatically, use Copy Email or WhatsApp."
        );
        window.location.href = mailtoUri;
        return;
      }

      const originalLabel = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (res.ok) {
          form.reset();
          fields.forEach((f) => setError(f, ""));
          showStatus(
            "success",
            "Thank you. Your message has been sent and I will respond shortly."
          );
        } else {
          showStatus(
            "error",
            "Unable to submit right now. Please reach out directly via Email or WhatsApp."
          );
        }
      } catch (e) {
        showStatus(
          "error",
          "Network error while sending. Please reach out directly via Email or WhatsApp."
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  }

  /* ========================================================================
     13. Footer Year, Back-to-Top & Scroll Reveal
     ======================================================================== */
  function initFooterAndScrollEffects() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const topBtn = document.getElementById("back-to-top");
    if (topBtn) {
      topBtn.addEventListener("click", (event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }

    const targets = document.querySelectorAll("[data-reveal]");
    if (targets.length === 0) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el) => revealObserver.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initOptionalAnalytics();
    hydrateConfiguration();
    initThemeToggle();
    initNavigation();
    initSkills();
    initProjects();
    initExperienceTimeline();
    initLeadershipPractices();
    initServices();
    initGitHubRepos();
    initEducationAndTestimonials();
    initContactInteractions();
    initFooterAndScrollEffects();
  });
})();
