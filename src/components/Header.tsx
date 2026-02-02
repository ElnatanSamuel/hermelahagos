import type { ReactNode } from "react";

export function Header(): ReactNode {
  return (
    <header className="mb-4 flex flex-col gap-1">
      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
        Portfolio
      </p>
      <h1 className="text-lg font-semibold text-slate-50">Hermela Hagos</h1>
      <p className="text-xs text-slate-400">
        Junior QA Engineer / React Developer
      </p>
    </header>
  );
}
