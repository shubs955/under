-- Phase 4: three-letter initials go on a public leaderboard, so block the
-- obvious slurs and crude words. Bots draw initials from the same list.
-- Moderators can add more rows; the players trigger enforces the list.
insert into public.initials_blocklist (initials) values
  ('ASS'), ('AZZ'), ('CUM'), ('CNT'), ('CUN'), ('COK'), ('COC'), ('DIK'), ('DIC'), ('DIX'),
  ('FAG'), ('FAP'), ('FCK'), ('FUC'), ('FUK'), ('FUX'), ('FKU'), ('GAS'), ('JEW'), ('JIZ'),
  ('KKK'), ('KYS'), ('NAZ'), ('NGA'), ('NGR'), ('NIG'), ('PIS'), ('POO'), ('PUS'), ('RAP'),
  ('SEX'), ('SHT'), ('SHI'), ('SLT'), ('SUK'), ('TIT'), ('TWT'), ('VAG'), ('WTF'), ('XXX')
on conflict do nothing;
