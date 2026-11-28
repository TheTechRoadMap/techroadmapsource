# Legal notices

This guide describes the in-app legal and content notices and the operational details that should be verified before public launch. It is a maintenance reference, not legal advice or a guarantee of compliance.

## Published pages

The pages are rendered by `src/pages/InfoPage.jsx` and routed in `src/app/App.jsx`:

- `/privacy-policy` explains browser-local storage, external requests, cookies/analytics as currently implemented, hosting logs, visitor choices, and privacy contact.
- `/terms-of-use` explains the informational purpose of TechRoadMap, content accuracy and availability, third-party links, acceptable use, intellectual property, and limits subject to applicable law.
- `/copyright` explains the distinction between TechRoadMap materials and third-party material, and provides a contact route for rights questions.
- `/how-it-works` explains career and roadmap content, quiz recommendations, certification listings, and the news feature.

The footer links to each page. Contact us opens `/about`, where the team's contact details and social links are shown.

## Current implementation disclosures

Keep the Privacy Policy aligned with the application when these features or integrations change:

- Browser `localStorage` is used for the theme, saved careers, completed Find My Path answers, completed catalog items, roadmap progress, and a short-lived live-news cache. The application has no account system or server-side sync for this data.
- The news page requests public story data from the Hacker News Firebase API. The site loads fonts from Google Fonts and uses images hosted by Unsplash. External resource, provider, news, and social links navigate to third-party sites.
- The application source does not currently implement account registration, analytics, advertising tracking, or feature cookies. The hosting or delivery provider may separately process technical request logs; confirm this with the actual deployment configuration.
- The public privacy contact listed on the site is `theroadm@gmail.com`.

These are implementation observations, not assurances about how hosting providers or third-party services process data. Review their current terms and privacy notices and update the application notice when providers or practices change.

## Pre-launch review

Before publishing or materially changing the service:

1. Confirm the responsible legal operator's full name, business status, contact details, and relevant operating jurisdictions.
2. Identify the actual hosting/CDN providers, log data and retention, external processors, cross-border data handling, and any analytics, advertising, cookies, or consent requirements.
3. Have the Privacy Policy reviewed for applicable privacy laws, user rights, retention, contact/complaint handling, and any required legal bases or notices.
4. Have the Terms of Use reviewed for applicable consumer protections, liability wording, governing law, and dispute requirements. Do not rely on broad disclaimers to remove rights that cannot legally be excluded.
5. Confirm ownership or license rights for original content, images, fonts, code, certification/provider marks, and any third-party text. Keep attribution and reuse terms accurate.
6. Confirm that the published effective/update date is correct and that the footer links and contact route work.

Any legal wording should be reviewed by a qualified professional for the operator and jurisdictions where TechRoadMap is offered.
