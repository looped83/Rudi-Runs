-- Rudi Runs: shared leaderboard (Supabase / Postgres)
-- Mirrors the live database. Run once in the Supabase SQL editor of a fresh project.
--
-- Competition model
--   * One entry per player: their best run, if it makes the Top 5. A better run replaces it,
--     so nobody can fill the list alone.
--   * The entry follows the player's current name (rudi_nick() renames it at once).
--
-- Security model
--   * Everyone (anon) may READ the leaderboard columns – but not the pseudonymous player id.
--   * Nobody may write the table directly. Writes go through rudi_run(), which validates input,
--     stores only new bests that reach the Top 5 and throttles to one per player every 3 seconds.
--   * rudi_run() also refuses scores no real run can reach (see "plausible" below). That stops
--     casual cheating, not a determined one: zone and treats come from the browser as well.
--   * p_run is a random id per run from the browser: a resend after a lost answer is not stored twice.
--   * Every round first registers its run id with rudi_start(), which notes the server time. rudi_run()
--     only takes runs it knows and checks zone, treats and score against the time that has passed:
--     a forged score needs as long as a real run would, it can no longer be sent in a second.
--   * rudi_forget() deletes a player's entries, start times and cloud save (menu "Datenschutz"); with a
--     cloud save it also needs its code, so a player id alone cannot wipe someone's progress.
--   * The project is shared with other apps, so nobody may fill the database: new start times and
--     new cloud saves are capped per hour for everyone (rudi_limit), cloud saves also in total, and
--     unknown save codes are refused after 30 a minute, so codes cannot be guessed.

create table if not exists public.rudi_runs (
  id         bigint generated always as identity primary key,
  run        uuid        unique,
  player     uuid        not null,
  nick       text        not null check (char_length(nick) between 1 and 14),
  score      integer     not null check (score between 1 and 5000000),
  zone       smallint    not null default 0 check (zone between 0 and 50),
  treats     integer     not null default 0 check (treats between 0 and 100000),
  -- seconds from rudi_start() to the entry: what real runs take, to tighten the limits later
  secs       integer,
  created_at timestamptz not null default now()
);
alter table public.rudi_runs add column if not exists secs integer;

create index if not exists rudi_runs_rank_idx on public.rudi_runs (score desc, created_at asc);
create unique index if not exists rudi_runs_player_key on public.rudi_runs (player);

alter table public.rudi_runs enable row level security;

drop policy if exists rudi_runs_read on public.rudi_runs;
create policy rudi_runs_read on public.rudi_runs
  for select to anon, authenticated using (true);

-- column-level read access: the player id and run id stay private
revoke all on public.rudi_runs from anon, authenticated;
grant select (id, nick, score, zone, treats, created_at) on public.rudi_runs to anon, authenticated;

-- start times of rounds: written only by rudi_start(), read only by rudi_run(); kept 7 days, so a run
-- that waits offline or for a name can still be sent later
create table if not exists public.rudi_starts (
  run        uuid        primary key,
  player     uuid        not null,
  started_at timestamptz not null default now()
);
create index if not exists rudi_starts_age_idx on public.rudi_starts (started_at);
alter table public.rudi_starts enable row level security;
revoke all on public.rudi_starts from anon, authenticated;

-- limits for everyone together, one row per kind ('start', 'save', 'load'): at most p_max in a
-- window of p_win from the first one. Counts this call (p_count) and says whether it may go on.
-- Only the functions here use it; nobody can call it or read the table
create table if not exists public.rudi_limits (
  k     text        primary key,
  since timestamptz not null,
  n     integer     not null
);
alter table public.rudi_limits enable row level security;
revoke all on public.rudi_limits from anon, authenticated;

create or replace function public.rudi_limit(
  p_k text, p_max integer, p_win interval, p_count boolean default true
) returns boolean
language plpgsql
set search_path to ''
as $$
declare
  v_n integer;
begin
  if not p_count then
    select n into v_n from public.rudi_limits where k = p_k and since > now() - p_win;
    return coalesce(v_n, 0) < p_max;
  end if;
  insert into public.rudi_limits as l (k, since, n) values (p_k, now(), 1)
    on conflict (k) do update
      set since = case when l.since <= now() - p_win then now() else l.since end,
          n     = case when l.since <= now() - p_win then 1 else l.n + 1 end
    returning n into v_n;
  return v_n <= p_max;
end;
$$;
revoke all on function public.rudi_limit(text, integer, interval, boolean) from public, anon, authenticated;

