import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/12 bg-[#0B0B0B] text-[#F4F0E8]">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="font-serif text-4xl tracking-tight">
              Maren Lind
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9A958C]">
              Independent YouTube filmmaker &amp; creative studio producing
              documentary tech essays, brand integrations and high-retention
              vertical films from Melbourne.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A958C]">
              Navigation
            </p>
            <ul className="mt-5 space-y-3 text-sm text-[#F4F0E8]/85">
              <li>
                <Link href="/" className="hover:text-[#D4884E] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#D4884E] transition-colors">
                  Video Exhibition
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#D4884E] transition-colors">
                  Partnerships &amp; Rates
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#D4884E] transition-colors">
                  About &amp; Studio Gear
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D4884E] transition-colors">
                  Book a Campaign
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A958C]">
              Brand Partnerships
            </p>
            <a
              href="mailto:partnerships@marenlind.example"
              className="mt-5 inline-flex items-center gap-2 font-serif text-2xl italic text-[#F4F0E8] underline decoration-[#D4884E] underline-offset-4 hover:text-[#D4884E] transition-colors"
            >
              partnerships@marenlind.example
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <p className="mt-4 text-xs uppercase tracking-[0.16em] text-[#9A958C]">
              Melbourne · Tokyo · Worldwide Campaigns
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/12 pt-8 text-xs text-[#9A958C] sm:flex-row">
          <span>&copy; 2027 Maren Lind Studio. All rights reserved.</span>
          <span>YouTube · Instagram · TikTok · Direct Licensing</span>
        </div>
      </div>
    </footer>
  );
}
