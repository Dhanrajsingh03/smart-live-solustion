import { useEffect, useRef, useState } from 'react';

function useCountUp(target: number, start: boolean, duration = 1800) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return value;
}

const stats = [
  { value: 2500, suffix: '+', label: 'Happy Customers' },
  { value: 12, suffix: '', label: 'Brands Authorized' },
  { value: 10, suffix: '+ yrs', label: 'Experience' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate' },
];

function StatItem({
  value,
  suffix,
  label,
  start,
}: {
  value: number;
  suffix: string;
  label: string;
  start: boolean;
}) {
  const count = useCountUp(value, start);
  return (
    <div className="text-center group">
      <p className="font-display text-4xl lg:text-5xl font-extrabold text-white">
        {count.toLocaleString()}
        <span className="text-amber-300">{suffix}</span>
      </p>
      <p className="mt-2 text-sm uppercase tracking-widest text-teal-50">{label}</p>
    </div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className="reveal grid grid-cols-2 gap-10 lg:grid-cols-4 rounded-3xl bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-500 px-8 py-12 lg:py-16 shadow-xl shadow-teal-600/20"
        >
          {stats.map((s) => (
            <StatItem key={s.label} {...s} start={start} />
          ))}
        </div>
      </div>
    </section>
  );
}
