import { useEffect, useRef } from 'react';

/**
 * Hook per gestire l'autoplay dei video solo quando sono visibili
 * Riduce il lag fermando i video fuori dalla viewport
 */
export const useVideoAutoplay = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Video visibile - riproduci
            video.play().catch(() => {
              // Ignora errori di autoplay
            });
          } else {
            // Video non visibile - pausa per risparmiare risorse
            video.pause();
          }
        });
      },
      {
        threshold: 0.5, // Riproduci quando almeno il 50% è visibile
        rootMargin: '100px' // Inizia a caricare poco prima che entri in viewport
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, []);

  return videoRef;
};
