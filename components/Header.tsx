"use client";

import { Moon, Sparkles, Sun } from "lucide-react";

interface HeaderProps { dark: boolean; onToggle: () => void; }

export function Header({ dark, onToggle }: HeaderProps) {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
      <a href="#top" className="focus-ring flex items-center gap-3 rounded-xl" aria-label="ResumeBoost AI home">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet text-white shadow-glow"><Sparkles size={19} /></span>
        <span className="text-lg font-black tracking-tight">ResumeBoost <span className="text-violet">AI</span></span>
      </a>
      <div className="flex items-center gap-3">
        <span className="hidden items-center gap-2 rounded-full border border-current/10 px-3 py-2 text-xs font-bold sm:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500" /> 100% local & private
        </span>
        <button onClick={onToggle} className="focus-ring glass flex h-10 w-10 items-center justify-center rounded-full transition hover:-translate-y-0.5" aria-label={`Switch to ${dark ? "light" : "dark"} mode`}>
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
