import { SectionDivider } from "@/components/ui";

export function Slide10() {
  return (
    <section data-screen-label="10 Section divider 02" className="relative h-full w-full">
      <SectionDivider
        partLabel="Part 2 of 3"
        title={`Future State\nRecommendations`}
        lede="Principles, an information-architecture proposal, a graybox mockup, and proposal playbook."
        sectionNumber="02"
        theme="teal"
      />
    </section>
  );
}
