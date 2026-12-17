"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    brand: "",
    packageName: "Ad Testing Trio ($860)",
    timeline: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8C4A32]">
              Project Inquiry
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.06] tracking-tight md:text-6xl">
              Book a shoot for next month.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#5A554E]">
              Share your product link, preferred package and target launch
              window. Replies go out within one business day with the Melbourne
              parcel shipping address and next open filming slot.
            </p>

            <div className="mt-12 space-y-4 border-t border-[rgba(26,26,26,0.14)] pt-8 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#5A554E]">
                  Direct Email
                </p>
                <a
                  href="mailto:hello@marenatelier.example"
                  className="mt-1 block font-serif text-2xl italic underline decoration-[#8C4A32]/60 underline-offset-4"
                >
                  hello@marenatelier.example
                </a>
              </div>
              <div className="pt-2 text-[#5A554E]">
                Collingwood, Melbourne VIC · Worldwide parcel intake
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
            {submitted ? (
              <div className="border border-[rgba(26,26,26,0.18)] bg-[#EDE8DD]/70 p-10">
                <div className="inline-flex h-10 w-10 items-center justify-center border border-[#1A1A1A]">
                  <Check className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h2 className="mt-6 font-serif text-3xl">
                  Brief received, {form.name}.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5A554E]">
                  Thank you for reaching out regarding{" "}
                  <span className="text-[#1A1A1A]">{form.packageName}</span>. I
                  will reply to{" "}
                  <span className="text-[#1A1A1A]">{form.email}</span> within
                  one business day with open filming dates and shipping details.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 border-b border-[#1A1A1A] pb-1 text-xs uppercase tracking-[0.18em]"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs uppercase tracking-[0.16em] text-[#5A554E]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Claire Bennett"
                      className="mt-2 w-full border-b border-[rgba(26,26,26,0.28)] bg-transparent py-3 text-sm outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs uppercase tracking-[0.16em] text-[#5A554E]"
                    >
                      Work Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="claire@brand.com"
                      className="mt-2 w-full border-b border-[rgba(26,26,26,0.28)] bg-transparent py-3 text-sm outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brand"
                      className="block text-xs uppercase tracking-[0.16em] text-[#5A554E]"
                    >
                      Brand or Website
                    </label>
                    <input
                      id="brand"
                      type="text"
                      value={form.brand}
                      onChange={(e) =>
                        setForm({ ...form, brand: e.target.value })
                      }
                      placeholder="solisbotanicals.com"
                      className="mt-2 w-full border-b border-[rgba(26,26,26,0.28)] bg-transparent py-3 text-sm outline-none focus:border-[#1A1A1A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="package"
                      className="block text-xs uppercase tracking-[0.16em] text-[#5A554E]"
                    >
                      Preferred Package
                    </label>
                    <select
                      id="package"
                      value={form.packageName}
                      onChange={(e) =>
                        setForm({ ...form, packageName: e.target.value })
                      }
                      className="mt-2 w-full border-b border-[rgba(26,26,26,0.28)] bg-[#F5F2EB] py-3 text-sm outline-none focus:border-[#1A1A1A]"
                    >
                      <option>Single Concept ($320)</option>
                      <option>Ad Testing Trio ($860)</option>
                      <option>Monthly Five-Pack ($1,540)</option>
                      <option>Custom Retainer</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="timeline"
                    className="block text-xs uppercase tracking-[0.16em] text-[#5A554E]"
                  >
                    Target Launch Window
                  </label>
                  <input
                    id="timeline"
                    type="text"
                    value={form.timeline}
                    onChange={(e) =>
                      setForm({ ...form, timeline: e.target.value })
                    }
                    placeholder="Late January 2027"
                    className="mt-2 w-full border-b border-[rgba(26,26,26,0.28)] bg-transparent py-3 text-sm outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-xs uppercase tracking-[0.16em] text-[#5A554E]"
                  >
                    Product &amp; Creative Notes
                  </label>
                  <textarea
                    id="notes"
                    rows={4}
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    placeholder="Tell me about the product, key textures or hooks you want to test..."
                    className="mt-2 w-full border-b border-[rgba(26,26,26,0.28)] bg-transparent py-3 text-sm outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                <button
                  type="submit"
                  className="border border-[#1A1A1A] bg-[#1A1A1A] px-9 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F2EB] transition-colors hover:bg-transparent hover:text-[#1A1A1A]"
                >
                  Send project brief
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </div>
  );
}
