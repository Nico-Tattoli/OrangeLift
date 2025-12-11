import { useEffect } from 'react';
import ShapeBlur from './ShapeBlur';

const CardModal = ({ card, onClose }) => {
  useEffect(() => {
    // Lock body scroll when modal is open
    document.body.style.overflow = 'hidden';

    // Close on ESC key
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  if (!card) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-content-wrapper">
        {/* ShapeBlur border effect */}
        <div className="modal-shape-blur">
          <ShapeBlur
            variation={0}
            pixelRatioProp={window.devicePixelRatio || 1}
            shapeSize={2.1}
            roundness={0}
            borderSize={0.02}
            circleSize={0.5}
            circleEdge={0.5}
          />
        </div>

        {/* Modal content */}
        <div
          className="modal-content"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Chiudi modal"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Media section */}
          <div className="modal-media">
            {(card.videoFilename || card.id === 'manovrabilita' || card.id === 'picking-quota') ? (
              <video
                className="large modal-video"
                controls
                autoPlay
                loop
                preload="metadata"
                aria-label={card.imageAlt}
              >
                <source
                  src={
                    card.videoFilename
                      ? `/${card.videoFilename}`
                      : card.id === 'manovrabilita'
                      ? '/Transpallet elettrico.webm'
                      : '/Piattaforma aerea.webm'
                  }
                  type="video/webm"
                />
                Il tuo browser non supporta il tag video.
              </video>
            ) : (
              <div
                className="ph-video large"
                role="img"
                aria-label={card.imageAlt}
                data-filename={card.imageFilename}
              />
            )}
          </div>

          {/* Content section */}
          <div className="modal-body">
            <h2 id="modal-title" className="modal-title">{card.title}</h2>
            <p className="modal-description">{card.description}</p>

            {/* Extended description */}
            <div className="modal-details">
              <h3>Dettagli</h3>
              <p>{card.extendedDescription || 'Specifiche tecniche e dettagli completi disponibili nel catalogo Forkup.'}</p>
            </div>

            {/* CTA */}
            <div className="modal-cta">
              <a
                className="btn btn-primary"
                data-evt="catalog"
                data-position={card.dataPosition}
                href={card.catalogLink}
                target="_blank"
                rel="noopener"
              >
                Vedi nel catalogo Forkup
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardModal;
