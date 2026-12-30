import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { products, type Product, type ProductId } from '@/data/catalog';

type Category = 'All' | 'Displays' | 'Audio & Video' | 'Computers & Stands';

const categories: Category[] = ['All', 'Displays', 'Audio & Video', 'Computers & Stands'];

const productMeta: Record<
  ProductId,
  { category: Exclude<Category, 'All'>; tags: string[]; imgClass?: string }
> = {
  board: {
    category: 'Displays',
    tags: ['55"–98" sizes', 'PDFs & videos', 'Classrooms & offices'],
  },
  ops: {
    category: 'Computers & Stands',
    tags: ['Fits panel slot', 'Full computer', 'No extra wires'],
  },
  trolley: {
    category: 'Computers & Stands',
    tags: ['Heavy-duty build', 'On wheels', 'Room to room'],
  },
  podium: {
    category: 'Computers & Stands',
    tags: ['Smart lectern', 'Teaching', 'Seminars'],
    imgClass: 'object-top',
  },
  ptz: {
    category: 'Audio & Video',
    tags: ['Pan, tilt & zoom', 'Live streaming', 'Video calls'],
  },
  mic: {
    category: 'Audio & Video',
    tags: ['Ahuja & Sennheiser', 'Wired & wireless', 'Clear sound'],
  },
  aio: {
    category: 'Computers & Stands',
    tags: ['Screen + PC in one', 'Streaming', 'Video editing'],
  },
  ledwall: {
    category: 'Displays',
    tags: ['Outdoor bright', 'Advertising', 'Commercial use'],
  },
};

function ProductVisual({
  product,
  className = '',
  imgExtra = '',
}: {
  product: Product;
  className?: string;
  imgExtra?: string;
}) {
  const meta = productMeta[product.id];
  return (
    <div
      className={`relative overflow-hidden ${
        product.cutout
          ? 'bg-gradient-to-br from-white via-[#f3f6fd] to-[#dfe8f8]'
          : 'bg-slate-800'
      } ${className}`}
    >
      <img
        src={`/images/${product.id}.webp`}
        alt={product.alt}
        loading="lazy"
        className={`h-full w-full transition-transform duration-500 ease-out ${
          product.cutout
            ? 'object-contain p-3 mix-blend-multiply'
            : `object-cover ${meta.imgClass ?? 'object-center'}`
        } ${imgExtra}`}
      />
    </div>
  );
}

