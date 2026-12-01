export type BannerTheme = 'forest' | 'lime' | 'cream' | 'gold-dark' | 'ai-dark' | 'gold-light';

export interface ServiceBanner {
  id: string;
  category: string;
  headline: string;
  subtitle: string;
  brand: string;
  consultationText: string;
  theme: BannerTheme;
  topic: string;
}

export const SERVICE_BANNERS: ServiceBanner[] = [
  {
    id: 'banner-order-invoice',
    category: 'BUSINESS AUTOMATION',
    headline: 'order aayega,\ninvoice jayega.',
    subtitle: 'Orders, invoices and follow-ups on autopilot.',
    brand: 'valance.',
    consultationText: 'free consultation → valancecollectives.com',
    theme: 'forest',
    topic: 'Automation',
  },
  {
    id: 'banner-bot-reply',
    category: 'BUSINESS AUTOMATION',
    headline: 'reply dene ka kaam,\nab bot karega.',
    subtitle: 'WhatsApp, email and spreadsheets, all connected.',
    brand: 'valance.',
    consultationText: 'free consultation → valancecollectives.com',
    theme: 'lime',
    topic: 'Automation',
  },
  {
    id: 'banner-speed-25min',
    category: 'BUSINESS AUTOMATION',
    headline: '25 min ka kaam,\n4 second mein.',
    subtitle: 'Repetitive work, automated. Your team does the real work.',
    brand: 'valance.',
    consultationText: 'free consultation → valancecollectives.com',
    theme: 'cream',
    topic: 'Automation',
  },
  {
    id: 'banner-web-speed',
    category: 'WEB DEVELOPMENT',
    headline: 'slow website band,\nfast convert shuru.',
    subtitle: 'Sub-second load times, bespoke luxury UI & conversion-first architecture.',
    brand: 'valance.',
    consultationText: 'free consultation → valancecollectives.com',
    theme: 'gold-dark',
    topic: 'Website',
  },
  {
    id: 'banner-ai-data',
    category: 'AI & LLM INTEGRATION',
    headline: 'data aapka,\nanswers AI ke.',
    subtitle: 'Custom enterprise bots trained on your documents, PDFs and CRM.',
    brand: 'valance.',
    consultationText: 'free consultation → valancecollectives.com',
    theme: 'ai-dark',
    topic: 'AI / LLM',
  },
  {
    id: 'banner-app-launch',
    category: 'APP DEVELOPMENT',
    headline: 'idea aapka,\nApp Store pe live hamara.',
    subtitle: 'Smooth native iOS and Android apps built for heavy production scale.',
    brand: 'valance.',
    consultationText: 'free consultation → valancecollectives.com',
    theme: 'gold-light',
    topic: 'Mobile app',
  },
  {
    id: 'banner-seo-rank',
    category: 'SEARCH ENGINE OPTIMIZATION',
    headline: 'Google pe rank 1,\nzero ad spend.',
    subtitle: 'Programmatic SEO, technical architecture & high-intent organic rankings.',
    brand: 'valance.',
    consultationText: 'free consultation → valancecollectives.com',
    theme: 'forest',
    topic: 'SEO',
  },
];
