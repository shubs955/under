begin;
select plan(16);

-- Every table in public has row-level security on.
select is(
  (select count(*)::int from pg_tables where schemaname = 'public' and not rowsecurity),
  0,
  'every public table has row-level security enabled'
);

-- The server role can read and write everything it needs.
select ok(has_table_privilege('service_role', 'public.questions', 'SELECT, INSERT, UPDATE'), 'server role can manage questions');
select ok(has_table_privilege('service_role', 'public.runs', 'SELECT, INSERT, UPDATE, DELETE'), 'server role can manage runs');

-- Fixtures (as the table owner).
insert into auth.users (id, email) values
  ('11111111-1111-1111-1111-111111111111', 'a@test.local'),
  ('22222222-2222-2222-2222-222222222222', 'b@test.local');
insert into public.players (id, initials) values
  ('11111111-1111-1111-1111-111111111111', 'AAA'),
  ('22222222-2222-2222-2222-222222222222', 'BBB');
insert into public.questions (id, topic, difficulty, question, answer, scale)
values ('TST-0001', 'Geography', 2, 'How long is the Nile, in km?', 6650, 'log'),
       ('TST-0002', 'Geography', 3, 'Another question', 10, 'log');
insert into public.days (day_number, date) values (9001, '2051-07-15');
insert into public.day_questions (day_number, slot, question_id) values (9001, 1, 'TST-0001');
insert into public.runs (id, player_id, day_number) values
  ('aaaaaaaa-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 9001),
  ('bbbbbbbb-0000-0000-0000-000000000002', '22222222-2222-2222-2222-222222222222', 9001);
insert into public.guesses (run_id, slot, question_id, deadline, locked_at, value, busted)
values ('aaaaaaaa-0000-0000-0000-000000000001', 1, 'TST-0001', now() + interval '20 seconds', now(), 6000, false),
       ('bbbbbbbb-0000-0000-0000-000000000002', 1, 'TST-0001', now() + interval '20 seconds', now(), 7000, true);

-- Database rules.
select throws_ok(
  $$ insert into public.runs (player_id, day_number) values ('11111111-1111-1111-1111-111111111111', 9001) $$,
  '23505', null, 'one daily run per player per day'
);
select throws_ok(
  $$ insert into public.guesses (run_id, slot, question_id, deadline)
     values ('aaaaaaaa-0000-0000-0000-000000000001', 1, 'TST-0001', now() + interval '20 seconds') $$,
  '23505', null, 'one guess per slot'
);
select throws_ok(
  $$ insert into public.guesses (run_id, slot, question_id, deadline)
     values ('aaaaaaaa-0000-0000-0000-000000000001', 2, 'TST-0002', now() + interval '20 seconds') $$,
  '23514', null, 'a guess must be for the scheduled question'
);
insert into public.initials_blocklist values ('ZZZ');
select throws_ok(
  $$ update public.players set initials = 'ZZZ' where id = '11111111-1111-1111-1111-111111111111' $$,
  '23514', null, 'blocked initials are rejected'
);
select throws_ok(
  $$ update public.players set initials = 'ab1' where id = '11111111-1111-1111-1111-111111111111' $$,
  '23514', null, 'initials must be three capital letters'
);

-- Anonymous visitors (not yet signed in) can read nothing.
set local role anon;
select throws_ok($$ select * from public.questions $$, '42501', null, 'anon cannot read questions');
select throws_ok($$ select * from public.runs $$, '42501', null, 'anon cannot read runs');

-- A signed-in player sees only their own data and never the answers.
set local role authenticated;
set local request.jwt.claims = '{"sub": "11111111-1111-1111-1111-111111111111", "role": "authenticated"}';
select throws_ok($$ select answer from public.questions $$, '42501', null, 'players cannot read answers');
select throws_ok($$ select * from public.seed_crowds $$, '42501', null, 'players cannot read seeds');
select is((select count(*)::int from public.players), 1, 'player sees only their own player row');
select is((select count(*)::int from public.runs), 1, 'player sees only their own run');
select is((select count(*)::int from public.guesses), 1, 'player sees only their own guesses');
select throws_ok(
  $$ update public.runs set points = 999 $$,
  '42501', null, 'players cannot write scores'
);

select * from finish();
rollback;
