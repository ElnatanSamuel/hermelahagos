import type { ReactNode } from "react";

const pillClass =
  "inline-flex items-center rounded-full border border-slate-700/70 bg-slate-950/70 px-3 py-1 text-[11px] font-medium text-slate-100 shadow-sm shadow-slate-950/60";

export function SkillsSection(): ReactNode {
  return (
    <section id="skills" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-base font-semibold tracking-tight text-slate-50 md:text-lg">
          Skills
        </h2>
        <p className="text-xs text-slate-400 md:text-sm">
          What I bring to QA and frontend work.
        </p>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4 shadow-sm shadow-slate-950/70 md:p-5">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              QA foundations
            </p>
            <div className="flex flex-wrap gap-2">
              <span className={pillClass}>Test case design</span>
              <span className={pillClass}>Regression test</span>
              <span className={pillClass}>Exploratory testing</span>
              <span className={pillClass}>Edge cases</span>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Technical
            </p>
            <div className="flex flex-wrap gap-2">
              <span className={pillClass}>React</span>
              <span className={pillClass}>TypeScript</span>
              <span className={pillClass}>Tailwind CSS</span>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Collaboration
            </p>
            <div className="flex flex-wrap gap-2">
              <span className={pillClass}>Bug reports</span>
              <span className={pillClass}>Working with devs &amp; PMs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
