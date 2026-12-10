# Pending Items & Owner Input (`TODO.md`)

> This file is for repository maintenance only. Nothing in this file is displayed on the live portfolio website.

## Optional Enhancements Requiring Your Input

1. **Formspree Endpoint (Optional):**
   - Currently, the contact form validates inputs and opens a pre-filled `mailto:` email draft to `mitprajapati01@gmail.com`.
   - If you prefer direct browser submission without opening an email client, create a free form on [Formspree](https://formspree.io/) and paste the URL into `contact.formspreeEndpoint` in `assets/js/config.js`.

2. **Project Screenshots & Live URLs (Optional):**
   - Public GitHub projects currently show clean typographic cards without fabricated wireframes.
   - Add real, non-confidential screenshots to `assets/images/projects/` and set `screenshot`, `screenshotAlt`, and `liveUrl` in `assets/js/config.js` whenever available.

3. **Hubstaff Talent URL (Optional):**
   - Set `contact.hubstaffTalentUrl` in `assets/js/config.js` if you want your Hubstaff Talent profile displayed.

4. **Certifications (Optional):**
   - Add verified certificates (`title`, `issuer`, `verificationUrl`, `published: true`) to `certifications` in `assets/js/config.js`.

5. **Client / Colleague Testimonials (Optional):**
   - Add genuine recommendations (`personName`, `designation`, `company`, `recommendation`, `linkedinUrl`, `published: true`) to `testimonials` in `assets/js/config.js` to reveal the Testimonials section.

6. **Google Search Console & Analytics (Optional):**
   - Set `seo.googleSearchConsoleVerification` and/or `seo.googleAnalyticsId` (`G-...`) in `assets/js/config.js` after registering `https://mittech.github.io/` in Google Search Console.
