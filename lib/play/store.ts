import "server-only";
import { supabaseAdmin } from "@/lib/supabase/admin";
import type { PlayStore, StoredQuestion } from "./service";

const COLUMNS = "id, topic, difficulty, question, short, unit, answer, scale, spread";

type Row = {
  id: string;
  topic: string;
  difficulty: number;
  question: string;
  short: string | null;
  unit: string | null;
  answer: number;
  scale: string;
  spread: number | null;
};

const toQuestion = (r: Row): StoredQuestion => ({
  id: r.id,
  topic: r.topic,
  difficulty: r.difficulty,
  text: r.question,
  short: r.short,
  unit: r.unit,
  answer: r.answer,
  scale: r.scale === "linear" ? "linear" : "log",
  spread: r.spread,
});

/** Reads questions with the server key. Answers stay on the server. */
export function supabasePlayStore(): PlayStore {
  const db = supabaseAdmin();
  return {
    async questionFor(day, slot) {
      const { data, error } = await db
        .from("day_questions")
        .select(`question_id, questions (${COLUMNS})`)
        .eq("day_number", day)
        .eq("slot", slot)
        .abortSignal(AbortSignal.timeout(4000))
        .maybeSingle();
      if (error) throw error;
      const q = data?.questions as Row | Row[] | null | undefined;
      const row = Array.isArray(q) ? q[0] : q;
      return row ? toQuestion(row) : null;
    },
    async questionById(id) {
      const { data, error } = await db
        .from("questions")
        .select(COLUMNS)
        .eq("id", id)
        .abortSignal(AbortSignal.timeout(4000))
        .maybeSingle();
      if (error) throw error;
      return data ? toQuestion(data as Row) : null;
    },
  };
}
