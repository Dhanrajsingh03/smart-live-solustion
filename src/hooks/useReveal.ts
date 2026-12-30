import { useEffect } from 'react';

/**
 * Fades [data-reveal] elements in as they scroll into view.
 * Only elements below the screen are hidden, and only by JavaScript, so the
 * page stays fully readable for search engines and without JavaScript.
 */
export function useReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]')].filter(
      (el) => el.getBoundingClientRect().top > innerHeight
    );
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          delete (e.target as HTMLElement).dataset.waiting;
          io.unobserve(e.target);
        }),
      { rootMargin: '0px 0px -8% 0px' }
    );
    els.forEach((el) => {
      el.dataset.waiting = '';
      io.observe(el);
    });
    return () => {
      io.disconnect();
      els.forEach((el) => delete el.dataset.waiting);
    };
  }, []);
}
