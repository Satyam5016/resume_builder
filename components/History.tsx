import { Clock3, RotateCcw, Trash2 } from "lucide-react";
import type { Generation } from "@/lib/types";

interface HistoryProps { items: Generation[]; onRestore: (item: Generation) => void; onClear: () => void; }

export function History({ items, onRestore, onClear }: HistoryProps) {
  if (!items.length) return null;
  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10" aria-labelledby="history-title">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div><p className="mb-2 text-xs font-black uppercase tracking-[.16em] text-violet">Saved locally</p><h2 id="history-title" className="display-font text-3xl sm:text-4xl">Recent generations</h2></div>
        <button onClick={onClear} className="focus-ring flex items-center gap-2 rounded-full border border-current/15 px-4 py-2 text-xs font-bold transition hover:border-red-400 hover:text-red-500"><Trash2 size={14} /> Clear history</button>
      </div>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
        {items.map((item) => (
          <button key={item.id} onClick={() => onRestore(item)} className="focus-ring glass group rounded-2xl p-4 text-left transition hover:-translate-y-1 hover:border-violet/40">
            <span className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider soft-text"><span className="flex items-center gap-1"><Clock3 size={11} /> {item.level}</span><RotateCcw size={13} className="opacity-0 transition group-hover:opacity-100" /></span>
            <strong className="mt-3 block truncate text-sm">{item.role}</strong>
            <span className="mt-1 line-clamp-2 block text-xs leading-relaxed soft-text">{item.task}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
