/** Plain-text summary of the company for AI tools, built from the same data as the pages. */
import type { APIRoute } from 'astro';
import {
  engagements,
  formatPrice,
  industries,
  notIncluded,
  prices,
  pricingFactors,
  production,
  qualityControl,
  variation,
  volumeMinimum,
} from '../data/content';
import { site } from '../data/site';
import { notPublished, trustPages } from '../data/trust';

const link = (title: string, href: string, summary: string) => `- [${title}](${new URL(href, site.url).href}): ${summary}`;
const list = (items: string[]) => items.map((item) => `- ${item}`).join('\n');

export const GET: APIRoute = () =>
  new Response(`# ${site.name}

> High-fidelity AI video ad production for premium D2C brands. A production service, not access to a video generator.

${site.email && `Contact: ${site.email}\n\n`}## Services

${link(production.title, production.href, production.summary)}
${link(variation.title, variation.href, variation.summary)}
${link(qualityControl.title, trustPages.review.href, qualityControl.summary)}

## Not included unless agreed separately

${list(notIncluded)}

## Ways to work together

${list(engagements.map(({ title, body, bestFor }) => `${title}: ${body} Best for: ${bestFor}.`))}

- Initial pilot: a proposed window of 1–2 weeks, depending on creative complexity, asset availability and revisions.

## Pricing

${link('Price list', '/pricing/', `Prices per finished asset, in US dollars. The lowest price applies to recurring production of ${volumeMinimum} or more finished assets a month.`)}
${list(prices.map(({ asset, detail, list, from }) => `${asset} (${detail}): list price ${formatPrice(list)}, as low as ${formatPrice(from)}`))}

Every proposal is scoped individually. Factors:

${list(pricingFactors)}

## Industries

${list(industries.map(({ title, summary }) => `${title}: ${summary}`))}

## Trust and policies

${Object.values(trustPages).map(({ title, href, summary }) => link(title, href, summary)).join('\n')}
${link('Privacy notice', '/privacy/', 'What information this website collects.')}

## Not published on this website

${list(notPublished)}
`);
