import { useState } from 'react';
import CardModal from './CardModal';
import ShapeBlur from './ShapeBlur';
import OptimizedVideo from './OptimizedVideo';

const GammaSection = () => {
  const [selectedCard, setSelectedCard] = useState(null);

  const cardsData = [
    {
      id: 'transpallet-manuali',
      title: 'Transpallet manuali',
      description: 'robusti, portata fino a 2.5 t, vari formati forche.',
      extendedDescription: 'I transpallet manuali OrangeLift sono progettati per la massima robustezza e affidabilità. Disponibili in diverse configurazioni di forche e portate fino a 2.5 tonnellate, rappresentano la soluzione ideale per la movimentazione quotidiana in magazzino, negozi e ambienti industriali. Costruiti con materiali di alta qualità e dotati di ruote resistenti per un utilizzo intensivo.',
      imageAlt: 'Transpallet manuali - immagine 3/4',
      imageFilename: 'ol_transpallet-manuali_34_v1.webp',
      catalogLink: '[LINK_CAT_TRANSPALLET_MANUALI]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_transpallet-manuali',
      dataPosition: 'modal_transpallet-manuali'
    },
    {
      id: 'transpallet-elettrici',
      title: 'Transpallet elettrici',
      description: 'manovrabilità e riduzione sforzo, opzioni batteria.',
      extendedDescription: 'I transpallet elettrici combinano potenza e precisione. Dotati di motori elettrici efficienti e batterie ad alta capacità (anche Li-ion), riducono drasticamente lo sforzo dell\'operatore e migliorano la produttività. Ideali per movimentazioni frequenti e percorsi lunghi, garantiscono manovrabilità eccellente anche in spazi ristretti.',
      imageAlt: 'Transpallet elettrici - immagine 3/4',
      imageFilename: 'ol_transpallet-elettrici_34_v1.webp',
      videoFilename: 'Transpallet elettrico.webm',
      catalogLink: '[LINK_CAT_TRANSPALLET_ELETTRICI]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_transpallet-elettrici',
      dataPosition: 'modal_transpallet-elettrici'
    },
    {
      id: 'stoccatori',
      title: 'Stoccatori elettrici',
      description: 'sollevamento fino a ~3.6 m (modello-dipendente).',
      extendedDescription: 'Gli stoccatori elettrici OrangeLift offrono soluzioni di sollevamento versatili per il magazzino verticale. Con altezze di sollevamento fino a 3.6 metri (variabili per modello), permettono lo stoccaggio ottimizzato sfruttando lo spazio in altezza. Dotati di sistemi di sicurezza avanzati e controlli intuitivi per operazioni efficienti e sicure.',
      imageAlt: 'Stoccatori elettrici - immagine 3/4',
      imageFilename: 'ol_stoccatori_34_v1.webp',
      catalogLink: '[LINK_CAT_STOCCATORI]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_stoccatori',
      dataPosition: 'modal_stoccatori'
    },
    {
      id: 'piattaforme-picking',
      title: 'Piattaforme mobile picking',
      description: 'picking in quota con controllo intuitivo.',
      extendedDescription: 'Le piattaforme mobile picking sono progettate per operazioni di prelievo in quota sicure ed efficienti. Con controlli intuitivi e piattaforme stabili, permettono agli operatori di accedere facilmente a scaffalature alte. Dotate di protezioni laterali, sistemi anti-caduta e comandi ergonomici per massimizzare produttività e sicurezza.',
      imageAlt: 'Piattaforme mobile picking - immagine 3/4',
      imageFilename: 'ol_piattaforme-picking_34_v1.webp',
      catalogLink: '[LINK_CAT_PIATTAFORME_PICKING]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_piattaforme-picking',
      dataPosition: 'modal_piattaforme-picking'
    },
    {
      id: 'piattaforme-sollevamento',
      title: 'Piattaforme di sollevamento',
      description: 'tavole a pantografo per manutenzione e linea.',
      extendedDescription: 'Le piattaforme di sollevamento a pantografo sono essenziali per operazioni di manutenzione e assemblaggio. Stabili e precise, permettono di posizionare materiali e componenti all\'altezza di lavoro ottimale, riducendo affaticamento e migliorando ergonomia. Disponibili in diverse portate e altezze di sollevamento.',
      imageAlt: 'Piattaforme di sollevamento - immagine 3/4',
      imageFilename: 'ol_piattaforme-sollevamento_34_v1.webp',
      videoFilename: 'Piattaforma aerea.webm',
      catalogLink: '[LINK_CAT_PIATTAFORME_SOLLEVAMENTO]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_piattaforme-sollevamento',
      dataPosition: 'modal_piattaforme-sollevamento'
    },
    {
      id: 'lavapavimenti',
      title: 'Lavapavimenti industriali',
      description: 'uomo a terra / a bordo per grandi superfici.',
      extendedDescription: 'I lavapavimenti industriali OrangeLift sono disponibili in versioni uomo a terra e uomo a bordo. Progettati per grandi superfici, garantiscono pulizia profonda ed efficiente con capacità operative fino a 3100 m²/h (modello dipendente). Dotati di serbatoi capaci, batterie ad alta autonomia e sistemi di aspirazione potenti.',
      imageAlt: 'Lavapavimenti - immagine 3/4',
      imageFilename: 'ol_lavapavimenti_34_v1.webp',
      catalogLink: '[LINK_CAT_LAVAPAVIMENTI]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_lavapavimenti',
      dataPosition: 'modal_lavapavimenti'
    },
    {
      id: 'forklift-jack',
      title: 'Forklift jack',
      description: 'cric dedicato per carrelli fino a 4 t.',
      extendedDescription: 'I forklift jack sono cric specializzati per il sollevamento e la manutenzione di carrelli elevatori fino a 4 tonnellate. Robusti e sicuri, permettono interventi di manutenzione programmata e straordinaria in totale sicurezza. Dotati di sistemi di bloccaggio affidabili e base stabile per operazioni sicure.',
      imageAlt: 'Forklift jack - immagine 3/4',
      imageFilename: 'ol_forklift-jack_34_v1.webp',
      catalogLink: '[LINK_CAT_FORKLIFT_JACK]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_forklift-jack',
      dataPosition: 'modal_forklift-jack'
    },
    {
      id: 'varianti-speciali',
      title: 'Varianti speciali',
      description: 'pesatore, ortofrutta, ribassato, zincato, inox, grande alzata.',
      extendedDescription: 'Le varianti speciali includono transpallet con bilancia integrata (pesatori), modelli per ortofrutta con protezioni specifiche, versioni ribassate per carichi particolari, finiture zincate o inox per ambienti corrosivi o alimentari, e modelli con alzata maggiorata. Ogni variante è progettata per rispondere a esigenze specifiche mantenendo la qualità OrangeLift.',
      imageAlt: 'Varianti speciali - immagine composita',
      imageFilename: 'ol_varianti-speciali_mix_v1.webp',
      catalogLink: '[LINK_CAT_VARIANTI]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_varianti-speciali',
      dataPosition: 'modal_varianti-speciali'
    }
  ];

  const handleCardClick = (card) => {
    setSelectedCard(card);
  };

  const handleCloseModal = () => {
    setSelectedCard(null);
  };

  return (
    <section id="gamma" aria-labelledby="gamma-title">
      <div className="container">
        <div className="section-head">
          <h2 id="gamma-title">Gamma in evidenza</h2>
          <p>Esplora le famiglie principali. Clicca su una card per scoprire i dettagli.</p>
        </div>
        <div className="grid cards">
          {cardsData.map((card) => (
            <article
              key={card.id}
              className="card"
              onClick={() => handleCardClick(card)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(card);
                }
              }}
              aria-label={`Apri dettagli ${card.title}`}
            >
              {/* ShapeBlur border effect */}
              <div className="card-shape-blur">
                <ShapeBlur
                  variation={0}
                  pixelRatioProp={window.devicePixelRatio || 1}
                  shapeSize={2.1}
                  roundness={0.3}
                  borderSize={0.01}
                  circleSize={1}
                  circleEdge={1}
                />
              </div>

              {card.videoFilename ? (
                <OptimizedVideo
                  className="media card-video"
                  src={`/${card.videoFilename}`}
                  ariaLabel={card.imageAlt}
                />
              ) : (
                <div
                  className="media ph-img"
                  role="img"
                  aria-label={card.imageAlt}
                  data-filename={card.imageFilename}
                />
              )}
              <div className="body">
                <h3>{card.title}</h3>
              </div>
            </article>
          ))}
        </div>
        <p className="note-text">
          Dati tecnici e disponibilità sono indicati nelle relative schede del catalogo Forkup.
        </p>
      </div>

      {selectedCard && (
        <CardModal card={selectedCard} onClose={handleCloseModal} />
      )}
    </section>
  );
};

export default GammaSection;