-- a round begins: note the server time for its run id (a second call keeps the first time).
-- At most 1200 a hour for everyone (about 20 MB in 7 days): 'busy' beyond that
create or replace function public.rudi_start(p_player uuid, p_run uuid)
returns boolean
language plpgsql
security definer
set search_path to ''
as $$
begin
  if p_player is null or p_run is null then raise exception 'invalid'; end if;
  if not public.rudi_limit('start', 1200, interval '1 hour') then raise exception 'busy'; end if;
  delete from public.rudi_starts where started_at < now() - interval '7 days';
  insert into public.rudi_starts (run, player) values (p_run, p_player) on conflict (run) do nothing;
  return true;
end;
$$;

-- store a run if it is the player's best and reaches the Top 5; returns {"id": entry id or null, "rank": 1–5 or 0}
create or replace function public.rudi_run(
  p_player uuid, p_nick text, p_score integer, p_zone integer, p_treats integer, p_run uuid
) returns json
language plpgsql
security definer
set search_path to ''
as $$
declare
  v_nick text := btrim(left(regexp_replace(coalesce(p_nick,''), '[^[:alnum:] ÄÖÜäöüß._-]', '', 'g'), 14));
  v_zone integer := least(greatest(coalesce(p_zone, 0), 0), 50);
  v_treats integer := least(greatest(coalesce(p_treats, 0), 0), 100000);
  v_id bigint;
  v_rank integer;
  v_secs double precision;
  v_dur integer;
begin
  if p_player is null or p_score is null or p_score < 1 or p_score > 5000000 then
    raise exception 'invalid';
  end if;
  -- no anonymous entries: a name is required, the old placeholder is refused
  if v_nick = '' or v_nick = 'Rudi-Fan' then raise exception 'no_name'; end if;
  -- plausible: score = distance / 10 + bonus (js/game/update.js). Per zone (4000 distance) a run
  -- earns at most 400 distance points + about 420 for near misses and smashed obstacles, and
  -- meets at most about 170 treats. One is worth 25 (sock 100, ball 50) x combo (up to 10), x 2
  -- in the zoomies and x 2 when golden, so up to 4000; 1000 a treat bounds the average, far above
  -- real runs (Top 5 of December 2026: at most about 165 points a treat, distance included).
  if v_treats > (v_zone + 1) * 250 or p_score > (v_zone + 1) * 1000 + v_treats * 1000 then
    raise exception 'implausible';
  end if;
  -- the same run sent again (answer lost on the way): report the stored entry
  if p_run is not null then
    select id into v_id from public.rudi_runs where run = p_run and player = p_player;
    if found then
      select count(*) + 1 into v_rank from public.rudi_runs r, public.rudi_runs m
        where m.id = v_id and (r.score > m.score or (r.score = m.score and r.created_at < m.created_at));
      return json_build_object('id', v_id, 'rank', case when v_rank <= 5 then v_rank else 0 end);
    end if;
  end if;
  -- only rounds registered by rudi_start() count. Their time since the start (at most an hour, as a
  -- run sent days later says nothing about its length) bounds what they can have reached: Rudi runs
  -- at most about 385 distance a second (top speed of the 4th lap with zoomies), so a zone takes at
  -- least 10 s; at most about 6 treats a second (the arches of Mauerpark), at most 60 points a second
  -- for distance, near misses and smashes, and on average far below 500 points per treat.
  select extract(epoch from now() - started_at) into v_secs
    from public.rudi_starts where run = p_run and player = p_player;
  if not found then raise exception 'no_start'; end if;
  v_dur := least(v_secs, 2000000000)::integer;
  v_secs := least(v_secs, 3600);
  if v_zone > v_secs / 10 or v_treats > v_secs * 6 + 10
     or p_score > v_secs * 60 + v_treats * 500 + 100 then
    raise exception 'implausible';
  end if;
  if exists (select 1 from public.rudi_runs
             where player = p_player and created_at > now() - interval '3 seconds') then
    raise exception 'too_fast';
  end if;
  -- the entry follows the player's current name, even when this run is not a new best
  update public.rudi_runs set nick = v_nick where player = p_player and nick <> v_nick;
  -- place among the others; equal scores: the older entry keeps the better place
  select count(*) + 1 into v_rank from public.rudi_runs
    where score >= p_score and player <> p_player;
  if v_rank > 5 then return json_build_object('id', null, 'rank', 0); end if;
  -- one entry per player: a better run replaces it, a lower one leaves it as it is
  insert into public.rudi_runs (run, player, nick, score, zone, treats, secs)
    values (p_run, p_player, v_nick, p_score, v_zone, v_treats, v_dur)
    on conflict (player) do update
      set run = excluded.run, nick = excluded.nick, score = excluded.score,
          zone = excluded.zone, treats = excluded.treats, secs = excluded.secs, created_at = now()
      where excluded.score > public.rudi_runs.score
    returning id into v_id;
  if v_id is null then return json_build_object('id', null, 'rank', 0); end if;
  return json_build_object('id', v_id, 'rank', v_rank);
