# Mit Prajapati — Senior PHP & Laravel Developer Portfolio

A static, GitHub Pages-ready developer portfolio for **Mit Prajapati** (`https://mittech.github.io/`), positioned for Senior PHP/Laravel roles, Technical Lead opportunities, remote positions, and freelance/consulting engagements.

---

## 1. Project Overview

- **Developer:** Mit Prajapati — Senior PHP & Laravel Developer | Backend Engineer | API Integration Specialist
- **Experience:** 7 years across enterprise eCommerce, Healthcare, HRMS, and SaaS platforms
- **Location:** Ahmedabad, Gujarat, India (`IST / UTC+5:30`)
- **Architecture:** Zero-dependency static HTML5, CSS3, and modular Vanilla JavaScript with centralized configuration in `assets/js/config.js`

---

## 2. Technology Stack

- **HTML5:** Semantic landmarks, `<picture>` WebP/JPEG fallback, Schema.org `Person` & `WebSite` JSON-LD
- **CSS3:** Custom Slate/Teal design system (`#0F172A`, `#1E293B`, `#14B8A6`, `#38BDF8`), responsive mobile-first grid, dark/light theme persistence, printable stylesheet (`@media print`)
- **Vanilla JavaScript:** Centralized data hydration, category filtering, accessible case-study modal, live GitHub public repo sync with static fallback, form validation with Formspree / `mailto:` dispatch, and clipboard email copy
- **Typography:** `Inter` and `JetBrains Mono` via Google Fonts
- **Assets:** Optimized WebP/JPEG portrait, custom SVG icons, generated Open Graph social preview (`assets/images/og-preview.png`)

---

## 3. Folder Structure

```text
/
├── index.html
├── 404.html
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── responsive.css
│   ├── js/
│   │   ├── config.js
│   │   └── main.js
│   ├── images/
│   │   ├── og-preview.png
│   │   ├── profile/
│   │   │   ├── mit-prajapati.webp
│   │   │   ├── mit-prajapati.jpg
│   │   │   └── profile-placeholder.svg
│   │   ├── projects/
│   │   │   └── project-placeholder.svg
│   │   └── icons/
│   │       └── .gitkeep
│   └── documents/
│       ├── .gitkeep
│       └── Mit_Prajapati_Senior_PHP_Laravel_Developer.pdf
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── .nojekyll
├── .gitignore
├── CHANGELOG.md
├── TODO.md
└── README.md
```

---

## 4. Local Development Instructions

Start any static HTTP server from the repository root (avoid opening via `file://` so root-relative `404.html` paths and `fetch()` calls work reliably):

```bash
python -m http.server 8000
```

Or with PHP:

```bash
php -S localhost:8000
```

Then visit `http://localhost:8000/`. You can also use the **Live Server** extension in VS Code by right-clicking `index.html` and choosing **Open with Live Server**.

---

## 5. Configuration Instructions

Almost every section—profile metadata, skills, projects, employment history, leadership practices, services, GitHub fallback repositories, education, certifications, testimonials, and contact details—is driven from `assets/js/config.js` (`window.PORTFOLIO_CONFIG`).

> **Security Rule:** Never store SMTP passwords, GitHub personal access tokens, or private API keys inside `assets/js/config.js`.

---

## 6. How to Update Personal Information

Edit the `profile`, `availability`, and `contact` blocks in `assets/js/config.js`:

- Update `fullName`, `professionalTitle`, `positioningLine`, `yearsOfExperience`, `location`, and `languages`.
- Update `contact.email`, `contact.whatsappNumber`, `contact.whatsappUrl`, `contact.linkedinUrl`, `contact.githubUrl`, and `contact.hubstaffTalentUrl`. Empty string values (`""`) hide the corresponding link automatically.
- Keep headline/meta text in `index.html` aligned so search crawlers see up-to-date metadata without JavaScript.

---

## 7. How to Add Projects

1. Open `assets/js/config.js` and add a new object inside the `projects` array.
2. Fill in the supported fields:
   - `id`, `published` (`true` to display, `false` to hide), `title`, `category`, `industry`, `confidentialityStatus`
   - `overview`, `businessRequirements`, `role`, `responsibilities` (array), `techStack` (array), `keyFeatures` (array)
   - `technicalChallenges`, `solutionsImplemented`, `databaseAndApiArchitecture`, `verifiedAchievements`
   - `screenshot` (optional path in `assets/images/projects/`), `screenshotAlt`, `liveUrl`, `githubUrl`
3. Keep `published: false` while drafting so incomplete entries never appear on the live website.

---

## 8. How to Update Professional Experience

1. Open `assets/js/config.js` and edit the `experience` array in reverse chronological order (newest role first).
2. Each entry supports `companyName`, `jobTitle`, `employmentDuration`, `location`, `responsibilities`, `projectContributions`, `verifiedAchievements`, `technologies`, and `published`.

---

## 9. How to Replace the Resume

1. Export your updated PDF resume named `Mit_Prajapati_Senior_PHP_Laravel_Developer.pdf`.
2. Replace the file at `assets/documents/Mit_Prajapati_Senior_PHP_Laravel_Developer.pdf`.
3. Update `resume.path` and `resume.filename` in `assets/js/config.js` (and the static `href` fallback in `index.html`) if you change the filename.

---

## 10. Contact Form Configuration

- **Default Mode (No External Service Required):** When `contact.formspreeEndpoint` in `assets/js/config.js` is empty (`""`), submitting the validated form constructs a pre-filled `mailto:` email addressed to `contact.email` without showing any false delivery message. Visitors can also use **WhatsApp**, **Copy Email**, **LinkedIn**, or **GitHub** directly.
- **Optional Formspree Mode:** Create a free form at [formspree.io](https://formspree.io/) and paste your public form URL (`https://formspree.io/f/xxxxxxxx`) into `contact.formspreeEndpoint`. The form automatically switches to `fetch` `POST` submission with loading and status feedback.

---

## 11. SEO Configuration

- Primary metadata (`<title>`, `<meta name="description">`, canonical URL, Open Graph tags pointing to `assets/images/og-preview.png`, Twitter Card tags, and `Person` + `WebSite` JSON-LD) is defined in `index.html` for `https://mittech.github.io/`.
- `robots.txt` and `sitemap.xml` sit at the repository root. Update `<lastmod>` in `sitemap.xml` after major updates.
- Optional `seo.googleSearchConsoleVerification` and `seo.googleAnalyticsId` (`G-...`) can be set in `assets/js/config.js` when needed.

---

## 12. GitHub Pages Deployment Instructions

1. Review changes locally and run `git status` / `git diff`.
2. Commit and push to `main`:
   ```bash
   git add -A
   git commit -m "Upgrade developer portfolio"
   git push origin main
   ```
3. In GitHub **Settings → Pages**, verify **Source** is **Deploy from a branch** (`main` / `/ (root)`).
4. Verify live deployment at `https://mittech.github.io/` and custom 404 handling at `https://mittech.github.io/not-found`.
