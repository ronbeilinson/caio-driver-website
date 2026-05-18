"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig, nav } from "@/data/content";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="w-full px-8 py-6 flex items-center justify-between">
        <Link
          href="/"
          className="font-sans font-semibold text-base text-ink hover:text-ink-light transition-colors"
        >
          {siteConfig.name}
        </Link>

        <nav className="hidden md:flex gap-8">
          {nav.links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-sans text-sm text-ink-light hover:text-ink transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden font-sans text-sm text-ink-light"
          aria-label="menu"
        >
          {open ? "close" : "menu"}
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 bg-paper flex flex-col gap-10 items-center justify-center">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="font-sans font-bold text-5xl text-ink"
          >
            home
          </Link>
          {nav.links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-sans font-bold text-5xl text-ink"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