end;
$$;

-- rename: the player's entry takes the new name at once (false: no entry)
create or replace function public.rudi_nick(p_player uuid, p_nick text)
returns boolean
language plpgsql
security definer
set search_path to ''
as $$
declare
  v_nick text := btrim(left(regexp_replace(coalesce(p_nick,''), '[^[:alnum:] ÄÖÜäöüß._-]', '', 'g'), 14));
begin
  if p_player is null or v_nick = '' or v_nick = 'Rudi-Fan' then raise exception 'invalid'; end if;
  update public.rudi_runs set nick = v_nick where player = p_player;
  return found;
end;
$$;

-- best score of one player (0 if no entry)
create or replace function public.rudi_best(p_player uuid)
returns integer
language sql
stable
security definer
set search_path to ''
as $$
  select coalesce((select max(score) from public.rudi_runs where player = p_player), 0);
$$;

-- compatibility for app versions up to 1.6.8 (until their service worker updates):
-- rudi_scores as a read-only view and rudi_submit() on top of rudi_run()
create or replace view public.rudi_scores with (security_invoker = on) as
  select id, nick, score as best, zone, treats, created_at as updated_at from public.rudi_runs;
grant select on public.rudi_scores to anon, authenticated;

create or replace function public.rudi_submit(
  p_player uuid, p_nick text, p_score integer, p_zone integer, p_treats integer
) returns integer
language plpgsql
security definer
set search_path to ''
as $$
begin
  -- old clients have no start time for their runs: they no longer reach the leaderboard
  return public.rudi_best(p_player);
end;
$$;

revoke all on function public.rudi_start(uuid, uuid) from public;
grant execute on function public.rudi_start(uuid, uuid) to anon, authenticated;
revoke all on function public.rudi_run(uuid, text, integer, integer, integer, uuid) from public;
revoke all on function public.rudi_submit(uuid, text, integer, integer, integer) from public;
revoke all on function public.rudi_best(uuid) from public;
revoke all on function public.rudi_nick(uuid, text) from public;
grant execute on function public.rudi_run(uuid, text, integer, integer, integer, uuid) to anon, authenticated;
grant execute on function public.rudi_submit(uuid, text, integer, integer, integer) to anon, authenticated;
grant execute on function public.rudi_best(uuid) to anon, authenticated;
grant execute on function public.rudi_nick(uuid, text) to anon, authenticated;

-- ---------- cloud save: progress backed up under a private code (js/save.js) ----------
-- The browser makes a random 12-character code (8 until December 2026, still valid) and saves its
-- progress under it. Entering that code
-- on a new install restores the progress and the player id. Only a SHA-256 hash of the code is
-- stored; nobody can read the table directly, only the two functions below.
create table if not exists public.rudi_saves (
  player     uuid        primary key,
  code_hash  bytea       not null unique,
  data       jsonb       not null,
  updated_at timestamptz not null default now()
);

alter table public.rudi_saves enable row level security;
revoke all on public.rudi_saves from anon, authenticated;

-- a number from a save (0 for anything else); used only inside rudi_save()
create or replace function public.rudi_n(p jsonb)
returns numeric
language sql
immutable
set search_path to ''
as $$
  select case when jsonb_typeof(p) = 'number' then greatest(p::text::numeric, 0) else 0 end;
$$;

-- save the progress of a player; the code fixed on the first save must match later ones.
-- Progress only grows: two devices on the same code (or an old one restored late) never lower it.
-- Treats, records and best values of missions keep the higher value, missions done are joined;
-- outfit, active missions and name come from the newest save (a field it lacks keeps its old value).
-- Returns the saved progress, so the device can take over what another one reached.
drop function if exists public.rudi_save(uuid, text, jsonb);
create or replace function public.rudi_save(p_player uuid, p_code text, p_data jsonb)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $$
declare
  v_hash bytea;
  v_row public.rudi_saves;
  v_old jsonb;
  v_data jsonb := p_data;
