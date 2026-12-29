/**
 * Trust and policy pages. Change `updated` only after rereading the whole page
 * against how things work today: an outdated page is worse than none.
 */
export const trustPages = {
  trust: {
    title: 'Trust',
    href: '/trust/',
    updated: '2026-12-29',
    summary: 'How this website is secured, and what we have not published yet.',
  },
  review: {
    title: 'AI and human review',
    href: '/trust/ai-and-human-review/',
    updated: '2026-12-29',
    summary: 'What AI does in our production, what a human editor checks and what stays with you.',
  },
  advertising: {
    title: 'AI disclosure in advertising',
    href: '/trust/ai-disclosure/',
    updated: '2026-12-29',
    summary: 'When AI-made ads need a disclosure in the EU, the UK and New York.',
  },
  accessibility: {
    title: 'Accessibility',
    href: '/accessibility/',
    updated: '2026-12-29',
    summary: 'The standard we aim for, what we have tested and what we have not.',
  },
  cookies: {
    title: 'Cookies',
    href: '/cookies/',
    updated: '2026-12-29',
    summary: 'This website sets no cookies and has no trackers.',
  },
  licenses: {
    title: 'Open-source licenses',
    href: '/licenses/',
    summary: 'The open-source software and fonts in this website, with their full license texts.',
  },
};

export const formatDate = (date: string | Date) =>
  new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));

/**
 * Information buyers often ask for that this website does not provide.
 * Remove an item in the same change that publishes it.
 */
export const notPublished = [
  'Security certifications or audit reports, such as SOC 2 or ISO 27001',
  'Penetration test results',
  'The AI tools and other suppliers that handle client material',
  'Where client material is stored, and for how long',
  'A data processing agreement',
  'Whether delivered files carry AI provenance metadata, and which review records we keep',
  'Service levels, insurance and incident notification terms',
  'A security contact for reporting vulnerabilities',
];
