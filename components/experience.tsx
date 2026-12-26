import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";

interface ExperienceRole {
  organization: string;
  location: string;
  title: string;
  period: string;
  kind: "Internship" | "Campus Leadership";
  current?: boolean;
  website?: string;
  points: string[];
  tags?: string[];
}

const roles: ExperienceRole[] = [
  {
    organization: "InternNova",
    location: "Internship",
    title: "Data Analytics Intern",
    period: "Sep 2026 — Oct 2026",
    kind: "Internship",
    points: [
      "Completed an end-to-end Retail Sales & Business Performance Analysis project covering dataset selection, data cleaning, and exploratory data analysis (EDA).",
      "Analyzed sales trends and business performance using Python, Pandas, and NumPy.",
      "Created data visualizations and an interactive Power BI dashboard to present key business insights.",
      "Used Git and GitHub to manage project files and document the final project.",
    ],
    tags: ["Python", "Pandas", "NumPy", "Power BI", "EDA", "Git & GitHub"],
  },
  {
    organization: "GDG On Campus ViMEET",
    location: "Vishwaniketan's iMEET · Extracurricular",
    title: "Web Development Co-Lead",
    period: "Campus Leadership",
    kind: "Campus Leadership",
    current: true,
    website: "https://gdgvimeet.vercel.app/",
    points: [
      "Worked with a team to build an interactive GDG website.",
      "Contributed to frontend development.",
      "Collaborated on database-related issues.",
      "Participated in technical events and hackathons.",
      "Helped coordinate web development activities.",
    ],
    tags: [
      "Frontend Development",
      "Team Collaboration",
      "Database Troubleshooting",
      "Hackathons & Events",
      "Web Coordination",
    ],
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-border bg-[#070707]"
    >
      <div className="container py-24 md:py-32">
        <Reveal>
          <p className="font-mono text-sm text-accent">
            {"// experience & leadership"}
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-4xl font-bold tracking-tight md:text-5xl">
            Experience &amp; Leadership.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Hands-on analytics internship experience alongside extracurricular
            web development leadership on campus.
          </p>
        </Reveal>

        {/* Branch / timeline */}
        <div className="relative mt-14 pl-8 sm:pl-10">
          <span
            aria-hidden
            className="absolute bottom-2 left-[7px] top-2 w-px bg-border sm:left-[9px]"
          />

          <ol className="space-y-12">
            {roles.map((role, i) => (
              <Reveal as="li" key={role.organization} delay={i * 0.08}>
                <div className="relative">
                  <span
                    aria-hidden
                    className={[
                      "absolute -left-8 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border sm:-left-10",
                      role.current
                        ? "border-accent bg-accent"
                        : "border-border bg-background",
                    ].join(" ")}
                  >
                    {role.current ? (
                      <span className="absolute h-4 w-4 animate-ping rounded-full bg-accent/50" />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    )}
                  </span>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="rounded-sm border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                      {role.kind}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {role.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                    {role.title}
                  </h3>
                  <p className="mt-1 font-mono text-sm text-accent">
                    {role.organization}
                    <span className="text-muted-foreground">
                      {" · "}
                      {role.location}
                    </span>
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {role.points.map((p) => (
                      <li
                        key={p}
                        className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base"
                      >
                        <span className="mt-1 shrink-0 text-accent" aria-hidden>
                          {"→"}
                        </span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  {role.website ? (
                    <a
                      href={role.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 font-mono text-sm text-accent underline-offset-4 transition-colors hover:underline"
                    >
                      Visit GDG On Campus ViMEET
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  ) : null}

                  {role.tags ? (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {role.tags.map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                      ))}
                    </div>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
