/** Marketing copy used on more than one page. */

export const problems = [
  {
    title: 'Quality gaps',
    body: 'Generating a video is not the same as delivering a brand asset. Inconsistent lighting, unnatural faces, distorted product details and compression artifacts undermine a premium brand.',
    need: 'You need creative that meets your brand standards, not just content that looks convincing in a preview.',
  },
  {
    title: 'Creative fatigue',
    body: 'A winning concept can lose effectiveness over time. Your team needs new hooks, opening scenes, voiceovers and angles to keep testing, and traditional production makes each one slow and expensive.',
    need: 'The result is fewer experiments and a pipeline that struggles to keep pace with your campaigns.',
  },
  {
    title: 'Production costs',
    body: 'Conventional production involves multiple specialists, coordination cycles and editing hours. Scaling output often means more headcount or more agency spend.',
    need: 'You should not need a new production operation every time you want to test another creative direction.',
  },
];

export const production = {
  title: 'High-fidelity AI video production',
  href: '/services/ai-video-ad-production/',
  summary: 'Video ads made with a focus on visual consistency, product accuracy and premium presentation.',
  includes: [
    'AI-assisted video generation and scene creation',
    'Product-focused visual storytelling',
    'Character and visual consistency management',
    'Lighting, composition and color refinement',
    'Resolution and export optimization',
    'Platform-specific aspect ratios and formats',
  ],
};

export const variation = {
  title: 'Creative variation and adaptation',
  href: '/services/creative-variation/',
  summary: 'One winning concept or approved direction, developed into multiple versions to test.',
  includes: [
    'Alternative hooks and opening sequences',
    'Different creative angles and storytelling approaches',
    'Voiceover and audio variations',
    'Scene and visual adaptations',
    'Alternate endings and calls to action',
    'Platform-specific creative adaptations',
  ],
};

export const qualityControl = {
  title: 'Human editorial quality control',
  summary: 'Every deliverable is reviewed by a human editor before it reaches you.',
  checks: [
    'Facial and character consistency',
    'Product and logo accuracy',
    'Visual artifacts and rendering defects',
    'Natural motion and transitions',
    'Audio synchronization and voiceover quality',
    'Brand guidelines and advertising specifications',
  ],
};

export const youProvide = [
  'Product images, footage or approved reference assets',
  'Brand guidelines, logos and visual references',
  'Existing winning ads or campaign concepts, where available',
  'Target audience, messaging and campaign objectives',
  'Feedback and approval from your marketing team',
];

export const notIncluded = [
  'Paid media buying and campaign management',
  'Media budget management',
  'Influencer sourcing and creator contracting',
  'Product photography or physical shoots',
  'Guaranteed advertising performance or ROAS',
  'Landing page development and conversion optimization',
];

export const outcomes = [
  { metric: 'Creative turnaround', aim: 'Shorter production cycles' },
  { metric: 'Creative output', aim: 'More variations from approved concepts' },
  { metric: 'Production cost', aim: 'Lower cost per finished asset' },
  { metric: 'Editorial workload', aim: 'Less repetitive manual editing' },
  { metric: 'Brand consistency', aim: 'Standardized human quality control' },
  { metric: 'Creative testing', aim: 'More chances to test messages and visual angles' },
];

export const measures = [
  {
    title: 'Production efficiency',
    items: [
      'Cost per finished video',
      'Average turnaround time',
      'Variants delivered per production cycle',
      'Revision rate',
    ],
  },
  {
    title: 'Creative performance, when you share campaign data',
    items: [
      'Thumb-stop rate and video hold rate',
      'CTR and outbound CTR',
      'Cost per click and cost per acquisition',
      'Conversion rate and ROAS',
      'Performance by creative angle and variation',
    ],
  },
];

