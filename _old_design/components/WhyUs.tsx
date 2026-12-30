import { MonitorSmartphone, Camera, Truck, Wrench, ShieldCheck, CreditCard } from 'lucide-react';

const features = [
  {
    icon: MonitorSmartphone,
    title: 'Smart Boards & Displays',
    text: 'Interactive boards and displays for classrooms, boardrooms and training centers — supplied, installed and configured.',
  },
  {
    icon: Camera,
    title: 'Cameras & Studio Gear',
    text: 'DSLR, mirrorless, cinema and action cameras with lenses, lighting and accessories for every level of creator.',
  },
  {
    icon: Truck,
    title: 'Fast & Safe Delivery',
    text: 'Carefully packed orders shipped fast, with tracking updates from our counter to your door.',
  },
  {
    icon: Wrench,
    title: 'Installation & Support',
    text: 'Professional CCTV and smart-system installation by certified technicians, plus ongoing after-sales care.',
  },
  {
    icon: ShieldCheck,
    title: 'Genuine & Warrantied',
    text: 'Every product is 100% genuine with full manufacturer warranty and easy replacement support.',
  },
  {
    icon: CreditCard,
    title: 'Flexible Payments',
    text: 'Pay the way that suits you — card, mobile money or installments on selected premium packages.',
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 lg:py-32 overflow-hidden bg-slate-50">
      <div className="pointer-events-none absolute top-0 left-1/2 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-teal-300/20 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-teal-600">
            Why Choose Us
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            More Than Just <span className="text-gradient">a Store</span>
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed">
            We help you choose right, set it up right, and keep it running right.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              className="reveal group relative overflow-hidden rounded-2xl bg-white border border-slate-200 p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-600/10"
              style={{ ['--reveal-delay' as string]: `${(i % 3) * 100}ms` }}
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-teal-200/40 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-50 to-emerald-50 text-teal-600 ring-1 ring-teal-200 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-teal-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-teal-500/30">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
