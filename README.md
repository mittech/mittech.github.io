# Mit Prajapati — Senior PHP & Laravel Developer Portfolio

A static, GitHub Pages-ready freelance developer portfolio built for **Mit Prajapati** (`https://mittech.github.io`), designed to attract international freelance clients, startups, agencies, and remote employers.

---

## 1. Project Overview

- **Owner:** Mit Prajapati — Senior PHP & Laravel Developer (7 years of experience)
- **Location:** Ahmedabad, Gujarat, India (IST / UTC+5:30)
- **Primary Goal:** Generate genuine freelance project inquiries and remote engineering opportunities with transparent, verifiable information.
- **Hosting:** Static architecture compatible with GitHub Pages (`index.html` at repository root, zero backend runtime, zero build pipeline).

---

## 2. Technology Stack

- **HTML5:** Semantic landmarks, accessible forms, ARIA attributes, Schema.org JSON-LD.
- **CSS3:** Custom design-system tokens (`style.css`), responsive breakpoints (`responsive.css`), optional dark mode, reduced-motion support.
- **Bootstrap 5 (CSS via CDN):** 12-column responsive grid and form layout primitives.
- **Vanilla JavaScript:** Configuration hydration (`config.js`), mobile menu, scroll spy, FAQ accordion, project case-study modal & filter, Formspree contact handling (`main.js`).
- **Typography:** Manrope (headings), Inter (body), JetBrains Mono (technical labels) via Google Fonts.
- **Vector Graphics:** Custom inline SVG icons and `favicon.svg`.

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
│   │   ├── profile/
│   │   │   └── profile-placeholder.svg
│   │   ├── projects/
│   │   │   └── project-placeholder.svg
│   │   └── icons/
│   │       └── .gitkeep
│   └── documents/
│       └── .gitkeep
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── .nojekyll
├── .gitignore
└── README.md
```

---

## 4. Local Setup Instructions

Because this project has zero build steps or server dependencies, you only need a static HTTP server for local preview (recommended over `file://` so root-relative paths on `404.html` and URL query parameters work accurately):

```bash
git clone https://github.com/mittech/mittech.github.io.git
cd mittech.github.io
python -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

If you have PHP installed locally, you can alternatively run:

```bash
php -S localhost:8000
```

---

## 5. Live Server Instructions (VS Code)

1. Open the repository folder in Visual Studio Code.
2. Install or open the **Live Server** extension (`ritwickdey.LiveServer`).
3. Right-click `index.html` and select **Open with Live Server**.
4. Your browser will open `http://127.0.0.1:5500/index.html` with automatic reload on file changes.

---

## 6. Personal Information Customization

Open `assets/js/config.js` and update the `profile`, `availability`, and `contact` objects:

- **Profile details:** `fullName`, `professionalTitle`, `yearsOfExperience`, `location`, `timezone`.
- **Profile photograph:** Place a real headshot inside `assets/images/profile/` (recommended `480x560` or `6:7` portrait ratio, compressed JPG/WebP) and set `profile.photoPath` (e.g., `"assets/images/profile/mit-prajapati.jpg"`). Leave it `""` to keep the SVG placeholder.
- **Availability:** Toggle `availability.isAvailable` and customize `availability.statusText`.
- **Verified Contact Links:** Fill in `contact.email`, `contact.linkedinUrl`, `contact.githubUrl`, and `contact.hubstaffTalentUrl`. Empty values are automatically hidden in both the Contact section and Footer.
- **SEO Consistency:** Also keep primary text in `index.html` synchronized with `config.js` so search engines index the latest copy without relying on JavaScript.

> **Security Reminder:** Never put API secrets, tokens, or passwords in `assets/js/config.js`.

---

## 7. How to Add Projects

1. Place verified project screenshots inside `assets/images/projects/` (recommended `16:10` ratio, e.g., `800x500` WebP/PNG).
2. Open `assets/js/config.js` and locate the `projects` array.
3. Replace one of the draft template objects (or add a new object) with verified details:
   - `title`, `category`, `screenshot`, `screenshotAlt`
   - `businessRequirements`, `technicalChallenges`
   - `responsibilities` (array of strings)
   - `implementedSolutions`
   - `techStack` (array of strings)
   - `verifiedOutcomes`
   - `liveUrl`, `githubUrl` (leave `""` if private)
