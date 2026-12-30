import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { phoneLink, site } from '@/data/site';

const links = [
  { label: 'Products', id: 'products' },
  { label: 'Ready setups', id: 'setups' },
  { label: 'How it works', id: 'how' },
  { label: 'Questions', id: 'faq' },
];

export default function Header({ count }: { count: number }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState('home');
  const [hovered, setHovered] = useState<string | null>(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const progress = useRef<HTMLSpanElement>(null);
  const items = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Compact bar and reading progress
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setScrolled(scrollY > 24);
      progress.current?.style.setProperty('transform', `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  // Which section is on screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSection(e.target.id)),
      { rootMargin: '-40% 0px -59% 0px' }
    );
    document.querySelectorAll('main section[id]').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Slide the highlight to the hovered link, or back to the current section
  const target = hovered ?? section;
  const pillShown = links.some((l) => l.id === target);
  useEffect(() => {
    const place = () => {
      const el = items.current[target];
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
    };
    place();
    document.fonts.ready.then(place);
    addEventListener('resize', place);
    return () => removeEventListener('resize', place);
  }, [target]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="nav-drop pointer-events-none sticky top-0 z-40 -mb-[5.5rem] h-[5.5rem] px-3 pt-3 sm:px-5">
      {open && <div className="pointer-events-auto fixed inset-0 -z-10 bg-ink/50 lg:hidden" onClick={() => setOpen(false)} />}

      <div
        className={`pointer-events-auto relative mx-auto flex max-w-7xl items-center justify-between gap-4 overflow-hidden rounded-2xl bg-white pl-4 pr-2.5 transition-all duration-300 sm:pl-5 ${
          scrolled ? 'h-14 shadow-lift' : 'h-16 shadow-card'
        }`}
      >
        <a href="#home" className="group flex items-center gap-2.5 whitespace-nowrap font-display font-bold text-ink sm:text-lg">
          <img
            src="/favicon.svg"
            alt=""
            width="36"
            height="36"
            className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
          />
          {site.name}
        </a>

        <nav aria-label="Main" className="relative hidden lg:block" onMouseLeave={() => setHovered(null)}>
          <span
            aria-hidden="true"
            className={`absolute inset-y-0 left-0 rounded-full bg-blue-50 transition-all duration-300 ease-out ${pillShown ? 'opacity-100' : 'opacity-0'}`}
            style={{ width: pill.width, transform: `translateX(${pill.left}px)` }}
          />
          <ul className="flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  ref={(el) => {
                    items.current[l.id] = el;
                  }}
                  href={`#${l.id}`}
                  onMouseEnter={() => setHovered(l.id)}
                  onFocus={() => setHovered(l.id)}
                  onBlur={() => setHovered(null)}
                  aria-current={section === l.id ? 'true' : undefined}
                  className={`relative block px-4 py-2.5 text-[0.95rem] font-medium transition-colors duration-200 ${
                    target === l.id ? 'text-cobalt' : 'text-slate-700'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={phoneLink}
            aria-label={`Call ${site.phone}`}
            className="group hidden h-11 items-center gap-2 rounded-full px-3.5 text-[0.95rem] font-semibold text-ink transition-colors hover:text-cobalt sm:flex"
          >
            <Phone className="nav-ring h-[1.1rem] w-[1.1rem] text-cobalt" />
            <span className="hidden xl:inline">{site.phone}</span>
          </a>
          <a href="#quote" className="btn btn-blue group hidden sm:inline-flex">
            Get a quote
            {count > 0 ? (
              <span key={count} className="nav-pop grid h-6 min-w-[1.5rem] place-items-center rounded-full bg-orange-400 px-1.5 text-xs font-bold text-ink">
                {count}
              </span>
            ) : (
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            )}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="relative h-11 w-11 rounded-xl bg-blue-50 text-cobalt lg:hidden"
          >
            {['-translate-y-[4px]', 'translate-y-[4px]'].map((rest, i) => (
              <span
                key={rest}
                className={`absolute left-3 top-[21px] h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                  open ? (i ? '-rotate-45' : 'rotate-45') : rest
                }`}
              />
            ))}
          </button>
        </div>

        <span ref={progress} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-orange-400" />
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`pointer-events-auto mx-auto mt-2 max-w-7xl origin-top rounded-2xl bg-white p-3 shadow-lift transition-all duration-300 lg:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3 opacity-0'
        }`}
      >
        {links.map((l, i) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={() => setOpen(false)}
            style={{ transitionDelay: open ? `${60 + i * 45}ms` : '0ms' }}
            className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-semibold transition-[opacity,transform] duration-300 ${
              open ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
            } ${section === l.id ? 'bg-blue-50 text-cobalt' : 'text-ink'}`}
          >
            {l.label}
            <ArrowRight className="h-5 w-5 text-cobalt" />
          </a>
        ))}
        <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-200 pt-3">
          <a href={phoneLink} className="btn btn-line btn-lg justify-center px-4">
            <Phone className="h-4 w-4" /> Call
          </a>
          <a href="#quote" onClick={() => setOpen(false)} className="btn btn-blue btn-lg justify-center px-4">
            Get a quote{count > 0 && ` (${count})`}
          </a>
        </div>
      </nav>
    </header>
  );
}
