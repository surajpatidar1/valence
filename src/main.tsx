import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import PartnerPage from './components/PartnerPage.tsx';
import ReviewsPage from './components/ReviewsPage.tsx';
import AdminPage from './components/AdminPage.tsx';
import ServicesPage from './components/ServicesPage.tsx';
import PricingPage from './components/PricingPage.tsx';
import PortfolioPage from './components/PortfolioPage.tsx';
import LegalPage from './components/LegalPage.tsx';
import './styles.css';

const path = typeof window !== 'undefined' ? window.location.pathname : '/';
const isAdmin = path === '/admin' || path.startsWith('/admin/') || path === '/admin.html';
const isPartner = path === '/partners' || path.startsWith('/partners/') || path === '/partners.html';
const isReviews = path === '/reviews' || path.startsWith('/reviews/') || path === '/reviews.html';
const isServices = path === '/services' || path.startsWith('/services/') || path === '/services.html';
const isPricing = path === '/pricing' || path.startsWith('/pricing/') || path === '/pricing.html';
const isPortfolio = path === '/portfolio' || path.startsWith('/portfolio/') || path === '/portfolio.html';
const isPrivacy = path === '/privacy' || path.startsWith('/privacy/') || path === '/privacy.html';
const isTerms = path === '/terms' || path.startsWith('/terms/') || path === '/terms.html';

const RootComponent = isAdmin
  ? AdminPage
  : isPartner
    ? PartnerPage
    : isReviews
      ? ReviewsPage
      : isServices
        ? ServicesPage
        : isPricing
          ? PricingPage
          : isPortfolio
            ? PortfolioPage
            : isPrivacy
              ? () => <LegalPage type="privacy" />
              : isTerms
                ? () => <LegalPage type="terms" />
                : App;

const rootEl = document.getElementById('root')!;
if (rootEl.hasChildNodes()) {
  ReactDOM.hydrateRoot(
    rootEl,
    <React.StrictMode>
      <RootComponent />
    </React.StrictMode>,
  );
} else {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <RootComponent />
    </React.StrictMode>,
  );
}
