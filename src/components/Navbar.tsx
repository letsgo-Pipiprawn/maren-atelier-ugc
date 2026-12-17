"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const overDarkHero = isHome && !scrolled && !menuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        overDarkHero
          ? "bg-transparent text-[#F5F2EB] border-b border-white/15"
          : "bg-[#F5F2EB]/95 backdrop-blur-md text-[#1A1A1A] border-b border-[rgba(26,26,26,0.14)]"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          className="font-serif text-2xl tracking-tight transition-opacity hover:opacity-75"
        >
          Maren Atelier
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm tracking-wide transition-opacity hover:opacity-65 ${
                  active ? "underline underline-offset-8 decoration-[#8C4A32]" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className={`border px-5 py-2 text-xs uppercase tracking-[0.18em] transition-colors ${
              overDarkHero
                ? "border-white/50 text-[#F5F2EB] hover:bg-[#F5F2EB] hover:text-[#1A1A1A]"
                : "border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
            }`}
          >
            Inquire
          </Link>
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[rgba(26,26,26,0.14)] bg-[#F5F2EB] px-6 py-8 text-[#1A1A1A] md:hidden">
          <div className="flex flex-col gap-6">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-serif text-3xl tracking-tight"
              >
                {item.label}
              </Link>
            ))}
            <div className="border-t border-[rgba(26,26,26,0.14)] pt-6 text-xs uppercase tracking-[0.18em] text-[#5A554E]">
              Melbourne &amp; Sydney · hello@marenatelier.example
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
