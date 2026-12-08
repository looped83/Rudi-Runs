-- Tests of supabase/schema.sql: what the browser (role anon) may do and what the functions accept.
-- Run by supabase/tests/run.sh on a throwaway database; stops at the first failed check.
\set ON_ERROR_STOP 1
\set QUIET 1

-- runs p_sql and expects it to fail with exactly p_msg
create function pg_temp.fails(p_sql text, p_msg text) returns void
language plpgsql as $$
begin
  execute p_sql;
  raise exception 'no error';
exception when others then
  if sqlerrm <> p_msg then
    raise exception 'expected "%", got "%" from: %', p_msg, sqlerrm, p_sql;
  end if;
end;
$$;
-- a round started p_secs seconds ago
create function pg_temp.started(p_player uuid, p_run uuid, p_secs integer) returns void
language sql as $$
  insert into public.rudi_starts (run, player, started_at)
    values (p_run, p_player, now() - make_interval(secs => p_secs));
$$;
grant execute on all functions in schema pg_temp to anon;

\echo grants
do $$
begin
  assert has_column_privilege('anon', 'public.rudi_runs', 'nick', 'select'), 'nick readable';
  assert not has_column_privilege('anon', 'public.rudi_runs', 'player', 'select'), 'player hidden';
  assert not has_column_privilege('anon', 'public.rudi_runs', 'run', 'select'), 'run hidden';
  assert not has_column_privilege('anon', 'public.rudi_runs', 'secs', 'select'), 'secs hidden';
  assert not has_table_privilege('anon', 'public.rudi_runs', 'insert, update, delete'), 'runs read-only';
  assert not has_table_privilege('anon', 'public.rudi_starts', 'select, insert'), 'starts closed';
  assert not has_table_privilege('anon', 'public.rudi_saves', 'select, insert'), 'saves closed';
  assert not has_table_privilege('anon', 'public.rudi_limits', 'select, insert'), 'limits closed';
  assert not has_function_privilege('anon', 'public.rudi_n(jsonb)', 'execute'), 'rudi_n private';
  assert not has_function_privilege('anon', 'public.rudi_limit(text, integer, interval, boolean)',
    'execute'), 'rudi_limit private';
  assert has_function_privilege('anon', 'public.rudi_forget(uuid, text)', 'execute'), 'forget';
  assert to_regprocedure('public.rudi_forget(uuid)') is null, 'old rudi_forget(uuid) gone';
  assert to_regprocedure('public.rudi_submit(uuid, text, integer, integer, integer)') is null, 'rudi_submit gone';
  assert to_regclass('public.rudi_scores') is null, 'rudi_scores gone';
  assert (select bool_and(p.prosecdef = (p.proname not in ('rudi_n', 'rudi_limit'))
                          and p.proconfig = array['search_path=""'])
            from pg_proc p where p.pronamespace = 'public'::regnamespace
              and p.proname like 'rudi%'), 'security definer and empty search_path';
end;
$$;

\echo rudi_run
do $$
declare
  a uuid := gen_random_uuid(); r1 uuid := gen_random_uuid();
  b uuid := gen_random_uuid(); r2 uuid := gen_random_uuid();
  r3 uuid := gen_random_uuid(); r4 uuid := gen_random_uuid();
  j json; j2 json;
begin
  perform pg_temp.started(a, r1, 300);
  set local role anon;
  perform pg_temp.fails(format('select public.rudi_run(%L, %L, 20000, 5, 200, %L)',
    a, 'Rudi-Fan', r1), 'no_name');
  perform pg_temp.fails(format('select public.rudi_run(%L, %L, 0, 5, 200, %L)', a, 'Bello', r1),
    'invalid');
  perform pg_temp.fails(format('select public.rudi_run(%L, %L, 20000, 5, 200, %L)',
    a, 'Bello', gen_random_uuid()), 'no_start');
  -- 5 zones need at least 50 s; 300 s are fine, 2 s are not
  j := public.rudi_run(a, 'Bello', 20000, 5, 200, r1);
  assert (j->>'rank')::int = 1, 'first entry ranks 1: ' || j;
  j2 := public.rudi_run(a, 'Bello', 20000, 5, 200, r1);
  assert j2->>'id' = j->>'id', 'resend reports the stored entry';
  reset role;
  perform pg_temp.started(b, r2, 2);
  set local role anon;
  perform pg_temp.fails(format('select public.rudi_run(%L, %L, 2000, 5, 20, %L)', b, 'Kiez', r2),
    'implausible');
  reset role;
  assert (select secs between 299 and 305 from public.rudi_runs where player = a),
    'duration of the run stored';
  -- a lower run keeps the entry, a better one replaces it
  perform pg_temp.started(a, r3, 300);
  update public.rudi_runs set created_at = now() - interval '1 minute' where player = a;
  set local role anon;
  j := public.rudi_run(a, 'Bello', 100, 1, 1, r3);
  reset role;
  assert (select score from public.rudi_runs where player = a) = 20000, 'lower run keeps the entry';
  -- the same player again within 3 seconds
  perform pg_temp.started(a, r4, 600);
  update public.rudi_runs set created_at = now() where player = a;
  set local role anon;
  perform pg_temp.fails(format('select public.rudi_run(%L, %L, 30000, 5, 200, %L)', a, 'Bello', r4),
    'too_fast');
  -- rename: the entry follows, the refused placeholder is refused
  assert public.rudi_nick(a, 'Bello Zwei'), 'rename finds the entry';
  perform pg_temp.fails(format('select public.rudi_nick(%L, %L)', a, 'Rudi-Fan'), 'invalid');
  assert public.rudi_best(a) = 20000, 'rudi_best';
