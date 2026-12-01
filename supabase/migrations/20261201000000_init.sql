-- Under: initial schema.
-- Rule of thumb: the browser can read only its own player, runs and guesses.
-- Everything else (questions and answers, seeds, bots, stats, admin) is
-- server-only and reached through API routes using the secret key.

-- ---------------------------------------------------------------------------
-- Question bank and schedule
-- ---------------------------------------------------------------------------

create table public.questions (
  id          text primary key check (id ~ '^[A-Z]{3}-[0-9]{4}$'),
  topic       text not null,
  subtopic    text,
  difficulty  smallint not null check (difficulty between 1 and 5),
  question    text not null,
  short       text,
  unit        text,
  answer      double precision not null,
  scale       text not null check (scale in ('log', 'linear')),
  spread      double precision,
  source      text,
  confidence  text,
  as_of       text,
  review      text,
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);
comment on table public.questions is 'The question bank. Holds answers, so never readable by clients.';

create table public.days (
  day_number          integer primary key check (day_number >= 1),
  date                date not null unique,
  seed_model_version  text,
  prepared_at         timestamptz -- set by the nightly job once seeds and bots exist
);

create table public.day_questions (
  day_number   integer not null references public.days on delete cascade,
  slot         smallint not null check (slot between 1 and 5),
  question_id  text not null unique references public.questions, -- no question is ever reused
  primary key (day_number, slot)
);

-- ---------------------------------------------------------------------------
-- Players, runs, guesses
-- ---------------------------------------------------------------------------

create table public.initials_blocklist (
  initials text primary key check (initials ~ '^[A-Z]{3}$')
);

create table public.players (
  id               uuid primary key references auth.users on delete cascade,
  initials         text check (initials ~ '^[A-Z]{3}$'),
  streak           integer not null default 0 check (streak >= 0),
  best_streak      integer not null default 0 check (best_streak >= 0),
  last_played_day  integer,
  plan             text not null default 'free' check (plan in ('free', 'plus')),
  created_at       timestamptz not null default now()
);

create table public.runs (
  id           uuid primary key default gen_random_uuid(),
  player_id    uuid not null references public.players on delete cascade,
  day_number   integer not null references public.days,
  mode         text not null default 'daily' check (mode in ('daily', 'theme')),
  started_at   timestamptz not null default now(),
  finished_at  timestamptz,
  points       integer check (points >= 0),
  rank         integer check (rank >= 1),
  percentile   numeric(5, 2) check (percentile between 0 and 100),
  crowd_size   integer check (crowd_size >= 0),
  unique (player_id, day_number, mode),
  check ((finished_at is null) = (points is null))
);
create index runs_day_points on public.runs (day_number, mode, points desc) where finished_at is not null;

create table public.guesses (
  id               uuid primary key default gen_random_uuid(),
  run_id           uuid not null references public.runs on delete cascade,
  slot             smallint not null check (slot between 1 and 5),
  question_id      text not null references public.questions,
  shown_at         timestamptz not null default now(),
  deadline         timestamptz not null,
  locked_at        timestamptz,
  value            double precision,
  busted           boolean,
  beat_count       integer check (beat_count >= 0),
  crowd_size       integer check (crowd_size >= 0),
  idempotency_key  uuid unique,
  unique (run_id, slot),
  check (deadline > shown_at),
  check ((locked_at is null) = (busted is null)), -- a timed-out guess locks with value null and busted true
  check (value is null or locked_at is not null)
);
-- Counting real guesses below a value is an index range scan.
create index guesses_question_value on public.guesses (question_id, value) where value is not null;
create index guesses_run on public.guesses (run_id);

-- ---------------------------------------------------------------------------
-- Crowd: seeds, bots, stats
-- ---------------------------------------------------------------------------

create table public.seed_crowds (
  question_id    text not null references public.questions,
  model_version  text not null,
  size           integer not null check (size > 0),
  sorted_values  double precision[] not null check (cardinality(sorted_values) = size),
  created_at     timestamptz not null default now(),
  primary key (question_id, model_version)
);
comment on table public.seed_crowds is 'Synthetic guesses, one row per question. Never mixed into real-player analytics.';

