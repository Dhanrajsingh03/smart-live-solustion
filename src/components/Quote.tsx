import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { productById, type ProductId } from '@/data/catalog';
import { mapLink, phoneLink, site, whatsappLink } from '@/data/site';

const contacts = [
  { label: 'Call', value: site.phone && `${site.phone} (${site.person})`, href: phoneLink },
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { label: 'Store', value: site.address, href: mapLink },
  { label: 'Hours', value: site.hours },
].filter((c) => c.value);

export default function Quote({
  list,
  onToggle,
}: {
  list: ProductId[];
  onToggle: (id: ProductId) => void;
}) {
  const [link, setLink] = useState('');

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? '').trim();
    const lines = [
      `Hello ${site.name}, I want a quote.`,
      '',
      `Name: ${get('name')}`,
      `Phone: ${get('phone')}`,
      `City: ${get('city')}`,
      `For: ${get('type')}`,
      ...(list.length ? ['', 'Items:', ...list.map((id) => `- ${productById(id).name}`)] : []),
      ...(get('message') ? ['', get('message')] : []),
    ];
    const url = whatsappLink(lines.join('\n'));
    setLink(url);
    window.open(url, '_blank', 'noopener');
  };

  return (
    <section id="quote" className="section bg-ink text-white">
      <div className="wrap grid gap-10 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div>
          <h2 className="h2 !text-white">Get a price for your list</h2>
          <p className="mt-4 max-w-md text-lg text-slate-200">
            Fill in the form and your list opens in WhatsApp, ready to send.
          </p>

          <h3 className="mt-10 font-display font-semibold">Your list</h3>
          {list.length ? (
            <ul className="mt-3 divide-y divide-white/15 border-y border-white/15">
              {list.map((id) => (
                <li key={id} className="flex items-center justify-between py-1.5">
                  {productById(id).name}
                  <button type="button" onClick={() => onToggle(id)} aria-label={`Remove ${productById(id).name}`} className="p-2.5 text-slate-300 hover:text-white">
                    <X className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-slate-200">
              Nothing added yet. <a href="#products" className="underline underline-offset-4">Choose products</a>, or
              describe what you need in the message.
            </p>
          )}

          {contacts.length > 0 && (
            <dl className="mt-10 space-y-3">
              {contacts.map((c) => (
                <div key={c.label} className="flex gap-4">
                  <dt className="w-12 shrink-0 text-slate-300">{c.label}</dt>
                  <dd>{c.href ? <a href={c.href} className="underline underline-offset-4">{c.value}</a> : c.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <form onSubmit={submit} className="grid content-start gap-5 rounded-2xl bg-white p-6 text-ink sm:grid-cols-2 sm:p-8">
          <label className="field">Your name<input name="name" required autoComplete="name" /></label>
          <label className="field">
            Phone number
            <input name="phone" type="tel" required minLength={10} maxLength={16} autoComplete="tel" />
          </label>
          <label className="field">City<input name="city" required autoComplete="address-level2" /></label>
          <label className="field">
            What is it for?
            <select name="type">
              <option>School</option>
              <option>Coaching centre</option>
              <option>College or university</option>
              <option>Online teaching or YouTube</option>
              <option>Office or training room</option>
              <option>Advertising or commercial display</option>
            </select>
          </label>
          <label className="field sm:col-span-2">
            Room size, number of students or anything else (optional)
            <textarea name="message" rows={4} />
          </label>
          <button type="submit" className="btn btn-orange btn-lg justify-center sm:col-span-2">Send on WhatsApp</button>
          <p role="status" className="text-sm text-slate-700 empty:hidden sm:col-span-2">
            {link && (
              <>
                Your message is ready. Press send in WhatsApp to reach us. Didn&apos;t open?{' '}
                <a href={link} target="_blank" rel="noopener" className="font-semibold text-cobalt underline">Open WhatsApp</a>
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
