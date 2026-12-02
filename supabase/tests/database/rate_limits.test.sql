begin;
select plan(9);

select ok(public.rate_hit('t:sid:1', 60, 2), 'first hit is allowed');
select ok(public.rate_hit('t:sid:1', 60, 2), 'second hit is allowed');
select ok(not public.rate_hit('t:sid:1', 60, 2), 'third hit in the window is refused');
select ok(public.rate_hit('t:sid:2', 60, 2), 'other keys are counted separately');

select ok(public.rate_hit_many(array['m:ip:1','m:sid:1'], array[5,1], 60), 'both keys under their limits');
select ok(not public.rate_hit_many(array['m:ip:1','m:sid:1'], array[5,1], 60), 'over when any one key is over');
select is((select hits from public.rate_limits where key = 'm:ip:1'), 2, 'every key is counted');

set local role anon;
select throws_ok($$ select public.rate_hit('x', 60, 1) $$, '42501', null, 'anon cannot call rate_hit');
select throws_ok($$ select * from public.rate_limits $$, '42501', null, 'anon cannot read rate limits');

select * from finish();
rollback;
