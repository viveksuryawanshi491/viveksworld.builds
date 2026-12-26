export function Banner() {
  return (
    <section
      id="banner"
      aria-label="viveksworld.builds banner"
      className="relative overflow-hidden border-y border-border border-t-accent bg-[#080908]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-bg opacity-60"
      />
      <div className="container relative grid gap-8 py-10 md:min-h-[196px] md:grid-cols-[1fr_1fr] md:items-center md:gap-0 md:py-8 lg:grid-cols-[45%_55%]">
        <h2 className="font-heading text-2xl font-black uppercase leading-[0.95] tracking-tight sm:text-3xl md:-translate-y-4 lg:text-3xl">
          DATA + AI ANALYST<br />
          WHO <span className="text-accent">SHIPS.</span>
        </h2>

        <div className="flex flex-col gap-6 border-border md:border-l md:pl-8 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
          <div className="font-mono text-xs leading-relaxed">
            <p className="mb-3 text-accent lg:whitespace-nowrap">
              {"// Data Analytics · SQL · Power BI · AI Development"}
            </p>
            <ul className="space-y-1.5 text-foreground/90">
              <li>🏆 CampusAI — VAP 2025 Winner</li>
              <li>🌐 GDG On Campus ViMEET — Web Dev Co-Lead</li>
              <li>🧠 Speed of AI. Judgment of a human.</li>
            </ul>
          </div>
          <div className="shrink-0 font-mono lg:text-right">
            <p className="text-sm font-bold text-accent">viveksworld.builds</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {"// Chalisgaon → Mumbai"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
