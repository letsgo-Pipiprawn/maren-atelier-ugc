"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SPONSORSHIP_TIERS } from "@/data/creator";

const EXTRAS = [
  { id: "whitelist", label: "30-day Paid Social Whitelisting / Spark Ads", price: 1200 },
  { id: "exclusivity", label: "60-day Category Exclusivity", price: 1500 },
  { id: "shorts", label: "2 Additional Vertical Cutdowns (Reels & TikTok)", price: 950 },
  { id: "raw", label: "Raw 4K Cinema Log Footage Handover", price: 800 },
];

export default function ServicesPage() {
  const [selectedTierId, setSelectedTierId] = useState(SPONSORSHIP_TIERS[1].id);
  const [selectedExtras, setSelectedExtras] = useState<string[]>(["whitelist"]);

  const tier =
    SPONSORSHIP_TIERS.find((t) => t.id === selectedTierId) ??
    SPONSORSHIP_TIERS[0];

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const extrasTotal = EXTRAS.filter((e) => selectedExtras.includes(e.id)).reduce(
    (sum, e) => sum + e.price,
    0
  );
  const total = tier.rate + extrasTotal;
  const scopeSummary = `${tier.name} + ${selectedExtras.length} add-on(s) — Est. $${total.toLocaleString()}`;

  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-36 pb-28 text-[#F4F0E8] md:pt-44">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.22em] text-[#D4884E]">
            2027 Media Kit &amp; Rate Estimator
          </p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-[0.98] tracking-tight md:text-7xl">
            Transparent sponsorship formats &amp; live campaign estimator.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#9A958C]">
            Select your primary YouTube or vertical campaign format and optional
            usage rights below to calculate an instant estimate and carry your
            scope straight into a booking brief.
          </p>
        </Reveal>

        {/* Interactive Sponsorship Calculator */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#9A958C]">
                Step 01 · Choose Primary Format
              </p>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SPONSORSHIP_TIERS.map((item) => {
                  const active = item.id === selectedTierId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedTierId(item.id)}
                      className={`border p-6 text-left transition-colors ${
                        active
                          ? "border-[#D4884E] bg-[#161412]"
                          : "border-white/14 bg-[#111111] hover:border-white/35"
                      }`}
                    >
                      <div className="flex items-baseline justify-between">
                        <span className="font-mono text-xs text-[#D4884E]">
                          {item.index}
                        </span>
                        <span className="font-serif text-2xl">
                          {item.rateLabel}
                        </span>
                      </div>
                      <h2 className="mt-3 font-serif text-2xl">{item.name}</h2>
                      <p className="mt-2 text-xs text-[#9A958C]">
                        {item.format}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#9A958C]">
                Step 02 · Optional Licensing &amp; Add-ons
              </p>
              <div className="mt-5 divide-y divide-white/12 border-y border-white/12">
                {EXTRAS.map((extra) => {
                  const checked = selectedExtras.includes(extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      onClick={() => toggleExtra(extra.id)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#D4884E]"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`flex h-5 w-5 items-center justify-center border ${
                            checked
                              ? "border-[#D4884E] bg-[#D4884E] text-[#0B0B0B]"
                              : "border-white/30"
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5" strokeWidth={2} />}
                        </span>
                        <span className="text-sm">{extra.label}</span>
                      </div>
                      <span className="font-mono text-sm text-[#9A958C]">
                        +${extra.price.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sticky Live Quote Summary */}
          <div className="lg:col-span-5">
            <div className="border border-white/18 bg-[#F4F0E8] p-8 text-[#121212] lg:sticky lg:top-28">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#A65322]">
                Live Campaign Estimate
              </p>
              <h2 className="mt-3 font-serif text-4xl">{tier.name}</h2>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#5C574F]">
                {tier.reach} · {tier.turnaround}
              </p>

              <ul className="mt-6 space-y-2.5 border-y border-[rgba(18,18,18,0.14)] py-6 text-xs text-[#121212]">
                {tier.deliverables.map((d) => (
                  <li key={d}>· {d}</li>
                ))}
                {EXTRAS.filter((e) => selectedExtras.includes(e.id)).map((e) => (
                  <li key={e.id} className="text-[#A65322]">
                    + {e.label}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-[#5C574F]">
                  Estimated Total (USD)
                </span>
                <span className="font-serif text-5xl">
                  ${total.toLocaleString()}
                </span>
              </div>

              <Link
                href={`/contact?scope=${encodeURIComponent(scopeSummary)}`}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 border border-[#121212] bg-[#121212] px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#F4F0E8] transition-colors hover:bg-transparent hover:text-[#121212]"
              >
                Lock this scope in brief
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
