import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import BackToTop from './BackToTop';
import Reveal from './Reveal';
import MagneticButton from './MagneticButton';
import { ToastProvider } from './Toast';
import { API_BASE } from '../config';

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  client?: string | null;
  year?: string | null;
  summary: string;
  solution?: string | null;
  metric?: string | null;
  tags: string[];
  image?: string | null;
  url?: string | null;
  isFeatured: boolean;
  status: 'Published' | 'Draft' | 'Archived';
  order: number;
  createdAt: string;
}

const CATEGORIES = ['All', 'Web', 'Automation', 'AI', 'Mobile App'];

export default function PortfolioPage() {
  const [projects, setProjects] = useState<PortfolioItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    fetch(`${API_BASE}/portfolio/published`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.portfolios)) {
          setProjects(data.portfolios);
        }
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter(
      (p) =>
        p.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        selectedCategory.toLowerCase().includes(p.category.toLowerCase())
    );
  }, [projects, selectedCategory]);

  return (
    <ToastProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header isPortfolio />
      <main id="main" className="portfolio-page">
        {/* HERO SECTION */}
        <section className="section portfolio-page-hero">
          <div className="container">
            <div className="portfolio-page-hero__content">
              <Reveal as="p" className="eyebrow eyebrow--no-counter">
                Case Studies &amp; Systems
              </Reveal>
              <Reveal as="h1" className="section__title" delay={0.05}>
                Proven results,
                <br />
                engineered to endure.
              </Reveal>
              <Reveal as="p" className="section__lead" delay={0.1}>
                An in-depth, transparent archive of custom web platforms, circadian e-commerce
                storefronts, AI intelligence assistants, and enterprise automations engineered by
                Valance Collectives.
              </Reveal>

              {/* FILTER BAR */}
              <Reveal className="portfolio-filter-bar" delay={0.15}>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`portfolio-filter-btn${selectedCategory === cat ? ' is-active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                    {cat === 'All' && projects.length > 0 && ` (${projects.length})`}
                  </button>
                ))}
              </Reveal>
            </div>
          </div>
        </section>

        {/* DETAILED PORTFOLIO SHOWCASES */}
        <section className="section portfolio-showcases-section" aria-label="Detailed Case Studies">
          <div className="container">
            {filteredProjects.length > 0 ? (
              <div className="detailed-case-list">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((p, index) => {
                    const imgSrc = p.image
                      ? p.image.startsWith('http://') ||
                        p.image.startsWith('https://') ||
                        p.image.startsWith('/')
                        ? p.image
                        : `${API_BASE}/storage/${p.image}`
                      : null;

                    return (
                      <motion.article
                        key={p.id}
                        className="detailed-case-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      >
                        {/* 1. Case Study Top Banner */}
                        <div className="detailed-case-card__header">
                          <div className="detailed-case-card__meta-left">
                            <span className="detailed-case-card__number">
                              Case #{String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="detailed-case-card__status-live">
                              <span className="status-dot" /> Live in Production
                            </span>
                            <span className="detailed-case-card__cat-badge">{p.category}</span>
                            {p.isFeatured && (
                              <span className="detailed-case-card__featured-badge">Featured</span>
                            )}
                          </div>

                          {p.url && (
                            <a
                              href={p.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="detailed-case-card__live-link"
                            >
                              <span>Launch live site</span>
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <line x1="7" y1="17" x2="17" y2="7" />
                                <polyline points="7 7 17 7 17 17" />
                              </svg>
                            </a>
                          )}
                        </div>

                        {/* Title & Client Bar */}
                        <div className="detailed-case-card__title-row">
                          <h2 className="detailed-case-card__title">{p.title}</h2>
                          {p.client && (
                            <span className="detailed-case-card__client-info">
                              Client: {p.client} {p.year ? `• Year ${p.year}` : ''}
                            </span>
                          )}
                        </div>

                        {/* 2. Visual Browser Frame Stage */}
                        {imgSrc ? (
                          <div className="detailed-case-card__browser">
                            <div className="detailed-case-card__browser-bar">
                              <div className="browser-dots">
                                <span />
                                <span />
                                <span />
                              </div>
                              <div className="browser-url-pill">
                                <svg
                                  width="11"
                                  height="11"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                <span>{p.url ? p.url.replace(/^https?:\/\//, '') : 'valancecollectives.com'}</span>
                              </div>
                            </div>
                            <div className="detailed-case-card__screen">
                              <img
                                src={imgSrc}
                                alt={`${p.title} full project screenshot`}
                                loading="lazy"
                                className="detailed-case-card__img"
                              />
                            </div>
                          </div>
                        ) : null}

                        {/* 3. Deep-Dive Editorial Breakdown Grid */}
                        <div className="detailed-case-card__breakdown-grid">
                          {/* Col 1: The Problem */}
                          <div className="breakdown-col breakdown-col--problem">
                            <div className="breakdown-col__header">
                              <span className="breakdown-col__icon">01</span>
                              <h3 className="breakdown-col__heading">The Challenge</h3>
                            </div>
                            <p className="breakdown-col__text">{p.summary}</p>
                          </div>

                          {/* Col 2: The Solution */}
                          {p.solution && (
                            <div className="breakdown-col breakdown-col--solution">
                              <div className="breakdown-col__header">
                                <span className="breakdown-col__icon breakdown-col__icon--green">
                                  02
                                </span>
                                <h3 className="breakdown-col__heading">Engineered Solution</h3>
                              </div>
                              <p className="breakdown-col__text">{p.solution}</p>
                            </div>
                          )}

                          {/* Col 3: Results & Tech Stack */}
                          <div className="breakdown-col breakdown-col--impact">
                            <div className="breakdown-col__header">
                              <span className="breakdown-col__icon breakdown-col__icon--gold">
                                03
                              </span>
                              <h3 className="breakdown-col__heading">Outcome &amp; Stack</h3>
                            </div>

                            {p.metric && (
                              <div className="detailed-metric-card">
                                <span className="detailed-metric-card__label">
                                  Commercial Metric
                                </span>
                                <strong className="detailed-metric-card__val">{p.metric}</strong>
                              </div>
                            )}

                            {p.tags && p.tags.length > 0 && (
                              <div className="detailed-tags-box">
                                <span className="detailed-tags-box__label">Technologies Used:</span>
                                <ul className="detailed-tags-list">
                                  {p.tags.map((t) => (
                                    <li key={t}>{t}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {p.url && (
                              <div className="detailed-cta-wrap">
                                <a
                                  href={p.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn btn--primary detailed-action-btn"
                                >
                                  Explore Live System ↗
                                </a>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </div>
            ) : loaded ? (
              <div className="portfolio-empty-state">
                <p className="portfolio-empty-state__title">
                  No case studies currently in this category.
                </p>
                <p className="portfolio-empty-state__lead">
                  Select &quot;All&quot; above to view all published case studies or explore our full
                  services.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className="btn btn--primary"
                >
                  View all case studies
                </button>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '60px 20px', color: '#716c60' }}>
                <p>Loading case studies...</p>
              </div>
            )}
          </div>
        </section>

        {/* 4. BUSINESS CONSULTATION CTA BOX */}
        <section className="services-cta-section">
          <div className="container">
            <div className="services-cta-box">
              <span className="eyebrow eyebrow--no-counter">Start Your Architecture</span>
              <h2>Have a high-stakes digital platform or workflow to build?</h2>
              <p>
                Book a direct, friendly 15-minute engineering call. We will review your requirements,
                outline realistic technical timelines, and provide an honest estimate.
              </p>
              <div className="services-cta-actions">
                <MagneticButton href="/#contact" variant="primary">
                  Book 15-Min Free Consultation →
                </MagneticButton>
                <MagneticButton
                  href="mailto:valancecollectives@gmail.com"
                  variant="ghost"
                >
                  Email us directly (valancecollectives@gmail.com)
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
