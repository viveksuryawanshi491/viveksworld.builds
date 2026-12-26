import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";

interface SkillGroup {
  category: string;
  items: string[];
  highlight?: boolean;
}

const groups: SkillGroup[] = [
  {
    category: "Programming",
    items: ["Python", "SQL"],
    highlight: true,
  },
  {
    category: "Data Analytics",
    items: [
      "Power BI",
      "Excel",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Statistical Analysis",
      "Data Modeling",
      "Data Warehousing",
    ],
    highlight: true,
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL", "Firebase"],
  },
  {
    category: "AI Technologies",
    items: ["OpenAI API", "Gemini API", "Groq API", "API Integration"],
  },
  {
    category: "Core Computer Science",
    items: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
    ],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
  {
    category: "Currently Learning",
    items: [
      "Apache Spark",
      "PySpark",
      "Databricks",
      "Data Engineering Fundamentals",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="container scroll-mt-20 py-24 md:py-32">
      <Reveal>
        <p className="font-mono text-sm text-accent">{"// technical skills"}</p>
        <h2 className="mt-3 font-heading text-4xl font-bold tracking-tight md:text-5xl">
          Technical Skills
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          Organized by domain — no arbitrary percentage bars, just the tools,
          concepts, and technologies I work with and am actively learning.
        </p>

        <dl className="mt-10 divide-y divide-border border-y border-border">
          {groups.map((group) => (
            <div
              key={group.category}
              className="grid gap-4 py-6 md:grid-cols-[28%_1fr] md:items-start"
            >
              <dt
                className={
                  group.highlight
                    ? "font-heading text-xl font-semibold text-accent"
                    : group.category === "Currently Learning"
                    ? "font-mono text-sm font-bold text-foreground"
                    : "font-mono text-sm text-foreground/90"
                }
              >
                {group.category}
              </dt>
              <dd className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge
                    key={item}
                    variant={
                      group.category === "Currently Learning"
                        ? "accent"
                        : "default"
                    }
                    className="cursor-default px-3 py-1 text-xs transition-colors hover:border-accent/60 hover:text-foreground"
                  >
                    {item}
                  </Badge>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
