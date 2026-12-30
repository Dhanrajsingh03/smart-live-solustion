import type { ProductId } from '@/data/catalog';

// Real product photos on the hero board, with short names and lines. Files are in public/images.
// The podium and trolley join when there are photos of them without people.
export const boardShow: { id: ProductId; image: string; name: string; line: string; alt: string; cutout?: boolean; focus?: string }[] = [
  { id: 'board', image: 'panel', name: 'Interactive flat panel', line: 'Write, open PDFs and play videos', alt: 'An interactive flat panel', cutout: true },
  { id: 'ptz', image: 'ptz', name: 'PTZ camera', line: 'Turns and zooms to cover the class', alt: 'A Canon PTZ camera' },
  { id: 'mic', image: 'mic', name: 'Mic system', line: 'Ahuja and Sennheiser, wired or wireless', alt: 'A Sennheiser wireless microphone' },
  { id: 'ops', image: 'ops', name: 'OPS mini PC', line: 'A computer that fits in your panel', alt: 'A compact mini PC', cutout: true },
  { id: 'aio', image: 'aio', name: 'All-in-one PC', line: 'Screen and computer in one body', alt: 'An all-in-one desktop PC', cutout: true },
  { id: 'ledwall', image: 'ledwall', name: 'LED video wall', line: 'Bright display for outdoor ads', alt: 'A large LED video wall at night' },
];
