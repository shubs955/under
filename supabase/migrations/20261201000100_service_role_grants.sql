-- Newer hosted Supabase projects no longer grant table privileges to API
-- roles automatically, so the server role (used by API routes, the nightly
-- job and the bank loader via the secret key) gets explicit grants.
-- Clients (anon, authenticated) stay limited to what 20261201000000_init.sql allows.

grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;

alter default privileges in schema public grant all on tables to service_role;
alter default privileges in schema public grant all on sequences to service_role;
alter default privileges in schema public grant execute on functions to service_role;
