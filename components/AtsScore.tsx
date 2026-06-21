import { Check, X } from "lucide-react";
import { calculateAtsScore } from "@/lib/generator";

export function AtsScore({ text }: { text: string }) {
  const { score, checks } = calculateAtsScore(text);
  const items = [
    ["Right length", checks.length], ["Action verb", checks.actionVerb], ["Measurable impact", checks.impact], ["Professional tone", checks.professional]
  ] as const;
  return (
    <div className="glass rounded-[24px] p-5">
      <div className="flex items-center gap-5">
        <div className="relative h-20 w-20 shrink-0">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
            <circle cx="40" cy="40" r="33" fill="none" stroke="var(--line)" strokeWidth="7" />
            <circle className="score-ring" cx="40" cy="40" r="33" fill="none" stroke={score >= 75 ? "#22c55e" : "#6d4aff"} strokeLinecap="round" strokeWidth="7" strokeDasharray="207" strokeDashoffset={207 - 207 * score / 100} />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xl font-black">{score}</span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-black uppercase tracking-[.12em] soft-text">ATS readiness</p>
          <p className="mt-1 font-bold">{score >= 90 ? "Excellent match" : score >= 70 ? "Strong foundation" : text ? "Room to improve" : "Waiting for output"}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] font-bold">
            {items.map(([label, passed]) => <span key={label} className="flex items-center gap-1.5">{passed ? <Check size={12} className="text-emerald-500" /> : <X size={12} className="soft-text" />}{label}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}
