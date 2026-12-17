"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ArrowUpRight } from "lucide-react";
import { VIDEO_EXHIBITION, type VideoWork } from "@/data/creator";

const FILTERS = [
  "All Films",
  "YouTube Docs",
  "Brand Integrations",
  "Vertical Reels",
] as const;

export function VideoExhibition({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All Films");
  const [selected, setSelected] = useState<VideoWork | null>(null);

  const items =
    filter === "All Films"
      ? VIDEO_EXHIBITION
      : VIDEO_EXHIBITION.filter((v) => v.category === filter);

  const visibleItems = compact ? items.slice(0, 5) : items;

  return (
    <>
      <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#D4884E]">
            Video Exhibition
          </p>
          <h2 className="mt-3 font-serif text-5xl leading-[0.98] tracking-tight text-[#F4F0E8] md:text-7xl">
            Selected screenings
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((tab) => {
            const isActive = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`relative px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? "text-[#0B0B0B]"
                    : "text-[#9A958C] hover:text-[#F4F0E8]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="exhibition-pill"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 bg-[#F4F0E8]"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Screening Room Grid */}
      <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-12">
        {visibleItems.map((video, idx) => {
          const isLead = idx === 0 && filter === "All Films";
          const colSpan = isLead
            ? "md:col-span-12"
            : video.aspect === "9:16"
            ? "md:col-span-4"
            : "md:col-span-6";

          return (
            <motion.article
              layout
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelected(video)}
              className={`group cursor-pointer ${colSpan}`}
            >
              <div
                className={`relative overflow-hidden border border-white/12 bg-[#141414] ${
                  isLead
                    ? "aspect-[16/8.5]"
                    : video.aspect === "9:16"
                    ? "aspect-[3/4]"
                    : "aspect-[16/10]"
                }`}
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65" />

                {/* Top metadata bar */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#F4F0E8]/90">
                  <span className="border border-white/25 bg-black/50 px-3 py-1 backdrop-blur-sm">
                    {video.category}
                  </span>
                  <span className="bg-black/55 px-2.5 py-1 font-mono backdrop-blur-sm">
                    {video.duration}
                  </span>
                </div>

                {/* Center magnetic play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-black/45 text-[#F4F0E8] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#D4884E] group-hover:bg-[#D4884E] group-hover:text-[#0B0B0B]">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </div>
                </div>

                {/* Bottom info overlay on lead card */}
                {isLead && (
                  <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-between gap-4 md:bottom-8 md:left-8 md:right-8 md:flex-row md:items-end">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-[#D4884E]">
                        {video.brand} · {video.views}
                      </p>
                      <h3 className="mt-2 max-w-2xl font-serif text-3xl leading-tight text-[#F4F0E8] md:text-5xl">
                        {video.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#F4F0E8]">
                      Open Screening Notes
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </div>
                )}
              </div>

              {!isLead && (
                <div className="mt-4 flex items-start justify-between gap-4 border-b border-white/12 pb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#D4884E]">
                      {video.brand}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl leading-snug text-[#F4F0E8] transition-colors group-hover:text-[#D4884E]">
                      {video.title}
                    </h3>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-[#9A958C]">
                    {video.views}
                  </span>
                </div>
              )}
            </motion.article>
          );
        })}
      </div>

      {/* Interactive Screening Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-y-auto border border-white/15 bg-[#101010] text-[#F4F0E8] md:grid-cols-12"
            >
              <div className="relative bg-black md:col-span-7">
                <video
                  autoPlay
                  loop
                  controls
                  playsInline
                  poster={selected.thumbnail}
                  className="h-full max-h-[55vh] w-full object-cover md:max-h-none"
                >
                  <source src={selected.videoSrc} type="video/mp4" />
                </video>
              </div>

              <div className="flex flex-col justify-between p-6 md:col-span-5 md:p-8">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4884E]">
                      {selected.category} · {selected.year}
                    </span>
                    <button
                      type="button"
                      aria-label="Close modal"
                      onClick={() => setSelected(null)}
                      className="inline-flex h-8 w-8 items-center justify-center border border-white/20 text-[#F4F0E8] hover:border-[#D4884E] hover:text-[#D4884E]"
                    >
                      <X className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>

                  <h3 className="mt-4 font-serif text-3xl leading-tight">
                    {selected.title}
                  </h3>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#9A958C]">
                    {selected.brand}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/12 py-4 font-mono text-xs">
                    <div>
                      <span className="block text-[10px] uppercase text-[#9A958C]">
                        Performance
                      </span>
                      <span className="mt-1 block text-sm text-[#F4F0E8]">
                        {selected.views}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-[#9A958C]">
                        Retention
                      </span>
                      <span className="mt-1 block text-sm text-[#F4F0E8]">
                        {selected.watchTime}
                      </span>
                    </div>
                  </div>

                  <p className="mt-6 text-sm leading-relaxed text-[#9A958C]">
                    {selected.summary}
                  </p>

                  <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-[#F4F0E8]">
                    Campaign Deliverables
                  </p>
                  <ul className="mt-3 space-y-2 text-xs text-[#9A958C]">
                    {selected.deliverables.map((d) => (
                      <li key={d} className="border-l border-[#D4884E] pl-3">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?scope=${encodeURIComponent(selected.category)}`}
                  onClick={() => setSelected(null)}
                  className="mt-8 inline-flex items-center justify-center gap-2 border border-[#F4F0E8] bg-[#F4F0E8] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#0B0B0B] transition-colors hover:border-[#D4884E] hover:bg-[#D4884E]"
                >
                  Book a similar campaign
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