4. Change `published: false` to `published: true` and `isPlaceholder: false`.
5. **Local Draft Preview:** Append `?preview=drafts` to your local URL (for example `http://localhost:8000/?preview=drafts`) to inspect unpublished templates before flipping `published: true`.

---

## 8. How to Update Professional Experience

1. Open `assets/js/config.js` and locate the `experience` array.
2. Fill in verified employer details (`companyName`, `jobTitle`, `employmentDuration`, `location`, `responsibilities`, `technologies`, `verifiedAchievements`).
3. Set `published: true` on each verified role.
4. Until at least one entry has `published: true`, the site displays a verified 7-year summary block without inventing employer names or dates.

---

## 9. How to Add a Resume

1. Export your verified resume as a PDF (e.g., `Mit-Prajapati-Senior-PHP-Laravel-Developer.pdf`).
2. Save it inside `assets/documents/`.
3. Set `resume.path` in `assets/js/config.js`:
   ```js
   resume: {
     path: "assets/documents/Mit-Prajapati-Senior-PHP-Laravel-Developer.pdf",
     buttonLabel: "Download Resume (PDF)"
   }
   ```
4. The **Download Resume (PDF)** button in the hero section will automatically appear once `resume.path` is non-empty.

---

## 10. How to Configure the Contact Form

1. Sign in to [Formspree](https://formspree.io/) and create a free form targeting your verified email address.
2. Copy your Formspree endpoint URL (e.g., `https://formspree.io/f/xabcdefg`).
3. Paste it into `assets/js/config.js`:
   ```js
   contact: {
     formspreeEndpoint: "https://formspree.io/f/xabcdefg"
   }
   ```
4. Once configured, the pending-configuration notice disappears automatically and valid submissions send via `fetch` (`POST` with `Accept: application/json`).
5. **Important:** When `formspreeEndpoint` is empty, the form validates inputs and explicitly informs the visitor that the endpoint has not been configured yet—it never displays a fake success message.

---

## 11. GitHub Pages Deployment Instructions

1. Review all changes locally (`git status`, `git diff`) and verify contact links, resume file, and `config.js` values.
2. Commit and push to the `main` branch of `mittech/mittech.github.io`:
   ```bash
   git add .
   git commit -m "Build freelance developer portfolio"
   git push origin main
   ```
3. In GitHub repository **Settings → Pages**:
   - **Source:** Deploy from a branch
   - **Branch:** `main` / `/ (root)`
4. Wait for the GitHub Pages build to finish and verify `https://mittech.github.io/` and `https://mittech.github.io/non-existent-route` (custom `404.html`).

---

## 12. SEO Configuration Instructions

- **Canonical & URLs:** `index.html`, `robots.txt`, `sitemap.xml`, and JSON-LD structured data use `https://mittech.github.io/`. If you connect a custom domain later, update all four places and add a `CNAME` file at the repository root.
- **Metadata:** Update `<title>`, `<meta name="description">`, Open Graph tags, and JSON-LD inside `index.html` whenever your positioning changes.
- **Sitemap:** Update `<lastmod>` in `sitemap.xml` when publishing major content updates (such as new case studies).

---

## 13. Testing Checklist

Before pushing updates to production, check:

- [ ] No console errors or failed network requests in Browser DevTools.
- [ ] Responsive layout verified at `320px`, `375px`, `425px`, `768px`, `1024px`, `1440px`, and `1920px` with zero horizontal overflow.
- [ ] Mobile navigation opens, closes on Escape/link click, and updates `aria-expanded`.
- [ ] FAQ accordion toggles via click and keyboard (`Enter`, `Space`, `ArrowUp`, `ArrowDown`).
- [ ] Dark/light theme toggle persists across page reloads.
- [ ] Contact form client-side validation catches missing/invalid fields and sends correctly once Formspree is configured.
- [ ] Resume download button works only when a valid PDF file exists in `assets/documents/`.
- [ ] Custom `404.html` renders cleanly when navigating to an unknown route.
- [ ] Run Google Lighthouse on the deployed URL (`https://mittech.github.io/`) for Performance, Accessibility, Best Practices, and SEO.

---

## 14. Maintenance Instructions

- Keep case studies (`config.js`) current as new freelance projects launch.
- Update `<lastmod>` in `sitemap.xml` after major edits.
- Periodically test your Formspree form and verify external profile URLs (`LinkedIn`, `GitHub`, `Hubstaff Talent`) remain active.
- Ensure any newly added images are properly compressed and include descriptive `alt` attributes.
