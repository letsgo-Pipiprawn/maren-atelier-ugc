"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function VideoHero() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-[#1A1A1A] text-[#F5F2EB]">
      {reducedMotion ? (
        <img
          src="/hero-poster.jpg"
          alt="Sunlit studio table with ceramic vessel and travertine stone"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/hero-poster.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/55"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 pt-36 md:px-10 md:pb-28">
        <p className="text-xs uppercase tracking-[0.24em] text-[#F5F2EB]/85">
          Melbourne · Sydney UGC Studio
        </p>
        <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-[1.03] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          Editorial video built for modern brands.
        </h1>
        <div className="mt-10">
          <Link
            href="/work"
            className="inline-flex items-center gap-3 border border-[#F5F2EB]/80 bg-[#F5F2EB] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] transition-colors hover:bg-transparent hover:text-[#F5F2EB]"
          >
            Explore selected work
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
