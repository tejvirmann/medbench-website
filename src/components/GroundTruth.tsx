export default function GroundTruth() {
  return (
    <section id="method" className="border-b border-border bg-cream-deep">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl text-forest sm:text-4xl">
            The question isn&apos;t &ldquo;is the AI right&rdquo;
          </h2>
          <p className="mt-4 text-lg text-forest-soft">
            Radiologists don&apos;t always agree with each other — that&apos;s
            a documented, accepted fact of daily practice, not a footnote. So
            what does it even mean for an AI&apos;s call to &ldquo;match&rdquo;
            a report your department wrote, on a day your own group might
            have split?
          </p>
          <p className="mt-4 text-lg text-forest-soft">
            MedBench doesn&apos;t pretend there&apos;s one sacred truth to
            grade an AI against. It measures the AI with the same yardstick
            your department already lives by: the spread of your own
            radiologists&apos; reads on the same cases.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-cream p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-forest-soft">
              Your department, today
            </p>
            <p className="mt-3 font-serif text-3xl text-forest">
              ~15% disagreement
            </p>
            <p className="mt-2 text-sm text-forest-soft">
              How often two of your own radiologists already read the same
              case differently.
            </p>
          </div>
          <div className="rounded-2xl border border-sage bg-cream p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-sage-dark">
              The model, on your data
            </p>
            <p className="mt-3 font-serif text-3xl text-forest">
              Inside or outside that range?
            </p>
            <p className="mt-2 text-sm text-forest-soft">
              Disagreeing about as much as one more colleague would is a
              fundamentally different finding than disagreeing 40% of the
              time.
            </p>
          </div>
        </div>

        <p className="mt-8 max-w-2xl text-lg font-medium text-forest">
          The question was never &ldquo;is the AI right.&rdquo; It&apos;s
          &ldquo;does this argue with you about as much as you already argue
          with each other — or wildly more.&rdquo;
        </p>
      </div>
    </section>
  );
}
