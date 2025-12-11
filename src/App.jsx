import { useEffect, lazy, Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import GammaSection from './components/GammaSection';
import ActionStrip from './components/ActionStrip';
import { initScrollDepthTracking, pushEvent } from './utils/analytics';

const ValueSection = lazy(() => import('./components/ValueSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const FaqSection = lazy(() => import('./components/FaqSection'));
const Footer = lazy(() => import('./components/Footer'));

const App = () => {
  useEffect(() => {
    initScrollDepthTracking();

    const catalogLinks = Array.from(document.querySelectorAll("[data-evt='catalog']"));
    const whatsappLinks = Array.from(document.querySelectorAll("[data-evt='whatsapp']"));
    const faqDetails = Array.from(document.querySelectorAll('.faq details'));

    const handleCatalog = event => {
      const target = event.currentTarget;
      pushEvent('click_outbound_catalog', { position: target.dataset.position || 'unknown' });
    };

    const handleWhatsapp = () => pushEvent('whatsapp_click');

    const handleFaqToggle = event => {
      const target = event.currentTarget;
      if (target.open) {
        const summary = target.querySelector('summary');
        pushEvent('faq_open', { question: summary?.textContent?.trim() });
      }
    };

    catalogLinks.forEach(link => link.addEventListener('click', handleCatalog));
    whatsappLinks.forEach(link => link.addEventListener('click', handleWhatsapp));
    faqDetails.forEach(item => item.addEventListener('toggle', handleFaqToggle));

    return () => {
      catalogLinks.forEach(link => link.removeEventListener('click', handleCatalog));
      whatsappLinks.forEach(link => link.removeEventListener('click', handleWhatsapp));
      faqDetails.forEach(item => item.removeEventListener('toggle', handleFaqToggle));
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Salta al contenuto principale
      </a>
      <Header />
      <main id="main-content" role="main">
        <Hero />
        <GammaSection />
        <ActionStrip />
        <Suspense fallback={<div style={{ minHeight: '400px' }} />}>
          <ValueSection />
          <ContactSection />
          <FaqSection />
        </Suspense>
      </main>
      <Suspense fallback={<div />}>
        <Footer />
      </Suspense>
      <noscript
        dangerouslySetInnerHTML={{
          __html: '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX" height="0" width="0" style="display:none;visibility:hidden"></iframe>'
        }}
      />
    </>
  );
};

export default App;
