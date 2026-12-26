import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { Footer } from "@/components/footer";
import { BackToTop } from "@/components/back-to-top";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "All Projects — Vivek's World Builds",
  description:
    "Explore featured data analytics, AI-powered learning, and collaborative civic-tech projects by Vivek Suryawanshi.",
};

export default function ProjectsPage() {
  return (
    <>
      <main className="container min-h-screen py-12 md:py-20">
        <Button asChild variant="ghost" size="sm">
          <a href="/#work">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </a>
        </Button>
        <p className="mt-10 font-mono text-sm text-accent">{"// case studies"}</p>
        <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight md:text-5xl">
          All Projects
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Detailed breakdowns covering problem statements, objectives, stack,
          contributions, results, and lessons learned.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
