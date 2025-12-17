import { useEffect, useState } from 'react';

const CardModal = ({ card, onClose }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [viewMode, setViewMode] = useState(card.videoFilename ? 'video' : 'image');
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

          {/* Layout 2-col wrapper */}
          <div className="modal-layout">

            {/* Colonna SINISTRA - Media (45%) */}
            <div className="modal-media-column">
              <div className="modal-main-display">
                {/* Video or Image */}
                {viewMode === 'video' && card.videoFilename ? (
                  <div className="modal-video-container">
                    <video
                      className="modal-video"
                      controls
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={`Video ${card.imageAlt}`}
                    >
                      <source src={`/${card.videoFilename}`} type="video/webm" />
                      Il tuo browser non supporta il tag video.
                    </video>
                  </div>
                ) : (
                  <div className="modal-large-image-container">
                    <img
                      src={`/Images/${card.images[selectedImageIndex]}`}
                      alt={`${card.imageAlt} - immagine ${selectedImageIndex + 1}`}
                      className="modal-large-image"
                    />
                  </div>
                )}
              </div>

              {/* Thumbnails below main image (only in image mode) */}
              {viewMode === 'image' && card.images && card.images.length > 1 && (
                <div className="modal-thumbnails-overlay">
                  {card.images.map((image, index) => (
                    <div
                      key={index}
                      className={`modal-thumbnail ${selectedImageIndex === index ? 'active' : ''}`}
                      onClick={() => setSelectedImageIndex(index)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Visualizza immagine ${index + 1}`}
                    >
                      <img
                        src={`/Images/${image}`}
                        alt={`Miniatura ${index + 1}`}
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Toggle Video/Foto - show only if video exists */}
              {card.videoFilename && (
                <div className="modal-view-toggle">
                  <button
                    className={`view-toggle-btn ${viewMode === 'video' ? 'active' : ''}`}
                    onClick={() => setViewMode('video')}
                    aria-label="Mostra video"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                    Video
                  </button>
                  <button
                    className={`view-toggle-btn ${viewMode === 'image' ? 'active' : ''}`}
                    onClick={() => setViewMode('image')}
                    aria-label="Mostra immagini"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <circle cx="8.5" cy="8.5" r="1.5"></circle>
                      <polyline points="21 15 16 10 5 21"></polyline>
                    </svg>
                    Foto
                  </button>
                </div>
              )}

              {/* CTA - Desktop only, below media */}
              <div className="modal-cta modal-cta-desktop">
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

            {/* Colonna DESTRA - Contenuto strutturato (55%) */}
            <div className="modal-content-column">

              {/* Header con Titolo + Sottotitolo */}
              <div className="modal-header">
                <h2 id="modal-title" className="modal-title">{card.title}</h2>
                {card.subtitle && (
                  <p className="modal-subtitle">{card.subtitle}</p>
                )}
              </div>

              {/* Sezione Specifiche - Tabella 2-col */}
              {card.specifications && card.specifications.length > 0 && (
                <div className="modal-section modal-specs">
                  <h3 className="section-title">Specifiche tecniche</h3>
                  <dl className="specs-grid">
                    {card.specifications.map((spec, idx) => (
                      <div key={idx} className="spec-row">
                        <dt className="spec-label">{spec.label}</dt>
                        <dd className="spec-value">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Sezione Dettagli - Paragrafo discorsivo */}
              {card.extendedDescription && (
                <div className="modal-section modal-details-section">
                  <h3 className="section-title">Dettagli</h3>
                  <p className="details-text">{card.extendedDescription}</p>
                </div>
              )}

              {/* Sezione Vantaggi - Bullet list con checkmark */}
              {card.benefits && card.benefits.length > 0 && (
                <div className="modal-section modal-benefits">
                  <h3 className="section-title">Vantaggi</h3>
                  <ul className="benefits-list">
                    {card.benefits.map((benefit, idx) => (
                      <li key={idx}>{benefit}</li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          </div>
        </div>

        {/* CTA - MOBILE ONLY (outside modal-content, fixed to viewport) */}
        <div className="modal-cta modal-cta-mobile">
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
  );
};

export default CardModal;
