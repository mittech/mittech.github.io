/**
 * Centralized Portfolio Configuration
 * -----------------------------------
 * All personal details, verified skills, projects, employment history,
 * services, GitHub fallback repositories, education, certifications,
 * testimonials, and optional analytics/form integration live here.
 *
 * SECURITY NOTICE:
 * - Never store passwords, SMTP credentials, GitHub tokens, or private API keys here.
 * - All entries in this file are publicly readable in the browser.
 */

window.PORTFOLIO_CONFIG = {
  seo: {
    siteUrl: "https://mittech.github.io/",
    googleSearchConsoleVerification: "",
    googleAnalyticsId: ""
  },

  profile: {
    fullName: "Mit Prajapati",
    professionalTitle: "Senior PHP & Laravel Developer",
    positioningLine: "Senior PHP & Laravel Developer | Backend Engineer | API Integration Specialist",
    yearsOfExperience: 7,
    location: "Ahmedabad, Gujarat, India",
    timezone: "IST (UTC+5:30)",
    languages: "English (Professional), Hindi, Gujarati",
    photoWebpPath: "assets/images/profile/mit-prajapati.webp",
    photoFallbackPath: "assets/images/profile/mit-prajapati.jpg",
    photoAlt: "Mit Prajapati, Senior PHP and Laravel Developer in Ahmedabad, India"
  },

  availability: {
    isAvailable: true,
    badgeText: "Open to Full-Time, Remote & Freelance Opportunities",
    rolesSought: [
      "Senior PHP / Laravel Developer",
      "PHP / Laravel Technical Lead",
      "Backend Engineer (Remote)",
      "Freelance & Contract Projects"
    ]
  },

  contact: {
    email: "mitprajapati01@gmail.com",
    whatsappNumber: "+91 8200956829",
    whatsappUrl:
      "https://wa.me/918200956829?text=Hi%20Mit%2C%20I%20would%20like%20to%20discuss%20a%20PHP%20%2F%20Laravel%20opportunity.",
    linkedinUrl: "https://www.linkedin.com/in/mit-prajapati-91b01110b",
    githubUrl: "https://github.com/mittech",
    githubUsername: "mittech",
    hubstaffTalentUrl: "",
    /**
     * Optional Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxxx").
     * When empty, the contact form validates inputs and opens a pre-filled
     * email draft via mailto: without displaying any fake delivery message.
     */
    formspreeEndpoint: ""
  },

  resume: {
    path: "assets/documents/Mit_Prajapati_Senior_PHP_Laravel_Developer.pdf",
    filename: "Mit_Prajapati_Senior_PHP_Laravel_Developer.pdf",
    buttonLabel: "Download Resume"
  },

  skills: [
    {
      category: "Programming Languages",
      icon: "code",
      items: ["PHP", "JavaScript", "SQL", "HTML5", "CSS3"]
    },
    {
      category: "Frameworks",
      icon: "layers",
      items: ["Laravel", "CodeIgniter"]
    },
    {
      category: "Backend Development",
      icon: "server",
      items: [
        "Object-Oriented Programming",
        "MVC Architecture",
        "Modular Service Layer",
        "Atomic Transactions",
        "Row-Level Locking"
      ]
    },
    {
      category: "Database",
      icon: "database",
      items: [
        "MySQL",
        "Complex SQL Queries",
        "Joins & Indexing",
        "Database Design",
        "Query Optimization",
        "Firebase"
      ]
    },
    {
      category: "Laravel Expertise",
      icon: "terminal",
      items: [
        "Eloquent ORM",
        "Middleware",
        "Authentication & Authorization",
        "Queues & Jobs",
        "Migrations & Artisan CLI",
        "Multi-Tenant RBAC"
      ]
    },
    {
      category: "API Development",
      icon: "plug",
      items: [
        "REST APIs",
        "Shopify GraphQL API",
        "Webhooks",
        "Twilio API",
        "Fredx & OpenLoop API",
        "Third-Party Integrations"
      ]
    },
    {
      category: "eCommerce",
      icon: "cart",
      items: [
        "Shopify Integration",
        "Magento",
        "OpenCart",
        "WordPress",
        "Payment Gateway Integration"
      ]
    },
    {
      category: "Frontend Development",
      icon: "layout",
      items: ["JavaScript (ES6+)", "jQuery", "Vue.js", "Bootstrap", "Responsive CSS3"]
    },
    {
      category: "Testing & Debugging",
      icon: "check",
      items: ["PHPUnit", "Postman", "Laravel Feature Tests", "Error Handling & Logging"]
    },
    {
      category: "Development Tools",
      icon: "wrench",
      items: ["Git", "GitHub", "Composer", "Docker (Basic)"]
    },
    {
      category: "Application Security",
      icon: "shield",
      items: [
        "CSRF Protection",
        "XSS Prevention",
        "SQL Injection Prevention",
        "Backend Input Validation",
        "Role-Based Access Control"
      ]
    }
  ],

  /**
   * Data-Driven Projects & Case Studies
   * Unfinished entries (`published: false`) stay hidden from production.
   * No fabricated screenshots, client names, or unverified metrics are included.
   */
  projects: [
    {
      id: "enterprise-shopify-catalog-sync",
      published: true,
      title: "Enterprise Retail Catalog & Shopify Sync Backend",
      category: "eCommerce Management System",
      industry: "Enterprise Retail & eCommerce",
      confidentialityStatus: "Confidential (Employer Engagement — Anonymized)",
      overview:
        "Backend Laravel engineering and Shopify API synchronization pipelines built to manage large-scale retail product catalogs and eCommerce operations.",
      businessRequirements:
        "Support high-volume retail eCommerce storefronts on Laravel integrated with Shopify while keeping multi-brand catalog records synchronized reliably.",
      role: "Senior PHP Developer",
      responsibilities: [
        "Engineered and optimized enterprise eCommerce sites on Laravel integrated with Shopify.",
        "Built data synchronization pipelines and custom backend workflows handling 600,000+ product catalog records.",
        "Contributed to query performance tuning and scalable backend architecture."
      ],
      techStack: ["PHP", "Laravel", "Shopify GraphQL API", "MySQL", "REST APIs"],
      keyFeatures: [
        "Automated catalog ingestion and Shopify sync pipelines",
        "Custom Laravel backend workflows for large SKU inventories",
        "Optimized MySQL queries for high-volume catalog lookups"
      ],
      technicalChallenges:
        "Synchronizing 600,000+ product catalog records reliably between Laravel databases and Shopify without bottlenecks or data drift.",
      solutionsImplemented:
        "Implemented structured batch synchronization pipelines, targeted database indexing, and tuned SQL workflows across retail storefronts.",
      databaseAndApiArchitecture:
        "Laravel backend service layer paired with relational MySQL catalog tables and Shopify GraphQL / REST API consumers.",
      verifiedAchievements:
        "Successfully built data synchronization workflows handling 600,000+ product catalog records for premier retail storefronts.",
      screenshot: "",
      screenshotAlt: "",
      liveUrl: "",
      githubUrl: ""
    },
    {
      id: "healthcare-saas-api-platform",
      published: true,
      title: "Healthcare & SaaS Multi-Platform Backend",
      category: "Healthcare Management System",
      industry: "Healthcare, HRMS & SaaS",
      confidentialityStatus: "Confidential (Employer Engagement — Anonymized)",
      overview:
        "End-to-end Laravel and CodeIgniter backend platforms powering healthcare workflows, SaaS operations, mobile clients, and customized business reporting.",
      businessRequirements:
        "Connect web dashboards and mobile clients with external healthcare, communication, and logistics vendors while maintaining accurate relational reporting.",
      role: "Senior PHP Developer",
      responsibilities: [
        "Led end-to-end development of custom Laravel and CodeIgniter applications across healthcare and enterprise domains.",
        "Integrated third-party APIs including Fredx, OpenLoop API, and Twilio API.",
        "Engineered RESTful APIs and optimized complex MySQL database structures and reporting modules."
      ],
      techStack: ["PHP", "Laravel", "CodeIgniter", "MySQL", "REST APIs", "Twilio API"],
      keyFeatures: [
        "RESTful API layer serving both web applications and mobile clients",
        "Third-party integrations with Fredx, OpenLoop API, and Twilio messaging",
        "Customized operational reporting modules backed by optimized MySQL queries"
      ],
      technicalChallenges:
        "Coordinating reliable API communication across multiple third-party healthcare and messaging providers alongside complex reporting queries.",
      solutionsImplemented:
        "Built modular integration wrappers with validation and logging, standardized REST responses, and restructured database queries for reporting accuracy.",
      databaseAndApiArchitecture:
        "MVC Laravel & CodeIgniter applications exposing versioned REST endpoints over normalized MySQL schemas.",
      verifiedAchievements:
        "Delivered and maintained production healthcare, HRMS, and SaaS platforms over a 2-year 8-month senior tenure.",
      screenshot: "",
      screenshotAlt: "",
      liveUrl: "",
      githubUrl: ""
    },
    {
      id: "stockpulse-inventory-system",
      published: true,
      title: "StockPulse — Inventory & Stock Management System",
      category: "SaaS Application",
      industry: "Inventory & Operations",
      confidentialityStatus: "Public Open Source",
      overview:
        "Production-structured inventory and stock management system featuring real-time inventory KPIs, stock in/out workflows, low-stock alerts, and an immutable stock movement audit ledger.",
      businessRequirements:
        "Track active product stock levels accurately under concurrent adjustments while preventing negative inventory discrepancies and preserving full auditability.",
      role: "Full-Stack Laravel Developer",
      responsibilities: [
        "Architected Laravel 13 & PHP 8.3 backend with strict request validation and separation of concerns.",
        "Implemented atomic database transactions and row-level locking (`lockForUpdate()`).",
        "Built real-time KPI summaries, low-stock alerting, and stock adjustment history views."
      ],
      techStack: ["PHP 8.3", "Laravel 13", "MySQL (InnoDB)", "Blade", "JavaScript (Fetch API)"],
      keyFeatures: [
        "Real-time inventory KPIs (active products, units, low-stock, out-of-stock, purchase value)",
        "Stock in/out and manual adjustment entries",
        "Immutable stock movement audit ledger with row-level locking"
      ],
      technicalChallenges:
        "Preventing race conditions during concurrent stock deductions or adjustments.",
      solutionsImplemented:
        "Wrapped stock mutations in InnoDB atomic transactions using `lockForUpdate()` and appended immutable audit ledger records.",
      databaseAndApiArchitecture:
        "Relational MySQL InnoDB schema separating product master records from append-only stock movement ledger rows.",
      verifiedAchievements:
        "Published as an open-source reference architecture on GitHub.",
      screenshot: "",
      screenshotAlt: "",
      liveUrl: "",
      githubUrl: "https://github.com/mittech/php-inventory-stock-management"
    },
    {
      id: "tenantcore-multi-tenant-rbac",
      published: true,
      title: "TenantCore RBAC — Multi-Tenant SaaS Admin",
      category: "SaaS Application",
      industry: "Enterprise SaaS / Access Control",
      confidentialityStatus: "Public Open Source",
      overview:
        "Multi-tenant company, user, role, and permission management platform allowing the same user to hold distinct scoped roles across separate companies with hierarchical departments.",
      businessRequirements:
        "Enforce strict tenant isolation and company-scoped Role-Based Access Control inside a single multi-company SaaS backend.",
      role: "Laravel Backend Architect",
      responsibilities: [
        "Configured Laravel 13 and Spatie Laravel Permission (Teams mode) for tenant-scoped RBAC.",
        "Implemented self-referencing hierarchical department structures and reusable Blade form components.",
        "Added Yajra DataTables, modular AJAX validation, and Laravel feature tests."
      ],
      techStack: ["PHP 8.3", "Laravel 13", "MySQL", "Spatie Permission", "Bootstrap 5", "jQuery AJAX"],
      keyFeatures: [
        "Strict multi-company tenant isolation",
        "Company-scoped roles and permissions per user",
        "Hierarchical departments and server-side DataTables"
      ],
      technicalChallenges:
        "Ensuring permissions never leak across company boundaries when one user belongs to multiple organizations.",
      solutionsImplemented:
        "Applied team/tenant-scoped permission middleware, isolated query scopes, and feature test coverage for cross-tenant checks.",
      databaseAndApiArchitecture:
        "MySQL relational schema with team-keyed RBAC pivot tables and self-referencing department foreign keys.",
      verifiedAchievements:
        "Published with modular architecture and automated feature test suite on GitHub.",
      screenshot: "",
      screenshotAlt: "",
      liveUrl: "",
      githubUrl: "https://github.com/mittech/laravel-multi-tenant-rbac"
    },
    {
      id: "appointment-booking-api",
      published: true,
      title: "Doctor Appointment Booking REST API",
      category: "REST API Backend System",
      industry: "Healthcare Scheduling API",
      confidentialityStatus: "Public Open Source",
      overview:
        "Scalable Laravel REST API backend for managing doctor profiles and patient appointment bookings without double-booking conflicts, paired with asynchronous queue notifications.",
      businessRequirements:
        "Handle concurrent appointment slot reservations safely while offloading confirmation notifications to background workers.",
      role: "Backend API Developer",
      responsibilities: [
        "Designed RESTful API endpoints and exported a complete Postman collection.",
        "Implemented concurrency-safe booking logic to prevent double-bookings.",
        "Configured background job queues and PHPUnit test suites."
      ],
      techStack: ["PHP", "Laravel", "MySQL", "Queues & Jobs", "PHPUnit", "Postman"],
      keyFeatures: [
        "Doctor profile & slot availability endpoints",
        "Concurrency-safe appointment reservation logic",
        "Asynchronous queue-driven notification dispatch and Postman collection"
      ],
      technicalChallenges:
        "Preventing overlapping patient bookings for the same doctor time slot under simultaneous API requests.",
      solutionsImplemented:
        "Combined database constraints/locking around booking creation with queued background jobs for non-blocking notifications.",
      databaseAndApiArchitecture:
        "RESTful JSON API backed by MySQL booking tables, queue workers, and PHPUnit tests.",
      verifiedAchievements:
        "Includes verified PHPUnit tests and Postman API collection in the public repository.",
      screenshot: "",
      screenshotAlt: "",
      liveUrl: "",
      githubUrl: "https://github.com/mittech/appointment-booking"
    },
    {
      id: "ajax-product-order-builder",
      published: true,
      title: "Core PHP AJAX Product & Order Management",
      category: "eCommerce Management System",
      industry: "Order Management",
      confidentialityStatus: "Public Open Source",
      overview:
        "Zero-framework Core PHP (OOP) single-page product and order management application featuring drag-and-drop order building, dynamic totals, and live order editing via Fetch API.",
      businessRequirements:
        "Deliver seamless CRUD and interactive order assembly without full-page reloads using clean Core PHP and Vanilla JavaScript.",
      role: "Full-Stack PHP Developer",
      responsibilities: [
        "Built PSR-4 style autoloaded OOP PHP 8 backend with PDO prepared statements and InnoDB transactions.",
        "Implemented JSON APIs for products and multi-item order editing.",
        "Created Vanilla ES6+ Fetch API frontend with drag-and-drop order builder."
      ],
      techStack: ["Core PHP 8 (OOP)", "MySQL (PDO)", "Vanilla JavaScript", "HTML5", "CSS3"],
      keyFeatures: [
        "Async JSON API endpoints with PDO prepared statements",
        "Drag-and-drop interactive order builder with live totals",
        "In-place order editing and deletion without page reload"
      ],
      technicalChallenges:
        "Keeping relational order line-items consistent during in-place edits without relying on a heavy frontend or backend framework.",
      solutionsImplemented:
        "Used InnoDB foreign keys and database transactions in Core PHP paired with modular ES module Fetch API handlers.",
      databaseAndApiArchitecture:
        "PDO-backed MySQL InnoDB schema with relational order/item tables and REST-style JSON endpoints.",
      verifiedAchievements:
        "Published cleanly on GitHub demonstrating framework-free OOP PHP fundamentals.",
      screenshot: "",
      screenshotAlt: "",
      liveUrl: "",
      githubUrl: "https://github.com/mittech/php-ajax-product-order-management-practical"
    }
  ],

  /**
   * Reverse-Chronological Employment History (Verified from Resume)
   */
  experience: [
    {
      id: "aspireedge-solutions",
      published: true,
      companyName: "AspireEdge Solutions Private Limited",
      jobTitle: "Senior PHP Developer",
      employmentDuration: "Feb 2026 – Apr 2026",
      location: "Ahmedabad, Gujarat, India",
      responsibilities: [
        "Created and supported scalable Laravel applications for enterprise clients.",
        "Architected and integrated backend APIs and third-party services for business-critical workflows.",
        "Optimized databases for high-traffic platforms to improve reliability and performance.",
        "Partnered with frontend and backend teams to ship features on schedule."
      ],
      projectContributions: ["Carto Application", "thepeakagency.com"],
      verifiedAchievements: [
        "Delivered API integrations and database optimizations across enterprise client platforms."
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
      projectContributions: ["Zodiac", "Westside", "Tata Starquick"],
      verifiedAchievements: [
        "Built catalog synchronization pipelines managing 600,000+ product records."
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
      projectContributions: ["mobilesentrix.com (Magento eCommerce platform)"],
      verifiedAchievements: [
        "Maintained large-scale Magento catalog and order-processing stability."
      ],
      technologies: ["PHP", "Magento", "MySQL", "Module Customization"]
    },
    {
      id: "rlogical-techsoft",
      published: true,
      companyName: "Rlogical Techsoft Private Limited",
      jobTitle: "Senior PHP Developer",
      employmentDuration: "Sep 2024 – Jun 2025",
      location: "Ahmedabad, Gujarat, India",
      responsibilities: [
        "Developed and integrated backend APIs for high-availability web and mobile applications using Laravel and Core PHP.",
        "Implemented dynamic frontend features using Vue.js components.",
        "Designed and optimized relational database architecture, improving query response times.",
        "Coordinated with cross-functional teams for deployment and post-launch support."
      ],
      projectContributions: [
        "Reco",
        "deremahelp.com",
        "solverireland.com",
        "rafflez.rlogical.com",
        "In Zone Messenger"
      ],
      verifiedAchievements: [
        "Improved query response times through relational schema and index optimization."
      ],
      technologies: ["PHP", "Laravel", "Core PHP", "REST APIs", "Vue.js", "MySQL"]
    },
    {
      id: "lets-enkindle",
      published: true,
      companyName: "Let's Enkindle Pvt. Ltd.",
      jobTitle: "Senior PHP Developer",
      employmentDuration: "Nov 2021 – Jul 2024",
      location: "Ahmedabad, Gujarat, India",
      responsibilities: [
        "Led end-to-end development of custom Laravel and CodeIgniter applications across healthcare and enterprise domains (2 years 8 months tenure).",
        "Integrated third-party services including Fredx, OpenLoop API, and Twilio API for healthcare and SaaS platforms.",
        "Engineered RESTful APIs connecting web platforms with external services and mobile clients.",
        "Optimized complex database structures and built customized reporting modules."
      ],
      projectContributions: [
        "HMS",
        "agrocelhr.in",
        "cliniqos.com",
        "lspcdata.com",
        "jewelsfolio.com",
        "mydx.letsenkindle.com"
      ],
      verifiedAchievements: [
        "Delivered end-to-end healthcare, HRMS, and SaaS systems across a 2-year 8-month senior tenure."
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
      projectContributions: [
        "Face Recognition Attendance System",
        "UPPCL Bill Payment System",
        "TRSH Church Community App"
      ],
      verifiedAchievements: [
        "Supported payment gateway integrations and production database stability across web and mobile apps."
      ],
      technologies: ["PHP", "Laravel", "Payment Gateways", "REST APIs", "MySQL"]
    },
    {
      id: "sasa-infotech",
      published: true,
      companyName: "SASA InfoTech Pvt. Ltd.",
      jobTitle: "Trainee & Junior PHP Developer",
      employmentDuration: "Jul 2018 – Mar 2020",
      location: "Ahmedabad, Gujarat, India",
      responsibilities: [
        "Developed and maintained websites and eCommerce platforms using OpenCart, Laravel (v5), CodeIgniter, and WordPress.",
        "Integrated payment gateways and built REST APIs for eCommerce functionality.",
        "Coordinated with project managers and senior developers to deliver client specifications."
      ],
      projectContributions: [
        "reala.co",
        "portalshardware.com",
        "bohle.market",
        "tgir.com",
        "con-tractors.com",
        "dev.thepuffpack.com"
      ],
      verifiedAchievements: [
        "Delivered multiple client eCommerce storefronts and REST APIs using OpenCart, Laravel, CodeIgniter, and WordPress."
      ],
      technologies: ["PHP", "Laravel", "CodeIgniter", "OpenCart", "WordPress", "MySQL"]
    }
  ],

  leadershipPractices: [
    {
      title: "Requirement Analysis & Task Estimation",
      description:
        "Breaking down business workflows and edge cases into realistic milestones, clear schema specifications, and actionable engineering tasks."
    },
    {
      title: "Application & Database Architecture",
      description:
        "Designing clean MVC/service-layer structures, normalized MySQL schemas, foreign keys, indexing strategies, and concurrency-safe transactions."
    },
    {
      title: "Performance Optimization & Troubleshooting",
      description:
        "Diagnosing slow reporting queries, sync bottlenecks across 600,000+ catalog records, and critical production bugs at the root cause."
    },
    {
      title: "Coding Standards, Testing & Documentation",
      description:
        "Writing PSR-compliant OOP PHP, Laravel feature/PHPUnit tests, Postman API collections, and clear technical handover notes."
    },
    {
      title: "Cross-Functional Team Collaboration",
      description:
        "Coordinating closely with frontend developers, mobile engineers, QA, and project managers across Agile delivery cycles."
    },
    {
      title: "Code Reviews & Knowledge Sharing",
      description:
        "Supporting peer code quality, practical technical research, and clean Git workflows across multi-developer repositories."
    }
  ],

  services: [
    {
      id: "custom-php-laravel",
      icon: "code",
      title: "Custom PHP & Laravel Development",
      description:
        "End-to-end development of secure, maintainable web applications, portals, and SaaS backends built on clean OOP and Laravel MVC conventions.",
      deliverables: [
        "Custom Laravel modules & admin dashboards",
        "Role-based authentication & multi-tenant workflows",
        "Clean, PSR-compliant backend business logic"
      ],
      technologies: ["PHP 8+", "Laravel", "CodeIgniter", "MySQL"]
    },
    {
      id: "rest-api-integrations",
      icon: "plug",
      title: "REST API & Third-Party Integration",
      description:
        "Reliable JSON APIs for web and mobile apps, plus resilient integrations with payment gateways, Shopify, Twilio, and vendor webhooks.",
      deliverables: [
        "Versioned RESTful endpoints & token auth",
        "Shopify GraphQL, payment & SMS/CRM integrations",
        "Postman API documentation & payload validation"
      ],
      technologies: ["REST APIs", "Shopify GraphQL", "Twilio", "Postman"]
    },
    {
      id: "ecommerce-development",
      icon: "cart",
      title: "eCommerce Development",
      description:
        "Scalable storefront backends, catalog synchronization pipelines, order workflows, and payment integrations tailored to high-SKU retail businesses.",
      deliverables: [
        "Laravel + Shopify catalog & inventory sync",
        "Magento & OpenCart module customization",
        "Checkout & payment gateway integrations"
      ],
      technologies: ["Laravel", "Shopify", "Magento", "OpenCart", "WordPress"]
    },
    {
      id: "database-performance",
      icon: "database",
      title: "Database Design & Performance Optimization",
      description:
        "Normalized MySQL schema design, slow-query diagnostics, indexing, and transaction safety to keep high-traffic applications responsive.",
      deliverables: [
        "Relational schema & migration architecture",
        "Complex SQL reporting & N+1 query fixes",
        "Atomic transactions & concurrency locking"
      ],
      technologies: ["MySQL", "SQL", "InnoDB", "Eloquent ORM"]
    },
    {
      id: "maintenance-modernization",
      icon: "wrench",
      title: "Application Maintenance & Modernization",
      description:
        "Dependable ongoing stewardship for existing PHP and Laravel systems—stabilizing legacy codebases, upgrading dependencies, and shipping new features safely.",
      deliverables: [
        "Ongoing feature enhancements & refactoring",
        "Laravel & Composer dependency updates",
        "Long-term retainer & part-time support"
      ],
      technologies: ["Laravel", "Core PHP", "CodeIgniter", "Git", "Composer"]
    },
    {
      id: "debugging-security-consulting",
      icon: "shield",
      title: "Bug Fixing, Security & Technical Consulting",
      description:
        "Rapid root-cause production troubleshooting, input/access security hardening, and technical architecture reviews for startups and agencies.",
      deliverables: [
        "Production bug diagnosis & regression fixes",
        "RBAC, validation, CSRF/XSS/SQLi hardening",
        "Codebase audits & technical scoping"
      ],
      technologies: ["PHPUnit", "Postman", "GitHub", "Docker"]
    }
  ],

  github: {
    username: "mittech",
    profileUrl: "https://github.com/mittech",
    /**
     * Verified static fallback repository snapshot (used if GitHub API
     * rate-limits or the client is offline). Live API refreshes counts automatically.
     */
    fallbackRepos: [
      {
        name: "php-inventory-stock-management",
        html_url: "https://github.com/mittech/php-inventory-stock-management",
        description: "Products, stock in/out, low-stock alerts, stock history, adjustment entries.",
        language: "PHP",
        stargazers_count: 0,
        forks_count: 0
      },
      {
        name: "php-ajax-product-order-management-practical",
        html_url: "https://github.com/mittech/php-ajax-product-order-management-practical",
        description:
          "PHP, MySQL and Vanilla JavaScript AJAX practical featuring product management, drag-and-drop order builder, dynamic totals, and order editing without page reload.",
        language: "PHP",
        stargazers_count: 0,
        forks_count: 0
      },
      {
        name: "laravel-multi-tenant-rbac",
        html_url: "https://github.com/mittech/laravel-multi-tenant-rbac",
        description:
          "Multi-tenant company, user, role & permission management system built with Laravel 13, Spatie Permission (Teams mode), and MySQL.",
        language: "PHP",
        stargazers_count: 0,
        forks_count: 0
      },
      {
        name: "appointment-booking",
        html_url: "https://github.com/mittech/appointment-booking",
        description:
          "Build a backend api system where patients can book appointments with doctors.",
        language: "PHP",
        stargazers_count: 0,
        forks_count: 0
      }
    ]
  },

  education: [
    {
      published: true,
      qualification: "Bachelor of Engineering – Computer Engineering",
      institution: "SAL College of Engineering, Gujarat Technological University (GTU), Ahmedabad",
      completionYear: "CGPA 7.44"
    }
  ],

  /**
   * Certifications (Hidden automatically until verified certificates are added)
   */
  certifications: [],

  /**
   * Testimonials (Hidden automatically until genuine client/peer recommendations are added)
   */
  testimonials: []
};
