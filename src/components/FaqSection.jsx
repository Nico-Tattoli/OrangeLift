const FaqSection = () => (
  <section className="faq" aria-labelledby="faq-title">
    <div className="container">
      <h2 id="faq-title">FAQ</h2>
      <details>
        <summary>Qual è la differenza tra transpallet manuale ed elettrico?</summary>
        <p>
          L’elettrico riduce lo sforzo dell’operatore e migliora la manovrabilità; il manuale è la soluzione
          essenziale e robusta.
        </p>
      </details>
      <details>
        <summary>Come scelgo la portata e le forche?</summary>
        <p>
          Considera peso del carico, tipologia di pallet e corsie: le schede in catalogo indicano portate e misure
          disponibili.
        </p>
      </details>
      <details>
        <summary>Che autonomia hanno i modelli elettrici?</summary>
        <p>In base al modello e alla batteria (anche Li-ion ove previsto); vedi specifiche in catalogo.</p>
      </details>
      <details>
        <summary>Sono disponibili versioni speciali (inox, pesatore, ribassato)?</summary>
        <p>Sì, sono previste varianti dedicate. Consulta la sezione “Varianti speciali” del catalogo.</p>
      </details>
      <details>
        <summary>Avete anche soluzioni per picking e lavapavimenti?</summary>
        <p>Sì, la gamma include piattaforme mobile picking e lavapavimenti uomo a terra / a bordo.</p>
      </details>
    </div>
  </section>
);

export default FaqSection;

