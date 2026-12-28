/**
 * Business details and navigation.
 *
 * Text in [square brackets] is placeholder content. The <Text> component
 * highlights it on the page so nothing unfinished goes unnoticed.
 */
export const site = {
  name: 'Themaros',
  url: 'https://themaros.com',
  locale: 'en',

  /**
   * While true, every page shows a draft notice and asks search engines
   * not to index it. Set to false once all placeholder text is replaced.
   */
  isDraft: true,

  /**
   * Where the inquiry form sends its data (a POST endpoint on this domain,
   * such as '/api/inquiry'). While empty, the form's button is disabled.
   */
  inquiryEndpoint: '',

  /** Link to a scheduling page. While empty, the contact page shows a placeholder. */
  bookingUrl: '',

  email: '[Email address]',
  legalName: '[Registered company name and address]',
};

export const cta = {
  label: 'Book a Creative Production Assessment',
  href: '/contact/',
};

export const navigation = [
  { label: 'Services', href: '/services/' },
  { label: 'Industries', href: '/industries/' },
  { label: 'Process', href: '/process/' },
  { label: 'Work', href: '/work/' },
  { label: 'FAQ', href: '/faq/' },
];

export const footerNavigation = [
  {
    label: 'Services',
    links: [
      { label: 'All services', href: '/services/' },
      { label: 'AI video ad production', href: '/services/ai-video-ad-production/' },
      { label: 'Creative variation', href: '/services/creative-variation/' },
      { label: 'Industries', href: '/industries/' },
    ],
  },
  {
    label: 'Company',
    links: [
      { label: 'About', href: '/about/' },
      { label: 'Process', href: '/process/' },
      { label: 'Work', href: '/work/' },
      { label: 'FAQ', href: '/faq/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
  {
    label: 'Legal',
    links: [
      { label: 'Privacy policy', href: '/privacy/' },
      { label: 'Terms of service', href: '/terms/' },
    ],
  },
];