end;
$$;

\echo rudi_save, rudi_load
do $$
declare
  a uuid := gen_random_uuid(); b uuid := gen_random_uuid();
  d jsonb;
begin
  set local role anon;
  perform pg_temp.fails(format('select public.rudi_save(%L, %L, %L)', a, 'ABCDEFG', '{}'), 'invalid');
  -- 8 characters (until December 2026) and 12 both work
  d := public.rudi_save(a, 'ABCDEFGH', '{"bank": 10, "mg": ["z1"]}');
  d := public.rudi_save(b, 'ABCDEFGHJKMN', '{"bank": 5}');
  assert (public.rudi_load('abcdefghjkmn')->>'pid')::uuid = b, 'load by 12-character code';
  assert public.rudi_load('ZZZZZZZZ') is null, 'unknown code';
  perform pg_temp.fails(format('select public.rudi_save(%L, %L, %L)', a, 'ZZZZZZZZ', '{}'),
    'forbidden');
  perform pg_temp.fails(format('select public.rudi_save(%L, %L, %L)', a, 'ABCDEFGH', '{}'),
    'too_fast');
  reset role;
  update public.rudi_saves set updated_at = now() - interval '1 minute' where player = a;
  set local role anon;
  -- progress only grows: the lower bank of an old device keeps the higher one, missions join
  d := public.rudi_save(a, 'ABCDEFGH', '{"bank": 3, "mg": ["z2"]}');
  assert (d->>'bank')::int = 10 and d->'mg' @> '["z1", "z2"]', 'merge: ' || d;
  d := public.rudi_load('ABCDEFGH');
  assert (d->>'pid')::uuid = a and (d->>'bank')::int = 10, 'load: ' || d;
end;
$$;

\echo guessing codes
do $$
begin
  reset role;
  delete from public.rudi_limits;
  set local role anon;
  for i in 1..30 loop
    assert public.rudi_load('QQQQQQQQ') is null, 'guess ' || i;
  end loop;
  -- used up: every code is refused, a right one too
  perform pg_temp.fails('select public.rudi_load(''ABCDEFGH'')', 'too_fast');
  perform pg_temp.fails('select public.rudi_load(''QQQQQQQQ'')', 'too_fast');
  reset role;
  update public.rudi_limits set since = now() - interval '61 seconds' where k = 'load';
  set local role anon;
  assert public.rudi_load('ABCDEFGH') is not null, 'a minute later it works again';
end;
$$;

\echo caps for starts and new saves
do $$
begin
  reset role;
  delete from public.rudi_limits;
  insert into public.rudi_limits values ('start', now(), 1200), ('save', now(), 60);
  set local role anon;
  perform pg_temp.fails(format('select public.rudi_start(%L, %L)', gen_random_uuid(),
    gen_random_uuid()), 'busy');
  perform pg_temp.fails(format('select public.rudi_save(%L, %L, %L)', gen_random_uuid(),
    'NNNNNNNN', '{}'), 'busy');
  reset role;
  -- a new hour starts the count again
  update public.rudi_limits set since = now() - interval '61 minutes';
  set local role anon;
  assert public.rudi_start(gen_random_uuid(), gen_random_uuid()), 'start after the hour';
  reset role;
  -- the total of saves
  insert into public.rudi_saves (player, code_hash, data)
    select gen_random_uuid(), extensions.digest(g::text, 'sha256'), '{}'
      from generate_series(1, 20000) g;
  set local role anon;
  perform pg_temp.fails(format('select public.rudi_save(%L, %L, %L)', gen_random_uuid(),
    'PPPPPPPP', '{}'), 'full');
  reset role;
  delete from public.rudi_saves where data = '{}';
end;
$$;

\echo rudi_forget
do $$
declare
  a uuid := gen_random_uuid(); c uuid := gen_random_uuid(); r uuid := gen_random_uuid();
begin
  perform pg_temp.started(a, r, 300);
  set local role anon;
  perform public.rudi_run(a, 'Weg', 9000, 3, 50, r);
  perform public.rudi_save(a, 'WWWWWWWW', '{"bank": 1}');
  -- with a save, the player id alone is not enough
  perform pg_temp.fails(format('select public.rudi_forget(%L, null)', a), 'forbidden');
  perform pg_temp.fails(format('select public.rudi_forget(%L, %L)', a, 'XXXXXXXX'), 'forbidden');
  assert public.rudi_forget(a, 'wwwwwwww') = 1, 'right code deletes the entry';
  reset role;
  assert not exists (select 1 from public.rudi_runs where player = a)
     and not exists (select 1 from public.rudi_starts where player = a)
     and not exists (select 1 from public.rudi_saves where player = a), 'everything gone';
  -- without a save the player id is enough
  set local role anon;
  assert public.rudi_forget(c, null) = 0, 'no save: player id is enough';
end;
$$;

\echo all database checks passed
