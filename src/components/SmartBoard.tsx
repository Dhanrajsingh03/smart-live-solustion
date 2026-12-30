import { useEffect, useRef, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { boardShow } from '@/data/boardShow';
import type { ProductId } from '@/data/catalog';

// Where the glass sits in public/images/smart-board.webp
const SCREEN = { left: '7.715%', top: '5.768%', width: '84.571%', height: '50.251%' };
const count = boardShow.length;

/** The store's products, shown on the board like a counter display. */
export default function SmartBoard({ list, onToggle }: { list: ProductId[]; onToggle: (id: ProductId) => void }) {
  const [at, setAt] = useState(0);
  const [before, setBefore] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false); // the mouse or keyboard is on the screen
  const startX = useRef<number | null>(null);
  const item = boardShow[at];
  const added = list.includes(item.id);

  const show = (i: number) => {
    const next = (i + count) % count;
    if (next === at) return;
    setBefore(at);
    setAt(next);
  };
  const pick = (i: number) => {
    setPlaying(false);
    show(i);
  };

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  useEffect(() => {
    // Fetch the next photo early so the change is smooth
    new Image().src = `/images/${boardShow[(at + 1) % count].image}.webp`;
    if (!playing || hold) return;
    const t = setTimeout(() => {
      setBefore(at);
      setAt((at + 1) % count);
    }, 4000);
    return () => clearTimeout(t);
  }, [at, playing, hold]);

  return (
    <div role="group" aria-label="Products on the smart board">
      <div className="board-in relative mx-auto aspect-[1500/1420] max-w-[40rem]">
        <img src="/images/smart-board.webp" alt="Interactive smart board on a movable trolley stand" width="1500" height="1420" className="absolute inset-0 h-full w-full" />
        {/* The screen area of the board in the picture */}
        <div
          className="board-screen absolute touch-pan-y select-none overflow-hidden bg-ink text-white"
          style={SCREEN}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
          onPointerLeave={() => setHold(false)}
          onFocus={(e) => e.target.matches(':focus-visible') && setHold(true)}
          onBlur={() => setHold(false)}
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            const d = startX.current === null ? 0 : e.clientX - startX.current;
            startX.current = null;
            if (Math.abs(d) > 35) pick(at + (d < 0 ? 1 : -1));
          }}
          onPointerCancel={() => (startX.current = null)}
        >
          <div className="absolute inset-y-0 right-0 w-[60%] bg-white">
            {[...new Set([before, at])].map((i) => {
              const p = boardShow[i];
              return (
                <div key={p.id} aria-hidden={i !== at} className={`absolute inset-0 overflow-hidden bg-white ${i === at ? 'board-photo z-[1]' : ''}`}>
                  <img
                    src={`/images/${p.image}.webp`}
                    alt={p.alt}
                    draggable={false}
                    className={`h-full w-full ${p.cutout ? 'board-cutout object-contain pb-[30%] pl-[12%] pr-[4%] pt-[4%]' : 'object-cover'} ${i === at ? 'board-zoom' : ''}`}
                    style={{ objectPosition: p.focus }}
                  />
                </div>
              );
            })}
          </div>

          <div className="board-side absolute inset-y-0 left-0 z-[2] w-[46%] bg-ink">
            <div key={item.id} className="board-info absolute left-[10%] top-[10%] w-[78%]">
              <p className="board-title font-display font-bold leading-[1.15]">{item.name}</p>
              <p className="board-line text-slate-200">{item.line}</p>
              <button
                type="button"
                aria-pressed={added}
                aria-label={`Add ${item.name} to list`}
                onClick={() => {
                  setPlaying(false);
                  onToggle(item.id);
                }}
                className={`board-add inline-flex items-center gap-[0.35em] whitespace-nowrap rounded-full font-semibold transition-colors ${
                  added ? 'bg-white text-cobalt' : 'bg-orange-400 text-ink hover:bg-orange-300'
                }`}
              >
                {added ? <Check className="h-[1.15em] w-[1.15em]" /> : <Plus className="h-[1.15em] w-[1.15em]" />}
                {added ? 'Added' : 'Add to list'}
              </button>
            </div>
          </div>

          <div className="board-thumbs absolute inset-x-0 bottom-0 z-[3] flex justify-center gap-[1.4%] bg-ink/90 px-[2%] py-[1.8%]">
            {boardShow.map((p, i) => (
              <button
                key={p.id}
                type="button"
                aria-label={p.name}
                aria-current={i === at}
                onClick={() => pick(i)}
                className={`aspect-[3/2.2] w-[13%] overflow-hidden rounded-[0.35rem] bg-white transition duration-300 ${
                  i === at ? 'opacity-100 ring-2 ring-orange-400' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <img src={`/images/thumb/${p.image}.webp`} alt="" width="180" height="120" draggable={false} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
