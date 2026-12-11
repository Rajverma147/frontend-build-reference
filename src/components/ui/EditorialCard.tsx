import Image from "next/image";
import { EditorialItem } from "@/types";
import { assetPath } from "@/lib/assets";

interface EditorialCardProps {
  item: EditorialItem;
}

export function EditorialCard({ item }: EditorialCardProps) {
  return (
    <article className="group flex flex-col">
      <a
        href={item.href}
        className="relative aspect-square w-full overflow-hidden bg-card-stone"
      >
        <Image
          src={assetPath(item.image)}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </a>

      <div className="mt-4 flex flex-col items-start">
        <h3 className="text-[11px] font-medium tracking-[0.12em] text-ink uppercase">
          {item.title}
        </h3>
        <div className="mt-1.5 space-y-0.5 text-[11px] leading-[1.5] text-ink-secondary">
          {item.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <a
          href={item.href}
          className="mt-3 inline-block border-b border-ink/60 pb-0.5 text-[10px] font-medium tracking-[0.14em] text-ink uppercase transition-colors hover:border-ink"
        >
          {item.ctaLabel}
        </a>
      </div>
    </article>
  );
}
