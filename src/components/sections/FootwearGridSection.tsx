import { footwearProducts } from "@/data/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function FootwearGridSection() {
  return (
    <section
      id="footwear"
      aria-labelledby="footwear-heading"
      className="bg-page py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionLabel className="mb-6">
          <span id="footwear-heading">FOOTWEAR</span>
        </SectionLabel>

        <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {footwearProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
