import Image from "next/image";
import { galleryItems } from "@/data/editorial";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { assetPath } from "@/lib/assets";

export function GallerySection() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-page pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionLabel className="mb-6">
          <span id="gallery-heading">FOLLOW US</span>
        </SectionLabel>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {galleryItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="group relative aspect-square w-full overflow-hidden bg-card-stone"
            >
              {item.isBrandTile ? (
                <div className="flex h-full w-full items-center justify-center bg-footer-navy px-4">
                  <span className="text-[10px] font-medium tracking-[0.2em] text-white uppercase">
                    NN.07 × ATTICUS
                  </span>
                </div>
              ) : (
                <Image
                  src={assetPath(item.image)}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              )}
            </a>
          ))}
        </div>

        <div className="mt-4 flex justify-end">
          <a
            href="#footer"
            className="text-[10px] font-normal tracking-[0.14em] text-ink-secondary uppercase transition-colors hover:text-ink"
          >
            @ATTICUSFINCHCLOTHING
          </a>
        </div>
      </div>
    </section>
  );
}
