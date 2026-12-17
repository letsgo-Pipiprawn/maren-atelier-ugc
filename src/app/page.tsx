import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VideoHero } from "@/components/VideoHero";
import { Reveal } from "@/components/Reveal";
import { WORK_ITEMS } from "@/data/site";

export default function HomePage() {
  const featured = WORK_ITEMS.slice(0, 2);

  return (
    <>
      {/* Section 1: Cinematic Video Hero */}
      <VideoHero />

      {/* Section 2: Short Brand Statement */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
            <div className="md:col-span-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#8C4A32]">
                Studio Position
              </p>
            </div>
            <div className="md:col-span-8">
              <h2 className="font-serif text-4xl leading-[1.12] tracking-tight md:text-5xl">
                Short-form product films shot in real morning light, never on a
                sterile studio set.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5A554E]">
                Maren Atelier partners with skincare, fragrance and object
                brands to produce tactile 9:16 reels structured for paid social
                testing and organic retention.
              </p>
              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[rgba(26,26,26,0.14)] pt-8 sm:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#5A554E]">
                    Turnaround
                  </p>
                  <p className="mt-1 font-serif text-2xl">5 Working Days</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#5A554E]">
                    Format
                  </p>
                  <p className="mt-1 font-serif text-2xl">9:16 4K Masters</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#5A554E]">
                    Starting Rate
                  </p>
                  <p className="mt-1 font-serif text-2xl">$320 / Concept</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 3: Selected Work & Services Preview (Asymmetric Editorial Grid) */}
      <section className="border-t border-[rgba(26,26,26,0.14)] bg-[#EDE8DD]/60 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 pb-14 md:flex-row md:items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#8C4A32]">
                  Selected Commissions
                </p>
                <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">
                  Recent vertical studies
                </h2>
              </div>
              <div className="flex items-center gap-8 text-xs uppercase tracking-[0.18em]">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 border-b border-[#1A1A1A] pb-1 hover:text-[#8C4A32] hover:border-[#8C4A32] transition-colors"
                >
                  Full archive
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 border-b border-[rgba(26,26,26,0.3)] pb-1 text-[#5A554E] hover:text-[#1A1A1A] transition-colors"
                >
                  View rates
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
            <Reveal className="md:col-span-7">
              <Link href="/work" className="group block">
                <div className="overflow-hidden bg-[#E2DDD2]">
                  <img
                    src={featured[0].image}
                    alt={featured[0].title}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[rgba(26,26,26,0.14)] pb-4">
                  <h3 className="font-serif text-2xl">{featured[0].title}</h3>
                  <span className="text-xs uppercase tracking-[0.16em] text-[#5A554E]">
                    {featured[0].category} · {featured[0].runtime}
                  </span>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={0.12} className="md:col-span-5 md:mt-20">
              <Link href="/work" className="group block">
                <div className="overflow-hidden bg-[#E2DDD2]">
                  <img
                    src={featured[1].image}
                    alt={featured[1].title}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[rgba(26,26,26,0.14)] pb-4">
                  <h3 className="font-serif text-2xl">{featured[1].title}</h3>
                  <span className="text-xs uppercase tracking-[0.16em] text-[#5A554E]">
                    {featured[1].category} · {featured[1].runtime}
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 4: Credibility Proof (Restrained Editorial Quote & Categories) */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#8C4A32]">
                Production Note
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#5A554E]">
                <li className="border-b border-[rgba(26,26,26,0.14)] pb-2.5">
                  Skincare &amp; Botanical Formulation
                </li>
                <li className="border-b border-[rgba(26,26,26,0.14)] pb-2.5">
                  Fine Fragrance &amp; Home Objects
                </li>
                <li className="border-b border-[rgba(26,26,26,0.14)] pb-2.5">
                  Pantry, Beverage &amp; Daily Rituals
                </li>
              </ul>
            </div>
            <div className="md:col-span-8">
              <blockquote className="font-serif text-3xl italic leading-snug text-[#1A1A1A] md:text-4xl">
                &ldquo;Every parcel ships back as clean 4K masters, alternate
                three-second hooks and still frames our media buyer can test the
                same afternoon.&rdquo;
              </blockquote>
              <p className="mt-6 text-xs uppercase tracking-[0.18em] text-[#5A554E]">
                Creative Director · Melbourne Skincare Partner
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 5: Minimal Closing CTA */}
      <section className="border-t border-[rgba(26,26,26,0.14)] bg-[#1A1A1A] text-[#F5F2EB]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-10 px-6 py-24 md:flex-row md:items-end md:px-10 md:py-28">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#F5F2EB]/65">
              Next Month&apos;s Calendar
            </p>
            <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight md:text-6xl">
              Reserve a daylight shoot window.
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 border border-[#F5F2EB] bg-[#F5F2EB] px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] transition-colors hover:bg-transparent hover:text-[#F5F2EB]"
          >
            Send a brief
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </>
  );
}
