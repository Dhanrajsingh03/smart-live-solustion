import { Monitor, Camera, Radio, Video, Headphones, Cctv, Compass, Mic } from 'lucide-react';

const brands = [
  'Smart Boards',
  'DSLR & Mirrorless',
  'Drones',
  'Tripods & Rigs',
  'CCTV Systems',
  'Audio Gear',
  'Action Cameras',
  'Smart Home',
];

export default function BrandStrip() {
  const items = [...brands, ...brands];
  return (
    <div className="relative border-y border-slate-200 bg-slate-50 py-5 overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
      <div className="flex w-max animate-marquee gap-10">
        {items.map((b, i) => {
          const icons = [Monitor, Camera, Radio, Video, Cctv, Headphones, Video, Compass, Mic, Camera, Cctv, Monitor];
          const Icon = icons[i % icons.length];
          return (
            <span
              key={`${b}-${i}`}
              className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-widest text-slate-400 hover:text-teal-600 transition-colors whitespace-nowrap"
            >
              <Icon className="h-4 w-4 text-teal-500" />
              {b}
            </span>
          );
        })}
      </div>
    </div>
  );
}
