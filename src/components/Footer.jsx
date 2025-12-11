import logoForkupIcon from '../assets/logo-forkup-icona.png';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="foot" role="contentinfo">
      <div className="container foot-top">
        <div className="foot-grid">
          <div>
            <p>
              <strong>OrangeLift</strong>
              <br />
              Soluzioni per la movimentazione e la pulizia industriale.
            </p>
            <p>
              <a
                className="btn btn-primary"
                data-evt="catalog"
                data-position="footer"
                href="[CATALOGO_OL_BASE]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=footer"
                target="_blank"
                rel="noopener"
              >
                Vai al catalogo OrangeLift
              </a>
            </p>
          </div>
          <div>
            <h3>Legali</h3>
            <ul>
              <li>
                <a href="/privacy">Privacy</a>
              </li>
              <li>
                <a href="/cookie">Cookie</a>
              </li>
              <li>
                <a href="/termini">Termini</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Contatti &amp; social</h3>
            <ul>
              <li>
                <a href="mailto:info@orangelift.it">info@orangelift.it</a>
              </li>
              <li>
                <a href="tel:+390000000000">+39 000 000 0000</a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/orangelift" target="_blank" rel="noopener">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container foot-bottom">
        <div className="foot-bottom-left">
          <span>© {year} OrangeLift</span>
          <span className="footer-brand-forkup">
            <span>Un marchio</span>
            <img src={logoForkupIcon} alt="Forkup" className="footer-forkup-icon" />
          </span>
        </div>
        <span>I marchi citati appartengono ai rispettivi proprietari. L'uso è a scopo descrittivo.</span>
      </div>
    </footer>
  );
};

export default Footer;

