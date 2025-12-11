import { useRef, useState, lazy, Suspense } from 'react';
import { pushEvent } from '../utils/analytics';

const Prism = lazy(() => import('./Prism'));

const ContactSection = () => {
  const formRef = useRef(null);
  const [statusVisible, setStatusVisible] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async event => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    setStatusVisible(false);
    setErrorVisible(false);

    if (!form.reportValidity()) {
      return;
    }

    const honeypot = form.elements.website;
    if (honeypot && honeypot.value) {
      return;
    }

    try {
      setIsSubmitting(true);
      await new Promise(resolve => setTimeout(resolve, 300));
      setStatusVisible(true);
      pushEvent('contact_submit');
      form.reset();
    } catch (error) {
      console.error(error);
      setErrorVisible(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section aria-labelledby="contact-title" className="relative overflow-hidden">
      <div className="absolute inset-0 z-0" style={{ width: '100%', height: '100%', filter: 'hue-rotate(-90deg) saturate(1.3)' }}>
        <Suspense fallback={<div style={{ width: '100%', height: '100%', background: 'transparent' }} />}>
          <Prism
            animationType="hover"
            timeScale={1.9}
            height={4.9}
            baseWidth={3.5}
            scale={2}
            hueShift={3.06}
            colorFrequency={4}
            noise={0}
            glow={0.6}
            suspendWhenOffscreen={true}
          />
        </Suspense>
      </div>
      <div className="container contact relative z-10">
        <div>
          <h2 id="contact-title">Serve un consiglio prima di aprire il catalogo?</h2>
          <p>Scrivici: ti aiutiamo a individuare la soluzione più adatta e a orientarti tra i modelli.</p>
          <div className="cta-list" role="group" aria-label="Contatti rapidi">
            <a
              className="btn btn-secondary"
              data-evt="whatsapp"
              href="https://wa.me/39XXXXXXXXXX"
              target="_blank"
              rel="noopener"
              aria-label="WhatsApp (si apre in nuova scheda)"
            >
              💬 WhatsApp
            </a>
            <a className="btn btn-secondary" href="tel:+390000000000">
              📞 Chiama
            </a>
            <a className="btn btn-secondary" href="mailto:info@orangelift.it">
              ✉️ Scrivi
            </a>
          </div>
        </div>

        <form
          ref={formRef}
          className="contact-form"
          id="contactForm"
          method="post"
          action="#"
          noValidate
          aria-describedby="formStatus"
          onSubmit={handleSubmit}
        >
          <div className="x-row">
            <div className="field">
              <label htmlFor="name">
                Nome <span aria-hidden="true">*</span>
              </label>
              <input id="name" name="name" autoComplete="name" required aria-required="true" />
            </div>
            <div className="field">
              <label htmlFor="email">
                Email <span aria-hidden="true">*</span>
              </label>
              <input id="email" name="email" type="email" autoComplete="email" required aria-required="true" />
            </div>
          </div>
          <div className="x-row">
            <div className="field">
              <label htmlFor="company">Azienda</label>
              <input id="company" name="company" autoComplete="organization" />
            </div>
            <div className="field">
              <label htmlFor="phone">Telefono</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="message">
              Messaggio <span aria-hidden="true">*</span>
            </label>
            <textarea id="message" name="message" rows={4} required aria-required="true" />
          </div>
          <div className="field" style={{ position: 'absolute', left: '-5000px', opacity: 0 }} aria-hidden="true">
            <label htmlFor="website">Sito web</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="field consent">
            <input id="privacy" name="privacy" type="checkbox" required aria-required="true" />
            <label htmlFor="privacy">
              Ho letto e accetto la{' '}
              <a href="/privacy" target="_blank" rel="noopener">
                Privacy Policy
              </a>{' '}
              <span aria-hidden="true">*</span>
            </label>
          </div>
          <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Invio in corso...' : 'Invia richiesta'}
          </button>
          <div
            id="formStatus"
            className="success"
            role="status"
            aria-live="polite"
            style={{ display: statusVisible ? 'block' : 'none' }}
          >
            Grazie! Ti contatteremo al più presto.
          </div>
          <div className="error" id="formError" role="alert" style={{ display: errorVisible ? 'block' : 'none' }}>
            Si è verificato un errore. Riprova più tardi.
          </div>
          <small>Compila il modulo, ti richiamiamo noi.</small>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