create table public.bot_runs (
  day_number  integer not null references public.days on delete cascade,
  bot_index   integer not null check (bot_index >= 0),
  initials    text not null check (initials ~ '^[A-Z]{3}$'),
  points      integer not null check (points >= 0),
  primary key (day_number, bot_index)
);
create index bot_runs_day_points on public.bot_runs (day_number, points desc);

create table public.question_stats (
  day_number   integer not null references public.days on delete cascade,
  question_id  text not null references public.questions,
  n_real       integer not null default 0,
  bust_rate    double precision,
  median       double precision,
  histogram    jsonb,
  updated_at   timestamptz not null default now(),
  primary key (day_number, question_id)
);

-- ---------------------------------------------------------------------------
-- Payments and admin
-- ---------------------------------------------------------------------------

create table public.purchases (
  id                  uuid primary key default gen_random_uuid(),
  player_id           uuid not null references public.players on delete cascade,
  stripe_customer_id  text,
  stripe_session_id   text not null unique,
  product             text not null,
  status              text not null check (status in ('pending', 'paid', 'refunded')),
  created_at          timestamptz not null default now()
);

create table public.admin_actions (
  id       bigint generated always as identity primary key,
  at       timestamptz not null default now(),
  actor    text not null,
  action   text not null,
  payload  jsonb not null default '{}'::jsonb
);

-- ---------------------------------------------------------------------------
-- Rules enforced in the database
-- ---------------------------------------------------------------------------

create function public.check_initials() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.initials is not null
     and exists (select 1 from public.initials_blocklist b where b.initials = new.initials) then
    raise exception 'initials not allowed' using errcode = 'check_violation';
  end if;
  return new;
end $$;

create trigger players_check_initials
  before insert or update of initials on public.players
  for each row execute function public.check_initials();

-- A question shown in slot n must be the one scheduled for that day and slot.
create function public.check_guess_question() returns trigger
language plpgsql set search_path = '' as $$
begin
  if not exists (
    select 1 from public.runs r
    join public.day_questions dq on dq.day_number = r.day_number and dq.slot = new.slot
    where r.id = new.run_id and dq.question_id = new.question_id
  ) then
    raise exception 'question % is not scheduled in slot % for this run', new.question_id, new.slot
      using errcode = 'check_violation';
  end if;
  return new;
end $$;

create trigger guesses_check_question
  before insert on public.guesses
  for each row execute function public.check_guess_question();

-- ---------------------------------------------------------------------------
-- Row-level security
-- ---------------------------------------------------------------------------

alter table public.questions          enable row level security;
alter table public.days               enable row level security;
alter table public.day_questions      enable row level security;
alter table public.initials_blocklist enable row level security;
alter table public.players            enable row level security;
alter table public.runs               enable row level security;
alter table public.guesses            enable row level security;
alter table public.seed_crowds        enable row level security;
alter table public.bot_runs           enable row level security;
alter table public.question_stats     enable row level security;
alter table public.purchases          enable row level security;
alter table public.admin_actions      enable row level security;

-- Belt and braces: clients get no table privileges except reads on their own data.
revoke all on all tables in schema public from anon, authenticated;
revoke all on all functions in schema public from anon, authenticated, public;
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on functions from anon, authenticated, public;

grant select on public.players, public.runs, public.guesses, public.purchases to authenticated;

create policy "read own player" on public.players
  for select to authenticated using (id = (select auth.uid()));

create policy "read own runs" on public.runs
  for select to authenticated using (player_id = (select auth.uid()));

create policy "read own guesses" on public.guesses
  for select to authenticated using (
    exists (select 1 from public.runs r where r.id = run_id and r.player_id = (select auth.uid()))
  );

create policy "read own purchases" on public.purchases
  for select to authenticated using (player_id = (select auth.uid()));
