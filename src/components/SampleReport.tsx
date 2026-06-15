const ROWS = [
  { group: "Overall", auc: "0.81", sensitivity: "0.78", specificity: "0.74" },
  { group: "Women, 60+", auc: "0.69", sensitivity: "0.61", specificity: "0.71" },
  { group: "Scanner B", auc: "0.77", sensitivity: "0.73", specificity: "0.72" },
];

export default function SampleReport() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[2fr_3fr] md:items-center">
          <div>
            <h2 className="font-serif text-3xl text-forest sm:text-4xl">
              One report, written for the room
            </h2>
            <p className="mt-4 text-lg text-forest-soft">
              AUC, sensitivity, and specificity — broken down by age, sex,
              race, and scanner. The subgroup gaps are the headline, not a
              footnote.
            </p>
            <p className="mt-4 text-lg font-medium text-forest">
              &ldquo;Model B performs 12% worse for women over 60.&rdquo;
            </p>
            <p className="mt-2 text-sm text-forest-soft">
              A governance-ready report your committee can sign off on — not
              a dashboard you have to learn.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-sage-light text-forest">
                <tr>
                  <th className="px-4 py-3 font-semibold">Subgroup</th>
                  <th className="px-4 py-3 font-semibold">AUC</th>
                  <th className="px-4 py-3 font-semibold">Sensitivity</th>
                  <th className="px-4 py-3 font-semibold">Specificity</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, i) => (
                  <tr
                    key={row.group}
                    className={i !== ROWS.length - 1 ? "border-b border-border" : ""}
                  >
                    <td className="px-4 py-3 font-medium text-forest">
                      {row.group}
                    </td>
                    <td className="px-4 py-3 text-forest-soft">{row.auc}</td>
                    <td className="px-4 py-3 text-forest-soft">
                      {row.sensitivity}
                    </td>
                    <td className="px-4 py-3 text-forest-soft">
                      {row.specificity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-border bg-cream-deep px-4 py-3 text-xs text-forest-soft">
              Illustrative sample — your report is built from your own cases.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
