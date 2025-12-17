import { useState } from 'react';
import CardModal from './CardModal';
import ShapeBlur from './ShapeBlur';
import ImageCarousel from './ImageCarousel';

const GammaSection = () => {
  const [selectedCard, setSelectedCard] = useState(null);

  const cardsData = [
    {
      id: 'transpallet-manuali',
      title: 'Transpallet manuali',
      subtitle: 'Robusti, portata fino a 2.5 t, vari formati forche',
      description: 'robusti, portata fino a 2.5 t, vari formati forche.',
      extendedDescription: 'Il transpallet manuale è la soluzione ottimale per chi cerca un alleato robusto, efficiente e affidabile nella movimentazione di merci pesanti. Il sistema a monorullo o doppio rullo in poliuretano, unito alle ruote in gomma elastica, offre scorrevolezza e controllo anche su pavimentazioni meno uniformi. I rullini d\'invito facilitano l\'ingresso delle forche nei pallet, rendendo le operazioni rapide e meno faticose.',
      imageAlt: 'Transpallet manuali',
      images: ['TRANSPALLET MANUALE STANDARD.png'],
      specifications: [
        { label: 'Portata massima', value: '2500 kg' },
        { label: 'Dimensioni forche', value: '1150 × 540 mm' },
        { label: 'Rulli', value: 'Poliuretano mono/doppio' },
        { label: 'Ruote', value: 'Gomma elastica' },
        { label: 'Colore', value: 'Arancione alta visibilità' },
      ],
      benefits: [
        'Ideale per il trasporto sicuro di carichi pesanti',
        'Compatibile con gli standard pallet più diffusi',
        'Guida fluida con attrito ridotto su superfici irregolari',
        'Maggiore stabilità e riduzione del rumore',
        'Manutenzione semplificata con ingrassatori accessibili',
        'Alta visibilità per sicurezza in ambienti dinamici',
      ],
      catalogLink: '[LINK_CAT_TRANSPALLET_MANUALI]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_transpallet-manuali',
      dataPosition: 'modal_transpallet-manuali'
    },
    {
      id: 'transpallet-elettrici',
      title: 'Transpallet elettrici',
      subtitle: 'Manovrabilità e riduzione sforzo, opzioni batteria',
      description: 'manovrabilità e riduzione sforzo, opzioni batteria.',
      extendedDescription: 'Transpallet elettrico progettato per garantire prestazioni elevate anche nelle condizioni di lavoro più intense. Con portata massima di 1500 kg e forche compatibili con la maggior parte dei pallet standard, questo transpallet rappresenta una scelta imprescindibile per magazzini, aziende logistiche e ambienti industriali dove efficienza e sicurezza sono fondamentali. Dotato di motori elettrici efficienti e batterie ad alta capacità, riduce drasticamente lo sforzo dell\'operatore e migliora la produttività.',
      imageAlt: 'Transpallet elettrici',
      images: ['transpallet elettrico.png', 'TRANSPALLET ELETTRICO 2.png'],
      videoFilename: 'Transpallet elettrico.webm',
      specifications: [
        { label: 'Portata massima', value: '1500 kg' },
        { label: 'Dimensioni forche', value: '1150 × 540 mm' },
        { label: 'Sistema scorrimento', value: 'Mono/doppio rullo poliuretano' },
        { label: 'Ruote', value: 'Gomma elastica' },
        { label: 'Colore', value: 'Arancione alta visibilità' },
      ],
      benefits: [
        'Movimentazione sicura senza sforzo eccessivo',
        'Compatibile con la maggior parte dei pallet standard',
        'Manovrabilità fluida anche su superfici irregolari',
        'Maggiore aderenza e stabilità',
        'Riduzione del rumore durante l\'uso',
        'Ottimizzazione dei tempi operativi con rullino d\'invito',
      ],
      catalogLink: '[LINK_CAT_TRANSPALLET_ELETTRICI]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_transpallet-elettrici',
      dataPosition: 'modal_transpallet-elettrici'
    },
    {
      id: 'stoccatori',
      title: 'Stoccatori elettrici',
      subtitle: 'Sollevamento fino a ~3.6 m (modello-dipendente)',
      description: 'sollevamento fino a ~3.6 m (modello-dipendente).',
      extendedDescription: 'Stoccatore elettrico con batteria al litio, progettato per movimentare carichi fino a 1200 kg in ambienti interni. Grazie al montante singolo o doppio, è disponibile in 5 diverse configurazioni per rispondere a esigenze di sollevamento variabili. È la soluzione perfetta per magazzini, corsie strette e operazioni su più livelli. Le dimensioni compatte e il raggio di sterzata di 1350 mm garantiscono manovrabilità anche in spazi ridotti.',
      imageAlt: 'Stoccatori elettrici',
      images: ['STOCCATORE.png', 'STOCCATORE SOLLEVAMENTO INIZIALE.png'],
      specifications: [
        { label: 'Portata', value: '1200 kg' },
        { label: 'Centro carico', value: '600 mm' },
        { label: 'Dimensioni forche', value: '60/180/1150 mm' },
        { label: 'Ruote', value: 'Poliuretano Ø210×75 mm' },
        { label: 'Batteria', value: 'Litio 24V / 60Ah' },
        { label: 'Velocità sollevamento', value: '0.11 / 0.14 m/s' },
      ],
      benefits: [
        'Batteria al litio per alta autonomia e ricarica rapida',
        'Dimensioni compatte per magazzini con corsie strette',
        'Disponibile in 5 configurazioni di montante',
        'Manovrabilità eccellente con raggio sterzata ridotto',
        'Sistema uomo a terra sicuro ed ergonomico',
        'Livello sonoro ridotto (<70 dB)',
      ],
      catalogLink: '[LINK_CAT_STOCCATORI]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_stoccatori',
      dataPosition: 'modal_stoccatori'
    },
    {
      id: 'piattaforme-picking',
      title: 'Piattaforme mobile picking',
      subtitle: 'Picking in quota con controllo intuitivo',
      description: 'picking in quota con controllo intuitivo.',
      extendedDescription: 'Le piattaforme mobile picking OrangeLift sono progettate per operazioni di prelievo in quota sicure ed efficienti. Con comandi ergonomici e piattaforme stabili con protezioni laterali, permettono agli operatori di accedere rapidamente a scaffalature alte mantenendo sempre il massimo controllo e sicurezza durante le operazioni. Perfette per magazzini con alta densità di stoccaggio.',
      imageAlt: 'Piattaforme mobile picking',
      images: ['PIATTAFORMA MOBILE PICKING.png'],
      videoFilename: 'Piattaforma aerea.webm',
      specifications: [
        { label: 'Tipo', value: 'Piattaforma mobile elevabile' },
        { label: 'Comandi', value: 'Ergonomici e intuitivi' },
        { label: 'Protezioni', value: 'Laterali di sicurezza' },
        { label: 'Sistemi', value: 'Anti-caduta integrati' },
      ],
      benefits: [
        'Accesso rapido e sicuro a scaffalature alte',
        'Massima sicurezza con protezioni laterali integrate',
        'Controllo intuitivo per operazioni efficienti',
        'Piattaforma stabile durante le operazioni di picking',
        'Sistemi anti-caduta per massima sicurezza operatore',
        'Progettata per uso professionale intensivo',
      ],
      catalogLink: '[LINK_CAT_PIATTAFORME_PICKING]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_piattaforme-picking',
      dataPosition: 'modal_piattaforme-picking'
    },
    {
      id: 'piattaforme-sollevamento',
      title: 'Piattaforme di sollevamento',
      subtitle: 'Tavole a pantografo per manutenzione e linea',
      description: 'tavole a pantografo per manutenzione e linea.',
      extendedDescription: 'Le piattaforme di sollevamento a pantografo OrangeLift sono essenziali per operazioni di manutenzione e assemblaggio. Stabili e precise, permettono di posizionare materiali e componenti all\'altezza di lavoro ottimale, riducendo affaticamento e migliorando l\'ergonomia degli operatori. Disponibili in diverse portate e altezze di sollevamento per adattarsi a ogni esigenza produttiva.',
      imageAlt: 'Piattaforme di sollevamento',
      images: ['piattaforme di sollevamento/ETF50.png', 'piattaforme di sollevamento/TF15.png', 'piattaforme di sollevamento/TF30.png'],
      specifications: [
        { label: 'Tipo', value: 'Tavola a pantografo' },
        { label: 'Applicazione', value: 'Manutenzione e assemblaggio' },
        { label: 'Portate disponibili', value: 'Multiple configurazioni' },
        { label: 'Stabilità', value: 'Alta precisione' },
      ],
      benefits: [
        'Posizionamento ergonomico all\'altezza ottimale',
        'Riduzione affaticamento operatori',
        'Stabilità e precisione durante il lavoro',
        'Disponibili in diverse portate e altezze',
        'Ideali per linee di assemblaggio e manutenzione',
        'Miglioramento produttività e sicurezza',
      ],
      catalogLink: '[LINK_CAT_PIATTAFORME_SOLLEVAMENTO]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_piattaforme-sollevamento',
      dataPosition: 'modal_piattaforme-sollevamento'
    },
    {
      id: 'lavapavimenti',
      title: 'Lavapavimenti industriali',
      subtitle: 'Uomo a terra / a bordo per grandi superfici',
      description: 'uomo a terra / a bordo per grandi superfici.',
      extendedDescription: 'I lavapavimenti industriali OrangeLift sono disponibili in versioni uomo a terra e uomo a bordo, progettati per grandi superfici come aree di carico, piazzali e magazzini. Garantiscono pulizia profonda ed efficiente con capacità operative fino a 3100 m²/h (modello dipendente). Dotati di serbatoi capaci, batterie ad alta autonomia e sistemi di aspirazione potenti per ridurre drasticamente i tempi di intervento.',
      imageAlt: 'Lavapavimenti',
      images: ['LAVAPAVIMENTI.png', 'LAVAPAVIMENTI UOMO A BORDO.png'],
      specifications: [
        { label: 'Tipologia', value: 'Uomo a terra / Uomo a bordo' },
        { label: 'Capacità operativa', value: 'Fino a 3100 m²/h' },
        { label: 'Serbatoi', value: 'Alta capacità' },
        { label: 'Autonomia', value: 'Batterie ad alta durata' },
      ],
      benefits: [
        'Perfetti per grandi superfici e aree di carico',
        'Pulizia profonda con riduzione tempi di intervento',
        'Serbatoi capaci per operazioni prolungate',
        'Batterie ad alta autonomia',
        'Sistemi di aspirazione potenti ed efficienti',
        'Disponibili in versione uomo a terra o a bordo',
      ],
      catalogLink: '[LINK_CAT_LAVAPAVIMENTI]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_lavapavimenti',
      dataPosition: 'modal_lavapavimenti'
    },
    {
      id: 'forklift-jack',
      title: 'Forklift jack',
      subtitle: 'Cric dedicato per carrelli fino a 4 t',
      description: 'cric dedicato per carrelli fino a 4 t.',
      extendedDescription: 'I forklift jack OrangeLift sono cric specializzati per il sollevamento e la manutenzione di carrelli elevatori fino a 4 tonnellate. Robusti e sicuri, permettono interventi di manutenzione programmata e straordinaria in totale sicurezza. Dotati di sistemi di bloccaggio affidabili e base stabile, sono essenziali per officine e centri di manutenzione che operano su fleet di carrelli elevatori.',
      imageAlt: 'Forklift jack',
      images: ['forklift jack.png'],
      specifications: [
        { label: 'Portata', value: 'Fino a 4 tonnellate' },
        { label: 'Applicazione', value: 'Manutenzione carrelli elevatori' },
        { label: 'Sistemi bloccaggio', value: 'Affidabili e sicuri' },
        { label: 'Base', value: 'Stabile per operazioni sicure' },
      ],
      benefits: [
        'Specializzati per carrelli elevatori fino a 4 t',
        'Manutenzione programmata e straordinaria sicura',
        'Sistemi di bloccaggio affidabili',
        'Base stabile per massima sicurezza operativa',
        'Essenziali per officine e centri manutenzione',
        'Robusti e progettati per uso intensivo',
      ],
      catalogLink: '[LINK_CAT_FORKLIFT_JACK]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_forklift-jack',
      dataPosition: 'modal_forklift-jack'
    },
    {
      id: 'varianti-speciali',
      title: 'Varianti speciali',
      subtitle: 'Pesatore, ortofrutta, ribassato, zincato, inox, grande alzata',
      description: 'pesatore, ortofrutta, ribassato, zincato, inox, grande alzata.',
      extendedDescription: 'Le varianti speciali OrangeLift includono transpallet con bilancia integrata (pesatori) per tracciabilità e controllo pesi, modelli per ortofrutta con forche larghe e protezioni specifiche, versioni ribassate (altezza minima 35 mm) per pallet speciali, finiture zincate o inox AISI 316 per ambienti corrosivi, alimentari o HACCP, e modelli con alzata maggiorata fino a 800 mm per operazioni ergonomiche. Ogni variante è progettata per rispondere a esigenze specifiche mantenendo la qualità e affidabilità OrangeLift.',
      imageAlt: 'Varianti speciali',
      images: [
        'TRANSPALLET PESATORE.png',
        'TRANSPALLET PESATORE ECO.png',
        'TRANSPALLET PESATORE ELETTRICO.png',
        'TRANSPALLET INOX.png',
        'TRANSPALLET ZINCATO.png',
        'TRANSPALLET RIBASSATO.png',
        'TRANSPALLET GRANDE ALZATA ELETTRICO.png',
        'TRANSPALLET GRANDE ALZATA MANUALE.png'
      ],
      specifications: [
        { label: 'Pesatori', value: 'Con bilancia integrata fino a 2000 kg' },
        { label: 'Inox/Zincato', value: 'AISI 316 / Zincatura a caldo' },
        { label: 'Ribassato', value: 'Altezza minima 35 mm' },
        { label: 'Grande alzata', value: 'Fino a 800 mm di sollevamento' },
        { label: 'Ortofrutta', value: 'Forche larghe 685 mm' },
      ],
      benefits: [
        'Pesatori con tracciabilità e controllo pesi integrato',
        'Inox e zincato per ambienti HACCP e corrosivi',
        'Ribassato per accesso a pallet speciali (35 mm)',
        'Grande alzata per operazioni ergonomiche (800 mm)',
        'Ortofrutta con forche larghe per maggiore stabilità',
        'Ogni variante mantiene la qualità OrangeLift',
        'Soluzioni per esigenze specifiche di settore',
      ],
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

              <ImageCarousel
                images={card.images}
                className="media card-video"
              />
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
