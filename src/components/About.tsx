import type { ReactNode } from "react";

export function About(): ReactNode {
  return (
    <section id="about" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-base font-semibold tracking-tight text-slate-50 md:text-lg">
          About Hermela
        </h2>
        <p className="text-xs text-slate-400 md:text-sm">
          A QA brain with a dev toolkit.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.2fr)]">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 shadow-sm shadow-slate-950/60 text-sm text-slate-300">
          <p className="mb-2">
            I work with web applications through building small features and
            testing how they behave in real use. I’m interested in how users
            interact with software and how issues show up in everyday scenarios.
            I focus on learning by doing, paying attention to details, and
            improving steadily through practice.
          </p>
          <p>
            Right now I am focused on growing as a QA engineer, building
            testable UIs with React and Tailwind, and contributing to teams
            where product quality actually matters.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 shadow-sm shadow-slate-950/60 text-xs text-slate-300">
          <h3 className="mb-3 text-sm font-semibold text-slate-50">
            Quick facts
          </h3>
          <ul className="space-y-1.5">
            <li>Interested in QA and front-end development</li>
            <li>Familiar with JavaScript and React</li>
            <li>Comfortable learning new tools and workflows</li>
            <li>Pays attention to details and usability</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
