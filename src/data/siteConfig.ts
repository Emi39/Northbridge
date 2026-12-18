import type {
  BudgetRangeOption,
  ProcessStep,
  Project,
  ProjectCategory,
  ProjectTypeOption,
  ServiceTier,
  TechItem,
  Testimonial,
  TrustStat,
} from '../types/portfolio';

/**
 * Edit this file to customize your studio identity, contact details,
 * pricing tiers, case studies, and social links in one place.
 */
export const SITE_CONFIG = {
  brandShort: 'Northbridge',
  brandFull: 'Northbridge Web Studio',
  founderName: 'David Koval',
  founderRole: 'Principal Web Developer & Designer',
  tagline: 'Fast, conversion-focused websites for small businesses and startups.',
  location: 'Toronto, Canada',
  availability: 'Booking Q1 2027 projects',
  timezone: 'Eastern Time (ET)',
  responseWindow: 'Replies within 1 business day',
  email: 'hello@northbridge.studio',
  heroImage: '/src/assets/images/hero_studio_desk_1797612293969.jpg',
  heroImageAlt:
    'Minimalist dark walnut studio desk with a laptop displaying a clean architectural business website',
  founderPortrait: '/src/assets/images/founder_portrait_1797612296347.jpg',
  founderPortraitAlt: 'Portrait of David Koval, founder of Northbridge Web Studio',
  copyrightYear: 2026,
  socials: {
    github: 'https://github.com/northbridge-studio',
    linkedin: 'https://linkedin.com/in/northbridge-studio',
    x: 'https://x.com/northbridgestudio',
    instagram: 'https://instagram.com/northbridge.studio',
  },
} as const;

export const NAV_LINKS = [
  {label: 'Work', href: '#work'},
  {label: 'Services', href: '#services'},
  {label: 'Process', href: '#process'},
  {label: 'About', href: '#about'},
  {label: 'Contact', href: '#contact'},
] as const;

