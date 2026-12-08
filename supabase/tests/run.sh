#!/usr/bin/env bash
# Runs the database tests on a throwaway Postgres: psql connects through the usual PG* variables
# (PGHOST, PGPORT, PGUSER, PGDATABASE). schema.sql is applied twice, as it is re-run on the live
# database for every change.
set -euo pipefail
export PGOPTIONS="${PGOPTIONS:-} -c client_min_messages=warning"
cd "$(dirname "$0")/.."
psql -v ON_ERROR_STOP=1 -q -f tests/setup.sql
psql -v ON_ERROR_STOP=1 -q -f schema.sql
psql -v ON_ERROR_STOP=1 -q -f schema.sql
psql -v ON_ERROR_STOP=1 -q -f tests/schema.test.sql
