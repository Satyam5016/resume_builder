import type { ExperienceLevel } from "./types";

const actionVerbs = [
  "Achieved", "Built", "Created", "Delivered", "Developed", "Drove", "Enhanced", "Established",
  "Executed", "Implemented", "Improved", "Increased", "Launched", "Led", "Managed", "Optimized",
  "Orchestrated", "Reduced", "Spearheaded", "Streamlined"
];

const weakStarts: Record<string, string> = {
  built: "Developed", made: "Created", created: "Designed", did: "Executed", worked: "Contributed to",
  helped: "Supported", managed: "Managed", handled: "Coordinated", fixed: "Resolved", improved: "Optimized",
  wrote: "Authored", used: "Leveraged", led: "Led", designed: "Designed", developed: "Developed"
};

const levelTone: Record<ExperienceLevel, { verbs: string[]; scope: string }> = {
  Fresher: { verbs: ["Developed", "Created", "Applied"], scope: "while following industry best practices" },
  Intern: { verbs: ["Supported", "Contributed to", "Collaborated on"], scope: "in collaboration with cross-functional team members" },
  Junior: { verbs: ["Implemented", "Developed", "Delivered"], scope: "with a focus on quality and maintainability" },
  "Mid-Level": { verbs: ["Engineered", "Optimized", "Owned"], scope: "across the end-to-end delivery lifecycle" },
  Senior: { verbs: ["Spearheaded", "Architected", "Directed"], scope: "while aligning technical execution with strategic goals" }
};

const cleanTask = (task: string) => task.trim().replace(/[.!]+$/, "").replace(/\s+/g, " ");

const professionalize = (task: string) => {
  const cleaned = cleanTask(task);
  const words = cleaned.split(" ");
  const first = words[0]?.toLowerCase();
  const replacement = weakStarts[first];
  if (replacement) return `${replacement} ${words.slice(1).join(" ")}`;
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
};

const deterministicIndex = (value: string, offset: number, length: number) => {
  const score = [...value].reduce((sum, char) => sum + char.charCodeAt(0), offset * 31);
  return score % length;
};

export function generateBullets(role: string, task: string, level: ExperienceLevel, variation = 0) {
  const base = professionalize(task);
  const lower = task.toLowerCase();
  const tone = levelTone[level];
  const techContext = /react|next|javascript|typescript|python|java|sql|api|website|app|page|software|code/.test(lower);
  const peopleContext = /customer|client|team|stakeholder|employee|student|patient|user/.test(lower);
  const processContext = /process|workflow|report|operation|inventory|data|analysis|campaign|project/.test(lower);
  const impact = techContext
    ? ["improving usability, reliability, and overall application performance", "strengthening maintainability and the end-user experience", "supporting a scalable, accessible, and responsive product experience"]
    : peopleContext
      ? ["strengthening service quality and stakeholder satisfaction", "improving communication, consistency, and overall experience", "enabling timely outcomes and stronger cross-functional alignment"]
      : processContext
        ? ["increasing operational clarity, accuracy, and efficiency", "reducing friction and enabling more consistent outcomes", "improving visibility and supporting data-informed decisions"]
        : ["improving execution quality and measurable business value", "supporting efficient delivery and stronger stakeholder outcomes", "ensuring consistent quality and timely completion"];

  const rolePhrase = role.trim() ? ` in the ${role.trim()} function` : "";
  const v1 = tone.verbs[(deterministicIndex(task, variation, tone.verbs.length))];
  const v2 = tone.verbs[(deterministicIndex(task, variation + 1, tone.verbs.length))];
  const normalized = base.replace(/^[A-Z][a-z]+(?:\s+to)?\s/, "");

  return [
    `${base}, ${impact[(variation + 0) % impact.length]}.`,
    `${v1} ${normalized}${rolePhrase}, ${tone.scope} to deliver high-quality, outcome-focused results.`,
    `${v2} the planning and execution of ${normalized.charAt(0).toLowerCase() + normalized.slice(1)}, ${impact[(variation + 2) % impact.length]}.`
  ];
}

export function calculateAtsScore(text: string) {
  if (!text.trim()) return { score: 0, checks: { length: false, actionVerb: false, impact: false, professional: false } };
  const words = text.trim().split(/\s+/);
  const checks = {
    length: words.length >= 12 && words.length <= 35,
    actionVerb: actionVerbs.some((verb) => text.toLowerCase().startsWith(verb.toLowerCase())) || /^(engineered|designed|authored|coordinated|collaborated|supported|contributed|applied|owned|directed)/i.test(text),
    impact: /\b(\d+%?|increased|reduced|improved|enhanced|optimized|strengthening|enabling|supporting|efficiency|quality|performance|value|outcomes?)\b/i.test(text),
    professional: !/\b(stuff|things|a lot|kinda|just|basically|etc)\b/i.test(text) && words.length >= 8
  };
  const score = (checks.length ? 25 : Math.min(20, words.length)) + (checks.actionVerb ? 25 : 5) + (checks.impact ? 25 : 5) + (checks.professional ? 25 : 8);
  return { score: Math.min(100, score), checks };
}
