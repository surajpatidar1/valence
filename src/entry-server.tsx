import { renderToString } from 'react-dom/server';
import App from './App';
import PartnerPage from './components/PartnerPage';
import ReviewsPage from './components/ReviewsPage';
import AdminPage from './components/AdminPage';
import ServicesPage from './components/ServicesPage';
import PricingPage from './components/PricingPage';
import PortfolioPage from './components/PortfolioPage';
import LegalPage from './components/LegalPage';

export function render(url = '/') {
  const isAdmin = url === '/admin' || url.startsWith('/admin/') || url === '/admin.html';
  if (isAdmin) {
    return renderToString(<AdminPage />);
  }
  const isPartner = url === '/partners' || url.startsWith('/partners/') || url === '/partners.html';
  if (isPartner) {
    return renderToString(<PartnerPage />);
  }
  const isReviews = url === '/reviews' || url.startsWith('/reviews/') || url === '/reviews.html';
  if (isReviews) {
    return renderToString(<ReviewsPage />);
  }
  const isServices = url === '/services' || url.startsWith('/services/') || url === '/services.html';
  if (isServices) {
    return renderToString(<ServicesPage />);
  }
  const isPricing = url === '/pricing' || url.startsWith('/pricing/') || url === '/pricing.html';
  if (isPricing) {
    return renderToString(<PricingPage />);
  }
  const isPortfolio = url === '/portfolio' || url.startsWith('/portfolio/') || url === '/portfolio.html';
  if (isPortfolio) {
    return renderToString(<PortfolioPage />);
  }
  const isPrivacy = url === '/privacy' || url.startsWith('/privacy/') || url === '/privacy.html';
  if (isPrivacy) {
    return renderToString(<LegalPage type="privacy" />);
  }
  const isTerms = url === '/terms' || url.startsWith('/terms/') || url === '/terms.html';
  if (isTerms) {
    return renderToString(<LegalPage type="terms" />);
  }
  return renderToString(<App />);
}
