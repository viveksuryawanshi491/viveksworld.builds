"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Trophy,
  X,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlaceholderImage } from "@/components/placeholder-image";
import { Reveal } from "@/components/reveal";

type AchievementKind = "Award" | "Leadership" | "Hackathon" | "Certification";

interface AchievementImage {
  src: string;
  caption: string;
}

interface Achievement {
  title: string;
  issuer: string;
  date?: string;
  kind: AchievementKind;
  note: string;
  images?: AchievementImage[];
  verifyUrl?: string;
  verifyLabel?: string;
}

const achievements: Achievement[] = [
  {
    title: "CampusAI — VAP 2025 Winner",
    issuer: "ViMEET · Project Exhibition ViSION 2025",
    date: "Apr 2026",
    kind: "Award",
    note: "Certificate of Merit (AY 2025–26) for CampusAI — awarded as the YAP best project at Vishwaniketan's Institute of Management Entrepreneurship and Engineering Technology.",
    images: [
      {
        src: "/imgs/achievements/campusai-vap-cert.jpg",
        caption: "Certificate of Merit — Campus AI (YAP Best Project)",
      },
    ],
  },
  {
    title: "GDG Web Development Co-Lead",
    issuer: "GDG On Campus ViMEET",
    kind: "Leadership",
    note: "Co-leading web development activities, building the interactive GDG website, troubleshooting database issues, and coordinating campus technical events.",
    images: [
      {
        src: "/imgs/achievements/gdg-co-lead.jpg",
        caption: "GDG On Campus ViMEET — Web Development Co-Lead",
      },
    ],
    verifyUrl: "https://gdgvimeet.vercel.app/",
    verifyLabel: "Visit GDG ViMEET Website",
  },
  {
    title: "Hackathon Participation & Achievements",
    issuer: "Hack To Crack 2.0 · National Level Hackathon",
    date: "Mar 2025",
    kind: "Hackathon",
    note: "Participated in the National Level Hackathon Hack To Crack 2.0 (20–21 March 2025) at ViMEET, collaborating with teammates and presenting prototypes to judges.",
    images: [
      {
        src: "/imgs/achievements/hack-to-crack-2.jpg",
        caption: "Hack To Crack 2.0 — Certificate of Participation",
      },
      {
        src: "/imgs/achievements/hackathon-demo.jpg",
        caption: "Presenting our project live during hackathon judging",
      },
    ],
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle University",
    date: "Aug 2025",
    kind: "Certification",
    note: "Recognized by Oracle Corporation as an Oracle Certified Professional in Generative AI on OCI (valid until August 20, 2027).",
    images: [
      {
        src: "/imgs/achievements/oracle-genai-2025.jpg",
        caption: "Oracle Certified Professional — OCI 2025 Generative AI",
      },
    ],
  },
  {
    title: "IBM Data Analytics",
    issuer: "IBM · Coursera",
    date: "Sep 2025",
    kind: "Certification",
    note: "Completed IBM's Introduction to Data Analytics course on Coursera covering core analytics workflows, data sources, and turning data into insights.",
    images: [
      {
        src: "/imgs/achievements/ibm-data-analytics.jpg",
        caption: "IBM — Introduction to Data Analytics (Coursera)",
      },
    ],
    verifyUrl: "https://coursera.org/verify/YJFUSBXOT25J",
    verifyLabel: "Verify on Coursera",
  },
  {
    title: "Excel Data Analysis with Formulas and VBA",
    issuer: "Udemy · Click Learning",
    date: "Dec 2025",
    kind: "Certification",
    note: "Completed Microsoft Excel Data Analysis with Formulas and VBA covering structured data handling, analytical formulas, and VBA automation.",
    images: [
      {
        src: "/imgs/achievements/udemy-excel-vba.jpg",
        caption: "Udemy — Microsoft Excel Data Analysis with Formulas and VBA",
      },
    ],
  },
  {
    title: "Python Course",
    issuer: "CodeWithHarry",
    date: "Sep 2026",
    kind: "Certification",
    note: "Completed [English] Complete 2026 Python Bootcamp: Learn Python from Scratch on CodeWithHarry.",
    images: [
      {
        src: "/imgs/achievements/codewithharry-python.jpg",
        caption: "CodeWithHarry — Complete 2026 Python Bootcamp",
      },
    ],
  },
  {
    title: "Data Analyst with AI",
    issuer: "CodeWithHarry",
    date: "May 2026",
    kind: "Certification",
    note: "Completed Ultimate Job-Ready AI-Powered Data Analytics Course combining data analyst workflows with practical AI tools.",
    images: [
      {
        src: "/imgs/achievements/codewithharry-data-analyst-ai.jpg",
        caption: "CodeWithHarry — Ultimate Job-Ready AI-Powered Data Analytics",
      },
    ],
  },
];

function KindIcon({ kind }: { kind: AchievementKind }) {
  if (kind === "Award") return <Trophy className="h-4 w-4 text-accent" aria-hidden />;
  if (kind === "Leadership") return <Code2 className="h-4 w-4 text-accent" aria-hidden />;
  if (kind === "Hackathon") return <Award className="h-4 w-4 text-accent" aria-hidden />;
  return <BadgeCheck className="h-4 w-4 text-accent" aria-hidden />;
}

