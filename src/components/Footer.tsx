import { NAV_LINKS } from "@/lib/site";

export default function Footer() {
  return (
    <footer>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="font-serif text-lg font-semibold text-forest">
            MedBench
          </span>
          <p className="mt-1 text-sm text-forest-soft">
            An independent check, before the contract is signed.
          </p>
        </div>
        <nav className="flex flex-wrap gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-forest-soft hover:text-forest"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-border px-6 py-6 text-center text-xs text-forest-soft">
        © {new Date().getFullYear()} MedBench. Not a diagnostic tool,
        certification, or substitute for your department&apos;s evaluation
        process.
      </div>
    </footer>
  );
}
