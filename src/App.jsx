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

    const handleCatalog = event => {
      const target = event.currentTarget;
      pushEvent('click_outbound_catalog', { position: target.dataset.position || 'unknown' });
    };

    const handleWhatsapp = () => pushEvent('whatsapp_click');

    const handleFaqClick = event => {
      const trigger = event.currentTarget;
      // Check if accordion is opening (data-state will be 'closed' before opening)
      if (trigger.getAttribute('data-state') === 'closed') {
        const question = trigger.textContent?.trim();
        pushEvent('faq_open', { question });
      }
    };

    // Setup FAQ tracking after FaqSection is loaded (lazy loaded)
    const setupFaqTracking = () => {
      const faqTriggers = Array.from(document.querySelectorAll('.faq-question'));
      faqTriggers.forEach(trigger => trigger.addEventListener('click', handleFaqClick));
      return faqTriggers;
    };

    // Give time for lazy-loaded components to render
    const faqTimeout = setTimeout(() => {
      setupFaqTracking();
    }, 100);

    catalogLinks.forEach(link => link.addEventListener('click', handleCatalog));
    whatsappLinks.forEach(link => link.addEventListener('click', handleWhatsapp));

    return () => {
      clearTimeout(faqTimeout);
      catalogLinks.forEach(link => link.removeEventListener('click', handleCatalog));
      whatsappLinks.forEach(link => link.removeEventListener('click', handleWhatsapp));
      const faqTriggers = Array.from(document.querySelectorAll('.faq-question'));
      faqTriggers.forEach(trigger => trigger.removeEventListener('click', handleFaqClick));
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
