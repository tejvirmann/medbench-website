import { PILOT_MAILTO } from "@/lib/site";

export default function Contact() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-3xl px-6 py-20 text-center md:py-28">
        <h2 className="font-serif text-3xl text-forest sm:text-4xl">
          Curious whether your AI tool would survive this?
        </h2>
        <p className="mt-4 text-lg text-forest-soft">
          We&apos;ll run a free benchmark on one model your department is
          currently evaluating, on cases you already have. No commitment, no
          data leaving your building.
        </p>
        <div className="mt-8">
          <a
            href={PILOT_MAILTO}
            className="inline-block rounded-full bg-sage px-8 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-sage-dark"
          >
            Request a Pilot
          </a>
        </div>
      </div>
    </section>
  );
}
