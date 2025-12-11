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
      description: 'Transpallet elettrico – Compatto e preciso.',
      extendedDescription: 'I transpallet elettrici OrangeLift garantiscono manovrabilità eccezionale anche negli spazi più ristretti. Dotati di comandi intuitivi e raggio di sterzata ridotto, permettono movimentazioni precise in magazzini, corsie e aree di carico dove lo spazio è limitato. Ideali per ambienti con layout complessi e alta densità di scaffalature.',
      imageAlt: 'Micro-video: Manovrabilità in spazi stretti',
      imageFilename: 'micro_manovrabilita_720p.mp4',
      catalogLink: '[LINK_CAT_TRANSPALLET_ELETTRICI]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_manovrabilita',
      dataPosition: 'modal_manovrabilita'
    },
    {
      id: 'picking-quota',
      title: 'Picking in quota',
      description: 'Piattaforma mobile picking – Controllo intuitivo.',
      extendedDescription: 'Le piattaforme mobile picking OrangeLift sono progettate per operazioni di prelievo in quota sicure ed efficienti. Con comandi ergonomici e piattaforme stabili con protezioni laterali, permettono agli operatori di accedere rapidamente a scaffalature alte mantenendo sempre il massimo controllo e sicurezza durante le operazioni.',
      imageAlt: 'Micro-video: Picking in quota',
      imageFilename: 'micro_picking-quota_720p.mp4',
      catalogLink: '[LINK_CAT_PIATTAFORME_PICKING]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_picking-quota',
      dataPosition: 'modal_picking-quota'
    },
    {
      id: 'pulizia-carico',
      title: 'Pulizia aree di carico',
      description: 'Lavapavimenti uomo a bordo – Fino a ~3100 m²/h.',
      extendedDescription: 'I lavapavimenti industriali OrangeLift uomo a bordo sono perfetti per grandi superfici come aree di carico, piazzali e magazzini. Con capacità operative fino a 3100 m²/h (modello dipendente), serbatoi capaci e batterie ad alta autonomia, garantiscono pulizia profonda riducendo drasticamente i tempi di intervento.',
      imageAlt: 'Micro-video: Pulizia aree di carico',
      imageFilename: 'micro_lavapavimenti_720p.mp4',
      catalogLink: '[LINK_CAT_LAVAPAVIMENTI]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=modal_pulizia-carico',
      dataPosition: 'modal_pulizia-carico'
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

              {(tile.id === 'manovrabilita' || tile.id === 'picking-quota') ? (
                <OptimizedVideo
                  className="media tile-video"
                  src={tile.id === 'manovrabilita' ? '/Transpallet elettrico.webm' : '/Piattaforma aerea.webm'}
                  ariaLabel={tile.imageAlt}
                />
              ) : (
                <div
                  className="media ph-video"
                  aria-label={tile.imageAlt}
                  data-filename={tile.imageFilename}
                />
              )}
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

