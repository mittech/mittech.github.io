/**
 * Mit Prajapati — Portfolio Interactions & Configuration Hydration
 * Vanilla JavaScript (zero framework dependencies)
 */

(function () {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || {};
  const isDraftPreview = new URLSearchParams(window.location.search).get("preview") === "drafts";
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

  /* ========================================================================
     1. Hydrate Profile, Availability, Resume & Verified Contact Links
     ======================================================================== */
  function hydrateConfiguration() {
    const profile = config.profile || {};
    const availability = config.availability || {};
    const contact = config.contact || {};
    const resume = config.resume || {};

    const textBindings = {
      fullName: profile.fullName,
      professionalTitle: profile.professionalTitle,
      yearsOfExperience:
        typeof profile.yearsOfExperience === "number" ? String(profile.yearsOfExperience) : null,
      location: profile.location,
      availabilityText: availability.statusText
    };

    Object.keys(textBindings).forEach((key) => {
      const val = textBindings[key];
      if (!isNonEmptyString(val)) return;
      document.querySelectorAll('[data-config="' + key + '"]').forEach((node) => {
        node.textContent = val;
      });
    });

    // Availability dot state
    const availabilityPill = document.getElementById("availability-indicator");
    if (availabilityPill && availability.isAvailable === false) {
      availabilityPill.classList.add("is-unavailable");
    }

    // Profile photograph (keeps placeholder if photoPath is empty)
    const photoEl = document.getElementById("profile-photo");
    if (photoEl && isNonEmptyString(profile.photoPath)) {
      photoEl.src = profile.photoPath.trim();
      if (isNonEmptyString(profile.photoAlt)) {
        photoEl.alt = profile.photoAlt.trim();
      }
    }

    // Resume download button (only shown when a real file path is configured)
    const resumeBtn = document.getElementById("hero-resume-btn");
    const resumeLabel = document.getElementById("hero-resume-label");
    if (resumeBtn) {
      if (isNonEmptyString(resume.path)) {
        resumeBtn.href = resume.path.trim();
        resumeBtn.hidden = false;
        if (resumeLabel && isNonEmptyString(resume.buttonLabel)) {
          resumeLabel.textContent = resume.buttonLabel.trim();
        }
      } else {
        resumeBtn.hidden = true;
      }
    }

    // Contact links & email (hide any unconfigured links)
    let visibleChannelsCount = 0;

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

      const footerEmailItem = document.getElementById("footer-email-item");
      const footerEmail = document.getElementById("footer-email");
      if (footerEmailItem && footerEmail) {
        footerEmail.href = mailHref;
        footerEmailItem.hidden = false;
      }

      visibleChannelsCount += 1;
    }

    const socialMappings = [
      {
        url: contact.linkedinUrl,
        contactItem: "link-linkedin-item",
        contactLink: "link-linkedin",
        footerItem: "footer-linkedin-item",
        footerLink: "footer-linkedin"
      },
      {
        url: contact.githubUrl,
        contactItem: "link-github-item",
        contactLink: "link-github",
        footerItem: "footer-github-item",
        footerLink: "footer-github"
      },
      {
        url: contact.hubstaffTalentUrl,
        contactItem: "link-hubstaff-item",
        contactLink: "link-hubstaff",
        footerItem: "footer-hubstaff-item",
        footerLink: "footer-hubstaff"
      }
    ];

    let visibleSocialCount = 0;
    socialMappings.forEach((item) => {
      if (!isSafeExternalUrl(item.url)) return;
      const safeUrl = item.url.trim();

      const cItem = document.getElementById(item.contactItem);
      const cLink = document.getElementById(item.contactLink);
      if (cItem && cLink) {
        cLink.href = safeUrl;
        cItem.hidden = false;
      }

      const fItem = document.getElementById(item.footerItem);
      const fLink = document.getElementById(item.footerLink);
      if (fItem && fLink) {
        fLink.href = safeUrl;
        fItem.hidden = false;
      }

      visibleSocialCount += 1;
      visibleChannelsCount += 1;
    });

    const contactLinksBlock = document.getElementById("contact-links-block");
    if (contactLinksBlock && visibleSocialCount > 0) {
      contactLinksBlock.hidden = false;
    }

    const footerSocialList = document.getElementById("footer-social-list");
    if (footerSocialList && visibleChannelsCount > 0) {
      footerSocialList.hidden = false;
    }

    const emptyHint = document.getElementById("contact-links-empty-note");
    if (emptyHint && visibleChannelsCount > 0) {
      emptyHint.hidden = true;
    }

    // Formspree notice visibility
    const formNotice = document.getElementById("form-unconfigured-notice");
    if (formNotice && isSafeExternalUrl(contact.formspreeEndpoint)) {
      formNotice.hidden = true;
    }
  }

  /* ========================================================================
     2. Theme Toggle (Optional Dark Mode with LocalStorage Persistence)
     ======================================================================== */
  function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    function syncButtonState() {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    }

    syncButtonState();

    toggleBtn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const nextTheme = isDark ? "light" : "dark";
      if (nextTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
        document.documentElement.setAttribute("data-bs-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
        document.documentElement.removeAttribute("data-bs-theme");
      }
      try {
        localStorage.setItem("portfolio-theme", nextTheme);
      } catch (e) {
        // Ignore storage restrictions
      }
      syncButtonState();
    });
  }

  /* ========================================================================
     3. Responsive Mobile Navigation & Active Link Highlighting
     ======================================================================== */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("mobile-menu-toggle");
    const mobilePanel = document.getElementById("mobile-nav-panel");
    const mobileLinks = document.querySelectorAll(".mobile-nav-panel a");
    const desktopLinks = document.querySelectorAll(".primary-nav .nav-link");
    const allMobileNavLinks = document.querySelectorAll(".mobile-nav-link");

    function closeMobileMenu() {
      if (!menuToggle || !mobilePanel) return;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      mobilePanel.hidden = true;
    }

    function openMobileMenu() {
      if (!menuToggle || !mobilePanel) return;
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Close navigation menu");
      mobilePanel.hidden = false;
    }

    if (menuToggle && mobilePanel) {
      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        if (isOpen) {
          closeMobileMenu();
        } else {
          openMobileMenu();
        }
      });

      mobileLinks.forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
          closeMobileMenu();
          menuToggle.focus();
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth >= 992) {
          closeMobileMenu();
        }
      });
    }

    // Header scroll shadow
    function updateHeaderShadow() {
      if (!header) return;
      if (window.scrollY > 12) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }

    updateHeaderShadow();
    window.addEventListener("scroll", updateHeaderShadow, { passive: true });

    // Active section highlight
    const sectionIds = ["home", "about", "services", "projects", "experience", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function setActiveLink(activeId) {
      desktopLinks.forEach((link) => {
        const matches = link.getAttribute("href") === "#" + activeId;
        link.classList.toggle("active", matches);
      });
      allMobileNavLinks.forEach((link) => {
        const matches = link.getAttribute("href") === "#" + activeId;
        link.classList.toggle("active", matches);
      });
    }

    if ("IntersectionObserver" in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveLink(entry.target.id);
            }
          });
        },
        {
          rootMargin: "-30% 0px -55% 0px",
          threshold: 0
        }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  /* ========================================================================
     4. Accessible FAQ Accordion
     ======================================================================== */
  function initFaqAccordion() {
    const triggers = Array.from(document.querySelectorAll(".faq-trigger"));
    if (triggers.length === 0) return;

    function setPanelState(trigger, isOpen) {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      trigger.setAttribute("aria-expanded", String(isOpen));
      if (panel) {
        panel.classList.toggle("is-open", isOpen);
      }
    }

    triggers.forEach((trigger, index) => {
      setPanelState(trigger, false);

      trigger.addEventListener("click", () => {
        const isCurrentlyOpen = trigger.getAttribute("aria-expanded") === "true";
        triggers.forEach((otherTrigger) => {
          if (otherTrigger !== trigger) {
            setPanelState(otherTrigger, false);
          }
        });
        setPanelState(trigger, !isCurrentlyOpen);
      });

      trigger.addEventListener("keydown", (event) => {
        let targetIndex = null;
        if (event.key === "ArrowDown") {
          targetIndex = (index + 1) % triggers.length;
        } else if (event.key === "ArrowUp") {
          targetIndex = (index - 1 + triggers.length) % triggers.length;
        } else if (event.key === "Home") {
          targetIndex = 0;
        } else if (event.key === "End") {
          targetIndex = triggers.length - 1;
        }
        if (targetIndex !== null) {
          event.preventDefault();
          triggers[targetIndex].focus();
        }
      });
    });
  }

  /* ========================================================================
     5. Reusable Projects Showcase, Category Filter & Case Study Modal
     ======================================================================== */
  function initProjects() {
    const allProjects = Array.isArray(config.projects) ? config.projects : [];
    const visibleProjects = allProjects.filter((project) =>
      isDraftPreview ? Boolean(project && project.title) : Boolean(project && project.published === true)
    );

    const gridEl = document.getElementById("projects-grid");
    const filtersEl = document.getElementById("project-filters");
    const emptyEl = document.getElementById("projects-empty-state");
    const draftBanner = document.getElementById("projects-draft-banner");

    const modalEl = document.getElementById("case-modal");
    const modalTitleEl = document.getElementById("case-modal-title");
    const modalCategoryEl = document.getElementById("case-modal-category");
    const modalBodyEl = document.getElementById("case-modal-body");
    const modalCloseBtn = document.getElementById("case-modal-close");

    let lastFocusedTrigger = null;

    if (!gridEl || !emptyEl) return;

    if (isDraftPreview && draftBanner && visibleProjects.length > 0) {
      draftBanner.hidden = false;
    }

    if (visibleProjects.length === 0) {
      emptyEl.hidden = false;
      gridEl.hidden = true;
      if (filtersEl) filtersEl.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    gridEl.hidden = false;

    function closeCaseModal() {
      if (!modalEl) return;
      modalEl.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
        lastFocusedTrigger.focus();
      }
    }

    function addModalTextSection(container, heading, text) {
      if (!isNonEmptyString(text)) return;
      const section = createEl("div", "case-modal-section");
      section.appendChild(createEl("h4", "", heading));
      section.appendChild(createEl("p", "", text));
      container.appendChild(section);
    }

    function addModalListSection(container, heading, items) {
      if (!Array.isArray(items) || items.length === 0) return;
      const section = createEl("div", "case-modal-section");
      section.appendChild(createEl("h4", "", heading));
      const list = createEl("ul", "");
      items.forEach((item) => {
        if (isNonEmptyString(item)) {
          list.appendChild(createEl("li", "", item));
        }
      });
      section.appendChild(list);
      container.appendChild(section);
    }

    function openCaseModal(project, triggerEl) {
      if (!modalEl || !modalTitleEl || !modalCategoryEl || !modalBodyEl) return;
      lastFocusedTrigger = triggerEl || null;

      modalCategoryEl.textContent = project.category || "Case Study";
      modalTitleEl.textContent = project.title || "Project Details";
      modalBodyEl.textContent = "";

      if (isNonEmptyString(project.screenshot)) {
        const imgWrap = createEl("div", "case-modal-screenshot");
        const img = document.createElement("img");
        img.src = project.screenshot.trim();
        img.alt = project.screenshotAlt || project.title || "Project screenshot";
        img.loading = "lazy";
        imgWrap.appendChild(img);
        modalBodyEl.appendChild(imgWrap);
      }

      addModalTextSection(modalBodyEl, "Business Requirements", project.businessRequirements);
      addModalTextSection(modalBodyEl, "Technical Challenges", project.technicalChallenges);
      addModalListSection(modalBodyEl, "My Responsibilities", project.responsibilities);
      addModalTextSection(modalBodyEl, "Implemented Solutions", project.implementedSolutions);

      if (Array.isArray(project.techStack) && project.techStack.length > 0) {
        const stackSection = createEl("div", "case-modal-section");
        stackSection.appendChild(createEl("h4", "", "Technology Stack"));
        const tagList = createEl("ul", "tech-tag-list mt-2");
        project.techStack.forEach((tech) => {
          if (isNonEmptyString(tech)) {
            tagList.appendChild(createEl("li", "tech-tag", tech));
          }
        });
        stackSection.appendChild(tagList);
        modalBodyEl.appendChild(stackSection);
      }

      addModalTextSection(modalBodyEl, "Verified Outcomes", project.verifiedOutcomes);

      if (isSafeExternalUrl(project.liveUrl) || isSafeExternalUrl(project.githubUrl)) {
        const linkRow = createEl("div", "d-flex flex-wrap gap-2 pt-2");
        if (isSafeExternalUrl(project.liveUrl)) {
          const liveAnchor = createEl("a", "btn btn-primary", "Visit Live Website");
          liveAnchor.href = project.liveUrl.trim();
          liveAnchor.target = "_blank";
          liveAnchor.rel = "noopener noreferrer";
          linkRow.appendChild(liveAnchor);
        }
        if (isSafeExternalUrl(project.githubUrl)) {
          const gitAnchor = createEl("a", "btn btn-secondary", "View Repository");
          gitAnchor.href = project.githubUrl.trim();
          gitAnchor.target = "_blank";
          gitAnchor.rel = "noopener noreferrer";
          linkRow.appendChild(gitAnchor);
        }
        modalBodyEl.appendChild(linkRow);
      }

      modalEl.hidden = false;
      document.body.style.overflow = "hidden";
      if (modalCloseBtn) modalCloseBtn.focus();
    }

    if (modalCloseBtn && modalEl) {
      modalCloseBtn.addEventListener("click", closeCaseModal);
      modalEl.addEventListener("click", (event) => {
        if (event.target === modalEl) {
          closeCaseModal();
        }
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modalEl.hidden) {
          closeCaseModal();
        }
      });
    }

    function renderProjectCards(selectedCategory) {
      gridEl.textContent = "";
      const filtered =
        selectedCategory === "All"
          ? visibleProjects
          : visibleProjects.filter((p) => p.category === selectedCategory);

      filtered.forEach((project) => {
        const col = createEl("div", "col-md-6 col-lg-4");
        const card = createEl("article", "project-card");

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

        const body = createEl("div", "project-card-body");
        if (isNonEmptyString(project.category)) {
          body.appendChild(createEl("span", "project-category-tag", project.category));
        }
        body.appendChild(createEl("h3", "project-card-title", project.title || "Untitled Project"));
        body.appendChild(
          createEl(
            "p",
            "project-card-excerpt",
            project.businessRequirements || project.implementedSolutions || ""
          )
        );

        if (Array.isArray(project.techStack) && project.techStack.length > 0) {
          const stackUl = createEl("ul", "project-stack-mini");
          project.techStack.slice(0, 5).forEach((tech) => {
            if (isNonEmptyString(tech)) {
              stackUl.appendChild(createEl("li", "", tech));
            }
          });
          body.appendChild(stackUl);
        }

        const actions = createEl("div", "project-card-actions");
        const detailsBtn = createEl("button", "btn btn-secondary", "View Case Study");
        detailsBtn.type = "button";
        detailsBtn.addEventListener("click", () => openCaseModal(project, detailsBtn));
        actions.appendChild(detailsBtn);

        if (isSafeExternalUrl(project.liveUrl)) {
          const liveLink = createEl("a", "btn btn-outline", "Live Site");
          liveLink.href = project.liveUrl.trim();
          liveLink.target = "_blank";
          liveLink.rel = "noopener noreferrer";
          actions.appendChild(liveLink);
        }

        body.appendChild(actions);
        card.appendChild(body);
        col.appendChild(card);
        gridEl.appendChild(col);
      });
    }

    // Build category filters if there are multiple categories
    const categories = ["All"].concat(
      Array.from(
        new Set(visibleProjects.map((p) => p.category).filter(isNonEmptyString))
      )
    );

    if (filtersEl && categories.length > 2) {
      filtersEl.textContent = "";
      filtersEl.hidden = false;
      categories.forEach((cat, idx) => {
        const btn = createEl("button", "filter-btn" + (idx === 0 ? " is-active" : ""), cat);
        btn.type = "button";
        btn.setAttribute("aria-pressed", String(idx === 0));
        btn.addEventListener("click", () => {
          filtersEl.querySelectorAll(".filter-btn").forEach((otherBtn) => {
            otherBtn.classList.remove("is-active");
            otherBtn.setAttribute("aria-pressed", "false");
          });
          btn.classList.add("is-active");
          btn.setAttribute("aria-pressed", "true");
          renderProjectCards(cat);
        });
        filtersEl.appendChild(btn);
      });
    }

    renderProjectCards("All");
  }

  /* ========================================================================
     6. Configurable Experience Timeline
     ======================================================================== */
  function initExperienceTimeline() {
    const entries = Array.isArray(config.experience) ? config.experience : [];
    const visibleEntries = entries.filter((entry) =>
      isDraftPreview ? Boolean(entry && entry.jobTitle) : Boolean(entry && entry.published === true)
    );

    const timelineEl = document.getElementById("experience-timeline");
    const emptyEl = document.getElementById("experience-empty-state");
    const draftBanner = document.getElementById("experience-draft-banner");

    if (!timelineEl || !emptyEl) return;

    if (isDraftPreview && draftBanner && visibleEntries.length > 0) {
      draftBanner.hidden = false;
    }

    if (visibleEntries.length === 0) {
      timelineEl.hidden = true;
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    timelineEl.hidden = false;
    timelineEl.textContent = "";

    visibleEntries.forEach((entry) => {
      const article = createEl("article", "timeline-entry");

      const meta = createEl("div", "timeline-meta");
      if (isNonEmptyString(entry.employmentDuration)) {
        meta.appendChild(createEl("span", "", entry.employmentDuration));
      }
      if (isNonEmptyString(entry.location)) {
        meta.appendChild(createEl("span", "", entry.location));
      }
      article.appendChild(meta);

      article.appendChild(createEl("h3", "timeline-role", entry.jobTitle || ""));
      if (isNonEmptyString(entry.companyName)) {
        article.appendChild(createEl("p", "timeline-company", entry.companyName));
      }

      if (Array.isArray(entry.responsibilities) && entry.responsibilities.length > 0) {
        const respList = createEl("ul", "timeline-list");
        entry.responsibilities.forEach((item) => {
          if (isNonEmptyString(item)) respList.appendChild(createEl("li", "", item));
        });
        article.appendChild(respList);
      }

      if (Array.isArray(entry.verifiedAchievements) && entry.verifiedAchievements.length > 0) {
        const achHeading = createEl("p", "detail-heading mt-2", "Verified Achievements");
        article.appendChild(achHeading);
        const achList = createEl("ul", "timeline-list");
        entry.verifiedAchievements.forEach((item) => {
          if (isNonEmptyString(item)) achList.appendChild(createEl("li", "", item));
        });
        article.appendChild(achList);
      }

      if (Array.isArray(entry.technologies) && entry.technologies.length > 0) {
        const techList = createEl("ul", "tech-tag-list");
        entry.technologies.forEach((tech) => {
          if (isNonEmptyString(tech)) techList.appendChild(createEl("li", "tech-tag", tech));
        });
        article.appendChild(techList);
      }

      timelineEl.appendChild(article);
    });
  }

  /* ========================================================================
     7. Contact Form Client-Side Validation & Formspree Integration
     ======================================================================== */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const projectTypeSelect = document.getElementById("contact-project-type");
    const descInput = document.getElementById("contact-description");
    const submitBtn = document.getElementById("contact-submit-btn");
    const statusBox = document.getElementById("form-status");

    const fields = [
      {
        input: nameInput,
        errorEl: document.getElementById("error-contact-name"),
        validate: (val) => {
          if (!val) return "Please enter your full name.";
          if (val.length < 2) return "Name must be at least 2 characters.";
          return "";
        }
      },
      {
        input: emailInput,
        errorEl: document.getElementById("error-contact-email"),
        validate: (val) => {
          if (!val) return "Please enter your email address.";
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          if (!emailPattern.test(val)) return "Please enter a valid email address.";
          return "";
        }
      },
      {
        input: projectTypeSelect,
        errorEl: document.getElementById("error-contact-project-type"),
        validate: (val) => {
          if (!val) return "Please select a project type.";
          return "";
        }
      },
      {
        input: descInput,
        errorEl: document.getElementById("error-contact-description"),
        validate: (val) => {
          if (!val) return "Please provide a brief description of your project.";
          if (val.length < 15) return "Please share at least 15 characters so I can understand your needs.";
          return "";
        }
      }
    ];

    function setFieldError(field, message) {
      if (!field.input || !field.errorEl) return;
      field.errorEl.textContent = message;
      if (message) {
        field.input.classList.add("is-invalid");
        field.input.setAttribute("aria-invalid", "true");
      } else {
        field.input.classList.remove("is-invalid");
        field.input.removeAttribute("aria-invalid");
      }
    }

    function showFormStatus(type, message) {
      if (!statusBox) return;
      statusBox.className = "form-status is-" + type;
      statusBox.textContent = message;
      statusBox.hidden = false;
    }

    fields.forEach((field) => {
      if (!field.input) return;
      const eventName = field.input.tagName === "SELECT" ? "change" : "input";
      field.input.addEventListener(eventName, () => {
        if (field.input.classList.contains("is-invalid")) {
          const err = field.validate(field.input.value.trim());
          setFieldError(field, err);
        }
      });
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (statusBox) statusBox.hidden = true;

      let firstInvalidInput = null;
      let isFormValid = true;

      fields.forEach((field) => {
        if (!field.input) return;
        const errorMsg = field.validate(field.input.value.trim());
        setFieldError(field, errorMsg);
        if (errorMsg) {
          isFormValid = false;
          if (!firstInvalidInput) firstInvalidInput = field.input;
        }
      });

      if (!isFormValid) {
        showFormStatus("error", "Please review and complete the highlighted required fields.");
        if (firstInvalidInput) firstInvalidInput.focus();
        return;
      }

      const contactCfg = config.contact || {};
      const endpoint = isSafeExternalUrl(contactCfg.formspreeEndpoint)
        ? contactCfg.formspreeEndpoint.trim()
        : "";

      // Never show a fake success message when no endpoint is configured
      if (!endpoint) {
        const directEmail = isNonEmptyString(contactCfg.email) ? contactCfg.email.trim() : "";
        const fallbackMsg = directEmail
          ? "Validation passed, but the online Formspree endpoint is not yet configured. Please send your inquiry directly to " +
            directEmail +
            "."
          : "Validation passed, but no Formspree endpoint has been configured in assets/js/config.js yet. Configure a live Formspree form endpoint before accepting inquiries on production.";
        showFormStatus("info", fallbackMsg);
        return;
      }

      const originalBtnText = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending Inquiry...";
      }

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: {
            Accept: "application/json"
          }
        });

        if (response.ok) {
          form.reset();
          fields.forEach((field) => setFieldError(field, ""));
          showFormStatus(
            "success",
            "Thank you. Your project inquiry has been submitted successfully, and I will respond shortly."
          );
        } else {
          let errorDetail = "Unable to submit your inquiry right now. Please try again shortly.";
          try {
            const payload = await response.json();
            if (payload && Array.isArray(payload.errors) && payload.errors.length > 0) {
              errorDetail = payload.errors.map((e) => e.message).join(" ");
            }
          } catch (parseErr) {
            // Keep generic error message
          }
          showFormStatus("error", errorDetail);
        }
      } catch (networkError) {
        showFormStatus(
          "error",
          "Network error while submitting the form. Please check your connection and try again."
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }

  /* ========================================================================
     8. Footer Year, Back-to-Top & Subtle Scroll Reveal
     ======================================================================== */
  function initFooterAndScrollEffects() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const backToTopBtn = document.getElementById("back-to-top");
    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", (event) => {
        event.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      });
    }

    const revealTargets = document.querySelectorAll("[data-reveal]");
    if (revealTargets.length === 0) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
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
      {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  /* ========================================================================
     Initialize
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateConfiguration();
    initThemeToggle();
    initNavigation();
    initFaqAccordion();
    initProjects();
    initExperienceTimeline();
    initContactForm();
    initFooterAndScrollEffects();
  });
})();
