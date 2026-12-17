import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(26,26,26,0.14)] bg-[#F5F2EB] text-[#1A1A1A]">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="font-serif text-3xl tracking-tight">
              Maren Atelier
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5A554E]">
              Independent UGC production studio filming natural-light product
              reels for skincare, fragrance and homeware brands.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#5A554E]">
              Index
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-[#8C4A32] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#8C4A32] transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#8C4A32] transition-colors">
                  Services &amp; Rates
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#8C4A32] transition-colors">
                  About Studio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#8C4A32] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#5A554E]">
              Direct Booking
            </p>
            <a
              href="mailto:hello@marenatelier.example"
              className="mt-4 block font-serif text-2xl italic underline decoration-[#8C4A32]/60 underline-offset-4 hover:text-[#8C4A32] transition-colors"
            >
              hello@marenatelier.example
            </a>
            <p className="mt-4 text-sm text-[#5A554E]">
              Collingwood, Melbourne · Shipping worldwide
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[rgba(26,26,26,0.14)] pt-8 text-xs text-[#5A554E] sm:flex-row">
          <span>&copy; 2027 Maren Atelier. All rights reserved.</span>
          <span>9:16 4K Daylight Production · Five-Day Turnaround</span>
        </div>
      </div>
    </footer>
  );
}
