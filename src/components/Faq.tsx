import { Plus } from 'lucide-react';
import { faqs } from '@/data/catalog';

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className="wrap grid gap-8 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <h2 data-reveal className="h2">Questions before you buy</h2>
        <div data-reveal className="divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="h-5 w-5 shrink-0 text-cobalt transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-prose pb-6 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
