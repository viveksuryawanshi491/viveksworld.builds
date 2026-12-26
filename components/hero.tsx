import Image from "next/image";
import { FileText, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import DecryptedText from "@/components/decrypted-text";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen min-h-[100svh] items-center overflow-hidden"
    >
      {/* Grid background pattern */}
      <div className="pointer-events-none absolute inset-0 grid-bg grid-bg-fade" />

      <div className="container relative grid items-center gap-10 pb-16 pt-24 sm:pt-28 md:grid-cols-[minmax(0,1fr)_32%] md:gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
        <div className="hero-copy max-w-3xl">
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 sm:mb-6">
            <p className="font-mono text-sm uppercase tracking-wider text-accent">
              <DecryptedText
                text="Vivek Suryawanshi"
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
            </p>
            <span className="hidden h-3 w-px bg-border sm:inline-block" aria-hidden />
            <p className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden />
              {"// Chalisgaon → Mumbai"}
            </p>
          </div>

          <h1
            className="flex flex-col gap-2 font-heading text-[clamp(1.5rem,5.6vw,2.25rem)] font-extrabold leading-[1.08] tracking-tight uppercase sm:gap-3 sm:text-3xl lg:text-[2.6rem] xl:text-[3.1rem]"
          >
            <span className="sm:whitespace-nowrap">DATA + AI ANALYST</span>
            <span>
              WHO <span className="text-accent">SHIPS.</span>
            </span>
          </h1>

          <div className="mt-5 max-w-2xl sm:mt-8">
            <p className="font-mono text-sm text-foreground/90 sm:text-base">
              🧠 Speed of AI. Judgment of a human.
            </p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Final-year Computer Engineering student (2027) passionate about Data and AI. Exploring new possibilities, uncovering meaningful insights, and transforming innovative ideas into practical solutions.
            </p>
          </div>

          <div
            className="mt-6 flex flex-wrap gap-2 sm:mt-8 lg:gap-3 [&_a]:px-3 lg:[&_a]:px-5 [&_a]:text-sm max-sm:[&_a]:w-full"
          >
            <Button asChild size="lg">
              <a href="#work">View Projects</a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a
                href="/Vivek_Suryawanshi_Resume.pdf"
                download="Vivek_Suryawanshi_Resume.pdf"
              >
                <FileText className="h-4 w-4" />
                Download Resume
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="#contact">Let&apos;s Talk</a>
            </Button>
          </div>
        </div>

        {/* Portrait */}
        <div className="hero-portrait relative mx-auto w-full max-w-[300px] md:mx-0 md:max-w-none">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-border bg-[#0d0d0d]">
            <Image
              src="/imgs/vivek.jpg"
              alt="Vivek Suryawanshi"
              fill
              priority
              sizes="(min-width: 1024px) 360px, (min-width: 768px) 32vw, 300px"
              className="object-cover object-top"
            />
            {/* subtle accent frame */}
            <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-accent/15" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 pt-10">
              <p className="font-mono text-xs font-bold text-accent">
                viveksworld.builds
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-foreground/85">
                Data + AI Analyst 
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
