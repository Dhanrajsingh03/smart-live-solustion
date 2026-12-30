import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

const contactInfo = [
  { icon: MapPin, label: 'Visit Us', value: '123 Tech Avenue, City Center' },
  { icon: Phone, label: 'Call Us', value: '+1 (555) 012-3456' },
  { icon: Mail, label: 'Email', value: 'hello@smartlivesolution.com' },
  { icon: Clock, label: 'Open Hours', value: 'Mon – Sat, 9:00 AM – 7:00 PM' },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', interest: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputCls =
    'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/20';

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden bg-slate-50">
      <div className="pointer-events-none absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-teal-300/25 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20 items-start">
          <div className="reveal">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-teal-600">
              Contact
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
              Let&apos;s Find The Right <span className="text-gradient">Solution</span> For You
            </h2>
            <p className="mt-5 text-slate-500 leading-relaxed max-w-lg">
              Need a smart board for your school, a full studio package, or security cameras for
              your business? Send us a message and our team will get back within one business day.
            </p>

            <div className="mt-10 space-y-5">
              {contactInfo.map(({ icon: Icon, label, value }, i) => (
                <div
                  key={label}
                  className="reveal flex items-center gap-4 group"
                  style={{ ['--reveal-delay' as string]: `${i * 80}ms` }}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-600 ring-1 ring-teal-200 transition-all duration-300 group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-slate-400">
                      {label}
                    </span>
                    <span className="block text-sm font-medium text-slate-900">{value}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal">
            {sent ? (
              <div className="flex h-full min-h-[26rem] flex-col items-center justify-center gap-4 rounded-3xl bg-white border border-slate-200 p-10 text-center shadow-xl shadow-teal-600/5 animate-fade-up">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h3 className="font-display text-2xl font-bold text-slate-900">Message Sent!</h3>
                <p className="max-w-sm text-sm text-slate-500">
                  Thanks for reaching out. Our team will contact you within one business day.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({ name: '', email: '', interest: '', message: '' });
                  }}
                  className="mt-2 rounded-full bg-slate-100 px-6 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl bg-white border border-slate-200 p-8 lg:p-10 space-y-5 shadow-xl shadow-teal-600/5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate-500">
                      Full Name
                    </label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Doe"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate-500">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="interest" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate-500">
                    I&apos;m Interested In
                  </label>
                  <select
                    id="interest"
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    className={`${inputCls} appearance-none`}
                  >
                    <option value="">Choose an option</option>
                    <option>Smart Boards</option>
                    <option>Cameras &amp; Lenses</option>
                    <option>Tripods &amp; Rigs</option>
                    <option>Drones</option>
                    <option>CCTV &amp; Security</option>
                    <option>Audio &amp; Wearables</option>
                    <option>Something Else</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us what you need..."
                    className={`${inputCls} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-teal-600/25 transition-all duration-300 hover:bg-teal-500 hover:shadow-teal-500/40"
                >
                  Send Message
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
