export type ProductId = 'board' | 'ops' | 'trolley' | 'podium' | 'ptz' | 'mic' | 'aio' | 'ledwall';

export type Product = { id: ProductId; name: string; text: string; alt: string; cutout?: boolean };

export const products: Product[] = [
  { id: 'board', name: 'Interactive flat panel', text: 'A digital board to write on, open PDFs and play videos. For classrooms and offices, in various sizes.', alt: 'Interactive flat panels in five sizes', cutout: true },
  { id: 'ops', name: 'OPS mini PC', text: 'Slides into the interactive panel and turns it into a full computer. No separate CPU or wires.', alt: 'A compact mini PC', cutout: true },
  { id: 'trolley', name: 'Movable trolley stand', text: 'A heavy-duty stand on wheels. Move one panel safely from room to room.', alt: 'A large screen on a mobile stand in a meeting' },
  { id: 'podium', name: 'All-in-one digital podium', text: 'A smart lectern for teaching, seminars and presentations.', alt: 'A speaker at a podium with a microphone' },
  { id: 'ptz', name: 'PTZ camera', text: 'Turns, tilts and zooms to cover the class. For online teaching, live streaming and video calls.', alt: 'A Canon PTZ camera' },
  { id: 'mic', name: 'Microphone system', text: 'Ahuja and Sennheiser mics, wired and wireless, so every student hears clearly.', alt: 'A Sennheiser wireless microphone on a stand' },
  { id: 'aio', name: 'All-in-one desktop PC', text: 'Screen and computer in one body, for office work, streaming and video editing.', alt: 'An all-in-one desktop PC with keyboard and mouse', cutout: true },
  { id: 'ledwall', name: 'Outdoor LED video wall', text: 'A bright, large display for advertising and commercial use.', alt: 'A large LED video wall in a public square at night' },
];

export const productById = (id: ProductId) => products.find((p) => p.id === id)!;

export const setups: { name: string; text: string; image: string; alt: string; items: ProductId[] }[] = [
  {
    name: 'School smart classroom',
    text: 'For daily digital teaching. The trolley lets several classes share one panel.',
    image: 'setup-school',
    alt: 'A classroom in Chennai with desks and a wall-mounted screen',
    items: ['board', 'ops', 'trolley'],
  },
  {
    name: 'Coaching: offline and live together',
    text: 'Students in the room and online attend the same class.',
    image: 'setup-coaching',
    alt: 'A presenter speaking into a microphone beside a laptop',
    items: ['board', 'ops', 'podium', 'ptz', 'mic'],
  },
  {
    name: 'Studio for online teachers',
    text: 'Teach, record and edit your lessons in one room.',
    image: 'setup-studio',
    alt: 'Two people working on a lesson with a laptop',
    items: ['board', 'ptz', 'mic', 'aio'],
  },
];

export const faqs = [
  {
    q: 'Which panel size should I take?',
    a: 'Measure from the panel to the last bench. As a rule of thumb, a 65 inch panel stays readable up to about 16 feet, 75 inch up to about 18 feet and 86 inch up to about 21 feet. Send us your room size and we will help you choose.',
  },
  {
    q: 'Do I need an OPS mini PC with the panel?',
    a: 'Take one if you want to run full computer software directly on the panel. It fits into the slot of a panel that supports OPS, so there is no separate CPU. If you already have a laptop or computer, you can usually connect that instead.',
  },
  {
    q: 'Can I teach offline and go live at the same time?',
    a: 'Yes. Along with the panel you need a PTZ camera for the video, a microphone for clear sound and a computer to run the live class. The coaching setup above includes all of these.',
  },
  {
    q: 'Can one panel be used in more than one classroom?',
    a: 'Yes, with a movable trolley stand. The panel stays fixed on the stand and you roll it to the next room.',
  },
  {
    q: 'How do I get the price?',
    a: 'Add items to your list and send it on WhatsApp, or call us. The price depends on the size, configuration and quantity you need.',
  },
];

// These licences require the credit to stay on the page while the photo is in use.
export const photoCredits = [
  { what: 'Interactive panels', by: 'Gladwin Global', licence: 'CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:Interactive_LED_Flat_Panel_Display.png', licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { what: 'PTZ camera', by: 'TaurusEmerald', licence: 'CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:Canon_CR-N500_Indoor_4K_PTZ_Camera.jpg', licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { what: 'Microphone', by: 'A S M Jobaer', licence: 'CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:Sennheiser_evolution_wireless_handheld_microphone_with_orange_anti-roll_ring_on_a_stand_01.jpg', licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { what: 'Mini PC', by: 'viagallery.com', licence: 'CC BY 2.0', href: 'https://www.flickr.com/photos/15932083@N05/5763978867', licenceHref: 'https://creativecommons.org/licenses/by/2.0/' },
];
