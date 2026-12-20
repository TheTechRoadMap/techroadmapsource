# Changelog

## 2026-12-03 — Stylesheet organization and light canvas

- Split the stylesheet into ordered shared and page-specific CSS files while preserving the existing global class names and cascade.
- Updated the light-mode page canvas to `rgb(232, 240, 249)`.
- Documented stylesheet structure and maintenance conventions.

## 2026-11-28 — Shared visual refinement

- Refined shared card, navigation, control, and homepage styling while retaining the established dark and light color palettes.
- Reduced prominent blur, glow, heavy shadows, and hover lifts; kept visible keyboard focus indicators and responsive layouts.
- Applied a consistent soft rounded-square shape to About page social links.

## 2026-11-28 — Footer and information pages

- Added footer navigation for app sections, About/contact, How TechRoadMap Works, the Privacy Policy, Terms of Use, and Copyright & Content.
- Added informational pages covering app behavior, browser-local data, external services, third-party links, and content ownership/use.
- Routed the footer Contact us link to the existing About page, where the team’s contact details are available.
- Used a lighter translucent dark-theme footer panel while retaining the light-theme treatment; hover changes text color only and keyboard focus keeps a visible outline.
- Adjusted footer spacing responsively so the copyright and Contact us remain grouped on wider screens and stack on narrow screens.
- Added a legal-notices maintenance guide covering the Privacy Policy, Terms of Use, Copyright & Content page, and pre-launch review items.

## 1.2.1 — 2026-11-12

- Updated AWS and Microsoft provider icons and added an Oracle wordmark using local assets in the existing provider-icon treatment.
- Improved mobile certification folders so provider names wrap and credential details use the full available width.
- Made roadmap completion indicators responsive: the title and progress stack on mobile, while the percentage, label, and bar remain aligned inside the banner.
- Removed the fixed 320px body minimum that could cause narrow-screen horizontal overflow.
- Browser-checked all 11 roadmap detail banners at 320px, 360px, 375px, 414px, and 720px, including a 100% completion state.

## 2026-11-03 — Certification catalog and integration

- Made the central catalog the runtime source for career and all 11 roadmap detail recommendations; removed duplicated roadmap credential arrays.
- Added an in-app detail route for every catalog entry and changed catalog, career, and roadmap credential navigation to remain internal until a learner chooses an official provider link.
- Added common identifier resolution/validation and corrected quiz recommendations to use active roadmap routes.
- Removed retired Google Associate Android, closed TensorFlow Developer exam, Microsoft 98-361-based C# certification, AWS Machine Learning Specialty, AWS Database Specialty, and Microsoft 365 Fundamentals from active recommendations.
- Added Azure Administrator Associate, Azure Database Administrator Associate, Google Cloud Digital Leader, AWS Machine Learning Engineer Associate, and AWS Data Engineer Associate; corrected the Flutter entry to a free learning path and updated the Docker DCA provider link.
- Updated Cisco DevNet Associate to CCNA Automation, corrected Cisco cybersecurity links, and reclassified SQL Server documentation as a free learning resource rather than a certification.
- Added consistent credential-type and verification metadata, expanded category/provider discovery, and surfaced skills, costs, and verification status.
- Improved catalog filters, counts, reset behavior, responsive card sizing, empty states, and filtered paths from career/roadmap details.
- Added automated catalog, mapping, quiz-route, and search/filter tests plus the `docs/` maintenance and architecture guides.
