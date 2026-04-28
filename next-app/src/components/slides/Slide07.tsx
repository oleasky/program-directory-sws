import { SlideInner } from "@/components/ui";
import { SlideFooter } from "@/components/ui";
import { Eyebrow } from "@/components/ui";
import { Card } from "@/components/ui";
import { Tag } from "@/components/ui";
import { CheckList } from "@/components/ui";

interface CategoryCard {
  category: string;
  categoryVariant: "navy" | "custom";
  title: string;
  items: string[];
  exhibited: boolean;
}

const categories: CategoryCard[] = [
  {
    category: "Discovery",
    categoryVariant: "navy",
    title: "Search & find",
    items: [
      "No scoped or predictive search",
      "No synonym or related-term index",
      "Directory not linked from global nav",
      "Search returns pages, not programs",
    ],
    exhibited: false,
  },
  {
    category: "Exhibited at EAB University",
    categoryVariant: "custom",
    title: "Filtering & faceting",
    items: [
      "Filters are links, not combinable facets",
      "No result count or active-filter state",
      "Institutional labels instead of student terms",
      "No mobile filter drawer or sheet",
    ],
    exhibited: true,
  },
  {
    category: "Exhibited at EAB University",
    categoryVariant: "custom",
    title: "Information scent",
    items: [
      "Cards show name only — no quick facts",
      "No modality, length, or format indicators",
      "No thumbnail or visual differentiator",
      "Click-to-learn pattern for every detail",
    ],
    exhibited: true,
  },
  {
    category: "Content",
    categoryVariant: "navy",
    title: "Content correlation",
    items: [
      "No related-programs block",
      "No “students also viewed” signal",
      "No career-outcome or salary data",
      "No alumni or student testimonials",
    ],
    exhibited: false,
  },
  {
    category: "Exhibited at EAB University",
    categoryVariant: "custom",
    title: "Taxonomy drift",
    items: [
      "Same program listed under multiple names",
      "Inconsistent degree-type labelling",
      "No single canonical program URL",
      "Governance split across departments",
    ],
    exhibited: true,
  },
  {
    category: "Flow",
    categoryVariant: "navy",
    title: "Dead-end pages",
    items: [
      "Zero-results page with no guidance",
      "No breadcrumb or back-to-results link",
      "Generic CTA instead of per-program action",
      "No advisor or chat fallback on dead ends",
    ],
    exhibited: false,
  },
];

export function Slide07() {
  return (
    <section
      data-screen-label="07 UX issues taxonomy"
      className="relative h-full w-full"
    >
      <SlideInner>
        <Eyebrow>01 &middot; Current State</Eyebrow>
        <h2 className="mt-4 text-[64px] font-bold leading-tight text-ink">
          Where directories fail users
        </h2>
        <p className="mt-4 max-w-[1200px] text-[22px] font-light leading-relaxed text-ink">
          Six recurring UX anti-patterns surface across .edu program directories.
          Cards highlighted in red are actively exhibited on the current EAB
          University site.
        </p>

        <div className="mt-8 grid flex-1 grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Card
              key={cat.title}
              variant={cat.exhibited ? "default" : "teal"}
              className={
                cat.exhibited
                  ? "border-0 bg-[#fbe6e6]"
                  : undefined
              }
            >
              {cat.exhibited ? (
                <Tag
                  className="mb-3"
                  style={{ backgroundColor: "var(--color-bad)", color: "#fff" }}
                >
                  {cat.category}
                </Tag>
              ) : (
                <Tag variant="navy" className="mb-3">
                  {cat.category}
                </Tag>
              )}
              <h4 className="mb-4 text-[28px] font-bold text-ink">
                {cat.title}
              </h4>
              <CheckList items={cat.items} variant="yellow" />
            </Card>
          ))}
        </div>
      </SlideInner>

      <SlideFooter
        brand="EAB · Site-Wide Strategy"
        sectionTag="01 · Current State"
        pageNum="07"
      />
    </section>
  );
}
