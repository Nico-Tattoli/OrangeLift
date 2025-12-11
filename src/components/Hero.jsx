import TextPressure from './TextPressure';
import ShinyText from './ShinyText';
import Squares from './Squares';

const catalogHref =
  '[CATALOGO_OL_BASE]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=hero';

const Hero = () => {
  return (
    <section className="hero" aria-label="Hero" style={{ position: 'relative' }}>
      <Squares
        direction="right"
        squareSize={40}
        borderColor="rgba(228, 121, 20, 0.3)"
        hoverFillColor="rgba(228, 121, 20, 0.15)"
        speed={0.5}
        className="absolute inset-0 opacity-70"
      />
      <div className="container hero-inner" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-copy">
          <div className="min-h-[150px] md:min-h-[240px]" aria-label="OrangeLift" role="heading" aria-level="1">
            <TextPressure
              text="OrangeLift"
              flex
              width
              weight
              italic
              alpha={false}
              stroke={false}
              textColor="#ffffff"
              minFontSize={48}
            />
          </div>
          <p className="hero-sub">Transpallet e attrezzature per la movimentazione</p>
          <div>
            <a
              className="btn btn-primary"
              data-evt="catalog"
              data-position="hero"
              href={catalogHref}
              target="_blank"
              rel="noopener"
              aria-label="Vai al catalogo OrangeLift (si apre in nuova scheda)"
            >
              <ShinyText text="Vai al catalogo OrangeLift" />
            </a>
          </div>
        </div>
        <div className="hero-media">
          <div className="hero-video-grid">
            <video
              className="hero-video"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-label="Video Piattaforma aerea"
            >
              <source src="/Piattaforma aerea.webm" type="video/webm" />
            </video>
            <video
              className="hero-video"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-label="Video Transpallet elettrico"
            >
              <source src="/Transpallet elettrico.webm" type="video/webm" />
            </video>
            <video
              className="hero-video"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-label="Video Transpallet con montante"
            >
              <source src="/Transpallet con montante.webm" type="video/webm" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
