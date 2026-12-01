import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import BackToTop from './BackToTop';
import Reveal from './Reveal';
import MagneticButton from './MagneticButton';
import { ToastProvider } from './Toast';
import { CLIENT_SERVICES, type ClientService } from '../data/servicesData';
import { CONTACT } from '../data/contact';

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<string>('automation');

  useEffect(() => {
    const handleHash = () => {
      if (typeof window !== 'undefined' && window.location.hash) {
        const hash = window.location.hash.replace('#', '');
        if (CLIENT_SERVICES.some((s) => s.id === hash)) {
          setActiveTab(hash);
        }
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleSelectService = (id: string) => {
    setActiveTab(id);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  const currentService: ClientService =
    CLIENT_SERVICES.find((s) => s.id === activeTab) || CLIENT_SERVICES[0];

  const handleBookService = (topic: string) => {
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
      <Header isServices />
      <main id="main">
        {/* HERO SECTION */}
        <section className="section services-page-hero">
          <div className="container">
            <div className="services-page-hero__content">
              <Reveal as="p" className="eyebrow eyebrow--no-counter">
                Services &amp; Solutions
              </Reveal>
              <Reveal as="h1" className="section__title" delay={0.05}>
                Software made simple.
                <br />
                Results you can actually measure.
              </Reveal>
              <Reveal as="p" className="section__lead" delay={0.1}>
                We help growing businesses eliminate repetitive daily tasks, build modern fast
                websites, and deploy smart WhatsApp assistants — with zero technical confusion.
              </Reveal>

              <Reveal className="services-page-hero__actions" delay={0.15}>
                <MagneticButton
                  href="/#contact"
                  variant="primary"
                  onClick={() => handleBookService(currentService.topic)}
                >
                  Talk to an Engineer →
                </MagneticButton>
                <MagneticButton href="#service-details" variant="ghost">
                  Choose a service to explore ↓
                </MagneticButton>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 2. SERVICE EXPLORER */}
        <section className="section services-page-deep-dive" id="service-details">
          <div className="container">
            {/* Service Navigation Buttons */}
            <div className="services-tab-nav" role="tablist" aria-label="Services list">
              {CLIENT_SERVICES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={activeTab === s.id}
                  aria-controls={`panel-${s.id}`}
                  className={`services-tab-btn ${activeTab === s.id ? 'is-active' : ''}`}
                  onClick={() => handleSelectService(s.id)}
                >
                  {activeTab === s.id && (
                    <motion.span
                      layoutId="service-tab-pill"
                      className="services-tab-pill"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                  )}
                  <span className="services-tab-btn__num">{s.num}</span>
                  <span className="services-tab-btn__text">{s.title}</span>
                </button>
              ))}
            </div>

            {/* Active Service Client Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentService.id}
                id={`panel-${currentService.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${currentService.id}`}
                className="simple-service-detail"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
              >
                {/* Header */}
                <div className="simple-service-detail__head">
                  <div>
                    <span className="simple-service-detail__tag">Service Overview</span>
                    <h2 className="simple-service-detail__title">{currentService.title}</h2>
                    <p className="simple-service-detail__sub">{currentService.simpleTagline}</p>
                  </div>
                  <div className="simple-service-detail__cta">
                    <MagneticButton
                      href="/#contact"
                      variant="gold"
                      size="sm"
                      onClick={() => handleBookService(currentService.topic)}
                    >
                      Inquire about {currentService.title} →
                    </MagneticButton>
                  </div>
                </div>

                {/* Problem vs Solution Split */}
                <div className="simple-service-story">
                  <div className="story-box story-box--pain">
                    <span className="story-box__label">The Common Problem</span>
                    <h4>What causes headaches today</h4>
                    <p>{currentService.clientPainPoint}</p>
                  </div>

                  <div className="story-box story-box--solution">
                    <span className="story-box__label">The Valance Solution</span>
                    <h4>How we fix it for you</h4>
                    <p>{currentService.valanceSolution}</p>
                  </div>
                </div>

                {/* What You Get Checklist */}
                <div className="simple-service-deliverables">
                  <h3 className="simple-section-title">What is included in this service</h3>
                  <div className="simple-deliverables-grid">
                    {currentService.whatYouGet.map((item, idx) => (
                      <div key={idx} className="simple-deliverable-item">
                        <span className="simple-deliverable-item__icon">✓</span>
                        <p>{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benefit & Timeline Bar */}
                <div className="simple-service-summary-bar">
                  <div className="summary-col">
                    <span className="summary-col__label">Expected Business Outcome</span>
                    <strong className="summary-col__val">{currentService.clientBenefit}</strong>
                  </div>
                  <div className="summary-col">
                    <span className="summary-col__label">Typical Delivery Timeline</span>
                    <strong className="summary-col__val">{currentService.timeline}</strong>
                  </div>
                </div>

                {/* Simple Non-Tech FAQs */}
                {currentService.simpleFaq && (
                  <div className="simple-service-faqs">
                    <h3 className="simple-section-title">Common Questions</h3>
                    <div className="simple-faqs-grid">
                      {currentService.simpleFaq.map((faq, i) => (
                        <div key={i} className="simple-faq-card">
                          <h4>{faq.q}</h4>
                          <p>{faq.a}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* 4. WHY NON-TECH CLIENTS LOVE WORKING WITH US */}
        <section className="section services-client-reassurance">
          <div className="container">
            <div className="section__head section__head--center">
              <Reveal as="p" className="eyebrow eyebrow--no-counter">
                Transparent &amp; Dependable
              </Reveal>
              <Reveal as="h2" className="section__title" delay={0.05}>
                How working with Valance feels.
              </Reveal>
            </div>

            <div className="reassurance-grid">
              <div className="reassurance-card">
                <span className="reassurance-card__num">01</span>
                <h3>Plain English, No Jargon</h3>
                <p>
                  We explain everything clearly without drowning you in technical terms. You always
                  know what is being built and why.
                </p>
              </div>

              <div className="reassurance-card">
                <span className="reassurance-card__num">02</span>
                <h3>Fixed Price &amp; Clear Scope</h3>
                <p>
                  We agree on the exact deliverables and provide a fixed quote upfront. No surprise
                  hourly bills or extra hidden fees.
                </p>
              </div>

              <div className="reassurance-card">
                <span className="reassurance-card__num">03</span>
                <h3>Weekly Working Demos</h3>
                <p>
                  You see real working progress every week on your actual phone or laptop, so you are
                  always in complete control.
                </p>
              </div>

              <div className="reassurance-card">
                <span className="reassurance-card__num">04</span>
                <h3>You Own 100% of Everything</h3>
                <p>
                  All accounts, code, automations, and data belong entirely to you from day one. Zero
                  vendor lock-in.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. SIMPLE CONSULTATION CALLOUT */}
        <section className="section services-cta-section">
          <div className="container">
            <div className="services-cta-box">
              <span className="eyebrow eyebrow--no-counter" style={{ color: 'var(--gold)', marginBottom: 16, display: 'inline-block' }}>
                Let's Talk Business
              </span>
              <h2 style={{ marginBottom: 16 }}>Ready to see how this works for your business?</h2>
              <p style={{ marginBottom: 36, maxWidth: 620, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6 }}>
                Book a friendly, no-obligation 15-minute call. We'll listen to your workflow, tell
                you what's possible, and give you an honest quote.
              </p>
              <div className="services-cta-actions">
                <MagneticButton href="/#contact" variant="primary">
                  Book 15-Min Free Consultation →
                </MagneticButton>
                <MagneticButton href={`mailto:${CONTACT.email}`} variant="ghost">
                  Email us directly ({CONTACT.email})
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </ToastProvider>
  );
}
