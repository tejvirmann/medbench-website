const STEPS = [
  {
    number: "01",
    title: "Define the task",
    body: 'Pick a clinical task — e.g. "detect pneumonia on chest X-rays in our ICU population."',
  },
  {
    number: "02",
    title: "Select the models",
    body: "Choose the tool a vendor is pitching you, plus any open-source models you want as a baseline.",
  },
  {
    number: "03",
    title: "Point at your data",
    body: "Connect cases your radiologists already read and reported on. Nothing new to label, nothing leaves your network.",
  },
  {
    number: "04",
    title: "Get your report",
    body: "A plain-language report: where the model agrees with your group, where it doesn't, and whether that gap holds steady across patient subgroups.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="font-serif text-3xl text-forest sm:text-4xl">
          How it works
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-forest-soft">
          A handful of clicks — pick the task, pick the model, point at a
          folder, press run. Closer to using a copy machine than learning a
          new piece of clinical software.
        </p>

        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.number}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-light font-serif text-sm font-semibold text-sage-dark">
                {step.number}
              </span>
              <h3 className="mt-4 font-serif text-lg text-forest">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-soft">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