export default function Products({
  list,
  onToggle,
}: {
  list: ProductId[];
  onToggle: (id: ProductId) => void;
}) {
  const [category, setCategory] = useState<Category>('All');
  const [activeId, setActiveId] = useState<ProductId>(products[0].id);

  const visible =
    category === 'All'
      ? products
      : products.filter((p) => productMeta[p.id].category === category);

  const activeIndex = Math.max(
    0,
    visible.findIndex((p) => p.id === activeId)
  );
  const active = visible[activeIndex];
  const activeMeta = productMeta[active.id];
  const activeAdded = list.includes(active.id);

  const stepActive = (dir: -1 | 1) => {
    const next = visible[(activeIndex + dir + visible.length) % visible.length];
    setActiveId(next.id);
  };

  return (
    <section
      id="products"
      className="section relative overflow-x-clip bg-ink text-white"
    >
      {/* Subtle architectural background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_80%_15%,rgba(26,86,240,0.22),transparent_70%),radial-gradient(ellipse_40%_40%_at_10%_85%,rgba(251,146,60,0.08),transparent_70%)]"
      />

      <div className="wrap relative">
        {/* Header Row */}
        <div
          data-reveal
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              Hardware Showroom
            </p>
            <h2 className="h2 mt-3 !text-white">What we sell</h2>
            <p className="mt-3 max-w-xl text-base text-slate-300 sm:text-lg">
              Select any item to inspect it, add what you need to your list, and send it
              for a quote.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {list.length > 0 ? (
              <a
                href="#quote"
                className="btn btn-orange group shadow-lg shadow-orange-500/15"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  {list.length} {list.length === 1 ? 'item' : 'items'} in list
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            ) : (
              <div className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 text-sm text-slate-300">
                <ShoppingBag className="h-4 w-4 text-slate-400" />
                <span>0 items in list</span>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          data-reveal
          role="group"
          aria-label="Filter products by category"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {categories.map((cat) => {
            const count =
              cat === 'All'
                ? products.length
                : products.filter((p) => productMeta[p.id].category === cat).length;
            const selected = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  const nextList =
                    cat === 'All'
                      ? products
                      : products.filter((p) => productMeta[p.id].category === cat);
                  if (!nextList.some((p) => p.id === activeId)) {
                    setActiveId(nextList[0].id);
                  }
                }}
                aria-pressed={selected}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition duration-200 ${
                  selected
                    ? 'bg-cobalt text-white shadow-md shadow-cobalt/30'
                    : 'border border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/30 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none tabular-nums ${
                    selected ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-300'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Split Showroom */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] xl:gap-12">
          {/* Left: Interactive Catalog Ledger (Full cards on mobile, sleek ledger rows on desktop) */}
          <ul className="divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm">
            {visible.map((p, idx) => {
              const added = list.includes(p.id);
              const isActive = p.id === active.id;
              const meta = productMeta[p.id];
              const num = String(idx + 1).padStart(2, '0');

              return (
                <li
                  key={p.id}
                  onMouseEnter={() => setActiveId(p.id)}
                  className={`group relative transition-colors duration-200 ${
                    isActive
                      ? 'lg:bg-white/[0.08]'
                      : 'hover:bg-white/[0.04]'
                  }`}
                >
                  {/* Active left cobalt accent bar on desktop */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-3 left-0 hidden w-[3px] rounded-r-full bg-cobalt transition-opacity duration-200 lg:block ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <article className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
                    {/* Selectable row body (button on desktop; clean visual block on mobile) */}
                    <button
                      type="button"
                      onClick={() => setActiveId(p.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className="flex flex-1 items-start gap-4 text-left focus-visible:outline-offset-4 sm:items-center"
                    >
                      <ProductVisual
                        product={p}
                        className={`h-24 w-28 shrink-0 rounded-2xl border transition-all duration-300 sm:h-20 sm:w-24 lg:h-16 lg:w-24 ${
                          isActive
                            ? 'border-cobalt/70 ring-2 ring-cobalt/30'
                            : 'border-white/10 group-hover:border-white/25'
                        }`}
                        imgExtra="group-hover:scale-105"
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span className="font-mono text-xs font-semibold tabular-nums text-orange-400">
                            {num}
                          </span>
                          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                            {meta.category}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-white transition-colors group-hover:text-blue-200 sm:text-xl lg:text-lg">
                          {p.name}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-300 lg:line-clamp-2">
                          {p.text}
                        </p>
                      </div>
                    </button>

                    {/* Quick Add / Added action */}
                    <div className="flex shrink-0 items-center justify-end sm:pl-2">
                      <button
                        type="button"
                        onClick={() => onToggle(p.id)}
                        aria-pressed={added}
                        aria-label={`Add ${p.name} to list`}
                        className={`inline-flex min-h-[2.6rem] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition duration-200 active:scale-95 sm:w-auto ${
                          added
                            ? 'border border-orange-400/70 bg-orange-400 text-ink shadow-sm shadow-orange-400/20 hover:bg-orange-300'
                            : 'border border-white/20 bg-white/[0.06] text-white hover:border-cobalt hover:bg-cobalt'
                        }`}
                      >
                        {added ? (
                          <Check className="h-4 w-4" strokeWidth={2.75} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={2.5} />
                        )}
                        <span>{added ? 'Added' : 'Add'}</span>
                      </button>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>

          {/* Right: Sticky Live Spotlight Stage (Desktop) */}
          <aside
            aria-label="Selected product preview"
            className="hidden lg:sticky lg:top-24 lg:block"
          >
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.08] to-white/[0.03] shadow-2xl shadow-black/40 backdrop-blur-md">
              {/* Top stage bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold tabular-nums text-orange-400">
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(visible.length).padStart(2, '0')}
                  </span>
                  <span className="h-3.5 w-px bg-white/15" />
                  <span className="text-xs font-medium uppercase tracking-wider text-slate-300">
                    {activeMeta.category}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepActive(-1)}
                    aria-label="Previous product"
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-slate-200 transition hover:border-white/35 hover:bg-white/10 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepActive(1)}
                    aria-label="Next product"
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-slate-200 transition hover:border-white/35 hover:bg-white/10 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Animated stage content */}
              <div key={active.id} className="showroom-swap">
                <div className="relative p-5 pb-0">
                  <ProductVisual
                    product={active}
                    className={`aspect-[4/3] w-full rounded-2xl border border-white/10 ${
                      active.cutout ? 'p-4' : ''
                    }`}
                  />
                  {activeAdded && (
                    <span className="absolute right-8 top-8 inline-flex items-center gap-1.5 rounded-full bg-orange-400 px-3 py-1 text-xs font-bold text-ink shadow-md">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      In your list
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-white xl:text-[1.75rem]">
                    {active.name}
                  </h3>
                  <p className="mt-2.5 text-[0.975rem] leading-relaxed text-slate-300">
                    {active.text}
                  </p>

                  {/* Quick highlight pills */}
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {activeMeta.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium text-slate-200"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={() => onToggle(active.id)}
                      aria-pressed={activeAdded}
                      className={`btn flex-1 justify-center ${
                        activeAdded
                          ? 'border border-orange-400/70 bg-orange-400 text-ink hover:bg-orange-300'
                          : 'bg-cobalt text-white hover:bg-cobalt-dark'
                      }`}
                    >
                      {activeAdded ? (
                        <Check className="h-4 w-4" strokeWidth={2.75} />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={2.5} />
                      )}
                      {activeAdded ? 'Added to list' : 'Add to list'}
                    </button>

                    <a
                      href={list.length > 0 ? '#quote' : '#setups'}
                      className="btn border border-white/20 text-white hover:border-white/40 hover:bg-white/10"
                    >
                      {list.length > 0 ? 'Get quote' : 'See setups'}
                    </a>
                  </div>
                </div>
              </div>

              {/* Bottom step indicator */}
              <div className="flex items-center justify-center gap-1.5 pb-5">
                {visible.map((p) => {
                  const isCurrent = p.id === active.id;
                  const inList = list.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActiveId(p.id)}
                      aria-label={`Preview ${p.name}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        isCurrent
                          ? 'w-7 bg-cobalt'
                          : inList
                            ? 'w-2.5 bg-orange-400/80 hover:bg-orange-300'
                            : 'w-1.5 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