export function BeyondCode() {
  const [selected, setSelected] = useState<Achievement | null>(null);
  const [imgIndex, setImgIndex] = useState(0);

  const openItem = (item: Achievement) => {
    setSelected(item);
    setImgIndex(0);
  };

  const close = useCallback(() => {
    setSelected(null);
    setImgIndex(0);
  }, []);

  const step = useCallback(
    (dir: number) => {
      if (!selected?.images || selected.images.length <= 1) return;
      const len = selected.images.length;
      setImgIndex((i) => (i + dir + len) % len);
    },
    [selected]
  );

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [selected, close, step]);

  const activeImage =
    selected?.images && selected.images.length > 0
      ? selected.images[imgIndex]
      : null;

  return (
    <section id="beyond" className="container scroll-mt-20 py-24 md:py-32">
      <Reveal>
        <p className="font-mono text-sm text-accent">
          {"// achievements & certifications"}
        </p>
        <h2 className="mt-3 max-w-2xl font-heading text-4xl font-bold tracking-tight md:text-5xl">
          Achievements &amp; Certifications.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          Verified awards, campus leadership, hackathon milestones, and
          completed certifications. Click any card to inspect the certificate or
          photo in full view.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((item, i) => {
          const cover = item.images?.[0];
          const photoCount = item.images?.length ?? 0;

          return (
            <Reveal key={item.title} delay={(i % 4) * 0.05}>
              <button
                type="button"
                onClick={() => openItem(item)}
                aria-label={`View ${item.title}`}
                className="group block h-full w-full text-left focus-visible:outline-offset-2"
              >
                <Card className="project-card flex h-full flex-col overflow-hidden bg-card/70">
                  {cover ? (
                    <div className="relative overflow-hidden border-b border-border bg-[#0d0d0d]">
                      <PlaceholderImage
                        src={cover.src}
                        alt={cover.caption}
                        sizes="(min-width: 1200px) 276px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className={`aspect-[16/10] w-full rounded-none border-0 media-zoom ${
                          item.kind === "Leadership"
                            ? "[&_img]:object-[center_28%]"
                            : "[&_img]:object-top"
                        }`}
                      />
                      {photoCount > 1 ? (
                        <span className="absolute right-2 top-2 rounded-sm border border-border bg-background/85 px-1.5 py-0.5 font-mono text-[10px] text-accent backdrop-blur">
                          +{photoCount - 1} more
                        </span>
                      ) : null}
                    </div>
                  ) : (
                    <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 overflow-hidden border-b border-border bg-[#0d0d0d] p-4 text-center">
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 grid-bg opacity-70"
                      />
                      <Code2 className="relative h-6 w-6 text-accent" aria-hidden />
                      <span className="relative font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        GDG On Campus ViMEET
                      </span>
                    </div>
                  )}

                  <CardContent className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <KindIcon kind={item.kind} />
                      <Badge variant={item.kind === "Award" ? "accent" : "default"}>
                        {item.kind}
                      </Badge>
                    </div>
                    <h3 className="mt-3 font-heading text-base font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-accent/90">
                      {item.issuer}
                    </p>
                    {item.date ? (
                      <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                        {item.date}
                      </p>
                    ) : null}
                    <span className="mt-auto pt-4 font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-foreground">
                      {cover ? "View certificate →" : "View details →"}
                    </span>
                  </CardContent>
                </Card>
              </button>
            </Reveal>
          );
        })}
      </div>

      {/* Certificate / Achievement Lightbox Modal */}
      <AnimatePresence>
        {selected ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="achievement-dialog-title"
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.14 } }}
            transition={{ duration: 0.2 }}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-md border border-border bg-background/80 text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-border bg-card p-5 sm:p-7"
              initial={{ scale: 0.975, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.985, opacity: 0, transition: { duration: 0.14 } }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center gap-2 pr-8">
                <Badge variant={selected.kind === "Award" ? "accent" : "default"}>
                  {selected.kind}
                </Badge>
                {selected.date ? (
                  <span className="font-mono text-xs text-muted-foreground">
                    {selected.date}
                  </span>
                ) : null}
              </div>

              <h3
                id="achievement-dialog-title"
                className="mt-3 font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl"
              >
                {selected.title}
              </h3>
              <p className="mt-1 font-mono text-sm text-accent">
                {selected.issuer}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {selected.note}
              </p>

              {activeImage ? (
                <div className="relative mt-5">
                  <div className="relative overflow-hidden rounded-md border border-border bg-[#0a0a0a]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={encodeURI(activeImage.src)}
                      alt={activeImage.caption}
                      className="mx-auto max-h-[58vh] w-auto max-w-full object-contain"
                    />
                    {selected.images && selected.images.length > 1 ? (
                      <>
                        <button
                          type="button"
                          onClick={() => step(-1)}
                          aria-label="Previous image"
                          className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border border-border bg-background/80 text-foreground backdrop-blur transition-colors hover:border-accent hover:text-accent"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => step(1)}
                          aria-label="Next image"
                          className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border border-border bg-background/80 text-foreground backdrop-blur transition-colors hover:border-accent hover:text-accent"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-border bg-background/85 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                          {imgIndex + 1} / {selected.images.length}
                        </span>
                      </>
                    ) : null}
                  </div>
                  <p className="mt-2.5 text-center font-mono text-xs text-muted-foreground">
                    {activeImage.caption}
                  </p>
                </div>
              ) : null}

              {selected.verifyUrl ? (
                <div className="mt-5 flex justify-center sm:justify-start">
                  <a
                    href={selected.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-sm text-accent underline-offset-4 hover:underline"
                  >
                    {selected.verifyLabel ?? "Verify credential"}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
