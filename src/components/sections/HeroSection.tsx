import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { assetPath } from "@/lib/assets";

export function HeroSection() {
  return (
    <section
      aria-label="Featured footwear campaign"
      className="relative h-[86vh] min-h-[600px] max-h-[960px] w-full overflow-hidden bg-hero"
    >
      <Image
        src={assetPath("/images/hero.jpg")}
        alt="Hand-stitched dark espresso leather moccasin shoes worn with raw selvedge denim"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/40"
        aria-hidden="true"
      />

      <div className="absolute inset-x-0 bottom-8 z-10 flex justify-center px-5">
        <a
          href="#footwear"
          className="group inline-flex items-center gap-2 text-[11px] font-normal tracking-[0.18em] text-white/90 uppercase transition-colors hover:text-white"
        >
          <span>AVAILABLE 10AM NOVEMBER 10</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            strokeWidth={1.5}
          />
        </a>
      </div>
    </section>
  );
}
