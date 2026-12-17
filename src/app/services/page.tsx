import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PACKAGES, ADDONS, PROCESS_STEPS } from "@/data/site";

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-[#8C4A32]">
            Services &amp; Rates
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.06] tracking-tight md:text-7xl">
            Transparent production rates for consumer brands.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5A554E]">
            Organic posting on your brand channels is included in every booking.
            Add 30-day or 90-day paid social licensing only when scaling winning
            creatives.
          </p>
        </Reveal>

        {/* Editorial Hairline Rate Sheet (NOT SaaS pricing cards) */}
        <section className="mt-20 border-t border-[#1A1A1A]">
          {PACKAGES.map((pkg) => (
            <Reveal key={pkg.name}>
              <div className="grid grid-cols-1 gap-8 border-b border-[rgba(26,26,26,0.14)] py-12 md:grid-cols-12 md:items-start">
                <div className="md:col-span-4">
                  <h2 className="font-serif text-3xl md:text-4xl">{pkg.name}</h2>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#8C4A32]">
                    {pkg.subtitle}
                  </p>
                </div>

                <div className="md:col-span-5">
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#5A554E]">
                    {pkg.details.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-baseline justify-between md:col-span-3 md:flex-col md:items-end">
                  <span className="font-serif text-4xl">{pkg.price}</span>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 border-b border-[#1A1A1A] pb-1 text-xs uppercase tracking-[0.18em] hover:text-[#8C4A32] hover:border-[#8C4A32] transition-colors"
                  >
                    Book package
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </section>

        {/* Licensing & Add-ons */}
        <section className="mt-24 grid grid-cols-1 gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8C4A32]">
              Optional Licensing
            </p>
            <h2 className="mt-3 font-serif text-3xl">Usage &amp; Add-ons</h2>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-8">
            <dl className="border-t border-[rgba(26,26,26,0.14)]">
              {ADDONS.map((addon) => (
                <div
                  key={addon.label}
                  className="flex flex-col justify-between gap-2 border-b border-[rgba(26,26,26,0.14)] py-5 sm:flex-row sm:items-baseline"
                >
                  <dt className="text-sm">{addon.label}</dt>
                  <dd className="font-serif text-xl">{addon.price}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        {/* Workflow */}
        <section className="mt-28 border-t border-[rgba(26,26,26,0.14)] pt-20">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8C4A32]">
              Workflow
            </p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">
              How a shoot runs
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.08}>
                <div className="border-t border-[rgba(26,26,26,0.14)] pt-6">
                  <span className="font-serif text-2xl italic text-[#8C4A32]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A554E]">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
