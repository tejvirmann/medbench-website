function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      className="mt-0.5 flex-shrink-0"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="9" fill="#4F7A6B" />
      <path
        d="M5 9.5L7.5 12L13 6.5"
        stroke="#FAF7F2"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const POINTS = [
  "Runs on-prem, on hardware you control",
  "No image, name, or identifier ever leaves the box",
  "Can run with no internet connection at all",
  "Changes nothing about your HIPAA posture",
];

const BADGES = ["HIPAA-safe", "IHE-aligned (DICOM)", "Zero PHI egress"];

export default function Security() {
  return (
    <section id="security" className="border-b border-border bg-cream-deep">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <div className="flex flex-wrap gap-2">
              {BADGES.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-sage/40 bg-sage-light px-3 py-1 text-xs font-semibold text-sage-dark"
                >
                  {badge}
                </span>
              ))}
            </div>
            <h2 className="mt-4 font-serif text-3xl text-forest sm:text-4xl">
              Nothing that identifies a patient ever leaves your building
            </h2>
            <p className="mt-4 text-lg text-forest-soft">
              MedBench runs on a machine inside your own network. It reads
              studies and reports already sitting in your systems, runs the
              comparison locally, and the only thing that ever leaves — if
              anything does — is the aggregate result.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-forest-soft">
              {POINTS.map((point) => (
                <li key={point} className="flex gap-3">
                  <CheckIcon />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-cream p-6">
            <div className="rounded-xl border border-dashed border-sage bg-sage-light/40 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-sage-dark">
                Inside your hospital&apos;s walls
              </p>
              <p className="mt-2 text-sm text-forest-soft">
                Your studies + the reports your radiologists already wrote
              </p>
              <div className="my-3 h-px bg-border" />
              <p className="text-sm text-forest-soft">
                The comparison runs entirely here, on a machine you control
              </p>
            </div>
            <div className="my-4 flex items-center justify-center text-2xl text-sage">
              ↓
            </div>
            <div className="rounded-xl border border-border bg-cream-deep p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-forest-soft">
                Outside
              </p>
              <p className="mt-2 text-sm text-forest-soft">
                A report: percentages, charts, plain language — never an
                image, a name, or an identifier
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
