import { ArrowUpRight, Mail, Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="mx-4 mb-4 mt-12 overflow-hidden rounded-[32px] bg-ink text-white dark:bg-[#09090c] sm:mx-6 sm:mb-6">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-10 md:grid-cols-2 md:items-end">
        <div>
          <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-violet"><Sparkles size={20} /></div>
          <p className="display-font text-4xl leading-tight sm:text-5xl">Good work deserves<br /><span className="italic text-acid">better words.</span></p>
        </div>
        <div className="md:text-right">
          <p className="text-xs font-black uppercase tracking-[.15em] text-white/50">Created by</p>
          <p className="mt-2 text-2xl font-black">Satyam Yadav</p>
          <a className="focus-ring mt-2 inline-flex items-center gap-2 rounded-lg text-sm text-white/65 transition hover:text-white" href="mailto:satyamyadav4848@gmail.com"><Mail size={15} /> satyamyadav4848@gmail.com</a>
          <div className="mt-7">
            <a className="focus-ring inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-ink transition hover:-translate-y-1 hover:bg-acid" href="https://digitalheroesco.com/" target="_blank" rel="noopener noreferrer">Built for Digital Heroes <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-5 text-center text-xs text-white/40">© {new Date().getFullYear()} ResumeBoost AI · Private by design · No data leaves your browser</div>
    </footer>
  );
}
