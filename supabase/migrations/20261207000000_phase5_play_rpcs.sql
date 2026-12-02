-- Phase 5: one database call per play step instead of five to fifteen. Each
-- function does the reads and writes the server used to make one by one, and
-- takes the request's rate-limit keys so that check rides along too. Scoring
-- against the seed crowd stays in the app (it is cached in memory); only the
-- real-player counts happen here, exactly as real_crowd did.
-- Server only: every function is security definer and granted to service_role.

-- The question columns the app reads, as JSON.
create or replace function public.question_json(q public.questions, p_slot integer, p_voided boolean)
returns jsonb language sql immutable set search_path = '' as $$
  select jsonb_build_object(
    'slot', p_slot, 'voided', p_voided, 'id', q.id, 'topic', q.topic, 'difficulty', q.difficulty,
    'question', q.question, 'short', q.short, 'unit', q.unit, 'answer', q.answer,
    'scale', q.scale, 'spread', q.spread)
$$;

create or replace function public.run_guesses_json(p_run uuid)
returns jsonb language sql stable set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', g.id, 'slot', g.slot, 'question_id', g.question_id, 'shown_at', g.shown_at,
    'deadline', g.deadline, 'locked_at', g.locked_at, 'value', g.value, 'busted', g.busted,
    'beat_count', g.beat_count, 'crowd_size', g.crowd_size, 'points', g.points,
    'points_exact', g.points_exact) order by g.slot), '[]'::jsonb)
  from public.guesses g where g.run_id = p_run
$$;

create or replace function public.run_json(p_player uuid, p_day integer)
returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('id', r.id, 'finished_at', r.finished_at, 'points', r.points,
    'points_exact', r.points_exact, 'rank', r.rank)
  from public.runs r where r.player_id = p_player and r.day_number = p_day and r.mode = 'daily'
$$;

create or replace function public.player_json(p_player uuid)
returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('initials', p.initials, 'streak', p.streak,
    'best_streak', p.best_streak, 'last_played_day', p.last_played_day)
  from public.players p where p.id = p_player
$$;

-- Everything a play step needs to decide what to do: the day's questions,
-- this player's run and guesses, whether the day is prepared.
create or replace function public.play_context(p_player uuid, p_day integer, p_keys text[], p_maxes integer[])
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  r jsonb;
begin
  if coalesce(array_length(p_keys, 1), 0) > 0
     and not public.rate_hit_many(p_keys, p_maxes, 60) then
    return jsonb_build_object('limited', true);
  end if;
  r := public.run_json(p_player, p_day);
  return jsonb_build_object(
    'limited', false,
    'questions', (select coalesce(jsonb_agg(public.question_json(q, dq.slot, dq.voided) order by dq.slot), '[]'::jsonb)
                  from public.day_questions dq join public.questions q on q.id = dq.question_id
                  where dq.day_number = p_day),
    'prepared', coalesce((select d.prepared_at is not null from public.days d where d.day_number = p_day), false),
    'run', r,
    'guesses', case when r is null then '[]'::jsonb else public.run_guesses_json((r->>'id')::uuid) end
  );
end $$;

