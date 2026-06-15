"use client";

import { useState } from "react";
import { NAV_LINKS, PILOT_MAILTO } from "@/lib/site";

function LogoMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="28" height="28" rx="8" fill="#4F7A6B" />
      <rect x="7" y="14" width="4" height="7" rx="1" fill="#FAF7F2" />
      <rect x="13" y="9" width="4" height="12" rx="1" fill="#FAF7F2" />
      <rect x="19" y="6" width="4" height="15" rx="1" fill="#FAF7F2" opacity="0.5" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {open ? (
        <path d="M3 3L15 15M15 3L3 15" stroke="#1F2A24" strokeWidth="1.75" strokeLinecap="round" />
      ) : (
        <path d="M2 5H16M2 9H16M2 13H16" stroke="#1F2A24" strokeWidth="1.75" strokeLinecap="round" />
      )}
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <LogoMark />
          <span className="font-serif text-xl font-semibold tracking-tight text-forest">
            MedBench
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-forest-soft transition-colors hover:text-forest"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={PILOT_MAILTO}
            className="rounded-full bg-sage px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-sage-dark"
          >
            Request a Pilot
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <MenuIcon open={open} />
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-cream md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-forest-soft"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PILOT_MAILTO}
              onClick={() => setOpen(false)}
              className="rounded-full bg-sage px-5 py-2.5 text-center text-sm font-semibold text-cream"
            >
              Request a Pilot
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
