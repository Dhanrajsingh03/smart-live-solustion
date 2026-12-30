import { ArrowRight } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="relative py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal relative overflow-hidden rounded-3xl bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-500 px-8 py-14 lg:px-16 lg:py-16 text-center shadow-2xl shadow-teal-600/25">
          <div className="pointer-events-none absolute -top-24 left-1/4 h-64 w-64 rounded-full bg-white/20 blur-[100px] animate-pulse" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-amber-300/30 blur-[100px]" />

          <div className="relative">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Ready to Upgrade Your Space?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-teal-50 leading-relaxed">
              Get a free consultation and a custom quote for smart boards, camera packages or a
              complete security setup — tailored to your space and budget.
            </p>
            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-teal-700 shadow-xl shadow-teal-900/20 transition-all duration-300 hover:bg-amber-300 hover:text-slate-900 hover:-translate-y-0.5"
            >
              Get Your Free Quote
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
