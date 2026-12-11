"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { footerColumns } from "@/data/navigation";
import { assetPath } from "@/lib/assets";

const paymentMethods = [
  "AMEX",
  "Apple Pay",
  "G Pay",
  "Mastercard",
  "Shop",
  "Afterpay",
  "VISA",
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "subscribed">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setStatus("error");
      return;
    }
    setStatus("subscribed");
    setEmail("");
  };

  return (
    <footer id="footer" className="bg-footer-navy text-footer-text">
      {/* Top 50/50 Full-Bleed Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:px-12 xl:pl-20">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-white uppercase">
            ATTICUS FINCH CLOTHING
          </p>
          <p className="mt-4 text-[11px] leading-[1.7] text-footer-muted">
            Located at 222 Smith Street Collingwood VIC 3066
          </p>
          <div className="mt-4 space-y-0.5 text-[11px] leading-[1.7] text-footer-muted">
            <p>Monday 10am - 5pm</p>
            <p>Tuesday - Friday 10am - 6pm</p>
            <p>Saturday 10am - 5pm</p>
            <p>Sunday 11am - 4pm</p>
          </div>
          <p className="mt-4 text-[11px] text-footer-muted">Tel: 0455 667 714</p>
        </div>

        <div className="relative min-h-[260px] w-full overflow-hidden bg-hero sm:min-h-[320px] lg:min-h-[360px]">
          <Image
            src={assetPath("/images/store-interior.jpg")}
            alt="Atticus Finch Clothing boutique interior on Smith Street"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* Main Footer Container */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Free Shipping Row */}
        <div className="border-b border-border-footer py-10">
          <p className="text-[11px] font-semibold tracking-[0.06em] text-white uppercase">
            FREE SHIPPING OVER $150
          </p>
          <p className="mt-1.5 text-[11px] text-footer-muted">
            Enjoy free shipping on every order over $150.
          </p>
        </div>

        {/* Newsletter Row */}
        <div className="border-b border-border-footer py-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-[11px] font-semibold tracking-[0.06em] text-white uppercase">
              GET THE LATEST ON PRODUCTS AND STYLING
            </p>

            <div className="w-full max-w-[600px]">
              <form
                onSubmit={handleSubmit}
                className="flex items-center bg-white/15 px-4 py-2.5 transition-colors focus-within:bg-white/20"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="Enter your email address"
                  aria-label="Enter your email address"
                  className="w-full bg-transparent text-[11px] text-white placeholder:text-footer-text/75 focus:outline-none"
                />
                <button
                  type="submit"
                  className="ml-4 shrink-0 text-[11px] font-normal text-white transition-opacity hover:opacity-75 cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
              {status === "error" && (
                <p className="mt-2 text-[11px] text-amber-300">
                  Please enter a valid email address.
                </p>
              )}
              {status === "subscribed" && (
                <p className="mt-2 text-[11px] text-emerald-300">
                  Thank you for subscribing.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 4-Column Navigation */}
        <div className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-4">
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h3 className="mb-3 text-[10px] font-semibold tracking-[0.08em] text-white uppercase">
                {col.heading}
              </h3>
              <ul className="space-y-1.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[11px] text-footer-muted transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright & Payment Badges */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-border-footer/60 py-6 text-[10px] text-footer-muted sm:flex-row sm:items-center">
          <p>© 2026 Atticus Finch Clothing, website by Dazze.</p>

          <div className="flex flex-wrap items-center gap-1.5">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="inline-flex h-5 items-center rounded-[2px] border border-white/15 bg-white/10 px-1.5 text-[9px] font-medium tracking-[0.02em] text-white/90"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
