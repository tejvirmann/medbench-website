const GAPS = [
  {
    title: "Vendor numbers aren't your numbers",
    body: "Vendor A tested on one dataset, Vendor B on another. Different populations, different scanners, different disease prevalence. The comparison your committee is asked to make was never measured on your patients.",
  },
  {
    title: "Bias hides in the subgroups",
    body: "A model trained at another hospital can quietly perform worse for some of your patients — by age, sex, race, or scanner — and nobody discloses it, because nobody measured it.",
  },
  {
    title: "There's no governance artifact",
    body: "Your AI committee meets to decide which models to deploy. They have a vendor pitch deck. There is no equivalent of a clinical trial report — no standardized, independent document for the room.",
  },
];

export default function Problem() {
  return (
    <section id="gap" className="border-b border-border bg-cream-deep">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl text-forest sm:text-4xl">
            The gap nobody closes before you sign
          </h2>
          <p className="mt-4 text-lg text-forest-soft">
            If the most resourced company in health IT can overstate a
            flagship model&apos;s accuracy by fifteen points of AUC — for
            years, across hundreds of hospitals — what should you assume
            about the smaller vendor who walked into your department last
            month?
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {GAPS.map((gap) => (
            <div
              key={gap.title}
              className="rounded-2xl border border-border bg-cream p-6"
            >
              <h3 className="font-serif text-xl text-forest">{gap.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-forest-soft">
                {gap.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
