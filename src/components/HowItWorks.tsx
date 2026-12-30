const steps = [
  { title: 'Send your list', text: 'Choose items or a ready setup and send it on WhatsApp with your city.' },
  { title: 'Tell us about the room', text: 'Share the room size, number of students and whether you want to record or go live.' },
  { title: 'Get your quote', text: 'We suggest the right sizes and models, and send you the price.' },
  { title: 'Buy and set up', text: 'Visit the Patna store, or ask us about delivery and installation in your city.' },
];

export default function HowItWorks() {
  return (
    <section id="how" className="section bg-mist">
      <div className="wrap">
        <h2 data-reveal className="h2">From an empty room to a smart class</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ transitionDelay: `${i * 90}ms` }} className="border-t-[3px] border-cobalt pt-5">
              <span className="font-display text-2xl font-bold text-cobalt">{i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
