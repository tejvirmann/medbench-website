const POINTS = [
  {
    number: "01",
    title: "One document, not a dashboard",
    body: "Your AI committee gets a report they can read once, print, and attach to the meeting minutes — not a login, and not a new tool to learn.",
  },
  {
    number: "02",
    title: "Independent, not vendor-graded",
    body: "We don't sell the AI you're evaluating. The benchmark is run by a neutral third party, on your own cases — so nobody is grading their own work.",
  },
  {
    number: "03",
    title: "Nothing new to label",
    body: "It runs on studies your radiologists already read and reported on. No annotation project, no extra workload for your team.",
  },
];

export default function Differentiators() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="font-serif text-3xl text-forest sm:text-4xl">
          What a vendor demo can&apos;t give you
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {POINTS.map((point) => (
            <div key={point.number}>
              <span className="font-serif text-sm font-semibold text-sage-dark">
                {point.number}
              </span>
              <h3 className="mt-2 font-serif text-xl text-forest">
                {point.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-forest-soft">
                {point.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
