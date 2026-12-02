-- Phase 5: admin corrections. A question can be voided (it scores 0 for
-- everyone, bots included) or have its answer fixed; either way the day is
-- rescored. Locked guesses are otherwise final, so the rescore runs inside
-- one function that lifts that rule for its own transaction only, and every
-- action is written to admin_actions in the same transaction.

alter table public.day_questions add column voided boolean not null default false;

-- Locked guesses stay final, except inside admin_apply_rescore.
create or replace function public.check_guess_final() returns trigger
language plpgsql set search_path = '' as $$
begin
  if old.locked_at is not null and coalesce(current_setting('under.rescore', true), '') <> 'on' then
    raise exception 'guess already locked' using errcode = 'check_violation';
  end if;
  return new;
end $$;

-- Applies a rescore the server computed. p_guesses: [{id, busted, beat, crowd, points, exact}],
-- p_runs: [{id, points, exact, rank, percentile}] (rank and percentile null for unfinished runs),
-- p_bots: [{i, points, exact}].
create or replace function public.admin_apply_rescore(
  p_day integer,
  p_guesses jsonb,
  p_runs jsonb,
  p_bots jsonb,
  p_actor text,
  p_action text,
  p_payload jsonb
) returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform set_config('under.rescore', 'on', true);

  update public.guesses g set
    busted = (x->>'busted')::boolean,
    beat_count = (x->>'beat')::integer,
    crowd_size = (x->>'crowd')::integer,
    points = (x->>'points')::smallint,
    points_exact = (x->>'exact')::double precision
  from jsonb_array_elements(p_guesses) x
  where g.id = (x->>'id')::uuid;

  update public.runs r set
    points = case when r.finished_at is null then r.points else (x->>'points')::integer end,
    points_exact = case when r.finished_at is null then r.points_exact else (x->>'exact')::double precision end,
    rank = coalesce((x->>'rank')::integer, r.rank),
    percentile = coalesce((x->>'percentile')::numeric, r.percentile)
  from jsonb_array_elements(p_runs) x
  where r.id = (x->>'id')::uuid and r.day_number = p_day;

  update public.bot_runs b set
    points = (x->>'points')::integer,
    points_exact = (x->>'exact')::double precision
  from jsonb_array_elements(p_bots) x
  where b.day_number = p_day and b.bot_index = (x->>'i')::integer;

  insert into public.admin_actions (actor, action, payload) values (p_actor, p_action, p_payload);
end;
$$;

revoke execute on function public.admin_apply_rescore(integer, jsonb, jsonb, jsonb, text, text, jsonb)
  from public, anon, authenticated;
grant execute on function public.admin_apply_rescore(integer, jsonb, jsonb, jsonb, text, text, jsonb)
  to service_role;
grant select, insert on table public.admin_actions to service_role;
