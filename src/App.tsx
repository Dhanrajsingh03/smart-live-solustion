import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Products from '@/components/Products';
import Setups from '@/components/Setups';
import HowItWorks from '@/components/HowItWorks';
import Faq from '@/components/Faq';
import Quote from '@/components/Quote';
import { useReveal } from '@/hooks/useReveal';
import { photoCredits, type ProductId } from '@/data/catalog';
import { mapLink, phoneLink, site } from '@/data/site';

export default function App() {
  const [list, setList] = useState<ProductId[]>([]);
  useReveal();
  const toggle = (id: ProductId) =>
    setList((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));

  return (
    <>
      <Header count={list.length} />
      <main>
        {/* The list bar sticks only inside this block, so it never covers the form */}
        <div>
          <Hero list={list} onToggle={toggle} />
          <Products list={list} onToggle={toggle} />
          <Setups onUse={(ids) => setList((l) => [...new Set([...l, ...ids])])} />
          <HowItWorks />
          <Faq />
          {list.length > 0 && (
            <a href="#quote" className="sticky bottom-4 z-30 mx-4 mb-4 flex items-center justify-between rounded-xl bg-orange-400 px-5 py-3.5 font-semibold text-ink shadow-lg md:hidden">
              <span>{list.length} {list.length === 1 ? 'item' : 'items'} in your list</span>
              <span>Get a quote</span>
            </a>
          )}
        </div>
        <Quote list={list} onToggle={toggle} />
      </main>
      <footer className="border-t border-white/10 bg-ink py-8 text-sm text-slate-300">
        <div className="wrap flex flex-col justify-between gap-3 sm:flex-row">
          <p className="leading-relaxed">
            © {new Date().getFullYear()} {site.name}
            <br />
            Photos are for representation. Actual models may differ.
          </p>
          <address className="max-w-lg not-italic leading-relaxed sm:text-right">
            <a href={mapLink} target="_blank" rel="noopener" className="hover:text-white">{site.address}</a>
            <br />
            <a href={phoneLink} className="font-semibold text-white">{site.phone}</a>
          </address>
        </div>
        <details className="wrap mt-4 text-xs text-slate-400">
          <summary className="w-fit cursor-pointer hover:text-white">Photo credits</summary>
          <p className="mt-2 leading-relaxed">
            {photoCredits.map((c) => (
              <span key={c.what}>
                {c.what}: <a href={c.href} className="underline">{c.by}</a>,{' '}
                <a href={c.licenceHref} className="underline">{c.licence}</a>, edited.{' '}
              </span>
            ))}
            Other photos: Pexels and Intel Free Press.
          </p>
        </details>
      </footer>
    </>
  );
}
