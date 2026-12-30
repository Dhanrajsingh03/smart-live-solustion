import { Star, ShoppingBag, Eye } from 'lucide-react';

export type Product = {
  name: string;
  category: string;
  price: string;
  oldPrice?: string;
  rating: number;
  tag?: string;
  image: string;
};

export const products: Product[] = [
  {
    name: 'Interactive Smart Board Pro 75"',
    category: 'Smart Boards',
    price: '$1,299',
    oldPrice: '$1,549',
    rating: 4.9,
    tag: 'Best Seller',
    image:
      'https://images.pexels.com/photos/34518967/pexels-photo-34518967.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Cinema Camera 12K Full Frame',
    category: 'Cameras',
    price: '$2,899',
    rating: 5.0,
    tag: 'New Arrival',
    image:
      'https://images.pexels.com/photos/39579120/pexels-photo-39579120.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Pro Tripod & Fluid Head Kit',
    category: 'Tripods',
    price: '$249',
    oldPrice: '$319',
    rating: 4.7,
    image:
      'https://images.pexels.com/photos/10024703/pexels-photo-10024703.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: '4K Aerial Drone Explorer',
    category: 'Drones',
    price: '$899',
    oldPrice: '$1,049',
    rating: 4.8,
    tag: 'Hot Deal',
    image:
      'https://images.pexels.com/photos/5555813/pexels-photo-5555813.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Wireless Studio Headphones ANC',
    category: 'Audio',
    price: '$189',
    rating: 4.6,
    image:
      'https://images.pexels.com/photos/3394666/pexels-photo-3394666.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Outdoor CCTV Security Pack',
    category: 'Security',
    price: '$459',
    oldPrice: '$549',
    rating: 4.8,
    tag: 'Free Install',
    image:
      'https://images.pexels.com/photos/96612/pexels-photo-96612.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Smart Watch Ultra Series',
    category: 'Wearables',
    price: '$329',
    rating: 4.9,
    image:
      'https://images.pexels.com/photos/18662969/pexels-photo-18662969.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Prime Lens Collection Bundle',
    category: 'Cameras',
    price: '$1,150',
    rating: 4.7,
    image:
      'https://images.pexels.com/photos/26969745/pexels-photo-26969745.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export default function Products() {
  return (
    <section id="products" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-teal-600">
            Our Collection
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            Featured <span className="text-gradient">Products</span>
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed">
            Hand-picked gear for classrooms, studios, offices and homes — all genuine, all
            warrantied.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <article
              key={p.name}
              className="reveal card-shine group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-teal-300 hover:shadow-2xl hover:shadow-teal-600/10"
              style={{ ['--reveal-delay' as string]: `${(i % 4) * 90}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {p.tag && (
                  <span className="absolute top-3 left-3 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-900 shadow-lg">
                    {p.tag}
                  </span>
                )}
                <div className="absolute inset-0 flex items-center justify-center gap-3 bg-slate-900/40 opacity-0 backdrop-blur-sm transition-all duration-400 group-hover:opacity-100">
                  <button
                    aria-label={`Quick view ${p.name}`}
                    className="rounded-full bg-white/90 p-3 text-slate-700 transition-all duration-300 hover:scale-110 hover:bg-teal-600 hover:text-white"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    aria-label={`Add ${p.name} to cart`}
                    className="rounded-full bg-white/90 p-3 text-slate-700 transition-all duration-300 hover:scale-110 hover:bg-teal-600 hover:text-white"
                  >
                    <ShoppingBag className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-2 p-5">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-teal-600">
                  {p.category}
                </span>
                <h3 className="font-display text-sm font-semibold leading-snug text-slate-900">
                  {p.name}
                </h3>
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className={`h-3.5 w-3.5 ${s < Math.round(p.rating) ? 'fill-amber-400' : 'fill-transparent text-slate-300'}`}
                    />
                  ))}
                  <span className="ml-1 text-xs text-slate-400">({p.rating.toFixed(1)})</span>
                </div>
                <div className="mt-auto flex items-center gap-2 pt-2">
                  <span className="font-display text-lg font-bold text-slate-900">{p.price}</span>
                  {p.oldPrice && (
                    <span className="text-sm text-slate-400 line-through">{p.oldPrice}</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