export const differences = [
  {
    title: 'Quality before volume',
    body: 'We do not treat a generated video as a finished deliverable. Resolution, product fidelity, visual continuity and brand consistency matter throughout production.',
  },
  {
    title: 'Variation without rebuilding',
    body: 'A winning concept becomes the foundation for the next test. We develop new hooks, scenes, stories, audio and visual treatments from it instead of starting each video from scratch.',
  },
  {
    title: 'Human oversight where it matters',
    body: 'Full automation can introduce inconsistencies that damage brand credibility. A human editor is the final quality gate before delivery.',
  },
  {
    title: 'Economics designed to scale',
    body: 'AI-assisted workflows cut repetitive production work, so editorial time goes into quality, refinement and creative execution.',
  },
];

export const processSteps = [
  {
    title: 'Creative discovery',
    body: 'We review your brand guidelines, product assets, existing campaigns and creative requirements.',
    output: 'Creative brief and production specifications',
  },
  {
    title: 'Concept and workflow setup',
    body: 'We identify suitable creative directions, establish visual references and define the production approach.',
    output: 'Approved creative direction and initial concepts',
  },
  {
    title: 'AI-assisted production',
    body: 'We generate the scenes, video assets and creative variations using the agreed workflow.',
    output: 'Initial video batch',
  },
  {
    title: 'Human editorial review',
    body: 'Our editor reviews, refines and quality-checks every asset against the agreed standards.',
    output: 'Reviewed and polished video variations',
  },
  {
    title: 'Delivery and iteration',
    body: 'We deliver approved files in the formats you need and incorporate agreed feedback. Where campaign data is available, it can inform the next batch.',
    output: 'Approved files, ready to launch',
  },
];

export const engagements = [
  {
    title: 'Creative production pilot',
    body: 'A defined first batch to evaluate output quality, brand fit, turnaround time and production economics.',
    bestFor: 'Brands trying AI-assisted production for the first time',
  },
  {
    title: 'Recurring creative production',
    body: 'Weekly or monthly batches with agreed output, formats, creative requirements and revision allowances.',
    bestFor: 'Performance teams that need a continuous supply of new creative',
  },
  {
    title: 'Custom production infrastructure',
    body: 'A production workflow tailored to your team, products and approval process.',
    bestFor: 'Brands with higher volume or more complex requirements',
  },
];

/**
 * US dollars per finished asset, or per package: `list` for a one-off order, `from` for
 * recurring production that meets `recurringTerms`. Checked against market rates in December 2026.
 */
export const prices = [
  { asset: 'Video ad, 15 seconds', detail: 'One finished video: a new concept from your product assets, in one format', list: 750, from: 500 },
  { asset: 'Video ad, 30 seconds', detail: 'One finished video: a new concept from your product assets, in one format', list: 1000, from: 700 },
  {
    asset: '30-second ad with 3 hooks',
    detail: 'Four finished videos: the ad and 3 versions with different openings, for less than buying them separately',
    list: 1300,
    from: 900,
  },
  { asset: 'Hook variation', detail: 'New opening sequence on an approved ad', list: 150, from: 100 },
  { asset: 'Scene variation', detail: 'Replaced or adapted scenes in an approved ad', list: 300, from: 200 },
  { asset: 'Voiceover variation', detail: 'New voiceover or audio on an approved ad', list: 150, from: 100 },
  { asset: 'Ending variation', detail: 'New ending and call to action on an approved ad', list: 150, from: 100 },
  { asset: 'Format adaptation', detail: 'An approved ad in another aspect ratio', list: 75, from: 50 },
];

/** What an order needs to get the `from` prices. `spend` is US dollars a month. */
const recurringTerms = { months: 3, assets: 10, spend: 2000 };

/** Lowest price of a complete new ad, not of a variation. */
export const lowestAdPrice = Math.min(...prices.filter(({ asset }) => asset.startsWith('Video ad')).map(({ from }) => from));

export const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
  }).format(price);

export const lowestPriceTerms = `The lowest price applies to recurring production with a ${recurringTerms.months}-month commitment, at least ${recurringTerms.assets} finished assets a month and a monthly total of at least ${formatPrice(recurringTerms.spend)}.`;

export const pricingFactors = [
  'Number of finished video assets',
  'Number and complexity of variations',
  'Video duration and resolution',
  'Character, product and scene complexity',
  'Voiceover and audio requirements',
  'Revision scope and delivery frequency',
];

