import { ArrowDownRight, ShieldCheck, WandSparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:px-10" id="top">
      <div className="relative z-10 max-w-4xl">
        <div className="mb-7 inline-flex animate-rise items-center gap-2 rounded-full border border-violet/20 bg-violet/10 px-4 py-2 text-xs font-black uppercase tracking-[.14em] text-violet">
          <WandSparkles size={14} /> Your experience, amplified
        </div>
        <h1 className="display-font animate-rise text-[clamp(4rem,11vw,8.7rem)] leading-[.79] tracking-[-.065em]" style={{ animationDelay: ".08s" }}>
          ResumeBoost <span className="relative italic text-violet">AI<span className="absolute -right-4 top-0 h-4 w-4 rounded-full bg-acid sm:h-6 sm:w-6" /></span>
        </h1>
        <div className="mt-10 flex animate-rise flex-col gap-8 sm:flex-row sm:items-end sm:justify-between" style={{ animationDelay: ".16s" }}>
          <p className="max-w-xl text-xl leading-relaxed soft-text sm:text-2xl">Turn simple work descriptions into professional resume bullet points.</p>
          <a href="#generator" className="focus-ring group flex w-fit items-center gap-3 rounded-full bg-ink px-6 py-4 text-sm font-black text-white transition hover:-translate-y-1 dark:bg-white dark:text-ink">
            Start writing <ArrowDownRight className="transition group-hover:rotate-45" size={18} />
          </a>
        </div>
      </div>
      <div className="absolute right-8 top-12 hidden h-52 w-52 animate-float rounded-full border border-violet/15 bg-violet/10 blur-sm lg:block" />
      <div className="absolute bottom-8 right-24 hidden -rotate-3 items-center gap-3 rounded-2xl border border-black/10 bg-acid px-5 py-4 text-sm font-black text-ink shadow-soft lg:flex">
        <ShieldCheck size={20} /> Free forever. No sign-up.
      </div>
    </section>
  );
}