-- Shows a question: creates the player and run if asked (question 1), then
-- inserts the shown row, or returns the existing one on a reload.
create or replace function public.play_show(
  p_player uuid, p_day integer, p_slot integer, p_question text,
  p_shown timestamptz, p_deadline timestamptz, p_create boolean
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  rid uuid;
begin
  if p_create then
    insert into public.players (id) values (p_player) on conflict (id) do nothing;
    insert into public.runs (player_id, day_number, mode) values (p_player, p_day, 'daily')
      on conflict (player_id, day_number, mode) do nothing;
  end if;
  select id into rid from public.runs where player_id = p_player and day_number = p_day and mode = 'daily';
  if rid is null then
    return jsonb_build_object('run', null);
  end if;
  insert into public.guesses (run_id, slot, question_id, shown_at, deadline)
    values (rid, p_slot, p_question, p_shown, p_deadline)
    on conflict (run_id, slot) do nothing;
  return jsonb_build_object('run', public.run_json(p_player, p_day), 'guesses', public.run_guesses_json(rid));
end $$;

-- Locks one guess. p_seed_beat is how many seed players this guess beats
-- (worked out in the app); real players are counted here. A second lock of
-- the same guess (a retry) changes nothing. Returns all of the run's guesses.
create or replace function public.play_lock(
  p_guess uuid, p_run uuid, p_question text, p_value double precision, p_answer double precision,
  p_seed_beat integer, p_seed_size integer, p_voided boolean, p_now timestamptz
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_busted boolean := p_value is null or p_value > p_answer;
  c record;
  v_beat integer;
  v_crowd integer;
  v_exact double precision;
begin
  select
    count(*)::int as size,
    count(*) filter (where g.value is null or g.value > p_answer)::int as busts,
    count(*) filter (where p_value is not null and g.value is not null and g.value <= p_answer and g.value < p_value)::int as below
  into c
  from public.guesses g
  where g.question_id = p_question and g.locked_at is not null and g.run_id <> p_run;

  v_crowd := p_seed_size + c.size;
  v_beat := case when v_busted then 0 else p_seed_beat + c.busts + c.below end;
  v_exact := case when v_busted or v_crowd = 0 or p_voided then 0 else 100::double precision * v_beat / v_crowd end;

  update public.guesses set
    value = p_value, busted = v_busted, beat_count = v_beat, crowd_size = v_crowd,
    points = floor(v_exact + 0.5)::smallint, points_exact = v_exact, locked_at = p_now
  where id = p_guess and run_id = p_run and locked_at is null;

  return public.run_guesses_json(p_run);
end $$;

-- Finishes a run (once), places it among today's bots and players, and
-- counts the streak. Calling it again on a finished run just reports.
create or replace function public.play_finish(
  p_run uuid, p_player uuid, p_day integer, p_points integer, p_exact double precision, p_now timestamptz
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_fin timestamptz;
  v_ex double precision;
  v_above integer;
  v_field integer;
  v_others integer;
begin
  select finished_at, points_exact into v_fin, v_ex from public.runs where id = p_run and player_id = p_player;
  if not found then
    return null;
  end if;
  if v_fin is not null then
    p_exact := v_ex;
  end if;
  v_above := (select count(*) from public.bot_runs where day_number = p_day and points_exact > p_exact)
         + (select count(*) from public.runs where day_number = p_day and mode = 'daily'
              and finished_at is not null and id <> p_run and points_exact > p_exact);
  v_field := (select count(*) from public.bot_runs where day_number = p_day)
         + (select count(*) from public.runs where day_number = p_day and mode = 'daily'
              and finished_at is not null and id <> p_run) + 1;
  if v_fin is null then
    v_others := greatest(1, v_field - 1);
    update public.runs set finished_at = p_now, points = p_points, points_exact = p_exact,
      rank = v_above + 1, percentile = round(10000.0 * (v_others - v_above) / v_others) / 100, crowd_size = v_field
    where id = p_run and finished_at is null;
    update public.players set
      streak = case when last_played_day = p_day - 1 then streak + 1 else 1 end,
      best_streak = greatest(best_streak, case when last_played_day = p_day - 1 then streak + 1 else 1 end),
      last_played_day = p_day
    where id = p_player and last_played_day is distinct from p_day;
  end if;
  return jsonb_build_object('above', v_above, 'field', v_field,
    'run', public.run_json(p_player, p_day), 'player', public.player_json(p_player));
end $$;

-- Today's board: top bots and top players, plus this player's run and initials.
create or replace function public.play_board(p_day integer, p_player uuid, p_n integer, p_keys text[], p_maxes integer[])
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if coalesce(array_length(p_keys, 1), 0) > 0
     and not public.rate_hit_many(p_keys, p_maxes, 60) then
    return jsonb_build_object('limited', true);
  end if;
  return jsonb_build_object(
    'limited', false,
    'bots', (select coalesce(jsonb_agg(jsonb_build_object('initials', b.initials, 'points', b.points,
               'exact', b.points_exact) order by b.points_exact desc), '[]'::jsonb)
             from (select * from public.bot_runs where day_number = p_day
                   order by points_exact desc limit p_n) b),
    'players', (select coalesce(jsonb_agg(jsonb_build_object('run_id', r.id, 'initials', p.initials,
               'points', r.points, 'exact', r.points_exact) order by r.points_exact desc), '[]'::jsonb)
                from (select * from public.runs where day_number = p_day and mode = 'daily'
                      and finished_at is not null order by points_exact desc limit p_n) r
                left join public.players p on p.id = r.player_id),
    'run', case when p_player is null then null else public.run_json(p_player, p_day) end,
    'player', case when p_player is null then null else public.player_json(p_player) end
  );
end $$;

do $$
declare f text;
begin
  foreach f in array array[
    'public.question_json(public.questions, integer, boolean)',
    'public.run_guesses_json(uuid)',
    'public.run_json(uuid, integer)',
    'public.player_json(uuid)',
    'public.play_context(uuid, integer, text[], integer[])',
    'public.play_show(uuid, integer, integer, text, timestamptz, timestamptz, boolean)',
    'public.play_lock(uuid, uuid, text, double precision, double precision, integer, integer, boolean, timestamptz)',
    'public.play_finish(uuid, uuid, integer, integer, double precision, timestamptz)',
    'public.play_board(integer, uuid, integer, text[], integer[])'
  ] loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
    execute format('grant execute on function %s to service_role', f);
  end loop;
end $$;
