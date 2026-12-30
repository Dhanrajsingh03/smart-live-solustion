// Client ki details. Jo khaali hai wo website par nahi dikhega.
export const site = {
  name: 'Smart Live Solution',
  whatsapp: '919873691947', // country code ke saath, sirf digits
  phone: '+91 98736 91947',
  person: 'RB Singh',
  email: '',
  address:
    'Plot No. 106, Jakariyapur, beside Kalpana Hotel, opposite Metro Pillar No. 122, Pahari, Patna, Bihar 800007',
  hours: '',
};

export const phoneLink = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${site.address}`)}`;
export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
