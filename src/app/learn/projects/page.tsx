import type { Metadata } from "next";
import { ProjectIdeas } from "@/components/learn/project-ideas";
import { SectionHeading } from "@/components/ui";
import { projectIdeas } from "@/content/learn";

export const metadata: Metadata = {
  title: "Project ideas",
  description: "Web development project ideas for beginners to advanced learners, many with Gambian themes.",
};

export default function ProjectsPage() {
  return (
    <>
      <SectionHeading
        as="h1"
        index="03"
        label="project ideas"
        title="Project ideas"
        description="The fastest way to learn is to build. Pick a project at your level, build the main features, then try the 'Go further' challenge. Many are inspired by everyday life in The Gambia."
      />
      <ProjectIdeas ideas={projectIdeas} />
    </>
  );
}
