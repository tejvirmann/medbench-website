import { PILOT_MAILTO } from "@/lib/site";

export default function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[3fr_2fr] md:items-center md:py-28">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-dark">
            For radiology AI governance committees
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-forest sm:text-5xl md:text-6xl">
            Know if it works on your patients — before you sign.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-forest-soft">
            Before your department commits to an AI tool, MedBench runs it
            against your own historical studies and the reports your own
            radiologists already wrote — and hands your committee an
            independent, plain-language report. Not the vendor&apos;s slide
            deck. Yours.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={PILOT_MAILTO}
              className="rounded-full bg-sage px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-sage-dark"
            >
              Request a Pilot
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-semibold text-forest underline-offset-4 hover:underline"
            >
              See how it works →
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-forest-soft">
            A real example
          </p>
          <p className="mt-2 text-sm text-forest-soft">
            A flagship sepsis-prediction model, marketed at:
          </p>
          <p className="mt-1 font-serif text-4xl text-forest">~76% accuracy</p>
          <div className="my-4 h-px bg-border" />
          <p className="text-sm text-forest-soft">
            Independently validated across hundreds of hospitals at:
          </p>
          <p className="mt-1 font-serif text-4xl text-sage-dark">AUC 0.60–0.64</p>
          <p className="mt-4 text-xs text-forest-soft">
            Barely better than chance — undetected for years. Source: JAMA
            Internal Medicine.
          </p>
        </div>
      </div>
    </section>
  );
}
