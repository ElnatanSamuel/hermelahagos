import type { ReactNode } from "react";

export function Hero(): ReactNode {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] w-full items-center justify-center bg-slate-950 px-6 py-12 sm:px-10 md:px-16 md:py-10 "
    >
      <div className="pointer-events-none absolute -right-40 -top-40 h-80 w-80 rounded-full bg-accent-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-[-8rem] h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl" />

      <div className="relative z-10 max-w-2xl space-y-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-1 text-[11px] font-medium text-slate-200 shadow-sm shadow-slate-950/60 backdrop-blur">
          <span>Hermela Hagos · Junior QA Engineer / React Dev</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl md:text-6xl">
            I Test Web Experiences
            <span className="block text-accent-400">
              With a Developer Mindset.
            </span>
          </h1>
          <p className="text-sm text-slate-300 md:text-base">
            I work with web applications by building small features and testing
            how they behave in real use. I pay attention to details, edge cases,
            and how changes affect the overall flow. I’m focused on learning
            through practice and improving with each project.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-full bg-accent-500 px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-accent-600"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 px-5 py-2 text-sm font-medium text-slate-100 backdrop-blur-sm transition hover:border-accent-500 hover:text-accent-200"
          >
            Contact me
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-300 md:text-sm">
          {/* <div className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-2">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">
              Experience
            </p>
            <p className="text-sm font-semibold text-slate-50">~1 year in QA</p>
          </div> */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-2">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">
              Stack
            </p>
            <p className="text-sm font-semibold text-slate-50">
              React · TypeScript · Tailwind
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-2">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">
              Education
            </p>
            <p className="text-sm font-semibold text-slate-50">
              Bachelor&apos;s degree
              <br />
              <p className="text-xs font-semibold text-slate-400">
                Computer Science
              </p>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
