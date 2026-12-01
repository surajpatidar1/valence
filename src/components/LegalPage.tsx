import Header from './Header';
import Footer from './Footer';
import BackToTop from './BackToTop';
import Reveal from './Reveal';
import { ToastProvider } from './Toast';
import { CONTACT } from '../data/contact';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export default function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Service';
  const lastUpdated = 'November 21, 2026';

  return (
    <ToastProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" className="legal-page">
        <section className="section legal-page-hero">
          <div className="container">
            <div className="section__head">
              <Reveal as="p" className="eyebrow eyebrow--no-counter">
                Legal &amp; Transparency
              </Reveal>
              <Reveal as="h1" className="section__title" delay={0.05}>
                {title}
              </Reveal>
              <Reveal as="p" className="section__lead" delay={0.1}>
                Last updated on {lastUpdated}. Clear, transparent guidelines for our clients, partners, and visitors.
              </Reveal>
            </div>

            <div className="legal-content-card">
              {isPrivacy ? (
                <>
                  <section className="legal-section">
                    <h2>1. Overview &amp; Commitment</h2>
                    <p>
                      Valance Collectives (&ldquo;Valance&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) operates{' '}
                      <a href="https://valancecollectives.com">valancecollectives.com</a>. We are committed to protecting your privacy
                      and handling client data with uncompromising integrity and security. This Privacy Policy outlines what information
                      we collect, how it is used, and the measures we take to safeguard your proprietary business information.
                    </p>
                  </section>

                  <section className="legal-section">
                    <h2>2. Information We Collect</h2>
                    <p>We only collect information directly provided by you during consultation requests, partner applications, or reviews:</p>
                    <ul>
                      <li><strong>Contact Information:</strong> Name, business email address, phone number, and company name when submitting an inquiry or booking an engineering call.</li>
                      <li><strong>Project Specifications:</strong> Technical requirements, project objectives, estimated timelines, and budget ranges shared during scope discovery.</li>
                      <li><strong>Partner Applications:</strong> Technical skills, experience, portfolio links, and contact details submitted by prospective developers through our developer network form.</li>
                      <li><strong>Client Feedback:</strong> Reviews, testimonials, company designations, and ratings submitted for public display on our reviews showcase.</li>
                    </ul>
                  </section>

                  <section className="legal-section">
                    <h2>3. How We Use Your Information</h2>
                    <p>We process information solely for legitimate commercial engineering purposes, including:</p>
                    <ul>
                      <li>Evaluating project feasibility, generating architectural proposals, and delivering software milestones.</li>
                      <li>Communicating project updates, scheduling consultation calls, and managing ongoing maintenance agreements.</li>
                      <li>Matching vetted developer specialists with project team requirements for staff augmentation.</li>
                      <li>Maintaining the security, performance, and legal compliance of our services and infrastructure.</li>
                    </ul>
                    <p>
                      <strong>We do not sell, rent, monetize, or trade your personal or business data to third-party advertisers or data brokers under any circumstances.</strong>
                    </p>
                  </section>

                  <section className="legal-section">
                    <h2>4. Client Intellectual Property &amp; AI Privacy</h2>
                    <p>
                      In our AI and automation engineering work, data confidentiality is strictly preserved:
                    </p>
                    <ul>
                      <li>All proprietary business logic, schemas, and proprietary code shared during discovery remain 100% confidential under mutual non-disclosure expectations.</li>
                      <li>When integrating Large Language Model (LLM) providers (such as OpenAI, Anthropic, or cloud model APIs), we configure business and enterprise API tiers where client inputs and outputs are never utilized to train public foundation models.</li>
                      <li>Where required, we design on-premise, self-hosted, or isolated vector database pipelines ensuring sensitive customer data never leaves client-controlled VPC boundaries.</li>
                    </ul>
                  </section>

                  <section className="legal-section">
                    <h2>5. Data Retention &amp; Your Rights</h2>
                    <p>
                      You retain full control over your personal information. You have the right to request access to the data we hold,
                      request corrections, or request full deletion of your contact records. To exercise these rights, please email us directly at{' '}
                      <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
                    </p>
                  </section>

                  <section className="legal-section">
                    <h2>6. Contact Us</h2>
                    <p>
                      If you have questions regarding this Privacy Policy or our engineering privacy safeguards, please reach out to us at{' '}
                      <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
                    </p>
                  </section>
                </>
              ) : (
                <>
                  <section className="legal-section">
                    <h2>1. Acceptance of Terms</h2>
                    <p>
                      By accessing or using <a href="https://valancecollectives.com">valancecollectives.com</a>, booking a consultation,
                      or engaging Valance Collectives for custom software engineering, web development, mobile applications, or AI automation
                      services, you agree to be bound by these Terms of Service.
                    </p>
                  </section>

                  <section className="legal-section">
                    <h2>2. Services &amp; Engagements</h2>
                    <p>
                      Valance provides bespoke digital engineering, including custom web development, native and cross-platform mobile apps,
                      AI and LLM integration, enterprise workflow automations, and dedicated engineering team augmentation. Specific deliverables,
                      timelines, milestone schedules, and compensation terms are governed by individual client proposals and Statements of Work (SOW).
                    </p>
                  </section>

                  <section className="legal-section">
                    <h2>3. Intellectual Property Ownership</h2>
                    <p>
                      We believe in clean, client-first ownership:
                    </p>
                    <ul>
                      <li>Upon full payment of agreed project invoices, clients retain <strong>100% complete, unencumbered ownership</strong> of all custom software, source code, database architectures, and UI designs engineered specifically for their project.</li>
                      <li>Pre-existing open-source frameworks (e.g. React, Node.js, Vite) and general-purpose utility libraries remain subject to their respective open-source licenses (e.g. MIT, Apache 2.0).</li>
                    </ul>
                  </section>

                  <section className="legal-section">
                    <h2>4. Client Responsibilities</h2>
                    <p>
                      Successful technical delivery relies on timely collaboration. Clients agree to provide reasonable access to necessary
                      credentials, API keys, brand assets, and feedback during sprint review cycles to ensure milestones proceed on schedule.
                    </p>
                  </section>

                  <section className="legal-section">
                    <h2>5. Limitation of Liability</h2>
                    <p>
                      While Valance engineers production-grade software following industry best practices for security and performance, software
                      is deployed in dynamic environments. To the maximum extent permitted by applicable law, Valance shall not be liable for
                      indirect, incidental, or consequential damages resulting from third-party cloud outages, third-party API deprecations, or
                      unauthorized external breaches outside our direct infrastructure management.
                    </p>
                  </section>

                  <section className="legal-section">
                    <h2>6. Governing Contact</h2>
                    <p>
                      For contractual questions, inquiries, or legal communications, contact our team at{' '}
                      <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
                    </p>
                  </section>
                </>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </ToastProvider>
  );
}
