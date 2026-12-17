"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { WORK_ITEMS } from "@/data/site";

const CATEGORIES = ["All", "Fragrance", "Skincare", "Ritual", "Studio"] as const;

export default function WorkPage() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");
  const filtered =
    active === "All"
      ? WORK_ITEMS
      : WORK_ITEMS.filter((item) => item.category === active);

  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-[#8C4A32]">
            Selected Work
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.06] tracking-tight md:text-7xl">
            Vertical ad formats filmed in natural daylight.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5A554E]">
            A curated index of recent skincare, fragrance and ritual commissions
            delivered in 9:16 4K for TikTok, Instagram Reels and Meta paid
            social.
          </p>

          <div className="mt-12 flex flex-wrap gap-3 border-b border-[rgba(26,26,26,0.14)] pb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={`border px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors ${
                  active === cat
                    ? "border-[#1A1A1A] bg-[#1A1A1A] text-[#F5F2EB]"
                    : "border-[rgba(26,26,26,0.2)] text-[#5A554E] hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 space-y-24">
          {filtered.map((item, idx) => (
            <Reveal key={item.id}>
              <article className="grid grid-cols-1 gap-10 border-b border-[rgba(26,26,26,0.14)] pb-20 md:grid-cols-12 md:items-center">
                <div
                  className={
                    idx % 2 === 0
                      ? "md:col-span-6"
                      : "md:col-span-6 md:order-2"
                  }
                >
                  <div className="overflow-hidden bg-[#E2DDD2]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className={`w-full object-cover ${
                        item.aspect === "wide" ? "aspect-[16/10]" : "aspect-[4/5]"
                      }`}
                    />
                  </div>
                </div>

                <div
                  className={
                    idx % 2 === 0
                      ? "md:col-span-5 md:col-start-8"
                      : "md:col-span-5 md:order-1"
                  }
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8C4A32]">
                    {item.category} · {item.runtime}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">
                    {item.title}
                  </h2>
                  <p className="mt-5 text-sm leading-relaxed text-[#5A554E]">
                    {item.summary}
                  </p>

                  <dl className="mt-8 space-y-3 border-t border-[rgba(26,26,26,0.14)] pt-6 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5A554E]">Format</dt>
                      <dd className="text-right font-medium">{item.format}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5A554E]">Deliverables</dt>
                      <dd className="text-right">{item.deliverables}</dd>
                    </div>
                  </dl>

                  <Link
                    href="/contact"
                    className="mt-8 inline-flex items-center gap-2 border-b border-[#1A1A1A] pb-1 text-xs uppercase tracking-[0.18em] hover:text-[#8C4A32] hover:border-[#8C4A32] transition-colors"
                  >
                    Commission a similar format
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
