import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export type BannerItem = {
  id: string;
  category: string;
  headline: string;
  subtitle: string;
  ctaText: string;
  theme: 'forest' | 'lime' | 'cream';
  topic: string;
  brand: string;
  footNote: string;
};

const BANNER_GROUPS: Record<'automation' | 'digital', BannerItem[]> = {
  automation: [
    {
      id: 'b-order-invoice',
      category: 'BUSINESS AUTOMATION',
      headline: 'order aayega,\ninvoice jayega.',
      subtitle: 'Orders, invoices and follow-ups on autopilot.',
      ctaText: 'Automate orders & invoicing →',
      theme: 'forest',
      topic: 'Automation',
      brand: 'valance.',
      footNote: 'free consultation → valancecollectives.com',
    },
    {
      id: 'b-bot-reply',
      category: 'BUSINESS AUTOMATION',
      headline: 'reply dene ka kaam,\nab bot karega.',
      subtitle: 'WhatsApp, email and spreadsheets, all connected.',
      ctaText: 'Get smart WhatsApp assistant →',
      theme: 'lime',
      topic: 'AI / LLM',
      brand: 'valance.',
      footNote: 'free consultation → valancecollectives.com',
    },
    {
      id: 'b-25min',
      category: 'BUSINESS AUTOMATION',
      headline: '25 min ka kaam,\n4 second mein.',
      subtitle: 'Repetitive work, automated. Your team does the real work.',
      ctaText: 'Cut manual busywork →',
      theme: 'cream',
      topic: 'Automation',
      brand: 'valance.',
      footNote: 'free consultation → valancecollectives.com',
    },
  ],
  digital: [
    {
      id: 'b-web-speed',
      category: 'WEB DEVELOPMENT',
      headline: 'slow website band,\nfast sales shuru.',
      subtitle: 'Websites that open in 1 second, look ultra-premium and convert.',
      ctaText: 'Build fast website →',
      theme: 'forest',
      topic: 'Website',
      brand: 'valance.',
      footNote: 'free consultation → valancecollectives.com',
    },
    {
      id: 'b-app-store',
      category: 'APP DEVELOPMENT',
      headline: 'idea aapka,\nApp Store pe live hamara.',
      subtitle: 'One smooth app for iPhone and Android without headache.',
      ctaText: 'Launch your mobile app →',
      theme: 'lime',
      topic: 'Mobile app',
      brand: 'valance.',
      footNote: 'free consultation → valancecollectives.com',
    },
    {
      id: 'b-seo-google',
      category: 'GOOGLE GROWTH & SEO',
      headline: 'Google pe rank 1,\nzero ad spend.',
      subtitle: 'Get customer inquiries every week without paying for daily ads.',
      ctaText: 'Rank on Google naturally →',
      theme: 'cream',
      topic: 'SEO',
      brand: 'valance.',
      footNote: 'free consultation → valancecollectives.com',
    },
  ],
};

export default function ServiceBanners({
  onSelectTopic,
}: {
  onSelectTopic?: (topic: string) => void;
}) {
  const [activeGroup, setActiveGroup] = useState<'automation' | 'digital'>('automation');

  const handleClickBanner = (b: BannerItem) => {
    if (onSelectTopic) {
      onSelectTopic(b.topic);
    } else if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('select-contact-topic', { detail: b.topic }));
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = '/#contact';
      }
    }
  };

  const banners = BANNER_GROUPS[activeGroup];

  return (
    <div className="banner-showcase">
      {/* Category Pill Switcher */}
      <div className="banner-showcase__nav">
        <span className="banner-showcase__label">Real Business Impact:</span>
        <div className="banner-showcase__tabs">
          <button
            type="button"
            className={`banner-tab-btn ${activeGroup === 'automation' ? 'is-active' : ''}`}
            onClick={() => setActiveGroup('automation')}
          >
            <span>Automation &amp; WhatsApp Bots</span>
          </button>
          <button
            type="button"
            className={`banner-tab-btn ${activeGroup === 'digital' ? 'is-active' : ''}`}
            onClick={() => setActiveGroup('digital')}
          >
            <span>Websites, Apps &amp; SEO</span>
          </button>
        </div>
      </div>

      {/* 3 Static Side-by-Side Cards Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeGroup}
          className="banner-grid"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
        >
          {banners.map((b) => (
            <article
              key={b.id}
              className={`banner-card banner-card--${b.theme}`}
              onClick={() => handleClickBanner(b)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleClickBanner(b)}
            >
              <div className="banner-card__header">
                <span className="banner-card__badge">{b.category}</span>
                <span className="banner-card__arrow" aria-hidden="true">↗</span>
              </div>

              <div className="banner-card__center">
                <h3 className="banner-card__headline">
                  {b.headline.split('\n').map((line, idx) => (
                    <span key={idx} className="banner-card__line">
                      {line}
                    </span>
                  ))}
                </h3>
                <p className="banner-card__subtitle">{b.subtitle}</p>
              </div>

              <div className="banner-card__bottom">
                <div className="banner-card__cta-btn">
                  <span>{b.ctaText}</span>
                </div>
                <div className="banner-card__brand-row">
                  <span className="banner-card__brand">{b.brand}</span>
                  <span className="banner-card__consult">{b.footNote}</span>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
