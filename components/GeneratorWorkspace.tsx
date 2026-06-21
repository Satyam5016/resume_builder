"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Clipboard, Copy, Download, RefreshCw, Sparkles, WandSparkles } from "lucide-react";
import { AtsScore } from "./AtsScore";
import { History } from "./History";
import { generateBullets } from "@/lib/generator";
import type { ExperienceLevel, Generation } from "@/lib/types";

const levels: ExperienceLevel[] = ["Fresher", "Intern", "Junior", "Mid-Level", "Senior"];
const STORAGE_KEY = "resumeboost-history";

export function GeneratorWorkspace() {
  const [role, setRole] = useState("");
  const [task, setTask] = useState("");
  const [level, setLevel] = useState<ExperienceLevel>("Junior");
  const [bullets, setBullets] = useState<string[]>([]);
  const [history, setHistory] = useState<Generation[]>([]);
  const [variation, setVariation] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setHistory(JSON.parse(stored));
    } catch { /* Storage can be unavailable in privacy mode. */ }
  }, []);

  const analysisText = bullets.length ? bullets.join(" ") : task;
  const counts = useMemo(() => ({
    words: analysisText.trim() ? analysisText.trim().split(/\s+/).length : 0,
    characters: analysisText.length
  }), [analysisText]);

  const saveHistory = (item: Generation) => {
    const next = [item, ...history.filter((entry) => entry.task !== item.task || entry.level !== item.level)].slice(0, 5);
    setHistory(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* Non-critical. */ }
  };

  const runGeneration = (nextVariation = variation) => {
    if (!role.trim() || !task.trim()) {
      setError("Add your job role and a responsibility to get started.");
      return;
    }
    setError("");
    setIsGenerating(true);
    window.setTimeout(() => {
      const generated = generateBullets(role, task, level, nextVariation);
      setBullets(generated);
      saveHistory({ id: `${Date.now()}-${nextVariation}`, role: role.trim(), task: task.trim(), level, bullets: generated, createdAt: Date.now() });
      setIsGenerating(false);
    }, 420);
  };

  const regenerate = () => {
    const next = variation + 1;
    setVariation(next);
    runGeneration(next);
  };

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1600);
    } catch { setError("Copying was blocked by your browser. Please select the text manually."); }
  };

  const download = () => {
    const body = `ResumeBoost AI\n${role} · ${level}\n\n${bullets.map((bullet) => `• ${bullet}`).join("\n\n")}`;
    const url = URL.createObjectURL(new Blob([body], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "resumeboost-bullets.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const restore = (item: Generation) => {
    setRole(item.role); setTask(item.task); setLevel(item.level); setBullets(item.bullets);
    document.getElementById("generator")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const clearHistory = () => {
    setHistory([]);
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* Non-critical. */ }
  };

  return (
    <>
      <section id="generator" className="relative scroll-mt-6 border-y border-current/10 py-6 sm:py-10">
        <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-[.82fr_1.18fr] lg:px-10">
          <div className="glass rounded-[28px] p-5 shadow-soft sm:p-7">
            <div className="mb-7 flex items-start justify-between gap-4">
              <div><p className="mb-2 text-xs font-black uppercase tracking-[.16em] text-violet">01 · Your details</p><h2 className="display-font text-3xl sm:text-4xl">What did you do?</h2></div>
              <span className="rounded-full bg-acid px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-ink">No login</span>
            </div>
            <div className="space-y-5">
              <div>
                <label className="label" htmlFor="role">Job role</label>
                <input className="field" id="role" value={role} onChange={(event) => setRole(event.target.value)} placeholder="e.g. Frontend Developer" autoComplete="organization-title" />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between"><label className="label !mb-0" htmlFor="task">Responsibility / task</label><span className="text-[11px] font-bold soft-text">{task.length}/300</span></div>
                <textarea className="field min-h-32 resize-y" id="task" value={task} maxLength={300} onChange={(event) => setTask(event.target.value)} placeholder="e.g. Built login page using React" />
              </div>
              <fieldset>
                <legend className="label">Experience level</legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-2 xl:grid-cols-5">
                  {levels.map((item) => <button type="button" key={item} aria-pressed={level === item} onClick={() => setLevel(item)} className={`focus-ring rounded-xl border px-2 py-3 text-xs font-bold transition ${level === item ? "border-violet bg-violet text-white shadow-glow" : "border-current/10 hover:border-violet/50"}`}>{item}</button>)}
                </div>
              </fieldset>
              {error && <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm font-bold text-red-500">{error}</p>}
              <button type="button" onClick={() => runGeneration()} disabled={isGenerating} className="focus-ring group flex w-full items-center justify-center gap-3 rounded-2xl bg-violet px-5 py-4 font-black text-white shadow-glow transition hover:-translate-y-1 disabled:cursor-wait disabled:opacity-70">
                {isGenerating ? <RefreshCw className="animate-spin" size={19} /> : <WandSparkles className="transition group-hover:rotate-12" size={19} />}{isGenerating ? "Polishing your words…" : "Generate Resume Bullet"}
              </button>
              <p className="text-center text-[11px] soft-text">Everything runs in your browser. Your data stays yours.</p>
            </div>
          </div>

          <div className="glass flex min-h-[610px] flex-col rounded-[28px] p-5 shadow-soft sm:p-7" aria-live="polite">
            <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
              <div><p className="mb-2 text-xs font-black uppercase tracking-[.16em] text-violet">02 · Polished results</p><h2 className="display-font text-3xl sm:text-4xl">Ready to impress.</h2></div>
              {bullets.length > 0 && <div className="flex gap-2">
                <button onClick={download} className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-current/10 transition hover:bg-violet hover:text-white" aria-label="Download as TXT"><Download size={17} /></button>
                <button onClick={() => copyText(bullets.map((b) => `• ${b}`).join("\n\n"), "all")} className="focus-ring flex items-center gap-2 rounded-full border border-current/10 px-4 text-xs font-black transition hover:bg-violet hover:text-white">{copied === "all" ? <Check size={15} /> : <Copy size={15} />} {copied === "all" ? "Copied" : "Copy all"}</button>
              </div>}
            </div>

            {bullets.length ? (
              <div className="flex flex-1 flex-col">
                <div className="space-y-3">
                  {bullets.map((bullet, index) => (
                    <article key={`${variation}-${index}`} className="group animate-rise rounded-[20px] border border-current/10 bg-white/40 p-4 transition hover:border-violet/40 dark:bg-white/[.035] sm:p-5" style={{ animationDelay: `${index * .08}s` }}>
                      <div className="flex gap-4"><span className="display-font text-2xl italic text-violet">0{index + 1}</span><p className="flex-1 text-sm font-medium leading-7 sm:text-[15px]">{bullet}</p><button className="focus-ring h-9 w-9 shrink-0 rounded-full opacity-60 transition hover:bg-violet hover:text-white hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100" onClick={() => copyText(bullet, String(index))} aria-label={`Copy bullet ${index + 1}`}>{copied === String(index) ? <Check className="mx-auto" size={15} /> : <Clipboard className="mx-auto" size={15} />}</button></div>
                    </article>
                  ))}
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
                  <AtsScore text={bullets[0]} />
                  <div className="glass flex items-center justify-around gap-6 rounded-[24px] px-6 py-4 sm:flex-col sm:gap-2">
                    <div className="text-center"><strong className="text-xl">{counts.words}</strong><span className="block text-[10px] font-black uppercase tracking-wider soft-text">Words</span></div>
                    <div className="h-8 w-px bg-current/10 sm:h-px sm:w-12" />
                    <div className="text-center"><strong className="text-xl">{counts.characters}</strong><span className="block text-[10px] font-black uppercase tracking-wider soft-text">Characters</span></div>
                  </div>
                </div>
                <button onClick={regenerate} disabled={isGenerating} className="focus-ring mt-4 flex items-center justify-center gap-2 rounded-2xl border border-current/15 px-5 py-3 text-sm font-black transition hover:border-violet hover:text-violet disabled:opacity-50"><RefreshCw size={16} /> Regenerate</button>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center rounded-[22px] border border-dashed border-current/15 px-6 py-16 text-center">
                <div className="mb-6 flex h-20 w-20 animate-float items-center justify-center rounded-[24px] bg-violet/10 text-violet"><Sparkles size={32} /></div>
                <h3 className="display-font text-2xl">Your stronger story starts here.</h3>
                <p className="mt-3 max-w-sm text-sm leading-6 soft-text">Add a role and one everyday task. We’ll turn it into three clear, professional bullet points.</p>
                <div className="mt-7 flex items-center gap-5 text-xs font-bold soft-text"><span>{counts.words} words</span><span className="h-1 w-1 rounded-full bg-current" /><span>{counts.characters} characters</span></div>
              </div>
            )}
          </div>
        </div>
      </section>
      <History items={history} onRestore={restore} onClear={clearHistory} />
    </>
  );
}
