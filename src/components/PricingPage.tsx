import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import BackToTop from './BackToTop';
import Reveal from './Reveal';
import MagneticButton from './MagneticButton';
import { ToastProvider } from './Toast';
import { CLOUD_OFFER, COST_NOTES, PLAN_COMPARISON, PRICING_PLANS } from '../data/pricingData';

export default function PricingPage() {
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  const toggleCard = (id: string) => {
    setExpandedCardId((prev) => (prev === id ? null : id));
  };

  const handleSelectPlan = (topic: string) => {
    if (typeof window !== 'undefined') {
      window.location.href = '/#contact';
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('select-contact-topic', { detail: topic }));
      }, 300);
    }
  };

  return (
    <ToastProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header isPricing />
      <main id="main" className="pricing-page">
        <section className="section pricing-hero">
          <div className="container">
            <div className="section__head pricing-hero__head">
              <Reveal as="p" className="eyebrow eyebrow--no-counter">
                Pricing
              </Reveal>
              <Reveal as="h1" className="section__title" delay={0.05}>
                Clear budgets, built properly.
              </Reveal>
              <Reveal as="p" className="section__lead" delay={0.1}>
                Upfront project pricing for websites, custom quotes for automation, and optional
                managed testing cloud hosting.
              </Reveal>
            </div>

            <div className="pricing-grid">
              {PRICING_PLANS.map((plan, idx) => {
                const isExpanded = expandedCardId === plan.id;
                const previewFeatures = plan.features.slice(0, 2);
                const extraFeatures = plan.features.slice(2);
                return (
                  <Reveal
                    key={plan.id}
                    delay={idx * 0.05}
                    className={`pricing-card${plan.featured ? ' pricing-card--featured' : ''}`}
                  >
                    <div className="pricing-card__head">
                      <span className="pricing-card__num">{plan.num}</span>
                      {plan.badge && <span className="pricing-card__tag">{plan.badge}</span>}
                    </div>

                    <h2 className="pricing-card__title">{plan.title}</h2>

                    <div className="pricing-card__price-wrap">
                      <strong className="pricing-card__price">{plan.price}</strong>
                      <span className="pricing-card__billing">{plan.billingLabel}</span>
                    </div>

                    <p className="pricing-card__summary">{plan.summary}</p>

                    <ul className="pricing-card__list">
                      {previewFeatures.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={`plan-details-${plan.id}`}
                          className="pricing-card__extra"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <ul className="pricing-card__list pricing-card__list--extra">
                            {extraFeatures.map((feat) => (
                              <li key={feat}>{feat}</li>
                            ))}
                          </ul>
                          {plan.note && <p className="pricing-card__note">{plan.note}</p>}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button
                      type="button"
                      className="pricing-card__more"
                      aria-expanded={isExpanded}
                      aria-controls={`plan-details-${plan.id}`}
                      onClick={() => toggleCard(plan.id)}
                    >
                      {isExpanded ? 'Show less ↑' : 'Show more ↓'}
                    </button>

                    <div className="pricing-card__cta">
                      <MagneticButton
                        href="/#contact"
                        variant={plan.featured ? 'gold' : 'primary'}
                        size="sm"
                        className="btn--block"
                        onClick={() => handleSelectPlan(plan.contactTopic)}
                      >
                        {plan.ctaLabel} <span aria-hidden="true">→</span>
                      </MagneticButton>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section pricing-compare" id="compare">
          <div className="container">
            <div className="section__head pricing-compare__head">
              <Reveal as="p" className="eyebrow eyebrow--no-counter">
                Compare Plans
              </Reveal>
              <Reveal as="h2" className="section__title" delay={0.05}>
                Side-by-side scope.
              </Reveal>
              <Reveal as="p" className="section__lead" delay={0.1}>
                See exactly what fits in each budget before we start.
              </Reveal>
            </div>

            <Reveal className="pricing-table-wrap">
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th scope="col">What&apos;s included</th>
                    <th scope="col">Static Website</th>
                    <th scope="col" className="is-featured">
                      Full-Stack Website
                    </th>
                    <th scope="col">Business Automation</th>
                    <th scope="col">As Per Requirement</th>
                  </tr>
                </thead>
                <tbody>
                  {PLAN_COMPARISON.map((row) => (
                    <tr key={row.feature}>
                      <th scope="row">{row.feature}</th>
                      <td>{row.static}</td>
                      <td className="is-featured">{row.fullstack}</td>
                      <td>{row.automation}</td>
                      <td>{row.custom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </section>

        <section className="section pricing-cloud" id="cloud-hosting">
          <div className="container">
            <Reveal className="hire-banner__card pricing-cloud__banner">
              <div className="hire-banner__content">
                <p className="hire-banner__tag">{CLOUD_OFFER.tag}</p>
                <h2 className="hire-banner__title">{CLOUD_OFFER.title}</h2>
                <p className="hire-banner__desc">{CLOUD_OFFER.description}</p>
              </div>
              <div className="hire-banner__actions">
                <MagneticButton
                  href="/#contact"
                  variant="gold"
                  onClick={() => handleSelectPlan('Website')}
                >
                  {CLOUD_OFFER.ctaLabel} <span aria-hidden="true">→</span>
                </MagneticButton>
              </div>
            </Reveal>

            <div className="pricing-notes-grid">
              {COST_NOTES.map((item, idx) => (
                <Reveal key={item.num} delay={idx * 0.05} className="pricing-note-card">
                  <span className="pricing-note-card__num">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </ToastProvider>
  );
}
