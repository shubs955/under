/**
 * Loads data/questions.json and data/schedule.json into Postgres.
 * Idempotent: safe to re-run after the bank is rebuilt (upserts by id).
 *
 *   npm run bank:load              # uses .env.local
 *   npm run bank:load -- --dry-run # validate only
 */
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { dateForDay } from "../game/day";

const Question = z.object({
  id: z.string().regex(/^[A-Z]{3}-\d{4}$/),
  topic: z.string(),
  subtopic: z.string().nullable(),
  difficulty: z.number().int().min(1).max(5),
  question: z.string().min(5),
  short: z.string().nullable(),
  unit: z.string().nullable(),
  answer: z.number().finite(),
  scale: z.enum(["log", "linear"]),
  spread: z.number().nullable(),
  source: z.string().nullable(),
  confidence: z.string().nullable(),
  as_of: z.string().nullable(),
  review: z.string().nullable(),
});

const Bank = z.object({ version: z.number(), questions: z.array(Question) });
const Schedule = z.object({
  per_day: z.literal(5),
  launch_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  days: z.array(z.array(z.string()).length(5)),
});

function main() {
  const dryRun = process.argv.includes("--dry-run");
  const bank = Bank.parse(JSON.parse(readFileSync("data/questions.json", "utf8")));
  const schedule = Schedule.parse(JSON.parse(readFileSync("data/schedule.json", "utf8")));

  // Integrity checks before touching the database.
  const ids = new Set(bank.questions.map((q) => q.id));
  if (ids.size !== bank.questions.length) throw new Error("duplicate question ids in bank");
  const used = schedule.days.flat();
  if (new Set(used).size !== used.length) throw new Error("schedule reuses a question");
  const missing = used.filter((id) => !ids.has(id));
  if (missing.length) throw new Error(`schedule names unknown questions: ${missing.slice(0, 5).join(", ")}`);

  const days = schedule.days.map((_, i) => ({
    day_number: i + 1,
    date: dateForDay(i + 1, schedule.launch_date),
  }));
  const dayQuestions = schedule.days.flatMap((qs, i) =>
    qs.map((question_id, s) => ({ day_number: i + 1, slot: s + 1, question_id })),
  );

  console.log(`bank v${bank.version}: ${bank.questions.length} questions, ${days.length} days`);
  if (dryRun) return Promise.resolve();
  return load(bank.questions, days, dayQuestions);
}

async function load(
  questions: z.infer<typeof Question>[],
  days: { day_number: number; date: string }[],
  dayQuestions: { day_number: number; slot: number; question_id: string }[],
) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key)
    throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY (see .env.example)");
  const db = createClient(url, key, { auth: { persistSession: false } });

  const upsert = async (table: string, rows: object[], onConflict: string) => {
    for (let i = 0; i < rows.length; i += 500) {
      const { error } = await db.from(table).upsert(rows.slice(i, i + 500), { onConflict });
      if (error) throw new Error(`${table}: ${error.message}`);
    }
    console.log(`  ${table}: ${rows.length} rows`);
  };

  await upsert("questions", questions, "id");
  await upsert("days", days, "day_number");
  await upsert("day_questions", dayQuestions, "day_number,slot");
  console.log("done");
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
