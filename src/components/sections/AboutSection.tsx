export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-page py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[640px] px-5 text-center">
        <h2
          id="about-heading"
          className="text-[11px] font-medium tracking-[0.18em] text-ink uppercase"
        >
          ABOUT US
        </h2>

        <p className="mt-5 text-[12px] leading-[1.85] text-ink-secondary sm:text-[13px]">
          Atticus Finch Clothing is an independent menswear and footwear store
          located on Smith Street in Collingwood, Melbourne. Since opening our
          doors, we have focused on timeless garments, heritage-crafted boots,
          and everyday essentials sourced from workshops across Europe, Japan,
          and Australia.
        </p>

        <a
          href="#featured"
          className="mt-6 inline-block border-b border-ink/70 pb-0.5 text-[10px] font-medium tracking-[0.16em] text-ink uppercase transition-opacity hover:opacity-60"
        >
          LEARN MORE
        </a>
      </div>
    </section>
  );
}
