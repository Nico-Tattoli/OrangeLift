import PillNav from './PillNav';
import logo from '../assets/logo-orangelift-full.png';
import logoForkup from '../assets/logo-forkup-orizzontale.png';

const Header = () => {
  const navItems = [
    {
      label: 'Home',
      href: '/#',
      ariaLabel: 'Torna alla sezione iniziale'
    },
    {
      label: 'Gamma',
      href: '/#gamma',
      ariaLabel: 'Vai alla sezione Gamma in evidenza'
    },
    {
      label: 'In azione',
      href: '/#azione-title',
      ariaLabel: 'Vai alla sezione OrangeLift in azione'
    },
    {
      label: 'Perché OrangeLift',
      href: '/#value-title',
      ariaLabel: 'Vai alla sezione Perché scegliere OrangeLift'
    },
    {
      label: 'Contatti',
      href: '/#contact-title',
      ariaLabel: 'Vai alla sezione contatti'
    },
    {
      label: 'Catalogo',
      href: '[CATALOGO_OL_BASE]?utm_source=orangelift.it&utm_medium=referral&utm_campaign=brand&utm_content=header',
      target: '_blank',
      newTab: true,
      ariaLabel: 'Apri il catalogo OrangeLift (si apre in nuova scheda)',
      dataAttributes: {
        'data-evt': 'catalog',
        'data-position': 'header'
      }
    }
  ];

  return (
    <header className="site-header" role="banner">
      <div className="container py-2 md:py-3 relative">
        <div className="header-logos-wrapper">
          <div className="header-logos">
            <img src={logo} alt="OrangeLift" className="header-logo-orange" />
            <span className="header-divider">|</span>
            <img src={logoForkup} alt="Forkup" className="header-logo-forkup" />
          </div>
        </div>
        <PillNav
          items={navItems}
          activeHref="/#"
          ease="power2.easeOut"
          baseColor="rgba(24, 24, 27, 0.95)"
          pillColor="#27272a"
          hoveredPillTextColor="#E47914"
          pillTextColor="#ffffff"
          initialLoadAnimation
          className="mx-auto"
        />
      </div>
    </header>
  );
};

export default Header;
