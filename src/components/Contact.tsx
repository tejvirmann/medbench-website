import { PILOT_MAILTO } from "@/lib/site";
import PilotForm from "@/components/PilotForm";

export default function Contact() {
  return (
    <section id="contact" className="border-b border-border">
      <div className="mx-auto max-w-2xl px-6 py-20 md:py-28">
        <div className="text-center">
          <h2 className="font-serif text-3xl text-forest sm:text-4xl">
            Curious whether your AI tool would survive this?
          </h2>
          <p className="mt-4 text-lg text-forest-soft">
            We&apos;ll run a free benchmark on one model your department is
            currently evaluating, on cases you already have. No commitment,
            no data leaving your building.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-white p-6 sm:p-8">
          <PilotForm />
        </div>

        <p className="mt-6 text-center text-sm text-forest-soft">
          Prefer email?{" "}
          <a
            href={PILOT_MAILTO}
            className="font-medium text-sage-dark underline-offset-4 hover:underline"
          >
            Reach out directly
          </a>
          .
        </p>
      </div>
    </section>
  );
}
