-- Counts several rate-limit keys in one round trip (per-IP and per-session
-- together). True when every key is still under its own limit.
create or replace function public.rate_hit_many(p_keys text[], p_maxes integer[], p_window_seconds integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  w timestamptz := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  okay boolean := true;
  n integer;
begin
  for i in 1 .. coalesce(array_length(p_keys, 1), 0) loop
    insert into public.rate_limits as r (key, window_start, hits)
    values (p_keys[i], w, 1)
    on conflict (key, window_start) do update set hits = r.hits + 1
    returning hits into n;
    if n > p_maxes[i] then okay := false; end if;
  end loop;
  return okay;
end;
$$;

revoke execute on function public.rate_hit_many(text[], integer[], integer) from public, anon, authenticated;
grant execute on function public.rate_hit_many(text[], integer[], integer) to service_role;
