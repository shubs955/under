-- Phase 5: fixed-window rate limits for the write endpoints, counted in
-- Postgres so every server instance shares them. Keys look like
-- "show:sid:<player>" or "guess:ip:<address>". Only the server calls this.
create table public.rate_limits (
  key          text not null,
  window_start timestamptz not null,
  hits         integer not null default 0,
  primary key (key, window_start)
);
alter table public.rate_limits enable row level security;
comment on table public.rate_limits is 'Request counts per key per window. Server only; old windows are cleared by the nightly job.';

-- Counts one hit and says whether the key is still under its limit.
create or replace function public.rate_hit(p_key text, p_window_seconds integer, p_max integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  w timestamptz := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  n integer;
begin
  insert into public.rate_limits as r (key, window_start, hits)
  values (p_key, w, 1)
  on conflict (key, window_start) do update set hits = r.hits + 1
  returning hits into n;
  return n <= p_max;
end;
$$;

create or replace function public.rate_sweep()
returns integer
language sql
security definer
set search_path = ''
as $$
  with gone as (delete from public.rate_limits where window_start < now() - interval '1 hour' returning 1)
  select count(*)::integer from gone;
$$;

revoke all on table public.rate_limits from anon, authenticated;
revoke execute on function public.rate_hit(text, integer, integer) from public, anon, authenticated;
revoke execute on function public.rate_sweep() from public, anon, authenticated;
grant all on table public.rate_limits to service_role;
grant execute on function public.rate_hit(text, integer, integer) to service_role;
grant execute on function public.rate_sweep() to service_role;
