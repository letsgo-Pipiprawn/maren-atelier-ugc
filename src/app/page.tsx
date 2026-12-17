import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VideoHero } from "@/components/VideoHero";
import { VideoExhibition } from "@/components/VideoExhibition";
import { PartnershipIndex } from "@/components/PartnershipIndex";
import { Reveal } from "@/components/Reveal";
import { BRAND_PARTNERS, AUDIENCE_GEO } from "@/data/creator";

export default function HomePage() {
  return (
    <>
      {/* Chapter 1: Monumental Cinema Video Hero */}
      <VideoHero />

      {/* Chapter 2: Brand Partner Marquee + Creator Audience & Position (Warm Bone Contrast) */}
      <section className="bg-[#F4F0E8] text-[#121212]">
        <div className="overflow-hidden border-b border-[rgba(18,18,18,0.14)] py-5">
          <div className="animate-marquee flex items-center gap-16 pr-16 text-xs uppercase tracking-[0.26em] text-[#5C574F]">
            {[...BRAND_PARTNERS, ...BRAND_PARTNERS].map((brand, i) => (
              <span key={`${brand}-${i}`} className="shrink-0">
                {brand}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden bg-[#121212]">
                <img
                  src="/images/portrait-creator.jpg"
                  alt="Maren Lind — YouTube Filmmaker & Creator"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#5C574F]">
                <span>Maren Lind · Melbourne Studio</span>
                <span>Est. 2021</span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <p className="text-xs uppercase tracking-[0.22em] text-[#A65322]">
                Audience &amp; Editorial Reach
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.06] tracking-tight md:text-6xl">
                Built for viewers who actually care how things are made.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#5C574F]">
                Every week, half a million designers, founders and creative
                professionals watch my deep-dive essays on cameras, creative
                tools, and tactile everyday objects—creating an unusually
                high-intent audience for brand partners.
              </p>

              {/* Verified Demographic Ledger */}
              <div className="mt-10 border-t border-[rgba(18,18,18,0.16)] pt-8">
                <div className="flex items-baseline justify-between text-xs uppercase tracking-[0.18em] text-[#5C574F]">
                  <span>Top Audience Regions</span>
                  <span>Core Age 25–34 (54%)</span>
                </div>
                <div className="mt-5 space-y-3.5">
                  {AUDIENCE_GEO.map((row) => (
                    <div key={row.region}>
                      <div className="flex justify-between text-xs">
                        <span className="font-medium">{row.region}</span>
                        <span className="font-mono text-[#5C574F]">
                          {row.pct}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-[2px] w-full bg-[rgba(18,18,18,0.12)]">
                        <div
                          className="h-full bg-[#121212]"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex items-center gap-8 text-xs uppercase tracking-[0.18em]">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 border-b border-[#121212] pb-1 hover:text-[#A65322] hover:border-[#A65322] transition-colors"
                >
                  Studio &amp; Gear List
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Chapter 3: Interactive Dark Cinema Video Exhibition */}
      <section className="bg-[#0B0B0B] py-24 text-[#F4F0E8] md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <VideoExhibition compact />
          <div className="mt-14 flex justify-end">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 border-b border-[#F4F0E8]/40 pb-1.5 text-xs uppercase tracking-[0.2em] text-[#F4F0E8] hover:border-[#D4884E] hover:text-[#D4884E] transition-colors"
            >
              View complete video archive
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* Chapter 4: Interactive Brand Partnerships & Sponsorship Index */}
      <section className="bg-[#F4F0E8] py-24 text-[#121212] md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#A65322]">
                  Collaboration Formats
                </p>
                <h2 className="mt-3 font-serif text-5xl leading-[0.98] tracking-tight md:text-7xl">
                  Partner with the studio
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#5C574F]">
                Hover or tap any format to inspect deliverables, expected reach,
                and transparent starting rates.
              </p>
            </div>
          </Reveal>

          <PartnershipIndex />
        </div>
      </section>

      {/* Chapter 5: Monumental Closing CTA */}
      <section className="border-t border-white/12 bg-[#0B0B0B] text-[#F4F0E8]">
        <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-[#D4884E]">
              Q1–Q2 Booking Calendar Open
            </p>
            <h2 className="mt-6 font-serif text-[clamp(3.2rem,8.4vw,8.4rem)] leading-[0.92] tracking-[-0.025em]">
              Let&apos;s make something
              <span className="block italic text-[#D4884E]">
                worth watching.
              </span>
            </h2>
            <div className="mt-12 flex flex-wrap items-center gap-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 border border-[#F4F0E8] bg-[#F4F0E8] px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#0B0B0B] transition-colors hover:border-[#D4884E] hover:bg-[#D4884E]"
              >
                Book a sponsorship slot
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 border-b border-white/35 pb-1 text-xs uppercase tracking-[0.18em] text-[#F4F0E8]/85 hover:border-[#D4884E] hover:text-[#D4884E] transition-colors"
              >
                Estimate campaign budget
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