begin
  if p_player is null or coalesce(p_code, '') !~ '^([A-Z2-9]{8}|[A-Z2-9]{12})$'
     or jsonb_typeof(p_data) is distinct from 'object' or pg_column_size(p_data) > 4096 then
    raise exception 'invalid';
  end if;
  v_hash := extensions.digest(p_code, 'sha256');
  select * into v_row from public.rudi_saves where player = p_player;
  if found then
    if v_row.code_hash <> v_hash then raise exception 'forbidden'; end if;
    if v_row.updated_at > now() - interval '3 seconds' then raise exception 'too_fast'; end if;
    v_old := v_row.data;
    v_data := v_old || p_data || jsonb_build_object(
      'bank',  greatest(public.rudi_n(p_data->'bank'),  public.rudi_n(v_old->'bank')),
      'best',  greatest(public.rudi_n(p_data->'best'),  public.rudi_n(v_old->'best')),
      'bestD', greatest(public.rudi_n(p_data->'bestD'), public.rudi_n(v_old->'bestD')),
      -- missions done: on either side
      'mg', (select coalesce(jsonb_agg(m), '[]'::jsonb) from (
               select jsonb_array_elements_text(case when jsonb_typeof(p_data->'mg') = 'array'
                                                     then p_data->'mg' else '[]' end) m
               union
               select jsonb_array_elements_text(case when jsonb_typeof(v_old->'mg') = 'array'
                                                     then v_old->'mg' else '[]' end)) g),
      -- best values of the active missions (those of the newest save)
      'mb', (select coalesce(jsonb_object_agg(k, greatest(public.rudi_n(v), public.rudi_n(v_old->'mb'->k))),
                             '{}'::jsonb)
               from jsonb_each(case when jsonb_typeof(p_data->'mb') = 'object'
                                    then p_data->'mb' else '{}' end) e(k, v)));
    if pg_column_size(v_data) > 4096 then v_data := p_data; end if;
    update public.rudi_saves set data = v_data, updated_at = now() where player = p_player;
  else
    -- a new save: at most 60 a hour for everyone and 20000 in all (about 80 MB)
    if (select count(*) from public.rudi_saves) >= 20000 then raise exception 'full'; end if;
    if not public.rudi_limit('save', 60, interval '1 hour') then raise exception 'busy'; end if;
    insert into public.rudi_saves (player, code_hash, data) values (p_player, v_hash, p_data);
  end if;
  return v_data;
end;
$$;

-- the saved progress for a code (null if unknown), with the player id under "pid". Against guessing:
-- after 30 unknown codes in a minute (everyone together) every code is refused with 'too_fast' until
-- the minute is over, a right one too (else a guess would still tell)
create or replace function public.rudi_load(p_code text)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $$
declare
  v jsonb;
begin
  if not public.rudi_limit('load', 30, interval '1 minute', false) then
    raise exception 'too_fast';
  end if;
  select data || jsonb_build_object('pid', player) into v
    from public.rudi_saves
    where code_hash = extensions.digest(upper(coalesce(p_code, '')), 'sha256');
  if v is null then perform public.rudi_limit('load', 30, interval '1 minute'); end if;
  return v;
end;
$$;

revoke all on function public.rudi_n(jsonb) from public, anon, authenticated;
revoke all on function public.rudi_save(uuid, text, jsonb) from public;
revoke all on function public.rudi_load(text) from public;
grant execute on function public.rudi_save(uuid, text, jsonb) to anon, authenticated;
grant execute on function public.rudi_load(text) to anon, authenticated;

-- ---------- privacy ----------
-- delete everything stored for a player: leaderboard entries, start times and the cloud save.
-- The player id is never readable by others, so knowing it proves who asks; but a right save code
-- also gives it (rudi_load), so with a cloud save the code must match too ('forbidden' otherwise)
drop function if exists public.rudi_forget(uuid);
create or replace function public.rudi_forget(p_player uuid, p_code text)
returns integer
language plpgsql
security definer
set search_path to ''
as $$
declare
  v_n integer;
begin
  if p_player is null then raise exception 'invalid'; end if;
  if exists (select 1 from public.rudi_saves where player = p_player
             and code_hash <> extensions.digest(upper(coalesce(p_code, '')), 'sha256')) then
    raise exception 'forbidden';
  end if;
  delete from public.rudi_runs where player = p_player;
  get diagnostics v_n = row_count;
  delete from public.rudi_starts where player = p_player;
  delete from public.rudi_saves where player = p_player;
  return v_n;
end;
$$;

revoke all on function public.rudi_forget(uuid, text) from public;
grant execute on function public.rudi_forget(uuid, text) to anon, authenticated;
