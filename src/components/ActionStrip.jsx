import { useState } from 'react';
import CardModal from './CardModal';
import ShapeBlur from './ShapeBlur';
import OptimizedVideo from './OptimizedVideo';

const ActionStrip = () => {
  const [selectedTile, setSelectedTile] = useState(null);

  const tilesData = [
    {
      id: 'manovrabilita',
      title: 'Manovrabilità in spazi stretti',
      subtitle: 'Movimentazione precisa in corsie e aree ristrette',
      description: 'Transpallet elettrico – Compatto e preciso.',
      extendedDescription: 'Guarda come i nostri transpallet elettrici si muovono con precisione millimetrica anche negli spazi più angusti. Grazie al raggio di sterzata ridotto e ai comandi intuitivi, le operazioni in magazzini con layout complessi, corsie strette e alta densità di scaffalature diventano semplici ed efficienti. Una manovrabilità eccezionale che riduce i tempi di movimentazione e aumenta la produttività, anche quando lo spazio disponibile è minimo.',
      imageAlt: 'Micro-video: Manovrabilità in spazi stretti',
      videoFilename: 'Transpallet elettrico.webm',
      images: ['transpallet elettrico.png'],
      catalogLink: '[LINK_CAT_TRANSPALLET_ELETTRICI]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_manovrabilita',
      dataPosition: 'modal_manovrabilita'
    },
    {
      id: 'picking-quota',
      title: 'Picking in quota',
      subtitle: 'Accesso sicuro ed efficiente alle scaffalature alte',
      description: 'Piattaforma mobile picking – Controllo intuitivo.',
      extendedDescription: 'Scopri come le nostre piattaforme mobile picking permettono operazioni di prelievo in quota in totale sicurezza. Con comandi ergonomici che rispondono con precisione, piattaforme stabili e protezioni laterali integrate, gli operatori accedono rapidamente a scaffalature alte mantenendo sempre il massimo controllo. Una soluzione che massimizza la produttività e garantisce la sicurezza in ogni momento, anche durante le operazioni più delicate di picking ad alta quota.',
      imageAlt: 'Micro-video: Picking in quota',
      videoFilename: 'Piattaforma aerea.webm',
      images: ['PIATTAFORMA MOBILE PICKING.png'],
      catalogLink: '[LINK_CAT_PIATTAFORME_PICKING]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_picking-quota',
      dataPosition: 'modal_picking-quota'
    }
  ];

  const handleTileClick = (tile) => {
    setSelectedTile(tile);
  };

  const handleCloseModal = () => {
    setSelectedTile(null);
  };

  return (
    <section className="strip" aria-labelledby="azione-title">
      <div className="container">
        <div className="section-head">
          <h2 id="azione-title">OrangeLift in azione</h2>
        </div>
        <div className="tiles">
          {tilesData.map((tile) => (
            <article
              key={tile.id}
              className="tile"
              onClick={() => handleTileClick(tile)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleTileClick(tile);
                }
              }}
              aria-label={`Apri dettagli ${tile.title}`}
            >
              {/* ShapeBlur border effect */}
              <div className="tile-shape-blur">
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

              <OptimizedVideo
                className="media tile-video"
                src={`/${tile.videoFilename}`}
                ariaLabel={tile.imageAlt}
              />
              <div className="body">
                <h3>{tile.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedTile && (
        <CardModal card={selectedTile} onClose={handleCloseModal} />
      )}
    </section>
  );
};

export default ActionStrip;

