/** The parts of a question the game rules need. Mirrors public.questions. */
export interface QuestionFacts {
  id: string;
  difficulty: number; // 1..5
  answer: number;
  scale: "log" | "linear";
  spread: number | null; // linear questions only: typical error, in the answer's unit
  unit: string | null;
}

export const isYear = (q: Pick<QuestionFacts, "unit">) => q.unit === "year";
export const isLinear = (q: Pick<QuestionFacts, "scale">) => q.scale === "linear";

/** How much wider the crowd spreads on harder questions, by difficulty 1..5. */
export const DIFFICULTY_SPREAD = [0, 0.55, 0.75, 1, 1.25, 1.5] as const;
export const difficultySpread = (d: number) => DIFFICULTY_SPREAD[d] ?? 1;
