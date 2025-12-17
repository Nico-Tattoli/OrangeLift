import { useState, useEffect } from 'react';

const ImageCarousel = ({ images, className = '', interval = 3000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

  if (!images || images.length === 0) {
    return (
      <div className={`${className} ph-img`} role="img" aria-label="Immagine non disponibile">
        Immagine non disponibile
      </div>
    );
  }

  return (
    <div className={className} style={{ position: 'relative', width: '100%', height: '100%', background: '#000000' }}>
      {images.map((image, index) => (
        <img
          key={image}
          src={`/Images/${image}`}
          alt={`Immagine ${index + 1}`}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
            opacity: currentIndex === index ? 1 : 0,
            transition: 'opacity 1s ease-in-out',
            borderRadius: 'var(--radius) var(--radius) 0 0'
          }}
        />
      ))}
    </div>
  );
};

export default ImageCarousel;
