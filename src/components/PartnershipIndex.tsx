"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SPONSORSHIP_TIERS } from "@/data/creator";

export function PartnershipIndex() {
  const [activeId, setActiveId] = useState(SPONSORSHIP_TIERS[0].id);
  const current =
    SPONSORSHIP_TIERS.find((t) => t.id === activeId) ?? SPONSORSHIP_TIERS[0];

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
      {/* Left: Interactive Awwwards Hairline Index */}
      <div className="lg:col-span-7">
        <div className="border-t border-[#121212]">
          {SPONSORSHIP_TIERS.map((tier) => {
            const isActive = tier.id === activeId;
            return (
              <div
                key={tier.id}
                onMouseEnter={() => setActiveId(tier.id)}
                onClick={() => setActiveId(tier.id)}
                className={`group cursor-pointer border-b border-[rgba(18,18,18,0.16)] py-7 transition-colors ${
                  isActive ? "text-[#121212]" : "text-[#5C574F]"
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-mono text-xs ${
                        isActive ? "text-[#A65322]" : "text-[#5C574F]"
                      }`}
                    >
                      {tier.index}
                    </span>
                    <h3 className="font-serif text-3xl tracking-tight transition-transform duration-300 group-hover:translate-x-1 md:text-4xl">
                      {tier.name}
                    </h3>
                  </div>
                  <span className="font-serif text-2xl md:text-3xl">
                    {tier.rateLabel}
                  </span>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 pl-9 text-xs uppercase tracking-[0.14em] text-[#5C574F]">
                  <span>{tier.format}</span>
                  <span>{tier.reach}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border border-[#121212] bg-[#121212] px-7 py-4 text-xs uppercase tracking-[0.18em] text-[#F4F0E8] transition-colors hover:bg-transparent hover:text-[#121212]"
          >
            Open Live Rate Calculator
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <span className="text-xs uppercase tracking-[0.16em] text-[#5C574F]">
            Custom multi-video Q1–Q2 retainers available
          </span>
        </div>
      </div>

      {/* Right: Sticky Live Hover Preview Card */}
      <div className="lg:col-span-5 lg:sticky lg:top-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="border border-[rgba(18,18,18,0.16)] bg-[#EAE4D7]/70"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#121212]">
              <img
                src={current.image}
                alt={current.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-7">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#A65322]">
                <span>{current.index} · Format Breakdown</span>
                <span>{current.turnaround}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#5C574F]">
                {current.summary}
              </p>
              <ul className="mt-5 space-y-2 border-t border-[rgba(18,18,18,0.14)] pt-5 text-xs text-[#121212]">
                {current.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#A65322]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?scope=${encodeURIComponent(
                  `${current.name} (${current.rateLabel})`
                )}`}
                className="mt-6 inline-flex items-center gap-1.5 border-b border-[#121212] pb-1 text-xs uppercase tracking-[0.18em] text-[#121212] hover:text-[#A65322] hover:border-[#A65322] transition-colors"
              >
                Request {current.name}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
