export interface PricingPlan {
  id: string;
  num: string;
  title: string;
  badge?: string;
  price: string;
  billingLabel: string;
  summary: string;
  features: string[];
  note?: string;
  ctaLabel: string;
  contactTopic: string;
  featured?: boolean;
}

export interface CostNote {
  num: string;
  title: string;
  detail: string;
}

export interface ComparisonRow {
  feature: string;
  static: string;
  fullstack: string;
  automation: string;
  custom: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'static',
    num: '01',
    title: 'Static Website',
    price: '₹10,000 – ₹15,000',
    billingLabel: 'One-time project',
    summary: 'Fast business & portfolio sites without backend complexity.',
    features: [
      'Up to 4–5 responsive pages',
      'Contact form & WhatsApp chat link',
      'Clean UI for mobile & desktop',
      'Basic on-page SEO & sitemap',
      'Live deployment & domain setup',
      '1–2 revision rounds before launch',
    ],
    note: 'Frontend only — no backend, database, or admin panel.',
    ctaLabel: 'Get started',
    contactTopic: 'Website',
  },
  {
    id: 'fullstack',
    num: '02',
    title: 'Full-Stack Website',
    badge: 'Most popular',
    price: '₹25,000 – ₹30,000',
    billingLabel: 'One-time project',
    summary: 'Dynamic sites with database, login, and admin control.',
    features: [
      'Up to 6–8 dynamic pages + database',
      'Simple admin panel & user login',
      'Booking or inquiry management',
      'Razorpay/UPI or email & WhatsApp alerts',
      'Security setup & live deployment',
      '2 revisions + 15–30 days bug support',
    ],
    ctaLabel: 'Get started',
    contactTopic: 'Website',
    featured: true,
  },
  {
    id: 'automation',
    num: '03',
    title: 'Business Automation',
    price: 'As per requirement',
    billingLabel: 'Custom workflow quote',
    summary: 'Automate WhatsApp, invoicing, Sheets, Tally & CRM.',
    features: [
      'WhatsApp alerts & daily summaries',
      'Auto-invoicing & Sheets / CRM sync',
      'Built around tools you already use',
      'Fixed quote after a quick workflow review',
    ],
    note: 'Priced by workflow count & integrations.',
    ctaLabel: 'Contact team',
    contactTopic: 'Automation',
  },
  {
    id: 'custom',
    num: '04',
    title: 'As Per Requirement',
    price: 'As per requirement',
    billingLabel: 'Contact to team',
    summary: 'Mobile apps, AI chatbots, or custom bundled systems.',
    features: [
      'iOS & Android apps or AI assistants',
      'Website + Automation + SEO bundles',
      'Milestone-based delivery & support',
      'Tailored proposal from our team',
    ],
    ctaLabel: 'Contact team',
    contactTopic: 'Not sure yet',
  },
];

export const CLOUD_OFFER = {
  tag: 'Optional Cloud Hosting',
  title: 'Testing & Managed Cloud — ₹2,000 / month',
  description:
    'Need hosting without managing servers yourself? Get our managed testing cloud on a 6-month contract—including SSL, deployments, and uptime monitoring.',
  ctaLabel: 'Request cloud hosting',
};

export const COST_NOTES: CostNote[] = [
  {
    num: '01',
    title: 'Domain & Production Cloud',
    detail: 'Domain registration and production cloud servers are paid directly in your own account.',
  },
  {
    num: '02',
    title: 'Third-Party APIs & Tools',
    detail: 'WhatsApp Business API, AI tokens, SMS, and payment gateway fees are billed by providers.',
  },
  {
    num: '03',
    title: '6-Month Testing Cloud',
    detail: 'Optional managed testing cloud hosting is available at ₹2,000/month on a 6-month contract.',
  },
];

export const PLAN_COMPARISON: ComparisonRow[] = [
  {
    feature: 'Project budget',
    static: '₹10,000 – ₹15,000',
    fullstack: '₹25,000 – ₹30,000',
    automation: 'As per requirement',
    custom: 'As per requirement',
  },
  {
    feature: 'Pages & scope',
    static: '4–5 static pages',
    fullstack: '6–8 dynamic pages',
    automation: 'Workflow-based',
    custom: 'Custom scope',
  },
  {
    feature: 'Backend & database',
    static: '—',
    fullstack: 'Included',
    automation: 'API / tool sync',
    custom: 'Custom architecture',
  },
  {
    feature: 'Admin panel & login',
    static: '—',
    fullstack: 'Simple admin + login',
    automation: '—',
    custom: 'As required',
  },
  {
    feature: 'WhatsApp & alerts',
    static: 'Direct chat button',
    fullstack: 'Email / WhatsApp alerts',
    automation: 'Core automation',
    custom: 'Custom workflows',
  },
  {
    feature: 'Payments & integrations',
    static: 'Contact form only',
    fullstack: '1 gateway (Razorpay/UPI)',
    automation: 'Sheets / Tally / CRM',
    custom: 'Multi-system APIs',
  },
  {
    feature: 'Revisions & support',
    static: '1–2 revisions',
    fullstack: '2 revisions + 15–30d support',
    automation: 'Testing & handover',
    custom: 'Milestone-based',
  },
  {
    feature: 'Domain, cloud & 3rd-party',
    static: 'Client-paid',
    fullstack: 'Client-paid',
    automation: 'Client-paid',
    custom: 'Client-paid',
  },
  {
    feature: 'Testing cloud (₹2,000/mo)',
    static: 'Optional (6-mo contract)',
    fullstack: 'Optional (6-mo contract)',
    automation: 'Optional (6-mo contract)',
    custom: 'Optional (6-mo contract)',
  },
];
