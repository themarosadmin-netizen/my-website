/**
 * Shared site content.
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
};

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Contact', href: '/contact/' },
];

export const services = [
  {
    name: '[Service one]',
    summary: '[One sentence on what the customer gets.]',
    detail: '[Two or three sentences: how the work is done, what is included, and how long it usually takes.]',
    audience: '[Who this is for]',
  },
  {
    name: '[Service two]',
    summary: '[One sentence on what the customer gets.]',
    detail: '[Two or three sentences: how the work is done, what is included, and how long it usually takes.]',
    audience: '[Who this is for]',
  },
  {
    name: '[Service three]',
    summary: '[One sentence on what the customer gets.]',
    detail: '[Two or three sentences: how the work is done, what is included, and how long it usually takes.]',
    audience: '[Who this is for]',
  },
];

export const contactDetails = [
  { label: 'Email', value: '[Email address]' },
  { label: 'Phone', value: '[Phone number]' },
  { label: 'Address', value: '[Street, city, postcode, country]' },
  { label: 'Hours', value: '[Opening days and times, with time zone]' },
];
