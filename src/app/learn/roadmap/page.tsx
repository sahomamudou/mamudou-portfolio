import type { Metadata } from "next";
import { RoadmapTracker } from "@/components/learn/roadmap-tracker";
import { SectionHeading } from "@/components/ui";
import { roadmap } from "@/content/learn";

export const metadata: Metadata = {
  title: "Web development roadmap",
  description: "A step-by-step roadmap from your first web page to React, with progress saved in your browser.",
};

export default function RoadmapPage() {
  return (
    <>
      <SectionHeading
        as="h1"
        index="01"
        label="roadmap"
        title="Web development roadmap"
        description="Work through the stages in order. Tick each step when you can do it without looking it up. Each stage ends with a small project."
      />
      <RoadmapTracker stages={roadmap} />
    </>
  );
}
