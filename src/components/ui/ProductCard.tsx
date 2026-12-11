"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import { Product } from "@/types";
import { assetPath } from "@/lib/assets";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-card-stone">
        <a href={product.href} className="block h-full w-full">
          <Image
            src={assetPath(product.image)}
            alt={product.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </a>

        <button
          type="button"
          onClick={() => setWishlisted((prev) => !prev)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          className="absolute top-3 right-3 z-10 p-1.5 text-ink/55 transition-colors hover:text-ink cursor-pointer"
        >
          <Heart
            className={`h-[14px] w-[14px] transition-colors ${
              wishlisted ? "fill-ink text-ink" : ""
            }`}
            strokeWidth={1.5}
          />
        </button>
      </div>

      <div className="mt-2.5 flex items-baseline justify-between gap-3">
        <a
          href={product.href}
          className="truncate text-[11px] font-normal tracking-[0.04em] text-ink uppercase transition-opacity hover:opacity-65"
        >
          {product.name}
        </a>
        <span className="shrink-0 text-[11px] font-normal tracking-[0.02em] text-ink-secondary">
          {product.price}
        </span>
      </div>
    </article>
  );
}
