import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ProjectMedia } from "@/components/project-media";
import { Reveal } from "@/components/reveal";
import { Footer } from "@/components/footer";
import { BackToTop } from "@/components/back-to-top";
import { projects, getProject } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: "Project not found" };
  const title = `${project.title} — Vivek's World Builds`;
  const description = project.description;
  const images = project.images.length > 0 ? [project.images[0]] : undefined;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images,
      url: `/projects/${project.slug}`,
      type: "article",
    },
    twitter: {
      title,
      description,
      images,
      card: images ? "summary_large_image" : "summary",
    },
  };
}

export default function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const meta = [
    { label: "Status", value: project.status },
    { label: "Timeline", value: project.timeline },
    { label: "My Role", value: project.role },
    ...(project.recognition
      ? [{ label: "Recognition", value: project.recognition }]
      : []),
    ...(project.isTeamProject
      ? [{ label: "Format", value: "Team Project" }]
      : []),
  ];

  return (
    <>
      <main className="container max-w-5xl py-12 md:py-20">
        {/* Back button */}
        <Button asChild variant="ghost" size="sm">
          <a href="/projects">
            <ArrowLeft className="h-4 w-4" />
            All projects
          </a>
        </Button>

        {/* Hero block */}
        <div className="mt-10">
          <p className="font-mono text-sm text-muted-foreground">
            {"// "}
            {project.slug}
          </p>
          <h1 className="mt-3 font-heading text-[clamp(1.5rem,6vw,2.5rem)] font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 font-mono text-base text-accent md:text-lg">
            {project.outcome}
          </p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {project.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <Badge key={s} variant="accent">
                {s}
              </Badge>
            ))}
          </div>
        </div>

        {/* Verified metrics grid (e.g. BlinkIT KPIs) */}
        {project.metrics && project.metrics.length > 0 ? (
          <Reveal className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {project.metrics.map((m) => (
              <Card key={m.label} className="bg-card/60">
                <CardContent className="p-4">
                  <p className="font-heading text-2xl font-bold text-accent">
                    {m.value}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {m.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </Reveal>
        ) : null}

        {/* Screenshots + optional demo videos */}
        <div className="mt-12">
          <ProjectMedia
            images={project.images}
            descriptions={project.imageDescriptions}
            containImages={!!project.screenshotLayout}
            videos={project.videos}
            title={project.title}
          />
        </div>

        {/* Two column content */}
        <div className="mt-16 grid gap-12 md:grid-cols-[minmax(0,1fr)_270px] lg:grid-cols-[1fr_320px] md:gap-12">
          <Reveal className="space-y-10">
            <section>
              <h2 className="font-mono text-sm uppercase tracking-wider text-accent">
                Problem Statement
              </h2>
              <Paragraphs text={project.problem} />
            </section>

            <section>
              <h2 className="font-mono text-sm uppercase tracking-wider text-accent">
                Objectives
              </h2>
              <BulletList items={project.objectives} />
            </section>

            <section>
              <h2 className="font-mono text-sm uppercase tracking-wider text-accent">
                My Contribution
              </h2>
              <Paragraphs text={project.contribution} />
            </section>

            <section>
              <h2 className="font-mono text-sm uppercase tracking-wider text-accent">
                Implementation Details
              </h2>
              <Paragraphs text={project.whatIBuilt} />
            </section>

            {project.features && project.features.length > 0 ? (
              <section>
                <h2 className="font-mono text-sm uppercase tracking-wider text-accent">
                  Key Features &amp; Scope
                </h2>
                <BulletList items={project.features} />
              </section>
            ) : null}

            {project.architecture ? (
              <section>
                <h2 className="font-mono text-sm uppercase tracking-wider text-accent">
                  Architecture &amp; Flow
                </h2>
                <Paragraphs text={project.architecture} />
              </section>
            ) : null}

            <section>
              <h2 className="font-mono text-sm uppercase tracking-wider text-accent">
                Results
              </h2>
              <BulletList items={project.results} />
            </section>

            <section>
              <h2 className="font-mono text-sm uppercase tracking-wider text-accent">
                Challenges &amp; Lessons Learned
              </h2>
              <Paragraphs text={project.whatILearned} />
            </section>
          </Reveal>

          {/* Metadata card */}
          <Reveal>
            <Card className="md:sticky md:top-24">
              <CardContent className="p-6">
                <div className="space-y-5">
                  {meta.map((m) => (
                    <div key={m.label}>
                      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {m.label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-foreground">
                        {m.value}
                      </p>
                    </div>
                  ))}

                  <Separator />

                  <div className="space-y-2.5">
                    <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      Links
                    </p>
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-mono text-sm text-accent hover:underline"
                      >
                        <Github className="h-4 w-4" />
                        {new URL(project.github).pathname.split("/").filter(Boolean).length > 1
                          ? "GitHub Repository"
                          : "GitHub Profile"}
                      </a>
                    ) : (
                      <a
                        href="https://github.com/viveksuryawanshi491"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-accent"
                      >
                        <Github className="h-4 w-4" />
                        GitHub Profile
                      </a>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-mono text-sm text-accent hover:underline"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    ) : (
                      <p className="font-mono text-xs text-muted-foreground">
                        Live demo: Not linked yet
                      </p>
                    )}
                  </div>

                  <Separator />

                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      Technologies
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {project.stack.map((s) => (
                        <li
                          key={s}
                          className="flex items-center gap-2 font-mono text-sm text-muted-foreground"
                        >
                          <span className="text-accent">{"→"}</span>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <nav
          aria-label="Project navigation"
          className="mt-20 grid gap-4 sm:grid-cols-2"
        >
          {[previous, next].map((item, i) => {
            const Arrow = i === 0 ? ArrowLeft : ArrowRight;
            return (
              <a
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group"
              >
                <Card className="h-full p-6 transition-colors group-hover:border-accent/60">
                  <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                    <Arrow className="h-4 w-4" />
                    {i === 0 ? "Previous" : "Next"} project
                  </span>
                  <p className="mt-2 font-heading text-xl font-semibold">
                    {item.title}
                  </p>
                </Card>
              </a>
            );
          })}
        </nav>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

// Renders text into one paragraph per blank-line-separated block.
function Paragraphs({ text }: { text: string }) {
  const blocks = text
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);
  return (
    <div className="mt-3 space-y-3">
      {blocks.map((b, i) => (
        <p key={i} className="text-base leading-relaxed text-muted-foreground">
          {b}
        </p>
      ))}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-2.5 text-base leading-relaxed text-muted-foreground"
        >
          <span className="mt-1 shrink-0 text-accent" aria-hidden>
            {"→"}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