export const industries = [
  {
    id: 'beauty-and-skincare',
    title: 'Beauty and skincare',
    summary: 'Skin that looks like skin, and packaging that looks like yours.',
    standards: [
      'Accurate packaging, labels and product representation',
      'Consistent skin texture and natural facial details',
      'Product application and demonstration sequences',
      'Brand-specific visual aesthetics',
    ],
  },
  {
    id: 'apparel-and-fashion',
    title: 'Apparel and fashion',
    summary: 'Garments that keep their cut, color and material from shot to shot.',
    standards: [
      'Garment and material consistency',
      'Natural movement and realistic presentation',
      'Consistent styling and visual continuity',
      'Format adaptations for social advertising',
    ],
  },
  {
    id: 'wellness-and-supplements',
    title: 'Wellness and supplements',
    summary: 'Clear product stories, with claims reviewed before anything ships.',
    standards: [
      'Product and packaging accuracy',
      'Consistent brand identity',
      'Clear product-focused storytelling',
      'Careful review of advertising claims and representations',
    ],
  },
  {
    id: 'home-goods-and-electronics',
    title: 'Home goods and consumer electronics',
    summary: 'True proportions, believable materials and products shown in use.',
    standards: [
      'Accurate product proportions and details',
      'Realistic lighting, materials and environments',
      'Consistent product positioning',
      'Demonstration-focused creative formats',
    ],
  },
];

/** `featured` questions also appear on the home page. */
export const faqs = [
  {
    question: 'Does AI-generated video look realistic enough for premium brands?',
    answer:
      'It depends on the source material, generation workflow and editorial process. We use human quality control to find and correct visual inconsistencies before delivery, and we agree on acceptance criteria during the initial pilot.',
    featured: true,
  },
  {
    question: 'Can you produce genuine 2K video?',
    answer:
      'We support resolution-specific production and export. Final resolution depends on the source material, generation model and processing workflow. We tell you whether a file is native resolution or upscaled, and we do not present the two as equivalent. For reference, DCI 2K is 2048 × 1080, while 1080 × 1920 is vertical Full HD.',
    featured: false,
  },
  {
    question: 'Can you create multiple variations from one winning ad?',
    answer:
      'Yes. We can adapt approved concepts across hooks, scenes, voiceovers, storytelling angles and visual treatments. The range of variation depends on the source material and creative brief.',
    featured: true,
  },
  {
    question: 'How do you prevent the uncanny valley effect?',
    answer:
      'Through consistent references, visual inspection, artifact correction and human editorial review. We do not assume that fully automated output is ready for commercial delivery.',
    featured: false,
  },
  {
    question: 'Do you work with brands that have an in-house marketing team?',
    answer:
      'Yes. Themaros is designed to complement your performance marketing and creative teams by adding production capacity.',
    featured: false,
  },
  {
    question: 'Do you manage Meta or TikTok advertising campaigns?',
    answer:
      'No. We focus on creative production. Media buying, campaign management and budget optimization are outside the standard engagement.',
    featured: false,
  },
  {
    question: 'How quickly can we receive our first videos?',
    answer:
      'We scope an initial pilot around a 1–2 week window, subject to creative complexity, approvals and asset availability.',
    featured: true,
  },
  {
    question: 'Can you guarantee improved ROAS or lower CPA?',
    answer:
      'No. Advertising performance depends on many factors, including offer, audience, landing page, media buying and market conditions. We focus on production efficiency, creative quality and variation velocity, and performance can be evaluated using your campaign data.',
    featured: true,
  },
  {
    question: 'What happens if the videos do not meet our brand standards?',
    answer:
      'We agree on visual references and acceptance criteria before production. Deliverables go through editorial review, and revisions are handled according to the agreed scope.',
    featured: true,
  },
  {
    question: 'Do we need to provide existing video ads?',
    answer:
      'Not necessarily. We can develop new concepts from product assets, brand guidelines and creative references. Existing winning ads are useful when you want variations of proven creative.',
    featured: false,
  },
];
