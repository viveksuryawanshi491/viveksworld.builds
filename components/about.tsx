import { Reveal } from "@/components/reveal";

const education = [
  {
    degree: "B.E. in Computer Engineering",
    institution: "Vishwaniketan's iMEET, Khalapur — NAAC A++ (University of Mumbai)",
    period: "2023 – 2027",
    score: "CGPA: 7.00 (up to Semester VI)",
  },
  {
    degree: "Higher Secondary (HSC)",
    institution: "Jawahar High School & Junior College, Girad, Pachora",
    period: "2022 – 2023",
    score: "Percentage: 73.67%",
  },
  {
    degree: "Secondary (SSC)",
    institution: "M. V. Andhari, Chalisgaon",
    period: "2020 – 2021",
    score: "Percentage: 88.00%",
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border bg-[#070707]">
      <Reveal className="container grid gap-8 py-20 md:grid-cols-[30%_1fr] md:py-24">
        <div>
          <p className="font-mono text-sm text-accent">{"// about"}</p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight md:text-4xl">
            About Me.
          </h2>
        </div>

        <div className="max-w-2xl space-y-5">
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              I am a final-year Computer Engineering student (2027) at{" "}
              <span className="text-foreground">
                Vishwaniketan&apos;s Institute of Management and Engineering Technology
              </span>
              , affiliated with the University of Mumbai.
            </p>
            <p>
            I am passionate about Data Analytics with AI, exploring how data and artificial intelligence can work together to uncover meaningful insights, improve analysis, and support smarter decision-making.
            </p>
            <p>
             I believe in learning through hands-on experience, continuous exploration, and practical projects. I enjoy understanding real-world problems, experimenting with new ideas, and developing my knowledge of modern data technologies.
            </p>
            <p>
             My goal is to turn complex data into meaningful insights and contribute to smarter, data-driven solutions.
            </p>
          </div>

          <div className="border-t border-border pt-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
              Education
            </h3>
            <ul className="mt-4 space-y-4">
              {education.map((edu) => (
                <li
                  key={edu.degree}
                  className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <div>
                    <p className="font-heading text-base font-semibold text-foreground">
                      {edu.degree}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-accent/90">
                      {edu.score}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">
                    {edu.period}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
