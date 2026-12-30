import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Amina Rashid',
    role: 'School Director',
    text: 'They supplied and installed smart boards for all our classrooms. The team trained our teachers too — the whole process was seamless from quote to setup.',
    rating: 5,
  },
  {
    name: 'David Okoro',
    role: 'Content Creator',
    text: 'Best camera shop I have dealt with. Genuine gear, honest advice and my cinema package arrived two days early. I keep coming back for accessories.',
    rating: 5,
  },
  {
    name: 'Sara Mitchell',
    role: 'Boutique Owner',
    text: 'The CCTV package covered my whole shop and the installation was done in one afternoon. Picture quality at night is incredible. Highly recommended.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-teal-600">
            Testimonials
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            What Our <span className="text-gradient">Customers Say</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className="reveal group relative rounded-2xl bg-white border border-slate-200 p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-600/10"
              style={{ ['--reveal-delay' as string]: `${i * 110}ms` }}
            >
              <Quote className="h-8 w-8 text-teal-200 transition-colors duration-500 group-hover:text-teal-400" />
              <div className="mt-4 flex gap-0.5 text-amber-400">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-amber-400" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-slate-600">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 font-display text-sm font-bold text-white shadow-md shadow-teal-500/25">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-900">{t.name}</span>
                  <span className="block text-xs text-slate-500">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
