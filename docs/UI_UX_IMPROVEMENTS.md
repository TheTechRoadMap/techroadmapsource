# UI/UX improvements

## Certification discovery

The Certifications & Programmes page now explains the difference between credential types, reports catalog/provider/free-listing counts, and warns that free learning does not imply a free proctored exam. Search and filters cover provider, technology category, difficulty, cost, credential type, and career path. Filtered results retain the provider-folder presentation, and users can clear filters or open a relevant career/roadmap pre-filter.

Expanded provider folders show each opportunity's type, level, cost classification, description, skills, known exam requirement, and verification date or review status. External links use a new tab with `noopener noreferrer`.

## Career and roadmap pages

Both detail views use one recommendation component and the central catalog. Cards include the provider, credential type, level, cost, short description, skills, and internal links to dedicated catalog detail pages. Provider links appear on those detail pages as the explicit external destination. A no-match message replaces the former unrelated fallback list.

Each `/certifications/:id` page presents the catalog details, exam and validity metadata when available, skills, verification status, and related roadmaps. Unknown IDs receive an in-app not-found state. Return navigation preserves the referring career/roadmap or catalog filter path.

## Responsive behavior and accessibility

Catalog statistics and filters use wrapping/responsive grids, controls have full available width, recommendation cards shrink to the viewport, and long catalog text can wrap. On narrow screens, provider names wrap and credential actions move below the full-width credential details.

Roadmap detail headers stack the title and completion indicator on mobile. The percentage and label share a row, with the progress bar spanning the available width inside the banner. The page no longer imposes a 320px minimum body width.

AWS and Microsoft use local brand glyphs, and Oracle uses a local wordmark, all within the existing provider-icon treatment.

## Theme

The existing theme toggle remains browser-local and controls `data-theme` on the document root. The light theme uses `rgb(232, 240, 249)` for the page canvas, with shared page, card, navigation, and control styles using the theme tokens. Both themes retain consistent borders and rounded corners. Prominent blur, glow, heavy shadows, and hover lifts are reduced; keyboard focus indicators remain visible.

Styles are organized through `src/styles/index.css`, which imports reusable styles from `src/styles/shared/` and page-specific styles from `src/styles/pages/`. Import order preserves the CSS cascade.

## Homepage and shared styling

The homepage hero presents the main roadmap and career links, a short set of platform counts, and a decorative learning progression. Featured career cards can be saved locally in the browser; the news carousel and career-quiz call to action remain part of the page. The hero and career grid adapt to narrow screens.

Team and contact social links on the About page use the same soft rounded-square button shape in both themes.

## Footer and information pages

The shared footer groups links into Explore, About, and Policies sections. It links to the How TechRoadMap Works guide, Privacy Policy, Terms of Use, and Copyright & Content pages. Contact us opens the existing About page, which includes the team contact details and social links.

The footer uses the theme's panel surface and a subtle top border. Hover changes link text color only; keyboard focus retains the site's visible focus outline. Its content uses a centered max-width layout with responsive spacing; the copyright and Contact us are centered together on wider screens and stack on narrow screens to avoid being pushed to opposite edges.

The information pages explain how recommendations, roadmaps, certification references, and news work; describe local browser storage and external requests; and clarify that career guidance is informational and external providers have their own terms. Legal notices should be reviewed and completed for the operator and jurisdictions before public launch.

## Validation

Browser-checked all 11 roadmap detail banners at 320px, 360px, 375px, 414px, and 720px; the progress indicator stayed within the banner without overlapping the title. Also checked the 100% completion state at those widths. The main mobile routes were checked at 320px, 375px, and 414px.

These visual checks do not replace the automated release checks. Run `npm run check` before publishing.
