export const pushEvent = (name, params = {}) => {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...params });
};

export const initScrollDepthTracking = () => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const marks = [0.5, 0.9];
  const fired = new Set();

  const onScroll = () => {
    const scrolled =
      (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
    marks.forEach(mark => {
      if (scrolled >= mark && !fired.has(mark)) {
        fired.add(mark);
        pushEvent('scroll_depth', { ratio: mark });
      }
    });
    if (fired.size === marks.length) {
      window.removeEventListener('scroll', onScroll);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
};

