# Project architecture

## Application shell and routing

The application is a Vite-built React single-page application. `src/main.jsx` mounts `src/app/App.jsx`, which uses React Router and lazy-loads route pages inside `Layout`. Main routes cover home, roadmaps and details, careers and details, Find My Path, certifications, news, about, the information pages (`/how-it-works`, `/privacy-policy`, `/terms-of-use`, and `/copyright`), and not-found handling.

`Layout` provides the shared responsive footer with Explore, About, and Policies link groups. Its Contact us link leads to `/about`, which contains the team's contact information. `src/pages/InfoPage.jsx` renders the How It Works guide and policy/content notices for their respective routes.

The policy pages and pre-launch review points are documented in [Legal notices](./LEGAL_NOTICES.md).

## Styling

`src/styles/index.css` is the stylesheet entry point and imports the CSS files in cascade-sensitive order. Shared foundations, theme tokens, typography, and reusable component styles live in `src/styles/shared/`; page-specific styles live in `src/styles/pages/`. The styles remain global CSS, so existing class names are preserved rather than converted to CSS Modules.

The theme toggle sets `data-theme` on the document root. Dark and light theme tokens are defined in `src/styles/shared/theme.css`; the light canvas background is `rgb(232, 240, 249)`.

## Data and shared components

- Career profiles and career-to-roadmap associations: `src/data/careersData.js`.
- The 11 interactive career roadmaps and steps: `src/data/roadmapsData.js`.
- Certification catalog, provider metadata, and related videos: `src/data/certifications.js`.
- Legacy roadmap/language page metadata and imported HTML content: `src/data/roadmaps.js`, `src/data/languages.js`, and `src/data/siteContent.js`.
- Shared certification selection and reference validation: `src/utils/certificationUtils.js`.
- Shared catalog, provider-folder, detail, news, and learning-plan components: `src/components/catalog/`.

`CareersPage` and `RoadmapsPage` browse their respective data sources. Detail views render profile or step content and call the shared certification recommendation component. `/certifications/:id` resolves a dedicated detail view from the central catalog. Catalog and recommendation links stay within the application; the detail page contains the explicit provider links. The catalog page remains the source for searching and filtering all opportunities.

## Persistence

Browser `localStorage` stores the selected theme, roadmap completion state, completed catalog items, completed Find My Path answers, saved careers, and a short-lived live-news cache. This information is not account-synced. There is no backend, database, or account system in the application.

## External services and links

The news data layer (`src/data/techNews.js`) combines stories from the public Hacker News Firebase API with South African TechCentral and ITWeb RSS feeds, parsed through RSS2JSON. South African cybersecurity coverage is prioritized, and curated local/global fallback content is available when live sources cannot be reached. The site also loads fonts from Google Fonts and news images from Unsplash. Certification, learning, video, and roadmap resource links navigate to external provider or resource sites; they are not proxied by the application.

## Tooling

The package scripts are `npm run dev`, `npm test` (Node's built-in test runner), `npm run build`, `npm run preview`, and `npm run check` (tests followed by production build). React Router, React, Vite, Lucide, and React Icons are existing dependencies.
