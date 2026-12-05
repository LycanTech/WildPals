#!/usr/bin/env bash
# Smoke test vs a live API (default: dev). Usage: ./scripts/smoke.sh [base-url]
set -euo pipefail
BASE="${1:-https://dev-api.20-241-151-206.nip.io}"

echo "== smoke $BASE =="

echo -n "healthz ... "
curl -fsS "$BASE/healthz" | grep -q '"status":"ok"' && echo OK

echo -n "readyz ... "
curl -fsS "$BASE/readyz" | grep -q '"ready":true' && echo OK

echo -n "animals ... "
n=$(curl -fsS "$BASE/v1/animals" | grep -o '"id"' | wc -l)
[ "$n" -eq 6 ] && echo "OK ($n animals)"

echo -n "animals/lion ... "
curl -fsS "$BASE/v1/animals/lion" | grep -q '"id":"lion"' && echo OK

echo -n "animals/nope (404) ... "
code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/v1/animals/nope")
[ "$code" = "404" ] && echo "OK (404)"

echo -n "quiz?count=3 ... "
curl -fsS "$BASE/v1/quiz?count=3" | grep -q '"questions"' && echo OK

echo "smoke passed"
