"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Play, X } from "lucide-react";
import { CHANNEL_STATS } from "@/data/creator";

export function VideoHero() {
  const containerRef = useRef<HTMLElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.15]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <>
      <section
        ref={containerRef}
        className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0B0B0B] text-[#F4F0E8]"
      >
        {/* Resolution-proof right-stage 16:9 cinema canvas anchored below navbar (never clips subject headroom) */}
        <motion.div
          style={reducedMotion ? undefined : { y: videoY }}
          className="pointer-events-none absolute inset-x-0 top-16 bottom-20 flex items-center justify-end overflow-hidden md:top-20"
        >
          <div className="relative h-full w-full md:w-[76%] lg:w-[68%]">
            {reducedMotion ? (
              <img
                src="/hero-poster.jpg?v=3"
                alt="Maren Lind filming inside dark walnut cinema studio"
                fetchPriority="high"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                poster="/hero-poster.jpg?v=3"
                className="h-full w-full object-cover object-top"
              >
                <source src="/hero-bg.mp4?v=3" type="video/mp4" />
              </video>
            )}

            {/* Seamless 4-edge obsidian feathering so video melts into #0B0B0B with zero hard box */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/55 via-30% to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent via-25% to-[#0B0B0B]/60"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0B0B0B] to-transparent"
            />
          </div>
        </motion.div>

        {/* Subtle mobile readability scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/35 to-transparent md:hidden"
        />

        {/* Top spacer for fixed navbar */}
        <div className="h-24" />

        {/* Monumental editorial masthead anchored in left safe zone */}
        <motion.div
          style={
            reducedMotion ? undefined : { y: contentY, opacity: contentOpacity }
          }
          className="relative z-10 mx-auto w-full max-w-7xl px-6 py-12 md:px-10"
        >
          <div className="inline-flex items-center gap-2.5 border border-white/20 bg-black/45 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4884E]" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#F4F0E8]/90">
              Booking Q1–Q2 Brand Sponsorships
            </span>
          </div>

          <h1 className="mt-6 max-w-4xl font-serif text-[clamp(3.8rem,9.2vw,9.4rem)] leading-[0.9] tracking-[-0.03em] text-[#F4F0E8]">
            Films that make
            <span className="block italic text-[#D4884E]">
              products iconic.
            </span>
          </h1>

          <div className="mt-10 flex flex-col items-start gap-8">
            <p className="max-w-md text-sm leading-relaxed text-[#F4F0E8]/82 md:text-base">
              YouTube filmmaker &amp; creative director crafting documentary
              essays, native brand integrations, and high-retention vertical
              campaigns for design-led tech and lifestyle brands.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setReelOpen(true)}
                className="inline-flex items-center gap-3 border border-[#F4F0E8] bg-[#F4F0E8] px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#0B0B0B] transition-colors hover:border-[#D4884E] hover:bg-[#D4884E]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Watch 2027 Showreel
              </button>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 border border-white/35 bg-black/40 px-7 py-4 text-xs uppercase tracking-[0.18em] text-[#F4F0E8] backdrop-blur-sm transition-colors hover:border-[#F4F0E8]"
              >
                Media Kit &amp; Rates
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Bottom live channel ledger */}
        <div className="relative z-10 border-t border-white/15 bg-[#0B0B0B]/80 backdrop-blur-md">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/12 px-6 md:grid-cols-4 md:px-10">
            {CHANNEL_STATS.map((stat) => (
              <div key={stat.label} className="py-5 pr-4 pl-4 first:pl-0">
                <p className="font-serif text-3xl tracking-tight text-[#F4F0E8] md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#9A958C]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Showreel Lightbox Modal */}
      <AnimatePresence>
        {reelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md md:p-10"
            onClick={() => setReelOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl border border-white/15 bg-[#0B0B0B]"
            >
              <div className="flex items-center justify-between border-b border-white/12 px-6 py-4">
                <span className="text-xs uppercase tracking-[0.2em] text-[#9A958C]">
                  Maren Lind · 2027 Director&apos;s Showreel (1080p)
                </span>
                <button
                  type="button"
                  aria-label="Close showreel"
                  onClick={() => setReelOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center border border-white/20 text-[#F4F0E8] hover:border-[#D4884E] hover:text-[#D4884E]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
              <div className="aspect-video w-full bg-black">
                <video
                  autoPlay
                  loop
                  controls
                  playsInline
                  poster="/hero-poster.jpg?v=3"
                  className="h-full w-full object-cover"
                >
                  <source src="/hero-bg.mp4?v=3" type="video/mp4" />
                </video>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
