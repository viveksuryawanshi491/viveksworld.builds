import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Stats } from "@/components/stats";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { About } from "@/components/about";
import { BeyondCode } from "@/components/beyond-code";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { BackToTop } from "@/components/back-to-top";
import { projects } from "@/lib/projects";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />

        {/* Projects */}
        <section id="work" className="container scroll-mt-20 py-24 md:py-32">
          <Reveal>
            <p className="font-mono text-sm text-accent">{"// selected work"}</p>
            <h2 className="mt-3 max-w-2xl font-heading text-4xl font-bold tracking-tight md:text-5xl">
              Featured Projects.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Data analytics dashboards, AI-powered learning tools, and collaborative
              concepts built with real problem statements in mind.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Button asChild size="lg" variant="ghost">
              <a href="/projects">
                Explore all {projects.length} case studies
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>

          <Reveal className="mt-16 border-t border-border pt-8">
            <h3 className="font-mono text-sm uppercase tracking-wider text-accent">
              Currently learning
            </h3>
            <div className="mt-6 grid gap-8 text-sm leading-relaxed text-muted-foreground sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="font-mono text-xs">01 / Learning</p>
                <h4 className="my-2 font-heading text-xl text-foreground">Apache Spark</h4>
                <p>Exploring distributed data processing concepts for working with larger datasets beyond single-machine workflows.</p>
              </div>
              <div>
                <p className="font-mono text-xs">02 / Learning</p>
                <h4 className="my-2 font-heading text-xl text-foreground">PySpark</h4>
                <p>Building familiarity with Spark&apos;s Python API to extend my Pandas and SQL foundation into scalable transformations.</p>
              </div>
              <div>
                <p className="font-mono text-xs">03 / Learning</p>
                <h4 className="my-2 font-heading text-xl text-foreground">Databricks</h4>
                <p>Learning how modern lakehouse workspaces organize notebooks, pipelines, and collaborative analytics.</p>
              </div>
              <div>
                <p className="font-mono text-xs">04 / Learning</p>
                <h4 className="my-2 font-heading text-xl text-foreground">Data Engineering Fundamentals</h4>
                <p>Strengthening core principles around ingestion, cleaning, transformation, storage, and reliable analytical pipelines.</p>
              </div>
            </div>
          </Reveal>
        </section>

        <Experience />
        <Skills />
        <About />
        <BeyondCode />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
