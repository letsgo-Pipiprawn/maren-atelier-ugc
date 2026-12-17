"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const initialScope = searchParams.get("scope") || "YouTube Mid-Roll Integration ($4,200)";

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    brand: "",
    scope: initialScope,
    launchWindow: "",
    notes: "",
  });

  useEffect(() => {
    const s = searchParams.get("scope");
    if (s) setForm((prev) => ({ ...prev, scope: s }));
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-white/18 bg-[#141414] p-10">
        <div className="inline-flex h-10 w-10 items-center justify-center border border-[#D4884E] text-[#D4884E]">
          <Check className="h-5 w-5" strokeWidth={1.5} />
        </div>
        <h2 className="mt-6 font-serif text-4xl">
          Campaign brief received, {form.name}.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#9A958C]">
          Thank you for reaching out regarding{" "}
          <span className="text-[#F4F0E8]">{form.scope}</span>. My producer will
          reply to <span className="text-[#F4F0E8]">{form.email}</span> within
          24 business hours with open Q1–Q2 publish dates and full audience
          analytics.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-8 border-b border-[#D4884E] pb-1 text-xs uppercase tracking-[0.18em] text-[#D4884E]"
        >
          Send another campaign brief
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="block text-xs uppercase tracking-[0.16em] text-[#9A958C]"
          >
            Your Name *
          </label>
          <input
            id="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Jordan Ellis"
            className="mt-2 w-full border-b border-white/25 bg-transparent py-3 text-sm text-[#F4F0E8] outline-none focus:border-[#D4884E]"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-xs uppercase tracking-[0.16em] text-[#9A958C]"
          >
            Work Email *
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="jordan@brand.com"
            className="mt-2 w-full border-b border-white/25 bg-transparent py-3 text-sm text-[#F4F0E8] outline-none focus:border-[#D4884E]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label
            htmlFor="brand"
            className="block text-xs uppercase tracking-[0.16em] text-[#9A958C]"
          >
            Brand / Agency
          </label>
          <input
            id="brand"
            type="text"
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })}
            placeholder="Linear / Sony Alpha"
            className="mt-2 w-full border-b border-white/25 bg-transparent py-3 text-sm text-[#F4F0E8] outline-none focus:border-[#D4884E]"
          />
        </div>
        <div>
          <label
            htmlFor="scope"
            className="block text-xs uppercase tracking-[0.16em] text-[#9A958C]"
          >
            Selected Sponsorship Scope
          </label>
          <input
            id="scope"
            type="text"
            value={form.scope}
            onChange={(e) => setForm({ ...form, scope: e.target.value })}
            className="mt-2 w-full border-b border-white/25 bg-transparent py-3 text-sm text-[#D4884E] outline-none focus:border-[#D4884E]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="window"
          className="block text-xs uppercase tracking-[0.16em] text-[#9A958C]"
        >
          Target Publish Window
        </label>
        <input
          id="window"
          type="text"
          value={form.launchWindow}
          onChange={(e) => setForm({ ...form, launchWindow: e.target.value })}
          placeholder="February 2027 product launch"
          className="mt-2 w-full border-b border-white/25 bg-transparent py-3 text-sm text-[#F4F0E8] outline-none focus:border-[#D4884E]"
        />
      </div>

      <div>
        <label
          htmlFor="notes"
          className="block text-xs uppercase tracking-[0.16em] text-[#9A958C]"
        >
          Campaign Goals &amp; Talking Points
        </label>
        <textarea
          id="notes"
          rows={4}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Share your product link, core message, and any tracking or whitelisting needs..."
          className="mt-2 w-full border-b border-white/25 bg-transparent py-3 text-sm text-[#F4F0E8] outline-none focus:border-[#D4884E]"
        />
      </div>

      <button
        type="submit"
        className="border border-[#F4F0E8] bg-[#F4F0E8] px-9 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#0B0B0B] transition-colors hover:border-[#D4884E] hover:bg-[#D4884E]"
      >
        Submit sponsorship brief
      </button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-36 pb-28 text-[#F4F0E8] md:pt-44">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#D4884E]">
              Brand Partnerships
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight md:text-6xl">
              Reserve an upcoming publish slot.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#9A958C]">
              I take on a maximum of four brand partnerships per month to keep
              editorial quality and viewer trust high. Replies go out within 24
              business hours.
            </p>
            <div className="mt-12 border-t border-white/15 pt-8">
              <p className="text-xs uppercase tracking-[0.18em] text-[#9A958C]">
                Direct Partnerships Desk
              </p>
              <a
                href="mailto:partnerships@marenlind.example"
                className="mt-2 block font-serif text-3xl italic text-[#F4F0E8] underline decoration-[#D4884E] underline-offset-4"
              >
                partnerships@marenlind.example
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <Suspense fallback={null}>
              <ContactFormInner />
            </Suspense>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
