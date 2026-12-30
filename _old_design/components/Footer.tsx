import { Zap, Facebook, Instagram, Twitter, Youtube, ArrowUp } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const categories = [
  'Smart Boards',
  'Cameras & Lenses',
  'Tripods & Rigs',
  'Drones',
  'CCTV & Security',
  'Audio & Wearables',
];

const socials = [Facebook, Instagram, Twitter, Youtube];

export default function Footer() {
  return (
    <footer className="relative bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-emerald-400 text-slate-900 shadow-lg shadow-teal-500/25">
                <Zap className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="font-display text-xl font-bold text-white">
                Smart <span className="text-teal-400">Live</span> Solution
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Your one-stop destination for smart boards, cameras, drones, tripods, CCTV systems
              and smart gadgets — with expert advice and professional installation.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((Icon, i) => (
                <a
                  key={i}
                  href="#home"
                  aria-label="Social link"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:bg-teal-500 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-slate-400 transition-colors hover:text-teal-400"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Categories
            </h4>
            <ul className="mt-5 space-y-3">
              {categories.map((c) => (
                <li key={c}>
                  <a
                    href="#products"
                    className="text-sm text-slate-400 transition-colors hover:text-teal-400"
                  >
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Smart Live Solution. All rights reserved.
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-xs font-semibold text-slate-400 transition-colors hover:text-teal-400"
          >
            Back to Top
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-teal-500 group-hover:text-white">
              <ArrowUp className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
