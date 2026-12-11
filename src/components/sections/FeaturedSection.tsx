import { featuredEditorials } from "@/data/editorial";
import { EditorialCard } from "@/components/ui/EditorialCard";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function FeaturedSection() {
  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="bg-page py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionLabel className="mb-6">
          <span id="featured-heading">TOP PICKS</span>
        </SectionLabel>

        <div className="grid grid-cols-1 gap-x-5 gap-y-12 md:grid-cols-3">
          {featuredEditorials.map((item) => (
            <EditorialCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
