begin;
select plan(14);

insert into public.days (day_number, date) values (9100, '2099-02-01');
insert into public.questions (id, topic, difficulty, question, answer, scale) values
  ('PLY-0001', 'T', 2, 'Q1?', 100, 'log'), ('PLY-0002', 'T', 2, 'Q2?', 10, 'log'),
  ('PLY-0003', 'T', 2, 'Q3?', 10, 'log'), ('PLY-0004', 'T', 2, 'Q4?', 10, 'log'),
  ('PLY-0005', 'T', 2, 'Q5?', 10, 'log');
insert into public.day_questions (day_number, slot, question_id) values
  (9100, 1, 'PLY-0001'), (9100, 2, 'PLY-0002'), (9100, 3, 'PLY-0003'), (9100, 4, 'PLY-0004'), (9100, 5, 'PLY-0005');

-- Context for a new player: five questions, no run.
select is(jsonb_array_length(public.play_context('33333333-3333-3333-3333-333333333333', 9100, '{}', '{}')->'questions'), 5, 'context lists the day''s five questions');
select is(public.play_context('33333333-3333-3333-3333-333333333333', 9100, '{}', '{}')->'run', 'null'::jsonb, 'no run before question 1');

-- Show question 1 creates the player and run.
select is(jsonb_array_length(public.play_show('33333333-3333-3333-3333-333333333333', 9100, 1, 'PLY-0001',
  now(), now() + interval '20 seconds', true)->'guesses'), 1, 'showing question 1 creates the run and its first row');
select is((select count(*)::int from public.runs where player_id = '33333333-3333-3333-3333-333333333333'), 1, 'one run');
select is(jsonb_array_length(public.play_show('33333333-3333-3333-3333-333333333333', 9100, 1, 'PLY-0001',
  now(), now() + interval '20 seconds', true)->'guesses'), 1, 'a reload doesn''t add a row');

-- A second player who went over, already locked.
insert into public.players (id) values ('44444444-4444-4444-4444-444444444444');
insert into public.runs (id, player_id, day_number) values ('dddddddd-0000-0000-0000-000000000001', '44444444-4444-4444-4444-444444444444', 9100);
insert into public.guesses (run_id, slot, question_id, deadline, locked_at, value, busted, beat_count, crowd_size, points, points_exact)
  values ('dddddddd-0000-0000-0000-000000000001', 1, 'PLY-0001', now() + interval '20 seconds', now(), 500, true, 0, 10, 0, 0);

-- Lock: seeds say this guess beats 6 of 9 seed players; the other real player went over, so +1, crowd 10.
create temp table lk as
  select public.play_lock(
    (select g.id from public.guesses g join public.runs r on r.id = g.run_id where r.player_id = '33333333-3333-3333-3333-333333333333' and g.slot = 1),
    (select id from public.runs where player_id = '33333333-3333-3333-3333-333333333333'),
    'PLY-0001', 90, 100, 6, 9, false, now()) as j;
select is((select (j->0->>'beat_count')::int from lk), 7, 'beat = seed beat + real players who went over');
select is((select (j->0->>'crowd_size')::int from lk), 10, 'crowd = seeds + other real players');
select is((select (j->0->>'points')::int from lk), 70, 'points = 100 x beat / crowd, rounded');
select is((select (j->0->>'busted')::boolean from lk), false, 'a guess under the answer is safe');

-- A retry with a different value changes nothing.
select is((public.play_lock(
    (select g.id from public.guesses g join public.runs r on r.id = g.run_id where r.player_id = '33333333-3333-3333-3333-333333333333' and g.slot = 1),
    (select id from public.runs where player_id = '33333333-3333-3333-3333-333333333333'),
    'PLY-0001', 99, 100, 8, 9, false, now())->0->>'points')::int, 70, 'a second lock is ignored');

-- Finish: places the run and starts a streak, once.
update public.players set last_played_day = 9099, streak = 4, best_streak = 4 where id = '33333333-3333-3333-3333-333333333333';
select is((public.play_finish((select id from public.runs where player_id = '33333333-3333-3333-3333-333333333333'),
  '33333333-3333-3333-3333-333333333333', 9100, 70, 70, now())->'player'->>'streak')::int, 5, 'finishing the day after the last one extends the streak');
select is((public.play_finish((select id from public.runs where player_id = '33333333-3333-3333-3333-333333333333'),
  '33333333-3333-3333-3333-333333333333', 9100, 0, 0, now())->'run'->>'points')::int, 70, 'finishing again changes nothing');

set local role anon;
select throws_ok($$ select public.play_context('33333333-3333-3333-3333-333333333333', 9100, '{}', '{}') $$, '42501', null, 'anon cannot read a play context');
select throws_ok($$ select public.play_lock(gen_random_uuid(), gen_random_uuid(), 'X', 1, 1, 0, 0, false, now()) $$, '42501', null, 'anon cannot lock guesses');

select * from finish();
rollback;
