import type { ReactNode } from "react";

export function ContactSection(): ReactNode {
  return (
    <section
      id="contact"
      className="mt-2 space-y-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 shadow-sm shadow-slate-950/60"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold tracking-tight text-slate-50 md:text-lg">
            Let&apos;s talk about quality
          </h2>
          <p className="text-xs text-slate-400 md:text-sm">
            Open to junior QA or junior frontend opportunities.
          </p>
        </div>
        <a
          href="mailto:hermelahagos25@gmail.com"
          className="inline-flex items-center justify-center rounded-full bg-accent-500 px-4 py-2 text-xs font-semibold text-white shadow-glow transition hover:bg-accent-600 md:text-sm"
        >
          Email Hermela
        </a>
      </div>
    </section>
  );
}
