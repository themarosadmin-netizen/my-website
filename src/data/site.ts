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
  isDraft: false,

  /**
   * Where the inquiry form sends its data (a POST endpoint on this domain,
   * such as '/api/inquiry'). While empty, the contact page shows the email instead of the form.
   */
  inquiryEndpoint: '',

  /** Link to a scheduling page. While empty, it is not shown. */
  bookingUrl: '',

  /** Public contact email. Also in public/.well-known/security.txt: change both. */
  email: 'themarosadmin@gmail.com',

  /** Registered company name and address. While empty, the footer leaves it out. */
  legalName: '',
};

/**
 * True once there is a way to get in touch. Until then every booking button is
 * hidden and the contact page is unpublished (see "Contact page" in README.md).
 */
export const canContact = [site.email, site.bookingUrl, site.inquiryEndpoint].some(Boolean);

export const cta = {
  label: 'Book a Creative Production Assessment',
  href: '/contact/',
};

export const navigation = [
  { label: 'Services', href: '/services/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Industries', href: '/industries/' },
  { label: 'Process', href: '/process/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Trust', href: '/trust/' },
];

export const footerNavigation = [
  {
    label: 'Services',
    links: [
      { label: 'All services', href: '/services/' },
      { label: 'AI video ad production', href: '/services/ai-video-ad-production/' },
      { label: 'Creative variation', href: '/services/creative-variation/' },
      { label: 'Pricing', href: '/pricing/' },
      { label: 'Industries', href: '/industries/' },
    ],
  },
  {
    label: 'Company',
    links: [
      { label: 'About', href: '/about/' },
      { label: 'Process', href: '/process/' },
      { label: 'FAQ', href: '/faq/' },
      ...(canContact ? [{ label: 'Contact', href: '/contact/' }] : []),
    ],
  },
  {
    label: 'Trust and legal',
    links: [
      { label: 'Trust', href: '/trust/' },
      { label: 'AI and human review', href: '/trust/ai-and-human-review/' },
      { label: 'AI disclosure', href: '/trust/ai-disclosure/' },
      { label: 'Accessibility', href: '/accessibility/' },
      { label: 'Privacy notice', href: '/privacy/' },
      { label: 'Cookies', href: '/cookies/' },
      { label: 'Licenses', href: '/licenses/' },
    ],
  },
];
