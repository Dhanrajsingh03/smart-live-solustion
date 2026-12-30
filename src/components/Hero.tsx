import { ArrowRight, MapPin } from 'lucide-react';
import type { ProductId } from '@/data/catalog';
import { mapLink } from '@/data/site';
import SmartBoard from './SmartBoard';

export default function Hero(props: { list: ProductId[]; onToggle: (id: ProductId) => void }) {
  return (
    <section id="home" className="hero-wall overflow-hidden">
      <div className="wrap grid items-center gap-8 lg:content-center pb-12 pt-28 lg:min-h-[min(50rem,100svh)] lg:grid-cols-[1fr_1.1fr] lg:gap-10 lg:pb-10 lg:pt-24">
        {/* On desktop the text runs from the top edge of the board to the wheels of its stand */}
        <div className="hero-copy lg:flex lg:flex-col lg:items-start lg:justify-between lg:self-stretch lg:pb-[2.2rem] lg:pt-[1rem]">
          <h1 className="font-display text-[2.4rem] font-bold leading-[1.18] text-ink sm:text-5xl xl:text-[3.5rem]">
            Everything your{' '}
            <span className="relative inline-block whitespace-nowrap text-cobalt">
              smart class
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true" className="hero-ink absolute -bottom-[0.06em] left-0 h-[0.18em] w-full overflow-visible">
                <path d="M4 13C60 4 120 5 170 9s90 5 126-3" fill="none" stroke="#f97316" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </span>{' '}
            needs, in one store
          </h1>
          <p className="mt-6 max-w-[31rem] text-lg leading-relaxed text-slate-600">
            Interactive panels, digital podiums, PTZ cameras and mic systems for schools, coaching
            centres and online teachers.
          </p>
          <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
            <a href="#quote" className="btn btn-orange btn-lg group max-sm:px-5">
              Get a quote
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#products" className="btn btn-line btn-lg bg-white max-sm:px-5">See products</a>
          </div>
          <a href={mapLink} target="_blank" rel="noopener" className="mt-7 inline-flex items-center gap-2 py-1 font-medium text-ink underline-offset-4 hover:text-cobalt hover:underline">
            <MapPin className="h-5 w-5 text-cobalt" />
            Visit our store in Pahari, Patna
          </a>
        </div>
        <SmartBoard {...props} />
      </div>
    </section>
  );
}
