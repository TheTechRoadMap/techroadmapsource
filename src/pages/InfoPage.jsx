import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../utils/pageMeta.js';

const updatedDate = 'December 7, 2026';

const pages = {
  'how-it-works': {
    title: 'How TechRoadMap Works',
    description:
      'Learn how TechRoadMap organizes career guidance, roadmaps, certification information, and technology news.',
    intro:
      'TechRoadMap is a learning and career-discovery guide. It brings together curated technology career information and learning suggestions to help you explore possible next steps.',
    sections: [
      {
        title: 'Explore careers and roadmaps',
        paragraphs: [
          'Browse career profiles and roadmaps to see example skills, tools, projects, and learning steps associated with different technology roles. Search and filters help you narrow the available catalog.',
          'Roadmaps are starting points, not required sequences. Adapt them to your goals, experience, location, and the opportunities available to you.',
        ],
      },
      {
        title: 'Find My Path',
        paragraphs: [
          'The short questionnaire compares your selected interests with career categories and suggests possible paths. Recommendations are informational and are not an aptitude test, hiring assessment, or guarantee of career fit.',
          'Completed questionnaire answers and roadmap progress are saved in this browser’s local storage. They are not associated with an account or synced by TechRoadMap to another device.',
        ],
      },
      {
        title: 'Certifications and learning resources',
        paragraphs: [
          'Certification entries and learning links are provided to help you discover external programs. Providers set their own prices, availability, requirements, schedules, and terms; check the provider’s official page before making a decision.',
        ],
      },
      {
        title: 'Technology news',
        paragraphs: [
          'The news page requests public story information from the Hacker News Firebase API and South African RSS feeds from TechCentral and ITWeb through RSS2JSON. It may show a curated fallback if live data cannot be loaded. News items link to independent publishers. TechRoadMap does not control those sites or endorse every linked article.',
        ],
      },
      {
        title: 'Keep in mind',
        paragraphs: [
          'Technology changes quickly, and content may be incomplete, out of date, or unsuitable for your circumstances. Use your judgment and verify important details with employers, education providers, certification issuers, and other authoritative sources.',
        ],
      },
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    description:
      'What information TechRoadMap handles, what is stored in your browser, and how external services may receive data.',
    intro:
      'This notice describes the current TechRoadMap website as implemented. It is not a promise that hosting providers or external websites handle information in the same way; their own notices apply to their services.',
    sections: [
      {
        title: 'Information stored in your browser',
        paragraphs: [
          'The site does not currently require an account or ask you to submit personal information to use its main features. It uses browser local storage for your display theme, saved career items, completed Find My Path answers, completed catalog items, roadmap progress, and a short-lived cache of news items.',
          'This information is stored on the device and browser you use, is not synced to a TechRoadMap account, and remains there until it expires or you clear that browser’s site data. Clearing it may remove saved preferences and progress.',
        ],
      },
      {
        title: 'Requests to external services',
        paragraphs: [
          'The live news feature requests public data from the Hacker News Firebase API and South African TechCentral and ITWeb RSS feeds through RSS2JSON. The page also loads fonts from Google Fonts and uses images hosted by Unsplash. Opening certification, resource, news, or social links takes you to third-party sites.',
          'When your browser contacts those services, they may receive technical information such as your IP address, browser details, and request time, and may process it under their own privacy notices. We do not control their collection or use of information.',
        ],
      },
      {
        title: 'Cookies, analytics, and hosting',
        paragraphs: [
          'The current application code does not set cookies for its features, and no analytics or advertising tracking code was found in the application source. Browser local storage is used as described above; it is different from a cookie.',
          'The company that hosts or delivers this site may process server logs or other technical data to operate, secure, and troubleshoot the service. Hosting arrangements can change, so consult the hosting provider’s privacy information for details about its processing and retention.',
        ],
      },
      {
        title: 'Your choices and requests',
        paragraphs: [
          'You can clear TechRoadMap’s local storage and other site data through your browser settings. You can also block external requests using browser or network controls, though some content or features may then be unavailable.',
          'For privacy questions or requests, contact us at theroadm@gmail.com. Rights and response requirements depend on the law that applies to you; this notice does not limit rights that cannot legally be excluded.',
        ],
      },
      {
        title: 'Changes to this notice',
        paragraphs: [
          'We may revise this policy when the site or its data practices change. The date at the top indicates when this page was last updated. Please review it periodically.',
        ],
      },
    ],
  },
  'terms-of-use': {
    title: 'Terms of Use',
    description:
      'Terms for using TechRoadMap, including informational content, third-party links, and limitations.',
    intro:
      'By using TechRoadMap, you agree to use the site lawfully and responsibly. If you do not agree with these terms, do not use the site. Any rights you have under applicable law remain unaffected.',
    sections: [
      {
        title: 'Informational content only',
        paragraphs: [
          'TechRoadMap provides general educational and career information. It is not professional, academic, financial, employment, recruitment, or certification advice. You are responsible for evaluating the information and deciding what is appropriate for your circumstances.',
          'We do not guarantee that following a roadmap, completing a project, or earning a certification will result in a job, promotion, admission, or particular outcome.',
        ],
      },
      {
        title: 'Accuracy and availability',
        paragraphs: [
          'We aim to keep content useful, but technologies, job requirements, certification details, prices, and external resources can change. Information may be incomplete or out of date. Verify important details with the relevant employer, provider, or other authoritative source.',
          'We may add, change, suspend, or remove site features or content. We do not guarantee uninterrupted availability or that the site will be free of errors.',
        ],
      },
      {
        title: 'Third-party services and links',
        paragraphs: [
          'The site includes links, images, fonts, and live news data provided by third parties. Those services and websites are governed by their own terms and privacy notices. A link or listing does not mean TechRoadMap endorses, sponsors, or is affiliated with that provider unless we expressly say so.',
        ],
      },
      {
        title: 'Acceptable use',
        paragraphs: [
          'Do not use the site in a way that violates applicable law, interferes with its operation, attempts to gain unauthorized access, or infringes another person’s rights. Do not misrepresent TechRoadMap content as your own where you do not have permission to do so.',
        ],
      },
      {
        title: 'Intellectual property',
        paragraphs: [
          'Original TechRoadMap materials are protected by applicable intellectual-property laws. Third-party names, marks, articles, and other materials remain the property of their respective owners. See our Copyright & Content page for more information.',
        ],
      },
      {
        title: 'Liability and applicable rights',
        paragraphs: [
          'To the extent permitted by applicable law, TechRoadMap is provided without warranties that cannot be disclaimed, and TechRoadMap is not responsible for indirect or consequential loss arising from use of the site. Nothing in these terms excludes or limits liability or consumer rights where doing so would be unlawful.',
          'These terms are subject to laws and protections that apply to you. We have not specified a governing-law or dispute-resolution venue here; those details should be confirmed for the operator and jurisdictions in which the site is offered.',
        ],
      },
      {
        title: 'Contact and updates',
        paragraphs: [
          'Questions about these terms can be sent to theroadm@gmail.com. We may update the terms as the service changes. Continued use after an update means you accept the revised terms to the extent permitted by applicable law.',
        ],
      },
    ],
  },
  copyright: {
    title: 'Copyright & Content',
    description:
      'Learn how TechRoadMap content and third-party materials are identified, linked, and handled.',
    intro:
      'TechRoadMap combines original site materials with references to external resources. Ownership and permitted use depend on the material and any applicable license or permission.',
    sections: [
      {
        title: 'TechRoadMap materials',
        paragraphs: [
          'Unless a different owner or license is identified, original TechRoadMap text, page design, and software are owned by or used under license by the TechRoadMap project. You may access the site for personal, non-commercial learning. Do not republish substantial site content or imply that TechRoadMap endorses your work without permission.',
        ],
      },
      {
        title: 'Third-party materials',
        paragraphs: [
          'Third-party brand names, logos, certification names, articles, images, and linked resources belong to their respective owners and may be subject to separate copyright, trademark, and license terms. Their inclusion is for identification or reference and does not by itself imply sponsorship or affiliation.',
          'News items link to their publishers, and certification or learning listings link to providers where available. Visit the original source for its content, attribution, and reuse terms.',
        ],
      },
      {
        title: 'Questions or rights concerns',
        paragraphs: [
          'If you believe material on this site infringes your rights, or you want permission to reuse original TechRoadMap material, email theroadm@gmail.com. Please identify the material and page, explain your concern or requested use, and provide contact details so we can review it. This contact route is not a substitute for any formal notice process required by applicable law.',
        ],
      },
    ],
  },
};

export default function InfoPage({ page }) {
  const content = pages[page];

  usePageMeta(`${content.title} - TechRoadMap`, content.description);

  return (
    <article className="info-page">
      <header className="header">
        <span className="eyebrow">TechRoadMap information</span>
        <h1>{content.title}</h1>
        <p>{content.intro}</p>
        {page !== 'how-it-works' ? (
          <p className="info-page__updated">Last updated: {updatedDate}</p>
        ) : null}
      </header>

      <div className="info-page__sections">
        {content.sections.map((section) => (
          <section className="info-section info-page__section" key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>

      <p className="info-page__related">
        Read the <Link to="/privacy-policy">Privacy Policy</Link>,{' '}
        <Link to="/terms-of-use">Terms of Use</Link>, or <Link to="/about">contact the team</Link>.
      </p>
    </article>
  );
}
