-- Phase 3: saved runs.
--
-- Players are identified by a server-issued anonymous session (a signed
-- cookie), not a Supabase Auth user, so no sign-in step or per-IP sign-up
-- limit stands between a visitor and the game (ADR 0005). The player id is
-- still a uuid; it just no longer has to exist in auth.users.

alter table public.players drop constraint if exists players_id_fkey;

-- Points: 0..100 per question (share of the crowd beaten), 0..500 per day.
-- `points` is what players see (whole numbers that add up); `points_exact`
-- breaks ties on the leaderboard.
alter table public.guesses
  add column points smallint check (points between 0 and 100),
  add column points_exact double precision check (points_exact between 0 and 100),
  add constraint guesses_points_when_locked check ((locked_at is null) = (points is null));

alter table public.runs
  add column points_exact double precision check (points_exact between 0 and 500),
  add constraint runs_points_range check (points between 0 and 500);

alter table public.bot_runs
  add column points_exact double precision not null default 0 check (points_exact between 0 and 500),
  add constraint bot_runs_points_range check (points between 0 and 500);

drop index if exists public.bot_runs_day_points;
create index bot_runs_day_points on public.bot_runs (day_number, points_exact desc);
drop index if exists public.runs_day_points;
create index runs_day_points on public.runs (day_number, mode, points_exact desc) where finished_at is not null;

-- Counting the real crowd for a question: locked guesses only.
drop index if exists public.guesses_question_value;
create index guesses_question_locked on public.guesses (question_id, value) where locked_at is not null;

-- Slots are played in order: slot n needs slot n-1 locked first.
create function public.check_guess_order() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.slot > 1 and not exists (
    select 1 from public.guesses g
    where g.run_id = new.run_id and g.slot = new.slot - 1 and g.locked_at is not null
  ) then
    raise exception 'slot % shown before slot % was locked', new.slot, new.slot - 1
      using errcode = 'check_violation';
  end if;
  return new;
end $$;

create trigger guesses_check_order
  before insert on public.guesses
  for each row execute function public.check_guess_order();

-- A locked guess is final.
create function public.check_guess_final() returns trigger
language plpgsql set search_path = '' as $$
begin
  if old.locked_at is not null then
    raise exception 'guess already locked' using errcode = 'check_violation';
  end if;
  return new;
end $$;

create trigger guesses_check_final
  before update on public.guesses
  for each row execute function public.check_guess_final();

-- Locking a guess, scored against the real crowd, in one statement and on the
-- database clock: counts the other players' locked guesses on this question
-- at this moment. The seeds are counted by the server (they live in memory as
-- a sorted array). Returns the real-crowd counts the server needs.
create function public.real_crowd(p_question text, p_run uuid, p_value double precision, p_answer double precision)
returns table (size integer, busts integer, below integer)
language sql stable set search_path = '' as $$
  select
    count(*)::int,
    count(*) filter (where g.value is null or g.value > p_answer)::int,
    count(*) filter (where p_value is not null and g.value is not null and g.value <= p_answer and g.value < p_value)::int
  from public.guesses g
  where g.question_id = p_question and g.locked_at is not null and g.run_id <> p_run
$$;

revoke all on function public.real_crowd(text, uuid, double precision, double precision) from anon, authenticated, public;
grant execute on function public.real_crowd(text, uuid, double precision, double precision) to service_role;
