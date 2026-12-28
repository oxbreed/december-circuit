export type HubFaq = { question: string; answer: string };

export type HubEditorialCopy = {
  vibe: string;
  bestFor: string;
  gettingAround: string;
  stayNightlife: string;
  faqs: HubFaq[];
};

export function HubEditorial({ copy }: { copy: HubEditorialCopy }) {
  const notes = [
    ["The vibe", copy.vibe],
    ["Best for", copy.bestFor],
    ["Getting around", copy.gettingAround],
    ["Stay and nights out", copy.stayNightlife],
  ] as const;

  return (
    <section className="mt-12">
      <h2 className="font-display text-3xl tracking-tight">Plan this stop</h2>
      <dl className="mt-6 grid gap-4 md:grid-cols-2">
        {notes.map(([label, text]) => (
          <div key={label} className="border border-ink/15 bg-chart px-5 py-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-oxide">{label}</dt>
            <dd className="mt-3 text-sm leading-7 text-muted">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function HubFaqList({ items }: { items: HubFaq[] }) {
  return (
    <section id="faq" className="mt-14 border-t border-ink/10 pt-10">
      <h2 className="font-display text-3xl tracking-tight">FAQ</h2>
      <dl className="mt-6 grid gap-6">
        {items.map((item) => (
          <div key={item.question} className="border border-ink/15 bg-chart px-5 py-5">
            <dt className="font-display text-2xl leading-tight tracking-tight">{item.question}</dt>
            <dd className="mt-2 text-sm leading-7 text-muted">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
