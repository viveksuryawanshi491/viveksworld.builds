"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import DecryptedText from "@/components/decrypted-text";

interface Stat {
  value: string;
  label?: string;
  // numeric target for count-up; null = render value as-is
  target: number | null;
  prefix?: string;
  suffix?: string;
  format?: boolean;
}

const stats: Stat[] = [
  {
    value: "ANALYZE",
    target: null,
  },
  {
    value: "LEARN",
    target: null,
  },
  {
    value: "EXECUTE",
    target: null,
  },
];

function CountUp({
  target,
  prefix = "",
  suffix = "",
  format = false,
  play,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  format?: boolean;
  play: boolean;
}) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!play) return;
    const controls = animate(0, target, {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [play, target]);

  const display = play ? val : target;

  return (
    <span>
      {prefix}
      {format ? display.toLocaleString("en-US") : display}
      {suffix}
    </span>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section aria-label="Highlights" className="border-y border-border bg-[#070707]">
      <div ref={ref} className="container py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.value}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.32,
                delay: i * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Card className="h-full bg-card/60">
                <CardContent className="flex flex-col items-center justify-center gap-1 p-6 text-center">
                  <span className="font-heading text-3xl font-bold text-accent sm:text-4xl lg:text-5xl">
                    {s.target !== null ? (
                      <CountUp
                        target={s.target}
                        suffix={s.suffix}
                        prefix={s.prefix}
                        format={s.format}
                        play={inView && !reduceMotion}
                      />
                    ) : (
                      <DecryptedText
                        text={s.value}
                        animateOn="inViewHover"
                        effect="scramble"
                        sequential
                        revealDirection="start"
                        speed={60}
                        maxIterations={10}
                        hoverRadius={100}
                        scrambleColor="#2bb673"
                        loop={false}
                        loopDelay={2000}
                        useOriginalCharsOnly={false}
                        characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+"
                        className="revealed"
                        encryptedClassName="encrypted"
                        clickMode="once"
                      />
                    )}
                  </span>
                  {s.label ? (
                    <span className="mt-1 font-mono text-xs font-medium uppercase tracking-wider text-foreground/80 sm:text-sm">
                      {s.label}
                    </span>
                  ) : null}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
