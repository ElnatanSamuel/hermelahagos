import type { ReactNode } from "react";
import pro1 from "../assets/pro1.jpg";
import pro2 from "../assets/pro2.jpg";

const pillBase =
  "inline-flex items-center rounded-full border border-slate-700/70 bg-slate-900/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-200";

export function ProjectsSection(): ReactNode {
  return (
    <section id="projects" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-base font-semibold tracking-tight text-slate-50 md:text-lg">
          Projects
        </h2>
        <p className="text-xs text-slate-400 md:text-sm">
          QA-focused work and frontend builds.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <article className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 shadow-sm shadow-slate-950/70 transition hover:border-accent-500/70">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-accent-500/10 via-transparent to-emerald-400/15 opacity-0 transition group-hover:opacity-100" />
          <div className="overflow-hidden border-b border-slate-800/80 bg-[radial-gradient(circle_at_top,_#1d2545_0,_#020617_55%)]">
            <div className="aspect-[16/9] overflow-hidden">
              <img
                src={pro1}
                alt="React UI test suite project screenshot"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-3 p-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Final Project
              </p>
              <h3 className="text-sm font-semibold text-slate-50">
                React UI test suite
              </h3>
            </div>
            <p className="text-xs text-slate-300">
              Tourism Management System (TMS) is a final year project developed
              to modernize tourism service operations. The system allows
              tourists to book hotels, explore and register for events, and
              purchase tour packages online. Built using Laravel and modern web
              technologies, the platform focuses on usability, scalability, and
              secure transaction handling.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className={pillBase}>Laravel</span>
              <span className={pillBase}>PHP</span>
              <span className={pillBase}>SQL</span>
            </div>
          </div>
        </article>

        <article className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 shadow-sm shadow-slate-950/70 transition hover:border-accent-500/70">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-400/10 via-transparent to-accent-500/15 opacity-0 transition group-hover:opacity-100" />
          <div className="overflow-hidden border-b border-slate-800/80 bg-[radial-gradient(circle_at_top,_#111827_0,_#020617_60%)]">
            <div className="aspect-[16/9] overflow-hidden">
              <img
                src={pro2}
                alt="QA-friendly portfolio project screenshot"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-3 p-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Frontend / portfolio
              </p>
              <h3 className="text-sm font-semibold text-slate-50">
                Movie Website
              </h3>
            </div>
            <p className="text-xs text-slate-300">
              Movie Website is a frontend project built with React and Tailwind.
              It allows users to search for movies and view their details with a
              beautiful UI.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className={pillBase}>React</span>
              <span className={pillBase}>Tailwind</span>
              <span className={pillBase}>REST API</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
