export interface ClientService {
  id: string;
  num: string;
  title: string;
  simpleTagline: string;
  punchline: string;
  topic: string;
  bannerTheme: 'forest' | 'lime' | 'cream' | 'gold-dark' | 'ai-dark' | 'gold-light';
  clientPainPoint: string;
  valanceSolution: string;
  whatYouGet: string[];
  clientBenefit: string;
  timeline: string;
  simpleFaq: { q: string; a: string }[];
}

export const CLIENT_SERVICES: ClientService[] = [
  {
    id: 'automation',
    num: '01',
    title: 'Business Automation',
    simpleTagline: 'Stop wasting hours on manual paperwork and repetitive tasks.',
    punchline: 'order aayega, invoice jayega.',
    topic: 'Automation',
    bannerTheme: 'forest',
    clientPainPoint: 'Your staff spends 3 to 4 hours every single day typing GST invoices, checking bank deposits, updating Google Sheets, and copying data between different software.',
    valanceSolution: 'We connect your sales channels, WhatsApp, accounting software, and spreadsheets so they talk to each other automatically. When an order arrives, everything happens in seconds without human touch.',
    whatYouGet: [
      'Instant automatic GST/PAN invoice generation the second an order arrives',
      'Automated WhatsApp messages to customers with tracking links & receipts',
      'Automatic sync between your website, accounting (Tally/Zoho), and spreadsheets',
      'Daily WhatsApp/Telegram morning summary of sales, stock alerts, and pending work',
    ],
    clientBenefit: 'Saves 30 to 40 hours of manual work every month with 100% accuracy.',
    timeline: '1 to 2 weeks for full setup',
    simpleFaq: [
      {
        q: 'Will my team need coding knowledge to use this?',
        a: 'Zero coding required. Everything runs quietly in the background. You and your team just see the results directly in WhatsApp, email, or your normal spreadsheets.',
      },
      {
        q: 'What if we already use Tally, Zoho, or Google Sheets?',
        a: 'We connect directly with the tools you already use every day so your team does not need to learn any complicated new software.',
      },
    ],
  },
  {
    id: 'llm',
    num: '02',
    title: 'Smart AI & Chatbots',
    simpleTagline: 'A friendly 24/7 assistant that knows your business inside out.',
    punchline: 'reply dene ka kaam, ab bot karega.',
    topic: 'AI / LLM',
    bannerTheme: 'lime',
    clientPainPoint: 'Customers message you late at night or on weekends asking about prices, order status, or services. By the time your team replies the next morning, the customer has already bought from a competitor.',
    valanceSolution: 'We set up an intelligent AI assistant on your WhatsApp and website. It reads your product lists, pricing, and FAQs, giving instant, polite, and accurate answers 24 hours a day.',
    whatYouGet: [
      'Instant 24/7 answers on WhatsApp and your website in English, Hindi, and regional languages',
      'Trained strictly on your verified catalogs and price lists so it never gives false info',
      'Automatically collects customer contact details and booking requests',
      'Instantly alerts your sales team on WhatsApp when a high-value customer needs human help',
    ],
    clientBenefit: '80% of customer questions answered in under 3 seconds, day and night.',
    timeline: '1 to 2 weeks',
    simpleFaq: [
      {
        q: 'Can the bot say something wrong or make up fake prices?',
        a: 'No. We lock the AI to your exact catalog, price list, and policies. If a customer asks something unusual, it politely says it will connect them with a human team member.',
      },
      {
        q: 'Is our private customer data kept safe?',
        a: 'Yes, 100%. Your business data and customer chats are strictly private and never used to train public AI models.',
      },
    ],
  },
  {
    id: 'web',
    num: '03',
    title: 'Custom Websites',
    simpleTagline: 'Websites that look ultra-premium and load in 1 second.',
    punchline: 'slow website band, fast convert shuru.',
    topic: 'Website',
    bannerTheme: 'gold-dark',
    clientPainPoint: 'Most agency websites are slow WordPress templates that take 6 seconds to load on mobile phones. Customers get frustrated and bounce away before seeing your products.',
    valanceSolution: 'We custom-engineer ultra-fast modern websites that open instantly on any phone or laptop. Designed with clean, luxury aesthetics that build trust and convert visitors into paying clients.',
    whatYouGet: [
      'Near-instant loading speed (< 1 second) on mobile data and Wi-Fi',
      'Bespoke, luxury visual design that makes your brand look like an industry leader',
      'Easy-to-use admin panel to change text, photos, and banners yourself without hiring a coder',
      'Built-in inquiry and checkout forms that make it frictionless for clients to contact you',
    ],
    clientBenefit: 'Top 1% loading speed on Google. More leads, zero lag, stunning design.',
    timeline: '2 to 3 weeks',
    simpleFaq: [
      {
        q: 'Can I edit photos and text after the site is launched?',
        a: 'Yes! We give you a simple, visual admin dashboard where you can edit photos, text, and prices in two clicks from your laptop or phone.',
      },
      {
        q: 'Do you use ready-made cheap templates?',
        a: 'Never. Every website is custom-crafted for your brand so it looks unique, fast, and high-end.',
      },
    ],
  },
  {
    id: 'app',
    num: '04',
    title: 'Mobile Apps (iOS & Android)',
    simpleTagline: 'Clean apps your customers will actually love using.',
    punchline: 'idea aapka, App Store pe live hamara.',
    topic: 'Mobile app',
    bannerTheme: 'gold-light',
    clientPainPoint: 'Building mobile apps usually means hiring separate iPhone and Android teams, dealing with constant bugs, slow performance, and getting rejected by the App Store.',
    valanceSolution: 'We build one unified, fluid mobile app that feels completely native on both iPhones and Android phones. We handle everything from the initial design to getting it approved and live in the App Stores.',
    whatYouGet: [
      'One smooth app running on both Apple App Store and Google Play Store',
      'Works smoothly even with poor internet or offline mode',
      'Push notifications, GPS tracking, and secure login with FaceID / Fingerprint',
      'Complete handling of Apple & Google store reviews, publishing, and updates',
    ],
    clientBenefit: 'Smooth 60 FPS performance with 4.9★ experience for your customers.',
    timeline: '3 to 6 weeks',
    simpleFaq: [
      {
        q: 'Do I need two separate teams for iPhone and Android?',
        a: 'No. We use modern cross-platform engineering that gives you one clean codebase running perfectly on both iOS and Android, saving you almost 50% in cost and time.',
      },
      {
        q: 'Will you handle getting it approved on the Apple App Store?',
        a: 'Yes. We manage the entire store submission process, developer account setup, and guideline checks until your app is live and downloadable.',
      },
    ],
  },
  {
    id: 'seo',
    num: '05',
    title: 'Google SEO & Growth',
    simpleTagline: 'Get found on Google when customers search for what you sell.',
    punchline: 'Google pe rank 1, zero ad spend.',
    topic: 'SEO',
    bannerTheme: 'forest',
    clientPainPoint: 'You are spending money on expensive Google ads every day, but the moment you pause the ads, all leads and calls stop immediately because your website does not rank organically.',
    valanceSolution: 'We fix the underlying technical structure of your website so Google easily understands and trusts your pages. You rank naturally for the exact high-value searches your customers type every day.',
    whatYouGet: [
      'Fix all technical errors and speed bottlenecks that prevent Google from ranking your site',
      'Targeted optimization for the exact keywords people use when ready to buy or hire',
      'Setup Google Rich Snippets, reviews markup, and local business verification',
      'Monthly progress reports in simple, plain English showing your growth in calls and leads',
    ],
    clientBenefit: 'Consistent organic customer inquiries every month without paying for daily ads.',
    timeline: 'Ongoing monthly growth (results visible in 60-90 days)',
    simpleFaq: [
      {
        q: 'How is this different from agencies who just write random blog posts?',
        a: 'We fix the actual software code, mobile speed, and Googlebot indexing of your site so Google prioritizes you over competitors, rather than just writing generic articles.',
      },
      {
        q: 'When do we start seeing more inquiries?',
        a: 'Google typically indexes technical improvements within 2 to 3 weeks, with steady organic ranking and inquiry improvements compounding over 60 to 90 days.',
      },
    ],
  },
];
