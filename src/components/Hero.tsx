"use client";

import Image from "next/image";

const go = (href: string) =>
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

export default function Hero() {
  return (
    <section className="h-dvh flex flex-col md:flex-row">
      {/* Left — sf / about */}
      <button
        onClick={() => go("#about")}
        className="relative flex-1 overflow-hidden group cursor-pointer"
      >
        <Image
          src="/images/sf.png"
          alt="San Francisco"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          priority
        />
        <span className="absolute bottom-8 left-8 font-serif italic text-white/90 text-lg select-none">
          about
        </span>
      </button>

      {/* Right — firemen / work */}
      <button
        onClick={() => go("#work")}
        className="relative flex-1 overflow-hidden group cursor-pointer"
      >
        <Image
          src="/images/firemen.png"
          alt="Wildland firefighters"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          priority
        />
        <span className="absolute bottom-8 left-8 font-serif italic text-white/90 text-lg select-none">
          work
        </span>
      </button>
    </section>
  );
}
