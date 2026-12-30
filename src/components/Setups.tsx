import { Check } from 'lucide-react';
import { productById, setups, type ProductId } from '@/data/catalog';

export default function Setups({ onUse }: { onUse: (ids: ProductId[]) => void }) {
  return (
    <section id="setups" className="section">
      <div className="wrap">
        <div data-reveal>
          <h2 className="h2">Not sure what to buy? Start with a setup</h2>
          <p className="lead">Pick the one closest to your class. You can add or remove items afterwards.</p>
        </div>
        <div className="mt-12 space-y-14 lg:space-y-20">
          {setups.map((s, i) => (
            <article key={s.name} className="grid items-center gap-7 lg:grid-cols-2 lg:gap-16">
              <div data-reveal className={`group overflow-hidden rounded-2xl ${i % 2 ? 'lg:order-2' : ''}`}>
                <img
                  src={`/images/${s.image}.webp`}
                  alt={s.alt}
                  width="800"
                  height="560"
                  loading="lazy"
                  className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div data-reveal>
                <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">{s.name}</h3>
                <p className="mt-3 text-lg">{s.text}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {s.items.map((id) => (
                    <li key={id} className="flex items-center gap-3 font-medium text-ink">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-50 text-cobalt">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      {productById(id).name}
                    </li>
                  ))}
                </ul>
                <a href="#quote" onClick={() => onUse(s.items)} className="btn btn-blue btn-lg mt-8">
                  Use this list
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
