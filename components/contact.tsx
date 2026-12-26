import { Mail, Linkedin, Github, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

const EMAIL = "viveksuryawanshi491@gmail.com";
const GITHUB_URL = "https://github.com/viveksuryawanshi491";
const LINKEDIN_URL = "https://www.linkedin.com/in/vivek-suryawanshi-07719628a";
const RESUME_PATH = "/Vivek_Suryawanshi_Resume.pdf";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-border bg-[#070707]"
    >
      <div className="container py-24 text-center md:py-32">
        <Reveal>
          <p className="font-mono text-sm text-accent">{"// contact"}</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-heading text-4xl font-bold tracking-tight md:text-6xl">
            Let&apos;s connect &amp; build.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Turning data into insights, experimenting with AI, and building intelligent solutions for real-world problems.
          </p>

          {/* Copyable email */}
          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 inline-block select-all font-mono text-sm text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline sm:text-lg md:text-xl"
          >
            {EMAIL}
          </a>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:[&_a]:px-5 md:[&_a]:px-7">
            <Button asChild size="lg">
              <a href={`mailto:${EMAIL}`}>
                <Mail className="h-4 w-4" />
                Email
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href={RESUME_PATH} download="Vivek_Suryawanshi_Resume.pdf">
                <FileText className="h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
