import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { STUDIO_GEAR } from "@/data/creator";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-36 pb-28 text-[#F4F0E8] md:pt-44">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden border border-white/12 bg-[#141414]">
              <img
                src="/images/portrait-creator.jpg"
                alt="Maren Lind portrait"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <p className="text-xs uppercase tracking-[0.22em] text-[#D4884E]">
              About Maren Lind
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight md:text-6xl">
              Cinema-grade storytelling with the honesty of an independent
              channel.
            </h1>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#9A958C]">
              <p>
                Started in 2021 from a single desk in Melbourne, my YouTube
                channel has grown to 482,000+ subscribers and 18.4M annual views
                by treating everyday creative tools, cameras, and lifestyle
                products with documentary curiosity instead of hype.
              </p>
              <p>
                Every brand integration is scripted, shot, and graded in-house
                using full-frame cinema cameras and calibrated tungsten light—so
                sponsored chapters earn the same viewer retention as organic
                episodes.
              </p>
            </div>

            <div className="mt-12 border-t border-white/15 pt-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#D4884E]">
                In-House Production Kit
              </p>
              <dl className="mt-5 divide-y divide-white/12 border-b border-white/12">
                {STUDIO_GEAR.map((g) => (
                  <div
                    key={g.label}
                    className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12"
                  >
                    <dt className="text-xs uppercase tracking-[0.16em] text-[#9A958C] sm:col-span-4">
                      {g.label}
                    </dt>
                    <dd className="text-sm text-[#F4F0E8] sm:col-span-8">
                      {g.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-2 border border-[#F4F0E8] bg-[#F4F0E8] px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#0B0B0B] transition-colors hover:border-[#D4884E] hover:bg-[#D4884E]"
            >
              Inquire for Q1–Q2
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-24">
          <div className="overflow-hidden border border-white/12">
            <img
              src="/images/yt-film-desk.jpg"
              alt="Dark walnut YouTube cinema production desk"
              className="aspect-[16/8.5] w-full object-cover"
            />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#9A958C]">
            Melbourne Main Studio · Sony FX3 Overhead &amp; Desk Rig
          </p>
        </Reveal>
      </div>
    </div>
  );
}
