export type ExperienceLevel = "Fresher" | "Intern" | "Junior" | "Mid-Level" | "Senior";

export interface Generation {
  id: string;
  role: string;
  task: string;
  level: ExperienceLevel;
  bullets: string[];
  createdAt: number;
}
