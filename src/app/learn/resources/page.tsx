import type { Metadata } from "next";
import { ResourceList } from "@/components/learn/resource-list";
import { SectionHeading } from "@/components/ui";
import { resources } from "@/content/learn";

export const metadata: Metadata = {
  title: "Free learning resources",
  description: "The best free courses, games, docs and tools for learning web development, sorted by topic.",
};

export default function ResourcesPage() {
  return (
    <>
      <SectionHeading
        as="h1"
        index="04"
        label="free resources"
        title="Free resources"
        description="Courses, games, docs and tools I recommend to my students. All free to use."
      />
      <ResourceList items={resources} />
    </>
  );
}
