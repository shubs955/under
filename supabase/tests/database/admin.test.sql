begin;
select plan(4);

-- Outside the rescore function, a locked guess is still final.
insert into public.days (day_number, date) values (9001, '2099-01-01');
insert into public.questions (id, topic, difficulty, question, answer, scale)
  values ('ADM-0001', 'T', 2, 'How many?', 10, 'log');
insert into public.day_questions (day_number, slot, question_id) values (9001, 1, 'ADM-0001');
insert into auth.users (id) values ('22222222-2222-2222-2222-222222222222');
insert into public.players (id) values ('22222222-2222-2222-2222-222222222222');
insert into public.runs (id, player_id, day_number) values
  ('bbbbbbbb-0000-0000-0000-000000000001', '22222222-2222-2222-2222-222222222222', 9001);
insert into public.guesses (id, run_id, slot, question_id, deadline, locked_at, value, busted, beat_count, crowd_size, points, points_exact)
  values ('cccccccc-0000-0000-0000-000000000001', 'bbbbbbbb-0000-0000-0000-000000000001', 1, 'ADM-0001',
          now() + interval '20 seconds', now(), 12, true, 0, 100, 0, 0);

select throws_ok(
  $$ update public.guesses set points = 50 where id = 'cccccccc-0000-0000-0000-000000000001' $$,
  '23514', null, 'a locked guess stays final outside a rescore'
);

select lives_ok(
  $$ select public.admin_apply_rescore(9001,
       '[{"id":"cccccccc-0000-0000-0000-000000000001","busted":false,"beat":60,"crowd":100,"points":60,"exact":60}]',
       '[]', '[]', 'test', 'fix_answer', '{"to":15}') $$,
  'the rescore function may rewrite a locked guess'
);
select is((select points::int from public.guesses where id = 'cccccccc-0000-0000-0000-000000000001'), 60, 'rescored points stored');
select is((select count(*)::int from public.admin_actions where action = 'fix_answer'), 1, 'the action is logged');

select * from finish();
rollback;
