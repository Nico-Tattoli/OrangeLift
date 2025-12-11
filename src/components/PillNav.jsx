import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const PillNav = ({
  logo,
  logoAlt = 'Logo',
  items,
  activeHref,
  className = '',
  ease = 'power3.easeOut',
  baseColor = '#fff',
  pillColor = '#060010',
  hoveredPillTextColor = '#060010',
  pillTextColor,
  initialLoadAnimation = true
}) => {
  const resolvedPillTextColor = pillTextColor ?? baseColor;
  const circleRefs = useRef([]);
  const tlRefs = useRef([]);
  const activeTweenRefs = useRef([]);
  const logoImgRef = useRef(null);
  const logoTweenRef = useRef(null);
  const navItemsRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    const layout = () => {
      circleRefs.current.forEach(circle => {
        if (!circle?.parentElement) return;

        const pill = circle.parentElement;
        pill.style.width = 'auto';
        pill.style.minWidth = 'auto';
        pill.style.display = 'inline-flex';
        pill.style.alignItems = 'center';

        const rect = pill.getBoundingClientRect();
        const { width: w, height: h } = rect;

        pill.style.width = `${w}px`;
        pill.style.minWidth = `${w}px`;

        const R = ((w * w) / 4 + h * h) / (2 * h);
        const D = Math.ceil(2 * R) + 2;
        const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
        const originY = D - delta;

        circle.style.width = `${D}px`;
        circle.style.height = `${D}px`;
        circle.style.bottom = `-${delta}px`;

        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${originY}px`
        });

        const label = pill.querySelector('.pill-label');
        const white = pill.querySelector('.pill-label-hover');

        if (label) gsap.set(label, { y: 0 });
        if (white) gsap.set(white, { y: h + 12, opacity: 0 });

        const index = circleRefs.current.indexOf(circle);
        if (index === -1) return;

        tlRefs.current[index]?.kill();
        const tl = gsap.timeline({ paused: true });

        tl.to(circle, { scale: 1.2, xPercent: -50, duration: 2, ease, overwrite: 'auto' }, 0);

        if (label) {
          tl.to(label, { y: -(h + 8), duration: 2, ease, overwrite: 'auto' }, 0);
        }

        if (white) {
          gsap.set(white, { y: Math.ceil(h + 100), opacity: 0 });
          tl.to(white, { y: 0, opacity: 1, duration: 2, ease, overwrite: 'auto' }, 0);
        }

        tlRefs.current[index] = tl;
      });
    };

    layout();

    const onResize = () => layout();
    window.addEventListener('resize', onResize);

    if (document.fonts?.ready) {
      document.fonts.ready.then(layout).catch(() => {});
    }

    if (initialLoadAnimation) {
      const logo = logoRef.current;
      const navItems = navItemsRef.current;

      if (logo) {
        gsap.set(logo, { scale: 0 });
        gsap.to(logo, {
          scale: 1,
          duration: 0.6,
          ease
        });
      }

      if (navItems) {
        gsap.set(navItems, { width: 0, overflow: 'hidden' });
        gsap.to(navItems, {
          width: 'auto',
          duration: 0.6,
          ease
        });
      }
    }

    return () => window.removeEventListener('resize', onResize);
  }, [items, ease, initialLoadAnimation]);

  const handleEnter = i => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(tl.duration(), {
      duration: 0.3,
      ease,
      overwrite: 'auto'
    });
  };

  const handleLeave = i => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(0, {
      duration: 0.2,
      ease,
      overwrite: 'auto'
    });
  };

  const handleLogoEnter = () => {
    const img = logoImgRef.current;
    if (!img) return;
    logoTweenRef.current?.kill();
    gsap.set(img, { rotate: 0 });
    logoTweenRef.current = gsap.to(img, {
      rotate: 360,
      duration: 0.2,
      ease,
      overwrite: 'auto'
    });
  };

  const isExternalLink = href =>
    href?.startsWith('http://') ||
    href?.startsWith('https://') ||
    href?.startsWith('//') ||
    href?.startsWith('mailto:') ||
    href?.startsWith('tel:');

const cssVars = {
  ['--base']: baseColor,
  ['--pill-bg']: pillColor,
  ['--hover-text']: hoveredPillTextColor,
  ['--pill-text']: resolvedPillTextColor,
  ['--nav-h']: '46px',
  ['--logo']: '32px',
  ['--pill-pad-x']: '20px',
  ['--pill-gap']: '10px',
  ['--hover-circle-color']: 'rgba(228, 121, 20, 0.5)'
};

  const renderLogoContent = () => {
    if (typeof logo === 'string' && logo.length > 0) {
      return <img src={logo} alt={logoAlt} ref={logoImgRef} className="w-full h-full object-contain block" />;
    }

    return (
      <span
        ref={logoImgRef}
        className="flex h-full w-full items-center justify-center text-xs font-black uppercase tracking-[0.2em] text-white"
      >
        {logo || 'OL'}
      </span>
    );
  };

  return (
    <div className="relative z-[1000] w-full flex justify-center">
      <nav
        className={`w-full flex flex-wrap items-center justify-center gap-6 box-border px-4 md:px-0 ${className}`}
        aria-label="Primary"
        style={cssVars}
      >
        {logo && (
          <a
            href={items?.[0]?.href || '/'}
            aria-label="Home"
            onMouseEnter={handleLogoEnter}
            ref={el => {
              logoRef.current = el;
            }}
            className="rounded-full p-1.5 inline-flex items-center justify-center overflow-hidden border border-[var(--line)] shadow-[0_4px_12px_rgba(0,0,0,0.3)] hover:shadow-[0_6px_20px_rgba(228,121,20,0.3)] transition-all duration-200"
            style={{
              width: 'var(--nav-h)',
              height: 'var(--nav-h)',
              background: 'var(--base, rgba(24,24,27,0.95))'
            }}
          >
            {renderLogoContent()}
          </a>
        )}

        <div
          ref={navItemsRef}
          className="relative flex items-center rounded-full overflow-x-auto pill-nav-scroll px-[5px] py-[5px] border border-[var(--line)] shadow-[0_4px_16px_rgba(0,0,0,0.35)] backdrop-blur-md"
          style={{
            minHeight: 'var(--nav-h)',
            background: 'var(--base, rgba(24,24,27,0.95))'
          }}
        >
          <ul
            role="menubar"
            className="list-none flex flex-nowrap items-stretch justify-center md:justify-start m-0 p-[3px]"
            style={{ gap: 'var(--pill-gap)' }}
          >
            {items.map((item, i) => {
              const isActive = activeHref === item.href;

              const pillStyle = {
                background: 'var(--pill-bg, #fff)',
                color: 'var(--pill-text, var(--base, #000))',
                paddingLeft: 'var(--pill-pad-x)',
                paddingRight: 'var(--pill-pad-x)',
                display: 'inline-flex',
                alignItems: 'center',
                height: 'calc(var(--nav-h) - 10px)',
                lineHeight: '1',
                position: 'relative',
                justifyContent: 'center'
              };

              const PillContent = (
                <>
                  <span
                    className="hover-circle absolute left-1/2 bottom-0 rounded-full z-[1] block pointer-events-none"
                    style={{
                      background: 'var(--hover-circle-color, rgba(228, 121, 20, 0.2))',
                      willChange: 'transform'
                    }}
                    aria-hidden="true"
                    ref={el => {
                      circleRefs.current[i] = el;
                    }}
                  />
                  <span className="label-stack relative inline-flex items-center justify-center z-[2] w-full">
                    <span
                      className="pill-label relative z-[2] inline-block leading-[1]"
                      style={{ willChange: 'transform' }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="pill-label-hover absolute left-0 top-0 z-[3] inline-block"
                      style={{
                        color: 'var(--hover-text, #fff)',
                        willChange: 'transform, opacity'
                      }}
                      aria-hidden="true"
                    >
                      {item.label}
                    </span>
                  </span>
                  {isActive && (
                    <span
                      className="absolute left-1/2 -bottom-[6px] -translate-x-1/2 w-3 h-3 rounded-full z-[4]"
                      style={{ background: 'var(--base, #000)' }}
                      aria-hidden="true"
                    />
                  )}
                </>
              );

              const basePillClasses =
                'relative overflow-hidden inline-flex items-center justify-center h-full no-underline rounded-full box-border font-semibold text-[14px] leading-[1] uppercase tracking-[0.3px] whitespace-nowrap cursor-pointer px-0 transition-all duration-200';

              const openInNewTab = item.target === '_blank' || item.newTab;
              const rel = item.rel || (openInNewTab || isExternalLink(item.href) ? 'noopener noreferrer' : undefined);

              return (
                <li key={item.href} role="none" className="flex h-full">
                  <a
                    role="menuitem"
                    href={item.href}
                    className={basePillClasses}
                    style={pillStyle}
                    aria-label={item.ariaLabel || item.label}
                    onMouseEnter={() => handleEnter(i)}
                    onMouseLeave={() => handleLeave(i)}
                    target={openInNewTab ? '_blank' : item.target}
                    rel={rel}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={item.onClick}
                    {...(item.dataAttributes || {})}
                  >
                    {PillContent}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default PillNav;

