import { ArrowRight, ShieldCheck, Truck, BadgeCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden flex items-center grid-bg bg-gradient-to-b from-teal-50/60 via-white to-white">
      {/* ambient glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[34rem] w-[34rem] rounded-full bg-teal-300/30 blur-[140px] animate-pulse" />
      <div className="pointer-events-none absolute top-1/3 -right-40 h-[30rem] w-[30rem] rounded-full bg-emerald-300/25 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-amber-200/40 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20 lg:pt-40 lg:pb-28 grid lg:grid-cols-2 gap-14 items-center">
        {/* Copy */}
        <div className="space-y-8 animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-teal-200 shadow-sm px-4 py-1.5 text-xs font-semibold tracking-wide text-teal-700">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-teal-500 animate-pulse-ring" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
            </span>
            TRUSTED TECH &amp; SECURITY PARTNER
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] text-slate-900">
            Technology That <br />
            <span className="text-gradient">Runs Your World</span> <br />
            Smarter.
          </h1>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-500">
            From interactive smart boards and professional cameras to drones, tripods and complete
            CCTV systems — Smart Live Solution brings premium electronics, expert advice and
            installation support under one roof.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="group inline-flex items-center gap-2 rounded-full bg-teal-600 px-7 py-3.5 font-semibold text-white shadow-xl shadow-teal-600/25 transition-all duration-300 hover:bg-teal-500 hover:shadow-teal-500/40 hover:-translate-y-0.5"
            >
              Explore Products
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-7 py-3.5 font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-teal-300 hover:text-teal-700 hover:-translate-y-0.5"
            >
              Contact Us
            </a>
          </div>

          <div className="flex flex-wrap gap-6 pt-2 text-sm text-slate-500">
            {[
              { icon: ShieldCheck, label: 'Genuine Products' },
              { icon: Truck, label: 'Fast Delivery' },
              { icon: BadgeCheck, label: 'Warranty Support' },
            ].map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2">
                <Icon className="h-4 w-4 text-teal-600" />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Visual */}
        <div className="relative hidden lg:block">
          <div className="relative mx-auto max-w-lg animate-float-slow">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-teal-400/25 via-emerald-300/15 to-amber-200/25 blur-2xl" />
            <div className="card-shine relative overflow-hidden rounded-[2rem] border border-white shadow-2xl shadow-teal-900/15 bg-white p-2">
              <img
                src="https://images.pexels.com/photos/6598819/pexels-photo-6598819.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Professional cameras and lenses"
                className="h-[26rem] w-full object-cover rounded-[1.6rem]"
                loading="eager"
              />
            </div>

            <div className="absolute -bottom-8 -left-10 glass rounded-2xl p-4 shadow-xl shadow-teal-900/10 animate-float">
              <p className="text-2xl font-display font-bold text-slate-900">2,500+</p>
              <p className="text-xs text-slate-500">Happy customers</p>
            </div>
            <div className="absolute -top-6 -right-8 glass rounded-2xl p-4 shadow-xl shadow-teal-900/10 animate-float" style={{ animationDelay: '1.5s' }}>
              <p className="text-2xl font-display font-bold text-slate-900">10+ yrs</p>
              <p className="text-xs text-slate-500">Industry experience</p>
            </div>
          </div>
        </div>
      </div>

      {/* bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