export const TRUST_STATS: TrustStat[] = [
  {
    value: '48+',
    label: 'Projects shipped',
    context: 'Websites, stores & apps since 2021',
  },
  {
    value: '98/100',
    label: 'Avg. Lighthouse score',
    context: 'Measured on mobile production builds',
  },
  {
    value: '4.9/5',
    label: 'Client satisfaction',
    context: 'Across verified post-launch surveys',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Business Sites',
  'E-Commerce',
  'Web Apps',
];

export const PROJECTS: Project[] = [
  {
    id: 'aetheria-dental',
    title: 'Aetheria Dental',
    clientType: 'Private Healthcare Clinic',
    category: 'Business Sites',
    year: '2026',
    resultHeadline: '+42% new patient bookings in 90 days',
    summary:
      'A calm, mobile-first clinic website that simplified appointment booking and lifted organic local search inquiries.',
    image: '/src/assets/images/project_harbor_dental_1797612294257.jpg',
    imageAlt: 'Laptop displaying the Aetheria Dental clinic website with clean interior photography',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Local SEO'],
    challenge:
      'Aetheria Dental relied on an outdated template with slow mobile load times (6.2s) and a buried booking link. Patients were leaving before finding insurance details or opening hours.',
    solution:
      'Designed an uncluttered, editorial practice site focused on immediate clarity: transparent treatment pages, dentist profiles, and a persistent mobile booking flow backed by structured local SEO markup.',
    results: [
      {value: '+42%', label: 'Online appointment requests (90 days)'},
      {value: '0.8s', label: 'Mobile Largest Contentful Paint'},
      {value: '99/100', label: 'Lighthouse Performance & SEO'},
    ],
    liveUrlLabel: 'aetheriadental.ca',
    projectTypeSuggestion: 'Full Business Website',
  },
  {
    id: 'aurora-coffee',
    title: 'Aurora Coffee Roasters',
    clientType: 'Specialty Coffee Brand',
    category: 'E-Commerce',
    year: '2026',
    resultHeadline: '+31% checkout conversion in 4 months',
    summary:
      'Headless storefront built for repeat coffee subscriptions, rapid product browsing, and frictionless mobile checkout.',
    image: '/src/assets/images/project_kestrel_coffee_1797612291699.jpg',
    imageAlt: 'Laptop and smartphone displaying the Aurora Coffee Roasters online storefront',
    techStack: ['Next.js', 'Shopify Storefront', 'Tailwind CSS', 'Stripe'],
    challenge:
      'Mobile shoppers made up 74% of traffic but converted at less than half the desktop rate due to heavy theme scripts and a confusing grind-size and subscription selector.',
    solution:
      'Rebuilt the storefront with Next.js and the Shopify Storefront API, cutting script weight by 68%. Introduced instant roast filtering, a two-tap subscription cadence switcher, and slide-out cart upsells.',
    results: [
      {value: '+31%', label: 'Mobile checkout conversion rate'},
      {value: '+24%', label: 'Average recurring order value'},
      {value: '1.0s', label: 'Median collection page load'},
    ],
    liveUrlLabel: 'auroraroasters.co',
    projectTypeSuggestion: 'Custom Web App / E-Commerce',
  },
  {
    id: 'strata-operations',
    title: 'Strata Operations',
    clientType: 'B2B Service Scheduling Platform',
    category: 'Web Apps',
    year: '2025',
    resultHeadline: '14 hrs/week saved in manual dispatch',
    summary:
      'Custom scheduling and team progress workspace replacing fragmented spreadsheets for a 40-person consultancy.',
    image: '/src/assets/images/project_fieldline_saas_1797612294473.jpg',
    imageAlt: 'Desktop monitor displaying the Strata Operations scheduling dashboard',
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    challenge:
      'Project leads spent every Friday manually reconciling client reviews, sprint allocations, and completion rates across five separate tools.',
    solution:
      'Engineered a focused internal web app with weekly schedule timelines, role-based permissions, one-click status updates, and automated completion metrics designed for zero training overhead.',
    results: [
      {value: '14 hrs', label: 'Admin time saved weekly per manager'},
      {value: '100%', label: 'Team adoption in the first 2 weeks'},
      {value: '<120ms', label: 'Median API interaction response'},
    ],
    liveUrlLabel: 'app.strataops.io',
    projectTypeSuggestion: 'Custom Web App / E-Commerce',
  },
  {
    id: 'studio-arc',
    title: 'Studio Arc',
    clientType: 'Commercial Architecture Practice',
    category: 'Business Sites',
    year: '2025',
    resultHeadline: '2.8× qualified commercial inquiries',
    summary:
      'Gallery-grade digital monograph built for high-resolution project photography and fast CMS publishing.',
    image: '/src/assets/images/project_meridian_arch_1797612294218.jpg',
    imageAlt: 'Laptop displaying the Studio Arc monochrome architecture portfolio website',
    techStack: ['Next.js', 'Sanity CMS', 'Tailwind CSS', 'TypeScript'],
    challenge:
      'Studio Arc’s previous site hid their flagship commercial work behind heavy PDFs and slow page transitions that failed to win shortlist spots with institutional clients.',
    solution:
      'Created a crisp monochrome editorial site with structured case study templates, responsive high-DPI image optimization, and a Sanity CMS setup allowing partners to publish new builds in under 10 minutes.',
    results: [
      {value: '2.8×', label: 'Qualified RFP inquiries in 6 months'},
      {value: '4.4 min', label: 'Average time on case study pages'},
      {value: '98/100', label: 'Desktop & mobile accessibility score'},
    ],
    liveUrlLabel: 'studioarc.de',
    projectTypeSuggestion: 'Full Business Website',
  },
  {
    id: 'alder-loom',
    title: 'Alder & Loom',
    clientType: 'Direct-to-Consumer Home Goods',
    category: 'E-Commerce',
    year: '2025',
    resultHeadline: '0.9s mobile LCP & +26% bundles',
    summary:
      'Custom product bundling and fast editorial storefront for an independent Canadian linen and ceramics maker.',
    previewVariant: 'alder-loom',
    techStack: ['Shopify Plus', 'React', 'Tailwind CSS', 'Analytics'],
    challenge:
      'Shoppers struggled to pair matching bedding sets and ceramic accents, causing frequent support emails and missed cross-sell revenue during seasonal launches.',
    solution:
      'Built an interactive room-bundle builder directly on product pages alongside streamlined size guides, instant color-swatch transitions, and server-side conversion tracking.',
    results: [
      {value: '+26%', label: 'Share of orders including bundles'},
      {value: '-38%', label: 'Pre-purchase sizing support tickets'},
      {value: '0.9s', label: 'Mobile Largest Contentful Paint'},
    ],
    liveUrlLabel: 'alderandloom.ca',
    projectTypeSuggestion: 'Custom Web App / E-Commerce',
  },
  {
    id: 'clearbook-advisory',
    title: 'Clearbook Advisory',
    clientType: 'Financial & Tax Advisory Firm',
    category: 'Web Apps',
    year: '2026',
    resultHeadline: '68% faster client onboarding',
    summary:
      'Secure client intake portal guiding founders through document uploads, quarterly checklists, and fee approvals.',
    previewVariant: 'clearbook-portal',
    techStack: ['TypeScript', 'React', 'Tailwind CSS', 'REST API'],
    challenge:
      'Onboarding a new advisory client took over three weeks of back-and-forth email attachments, leading to delayed tax filings and frustrated founders.',
    solution:
      'Delivered a calm, step-by-step web portal with live checklist tracking, clear status indicators, inline document validation, and automated advisor review notifications.',
    results: [
      {value: '-68%', label: 'Average client onboarding duration'},
      {value: '96%', label: 'First-pass document accuracy rate'},
      {value: '4.9/5', label: 'Founder onboarding feedback score'},
    ],
    liveUrlLabel: 'portal.clearbook.co',
    projectTypeSuggestion: 'Custom Web App / E-Commerce',
  },
];

export const SERVICE_TIERS: ServiceTier[] = [
  {
    id: 'landing-page',
    index: '01',
    name: 'Landing Page',
    projectType: 'Landing Page',
    tagline:
      'Focused single-page site designed to validate an offer, launch a campaign, or capture qualified leads fast.',
    price: '$2,400',
    priceNote: 'Fixed scope · 50% to start',
    timeline: '1–2 weeks',
    deliverables: [
      'Conversion-focused page structure & copy refinement',
      'Custom responsive design for desktop, tablet & mobile',
      'Lead capture form with validation & email routing',
      'Core SEO meta tags, Open Graph & analytics setup',
      'Speed optimization targeting 95+ Lighthouse scores',
    ],
    ctaLabel: 'Select Landing Page',
  },
  {
    id: 'business-website',
    index: '02',
    name: 'Full Business Website',
    projectType: 'Full Business Website',
    tagline:
      'Multi-page company website built to earn trust, rank in search, and convert visitors into booked calls.',
    price: '$5,800',
    priceNote: 'Starting price · Flexible milestones',
    timeline: '3–5 weeks',
    featured: true,
    deliverables: [
      'Up to 8 bespoke pages (Home, Services, Work, About, Contact)',
      'CMS setup so your team can edit text & case studies easily',
      'Technical SEO schema, sitemaps & local search optimization',
      'WCAG AA accessible navigation, forms & typography',
      '30 days of post-launch support & team walkthrough video',
    ],
    ctaLabel: 'Select Business Website',
  },
  {
    id: 'custom-webapp-ecommerce',
    index: '03',
    name: 'Custom Web App / E-Commerce',
    projectType: 'Custom Web App / E-Commerce',
    tagline:
      'Tailored Shopify storefronts, client portals, booking tools, or internal dashboards engineered to scale.',
    price: 'From $9,500',
    priceNote: 'Custom quote after discovery',
    timeline: '5–10 weeks',
    deliverables: [
      'Product architecture, data modeling & interactive prototyping',
      'Custom storefront, checkout, or authenticated web app flows',
      'API integrations (Stripe, Shopify, CRMs, scheduling tools)',
      'Automated testing, error handling & performance budgets',
      'Documentation, deployment handoff & ongoing retainer option',
    ],
    ctaLabel: 'Select Custom Build',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Strategy',
    duration: 'Days 1–3',
    description:
      'We align on your audience, conversion goals, key competitors, and exact page scope before touching any design tools.',
    deliverable: 'Project brief, sitemap & fixed timeline',
  },
  {
    number: '02',
    title: 'Design & Prototype',
    duration: 'Week 1–2',
    description:
      'You review clickable layouts in real browser proportions, refining visual direction, hierarchy, and messaging with zero guesswork.',
    deliverable: 'Approved desktop & mobile prototypes',
  },
  {
    number: '03',
    title: 'Development & SEO',
    duration: 'Week 2–4',
    description:
      'Clean, maintainable React or Next.js builds paired with semantic HTML, accessible controls, structured SEO, and fast asset loading.',
    deliverable: 'Staging link for live QA & feedback',
  },
  {
    number: '04',
    title: 'Launch & Support',
    duration: 'Launch + 30 days',
    description:
      'Smooth DNS cutover, analytics verification, team editing walkthrough, and 30 days of included post-launch polish.',
    deliverable: 'Live site, source handoff & care guide',
  },
];

export const TECH_STACK: TechItem[] = [
  {
    name: 'React',
    role: 'Interactive interfaces & component architecture',
    category: 'Frontend',
  },
  {
    name: 'Next.js',
    role: 'Server rendering, speed & SEO-ready marketing sites',
    category: 'Framework',
  },
  {
    name: 'TypeScript',
    role: 'Reliable, maintainable codebases that age cleanly',
    category: 'Language',
  },
  {
    name: 'Tailwind CSS',
    role: 'Consistent design systems & responsive layouts',
    category: 'Styling',
  },
  {
    name: 'Shopify & WordPress',
    role: 'Flexible stores & client-friendly content editing',
    category: 'Commerce / CMS',
  },
  {
    name: 'SEO & Performance',
    role: 'Core Web Vitals, schema markup & accessibility',
    category: 'Growth',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'David replaced our sluggish template site with something calm, clear, and remarkably fast. Within the first quarter, online patient bookings climbed over 40% without raising our ad spend.',
    name: 'Dr. Hannah Lindqvist',
    role: 'Practice Director',
    company: 'Aetheria Dental',
    outcome: '+42% new patient bookings',
  },
  {
    id: 't2',
    quote:
      'Working directly with the person building the site saved us weeks of agency back-and-forth. Every weekly milestone arrived on schedule, and our mobile checkout conversion jumped almost immediately.',
    name: 'Marcus Delgado',
    role: 'Co-Founder',
    company: 'Aurora Coffee Roasters',
    outcome: '+31% mobile conversion',
  },
  {
    id: 't3',
    quote:
      'Our operations team used to dread Friday scheduling updates. Strata turned four messy spreadsheets into one clean tool that our managers actually enjoy opening every morning.',
    name: 'Priya Ramanathan',
    role: 'VP of Operations',
    company: 'Strata Operations',
    outcome: '14 hrs/week saved',
  },
];

export const PROJECT_TYPE_OPTIONS: ProjectTypeOption[] = [
  'Landing Page',
  'Full Business Website',
  'Custom Web App / E-Commerce',
  'Website Redesign & Speed Audit',
];

export const BUDGET_RANGE_OPTIONS: BudgetRangeOption[] = [
  'Under $3,000',
  '$3,000 – $6,000',
  '$6,000 – $12,000',
  '$12,000+',
];
