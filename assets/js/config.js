/**
 * Portfolio Configuration File
 * ----------------------------
 * Central configuration for personal details, contact channels, resume asset,
 * Formspree integration, and structured project / experience entries.
 *
 * SECURITY NOTICE:
 * - Never store passwords, API keys, tokens, or private credentials here.
 * - All values in this file are publicly readable in the browser.
 * - Keep SEO-critical copy in index.html so search engines index it without JS.
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    fullName: "Mit Prajapati",
    professionalTitle: "Senior PHP & Laravel Developer",
    yearsOfExperience: 7,
    location: "Ahmedabad, Gujarat, India",
    timezone: "IST (UTC+5:30)",
    photoPath: "assets/images/profile/mit-prajapati.jpg",
    photoAlt: "Mit Prajapati, Senior PHP and Laravel Developer based in Ahmedabad, India"
  },

  availability: {
    isAvailable: true,
    statusText: "Available for freelance projects & remote work",
    engagementTypes: [
      "Freelance Projects",
      "Remote Opportunities",
      "Long-Term Contracts",
      "Part-Time Engagements"
    ]
  },

  contact: {
    /**
     * Verified public contact channels.
     * Leave any field as an empty string ("") to automatically hide that link.
     */
    email: "mitprajapati01@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/mit-prajapati-91b01110b",
    githubUrl: "",
    hubstaffTalentUrl: "",

    /**
     * Formspree static form endpoint.
     * Example: "https://formspree.io/f/xabcdefg"
     * While empty, the form validates inputs cleanly and directs visitors
     * to your verified email without showing a fake success message.
     */
    formspreeEndpoint: ""
  },

  resume: {
    path: "assets/documents/Mit-Prajapati-Senior-PHP-Laravel-Developer.pdf",
    buttonLabel: "Download Resume (PDF)"
  },

  /**
   * Featured Projects & Case Studies
   * --------------------------------
   * Unfinished entries have `published: false` and are hidden in production.
   * To publish a full case study, replace the draft fields with verified details
   * and set `published: true`.
   *
   * Tip: Append `?preview=drafts` to the local URL to inspect placeholder templates.
   */
  projects: [
    {
      id: "draft-laravel-operations-portal",
      published: false,
      isPlaceholder: true,
      title: "[Draft Template] Multi-Role Business Operations Portal",
      category: "Laravel Applications",
      screenshot: "assets/images/projects/project-placeholder.svg",
      screenshotAlt: "Wireframe placeholder for a Laravel business operations portal case study",
      businessRequirements:
        "Replace with verified client business objectives, workflow bottlenecks, and user roles.",
      technicalChallenges:
        "Replace with real technical constraints such as legacy schema refactoring, complex permissions, or reporting latency.",
      responsibilities: [
        "Replace with verified role and ownership details (e.g., backend architecture, database modeling, API design)."
      ],
      implementedSolutions:
        "Replace with concrete engineering solutions implemented in PHP/Laravel and MySQL.",
      techStack: ["PHP", "Laravel", "MySQL", "REST API", "Bootstrap 5"],
      verifiedOutcomes:
        "Replace only with factual, verifiable outcomes observed in production.",
      liveUrl: "",
      githubUrl: ""
    },
    {
      id: "draft-rest-api-integration",
      published: false,
      isPlaceholder: true,
      title: "[Draft Template] REST API & Third-Party Service Integration",
      category: "REST APIs & Integrations",
      screenshot: "assets/images/projects/project-placeholder.svg",
      screenshotAlt: "Wireframe placeholder for a REST API and integration case study",
      businessRequirements:
        "Replace with actual synchronization, payment, webhook, or partner API requirements.",
      technicalChallenges:
        "Replace with real integration challenges such as rate limits, idempotency, retries, or payload validation.",
      responsibilities: [
        "Replace with verified responsibilities across API design, error handling, and documentation."
      ],
      implementedSolutions:
        "Replace with actual authentication, webhook verification, and queue/service architecture details.",
      techStack: ["PHP", "Laravel", "REST APIs", "MySQL", "Postman"],
      verifiedOutcomes:
        "Replace only with verified operational results.",
      liveUrl: "",
      githubUrl: ""
    },
    {
      id: "draft-legacy-php-modernization",
      published: false,
      isPlaceholder: true,
      title: "[Draft Template] Legacy PHP Maintenance & Query Optimization",
      category: "Maintenance & Optimization",
      screenshot: "assets/images/projects/project-placeholder.svg",
      screenshotAlt: "Wireframe placeholder for a PHP maintenance and optimization case study",
      businessRequirements:
        "Replace with verified stability, bug resolution, and maintainability needs.",
      technicalChallenges:
        "Replace with real bottlenecks found during diagnostics and profiling.",
      responsibilities: [
        "Replace with verified debugging, refactoring, and MySQL indexing responsibilities."
      ],
      implementedSolutions:
        "Replace with specific code and database fixes delivered without disrupting production workflows.",
      techStack: ["PHP", "MySQL", "SQL", "JavaScript", "Git"],
      verifiedOutcomes:
        "Replace only with factual, measured improvements.",
      liveUrl: "",
      githubUrl: ""
    }
  ],

  /**
   * Professional Experience Timeline (Verified from Resume)
   */
  experience: [
    {
      id: "aspireedge-solutions",
      published: true,
      companyName: "AspireEdge Solutions Private Limited",
      jobTitle: "Senior PHP Developer",
      employmentDuration: "Feb 2026 – Apr 2026",
      location: "Ahmedabad, India",
      responsibilities: [
        "Created and supported scalable Laravel applications for enterprise clients.",
        "Architected and integrated backend APIs and third-party services to support business-critical workflows.",
        "Optimized databases for high-traffic platforms to improve reliability and performance.",
        "Partnered with frontend and backend teams to ship features on schedule."
      ],
      verifiedAchievements: [
        "Platforms delivered & supported: Carto Application, thepeakagency.com"
      ],
      technologies: ["PHP", "Laravel", "REST APIs", "MySQL", "Third-Party Integrations"]
    },
    {
      id: "binary-web-solutions",
      published: true,
      companyName: "Binary Web Solutions India Pvt Ltd",
      jobTitle: "Senior PHP Developer",
      employmentDuration: "Oct 2025 – Feb 2026",
      location: "India",
      responsibilities: [
        "Engineered and optimized large-scale enterprise eCommerce sites on Laravel integrated with Shopify.",
        "Built data synchronization pipelines and custom backend workflows handling 600,000+ product catalog records.",
        "Contributed to performance tuning and scalable architecture for premier retail brands."
      ],
      verifiedAchievements: [
        "Enterprise retail brands supported: Zodiac, Westside, Tata Starquick"
      ],
      technologies: ["PHP", "Laravel", "Shopify GraphQL API", "MySQL", "Performance Tuning"]
    },
    {
      id: "mobile-sentrix",
      published: true,
      companyName: "Mobile Sentrix Private Limited",
      jobTitle: "Senior PHP Developer",
      employmentDuration: "Jun 2025 – Sep 2025",
      location: "India",
      responsibilities: [
        "Magento development, module customization, and platform enhancements.",
        "Managed product catalogs, customer databases, and order processing workflows at scale.",
        "Provided backend maintenance and rapidly resolved critical production issues."
      ],
      verifiedAchievements: [
        "Platform supported: mobilesentrix.com (Magento eCommerce platform)"
      ],
      technologies: ["PHP", "Magento", "MySQL", "Module Customization"]
    },
    {
      id: "rlogical-techsoft",
      published: true,
      companyName: "Rlogical Techsoft Private Limited",
      jobTitle: "Senior PHP Developer",
      employmentDuration: "Sep 2024 – Jun 2025",
      location: "Ahmedabad, India",
      responsibilities: [
        "Developed and integrated backend APIs for high-availability web and mobile applications using Laravel and Core PHP.",
        "Implemented dynamic frontend features using Vue.js components.",
        "Designed and optimized relational database architecture, improving query response times.",
        "Coordinated with cross-functional teams for deployment and post-launch support."
      ],
      verifiedAchievements: [
        "Projects delivered: Reco, deremahelp.com, solverireland.com, rafflez.rlogical.com, In Zone Messenger"
      ],
      technologies: ["PHP", "Laravel", "Core PHP", "REST APIs", "Vue.js", "MySQL"]
    },
    {
      id: "lets-enkindle",
      published: true,
      companyName: "Let's Enkindle Pvt. Ltd.",
      jobTitle: "Senior PHP Developer",
      employmentDuration: "Nov 2021 – Jul 2024",
      location: "Ahmedabad, India",
      responsibilities: [
        "Led end-to-end development of custom Laravel and CodeIgniter applications across healthcare and enterprise domains (2 years 8 months tenure).",
        "Integrated third-party services including Fredx, OpenLoop API, and Twilio API for healthcare and SaaS platforms.",
        "Engineered RESTful APIs connecting web platforms with external services and mobile clients.",
        "Optimized complex database structures and built customized reporting modules."
      ],
      verifiedAchievements: [
        "Platforms delivered: HMS, agrocelhr.in, cliniqos.com, lspcdata.com, jewelsfolio.com, mydx.letsenkindle.com"
      ],
      technologies: ["PHP", "Laravel", "CodeIgniter", "REST APIs", "Twilio API", "MySQL"]
    },
    {
      id: "indolytics-india",
      published: true,
      companyName: "Indolytics India Pvt. Ltd.",
      jobTitle: "Junior PHP Developer",
      employmentDuration: "Oct 2020 – Oct 2021",
      location: "India",
      responsibilities: [
        "Provided backend development and API support for Laravel-based web and mobile applications.",
        "Integrated secure payment gateways and managed database architecture for production applications.",
        "Delivered feature enhancements and resolved core application bugs."
      ],
      verifiedAchievements: [
        "Applications supported: Face Recognition Attendance System, UPPCL Bill Payment System, TRSH Church Community App"
      ],
      technologies: ["PHP", "Laravel", "Payment Gateways", "REST APIs", "MySQL"]
    },
    {
      id: "sasa-infotech",
      published: true,
      companyName: "SASA InfoTech Pvt. Ltd.",
      jobTitle: "Trainee & Junior PHP Developer",
      employmentDuration: "Jul 2018 – Mar 2020",
      location: "Ahmedabad, India",
      responsibilities: [
        "Developed and maintained websites and eCommerce platforms using OpenCart, Laravel (v5), CodeIgniter, and WordPress.",
        "Integrated payment gateways and built REST APIs for eCommerce functionality.",
        "Coordinated with project managers and senior developers to deliver client specifications."
      ],
      verifiedAchievements: [
        "Websites & stores delivered: reala.co, portalshardware.com, bohle.market, tgir.com, con-tractors.com, dev.thepuffpack.com"
      ],
      technologies: ["PHP", "Laravel", "CodeIgniter", "OpenCart", "WordPress", "MySQL"]
    }
  ]
};
