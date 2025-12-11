import SpotlightCard from "./SpotlightCard";
import { CompleteIcon, VariantsIcon, TechnicalIcon, EfficiencyIcon, ReferenceIcon } from './ValueIcons';

const ValueSection = () => {
  return (
    <section className="value-section" aria-labelledby="value-title">
      <div className="container">
        <h2 id="value-title" className="value-heading">Perché scegliere OrangeLift</h2>

        <div className="value-grid">
          <SpotlightCard className="value-card">
            <div className="value-card-content">
              <div className="value-icon-wrapper">
                <CompleteIcon />
              </div>
              <div className="value-card-body">
                <h3>Gamma<br/>Completa</h3>
                <div className="value-divider"></div>
                <p>Dalla movimentazione ai lavapavimenti.<br/><span className="value-highlight">8+ famiglie</span> di prodotto</p>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard className="value-card">
            <div className="value-card-content">
              <div className="value-icon-wrapper">
                <VariantsIcon />
              </div>
              <div className="value-card-body">
                <h3>Varianti<br/>Specializzate</h3>
                <div className="value-divider"></div>
                <p>Pesatore, ortofrutta, inox, zincato.<br/><span className="value-highlight">Soluzioni su misura</span></p>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard className="value-card">
            <div className="value-card-content">
              <div className="value-icon-wrapper">
                <TechnicalIcon />
              </div>
              <div className="value-card-body">
                <h3>Dati<br/>Tecnici</h3>
                <div className="value-divider"></div>
                <p>Tabelle dettagliate con portate, altezze.<br/><span className="value-highlight">Specifiche complete</span></p>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard className="value-card">
            <div className="value-card-content">
              <div className="value-icon-wrapper">
                <EfficiencyIcon />
              </div>
              <div className="value-card-body">
                <h3>Elettrico<br/>Efficiente</h3>
                <div className="value-divider"></div>
                <p>Trazione e sollevamento elettrico.<br/><span className="value-highlight">Massima produttività</span></p>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard className="value-card">
            <div className="value-card-content">
              <div className="value-icon-wrapper">
                <ReferenceIcon />
              </div>
              <div className="value-card-body">
                <h3>Supporto<br/>Italia</h3>
                <div className="value-divider"></div>
                <p>Sede e contatti italiani Forkup.<br/><span className="value-highlight">Rapporto diretto</span></p>
              </div>
            </div>
          </SpotlightCard>
        </div>

        <div className="value-cta">
          <a
            className="btn btn-primary"
            data-evt="catalog"
            data-position="value"
            href="[CATALOGO_OL_BASE]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=value"
            target="_blank"
            rel="noopener"
          >
            Scopri il catalogo completo
          </a>
        </div>
      </div>
    </section>
  );
};

export default ValueSection;

