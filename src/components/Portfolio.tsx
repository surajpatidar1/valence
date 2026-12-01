import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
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

function CardMockup({
  type,
  image,
  title,
  url,
}: {
  type: string;
  image?: string | null;
  title?: string;
  url?: string | null;
}) {
  if (image) {
    const src =
      image.startsWith('http://') || image.startsWith('https://') || image.startsWith('/')
        ? image
        : `${API_BASE}/storage/${image}`;

    const content = (
      <>
        <img
          src={src}
          alt={title ? `${title} project screenshot` : 'Valance case study project screenshot'}
          loading="lazy"
          className="case-card__img"
        />
        <div className="case-card__media-overlay" aria-hidden="true">
          <span className="case-card__overlay-btn">
            Explore Project
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </span>
        </div>
      </>
    );

    if (url) {
      return (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="case-card__img-link"
          tabIndex={-1}
          aria-hidden="true"
        >
          {content}
        </a>
      );
    }

    return <div className="case-card__img-link">{content}</div>;
  }

  if (type === 'Automation') {
    return (
      <div className="proof-mock" aria-hidden="true">
        <div className="proof-mock__nodes">
          <div className="proof-mock__node proof-mock__node--active">
            <span>Webhook</span>
          </div>
          <div className="proof-mock__connector" />
          <div className="proof-mock__node proof-mock__node--active">
            <span>Transform</span>
          </div>
          <div className="proof-mock__connector" />
          <div className="proof-mock__node">
            <span>Sync ERP</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mock" aria-hidden="true">
      <div className="mock__browser">
        <div className="mock__bar"><i /><i /><i /></div>
        <div className="mock__page">
          <span className="mock__line mock__line--lg" />
          <span className="mock__line" />
          <div className="mock__cols"><span /><span /><span /></div>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [projects, setProjects] = useState<PortfolioItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/portfolio/published`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.portfolios)) {
          setProjects(data.portfolios);
        }
      })
      .catch(() => { })
      .finally(() => setLoaded(true));
  }, []);

  const hasProjects = projects.length > 0;

  return (
    <section className="section work" id="work" aria-label="Portfolio & Case Studies">
      <div className="container">
        <div className="section__head">
          <Reveal as="p" className="eyebrow eyebrow--no-counter">Work</Reveal>
          <Reveal as="h2" className="section__title" delay={0.05}>
            Proven results, built to last.
          </Reveal>
          <Reveal as="p" className="section__lead" delay={0.1}>
            A sample of systems and software we engineer to eliminate repetitive manual work and drive measurable commercial outcomes.
          </Reveal>
        </div>

        {hasProjects ? (
          <div className="case-grid">
            {projects.map((p, i) => (
              <motion.article
                key={p.id}
                className="case-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* 1. Large 16:10 Project Preview Image (65–70% of Card) */}
                <div className="case-card__media">
                  <CardMockup
                    type={p.category}
                    image={p.image}
                    title={p.title}
                    url={p.url}
                  />
                  {p.isFeatured && <span className="case-card__badge">Featured</span>}
                </div>

                {/* 2. Clean Editorial Information Layout Below */}
                <div className="case-card__body">
                  {/* Top Row: Project Name + Category Label */}
                  <div className="case-card__header">
                    <h3 className="case-card__title">
                      {p.url ? (
                        <a href={p.url} target="_blank" rel="noopener noreferrer">
                          {p.title}
                        </a>
                      ) : (
                        p.title
                      )}
                    </h3>
                    <span className="case-card__cat">{p.category}</span>
                  </div>

                  {/* Client Name & Year / Location */}
                  {p.client && (
                    <span className="case-card__client">
                      {p.client} {p.year ? `— ${p.year}` : ''}
                    </span>
                  )}

                  {/* Concise 2-Line Project Description */}
                  <p className="case-card__description">{p.summary}</p>

                  {/* Technology Stack Tags + Minimal Explore CTA */}
                  <div className="case-card__footer">
                    {p.tags && p.tags.length > 0 ? (
                      <ul className="case-card__tags">
                        {p.tags.slice(0, 3).map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                        {p.tags.length > 3 && (
                          <li className="case-card__tags-more">+{p.tags.length - 3}</li>
                        )}
                      </ul>
                    ) : (
                      <span className="case-card__tag-fallback">{p.category} Architecture</span>
                    )}

                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-card__cta"
                      >
                        <span>Explore Project</span>
                        <svg
                          className="case-card__cta-arrow"
                          width="12"
                          height="12"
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
                </div>
              </motion.article>
            ))}
          </div>
        ) : loaded ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', background: '#f7f2ea', borderRadius: 12, border: '1px solid #e5d6bf', marginTop: 20 }}>
            <p style={{ margin: 0, fontSize: 16, color: '#102b23', fontWeight: 600 }}>
              Recent case studies are currently being curated.
            </p>
            <p style={{ margin: '8px 0 20px', fontSize: 13, color: '#716c60' }}>
              Publish projects directly from the Admin Panel to display them live in this section.
            </p>
            <a href="/#contact" className="btn btn--primary" style={{ display: 'inline-flex', padding: '10px 24px', fontSize: 13, textDecoration: 'none' }}>
              Start a project with Valance →
            </a>
          </div>
        ) : null}

        {hasProjects && (
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <a
              href="/portfolio"
              className="btn btn--ghost"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 28px',
                fontSize: '0.9rem',
                textDecoration: 'none',
              }}
            >
              View all case studies in full detail →
            </a>
          </div>
        )}

        {hasProjects && (
          <Reveal className="work__coming-soon" delay={0.2}>
            <p>More case studies added regularly via the Admin Panel.</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
