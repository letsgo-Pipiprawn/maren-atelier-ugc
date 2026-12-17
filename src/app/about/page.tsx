import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const STUDIO_KIT = [
  { label: "Camera", value: "4K 30fps / 60fps vertical masters, natural log profile" },
  { label: "Audio", value: "Wireless lapel microphone + room-tone direct capture" },
  { label: "Lighting", value: "North-facing Melbourne window daylight & linen diffusion" },
  { label: "Surfaces", value: "Honed travertine, smoked oak, raw plaster & stoneware" },
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:items-start">
          <Reveal className="md:col-span-5">
            <div className="overflow-hidden bg-[#E2DDD2]">
              <img
                src="/images/portrait-creator.jpg"
                alt="Maren Lind in sunlit Melbourne apartment studio"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8C4A32]">
              About Maren Lind
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.08] tracking-tight md:text-6xl">
              Quiet, tactile product storytelling filmed at home.
            </h1>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#5A554E]">
              <p>
                Maren Atelier is an independent Melbourne UGC studio founded by
                Maren Lind. After five years art-directing print lookbooks and
                packaging shoots, I moved into short-form vertical video to give
                modern consumer brands ad creative that feels editorial rather
                than shouty.
              </p>
              <p>
                Every commission is filmed in natural morning light inside a
                sunlit Collingwood apartment—pairing calm pacing, tactile sound
                design and clear three-second hooks that hold attention in paid
                feeds.
              </p>
            </div>

            <dl className="mt-12 border-t border-[rgba(26,26,26,0.14)]">
              {STUDIO_KIT.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 border-b border-[rgba(26,26,26,0.14)] py-4 sm:grid-cols-12"
                >
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#5A554E] sm:col-span-4">
                    {row.label}
                  </dt>
                  <dd className="text-sm sm:col-span-8">{row.value}</dd>
                </div>
              ))}
            </dl>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-2 border border-[#1A1A1A] bg-[#1A1A1A] px-7 py-3.5 text-xs uppercase tracking-[0.18em] text-[#F5F2EB] transition-colors hover:bg-transparent hover:text-[#1A1A1A]"
            >
              Start a brief
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-24">
          <div className="overflow-hidden bg-[#E2DDD2]">
            <img
              src="/images/work-studio.jpg"
              alt="Minimalist natural-light filming desk by window"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#5A554E]">
            Collingwood Apartment Studio · Morning Window Daylight
          </p>
        </Reveal>
      </div>
    </div>
  );
}
