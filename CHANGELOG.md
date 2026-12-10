# Changelog

All notable upgrades to the `mittech.github.io` portfolio are documented in this file.

## [2.0.0] — 2026-12-10

### Added
- **Categorized Technical Skills Section (`#skills`):** Structured into 11 verified engineering categories (Programming Languages, Frameworks, Backend Development, Database, Laravel Expertise, API Development, eCommerce, Frontend Development, Testing & Debugging, Development Tools, Application Security) without fake percentage ratings.
- **Data-Driven Featured Projects (`#projects`):** Replaced hidden/empty project states with 6 verified case studies (2 anonymized enterprise implementations from resume history + 4 verified open-source PHP/Laravel repositories from `github.com/mittech`) supporting category filtering and a 16-field accessible Case Study Modal.
- **Technical Leadership & Engineering Practices (`#leadership`):** Dedicated 6-card section highlighting requirement analysis, architecture, database optimization, testing/documentation, collaboration, and code reviews for Senior/Lead role alignment.
- **GitHub & Open Source Integration (`#github`):** Live public GitHub API integration (`api.github.com/users/mittech/repos`) with graceful timeout/rate-limit fallback to verified static repository metadata.
- **Education & Optional Testimonials/Certifications (`#education`, `#testimonials`):** Added verified GTU B.E. Computer Engineering education card plus configurable certifications and testimonials containers (hidden until populated).
- **Performance & Social Assets:** Generated compressed `mit-prajapati.webp` (43 KB) and `mit-prajapati.jpg` (54 KB) portrait variants plus `assets/images/og-preview.png` (`1200x630` Open Graph card).
- **Print Stylesheet & Standardized Resume Filename:** Added `@media print` resume styling and standardized resume path to `assets/documents/Mit_Prajapati_Senior_PHP_Laravel_Developer.pdf` across Nav, Mobile Nav, Hero, and Contact sections.
- **Project Documentation:** Added `CHANGELOG.md` and `TODO.md`.

### Changed
- **Visual Design System:** Upgraded to a Slate/Teal engineering palette (`#0F172A`, `#1E293B`, `#14B8A6`, `#38BDF8`, `#F8FAFC`, `#94A3B8`) with persistent dark/light theme switcher and `Inter` + `JetBrains Mono` typography.
- **Zero External CSS Framework Bloat:** Removed Bootstrap 5 CDN stylesheet (~230 KB render-blocking CSS) in favor of a lightweight custom responsive CSS grid inside `assets/css/style.css` and `assets/css/responsive.css`.
- **Services Consolidation (`#services`):** Consolidated 10 verbose service rows into 6 concise consulting categories with icons, deliverables, tech tags, and direct `#contact` pre-fill CTAs (~40% reduction in repetitive copy).
- **Contact & Hire Me Section (`#contact`):** Combined WhatsApp, Email + Copy Email, LinkedIn, GitHub, and Resume download with a validated contact form (`Full Name`, `Email`, `Inquiry Type`, `Subject`, `Message`) supporting Formspree when configured or an honest `mailto:` fallback when unconfigured.
- **SEO Metadata:** Updated title, meta description, Open Graph `og:image`, `summary_large_image` Twitter Card, and `WebSite` + `Person` JSON-LD structured data.

## [1.0.0] — 2026-12-10
- Initial portfolio build, profile photo integration, verified 7-role experience timeline, and direct WhatsApp/Email contact setup.
