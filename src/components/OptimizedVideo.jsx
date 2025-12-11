import { useVideoAutoplay } from '../hooks/useVideoAutoplay';

/**
 * Componente video ottimizzato che si riproduce solo quando visibile
 * Riduce il lag fermando i video fuori dalla viewport
 */
const OptimizedVideo = ({ src, className, ariaLabel, ...props }) => {
  const videoRef = useVideoAutoplay();

  return (
    <video
      ref={videoRef}
      className={className}
      loop
      muted
      playsInline
      preload="none"
      aria-label={ariaLabel}
      {...props}
    >
      <source src={src} type="video/webm" />
      Il tuo browser non supporta il tag video.
    </video>
  );
};

export default OptimizedVideo;
