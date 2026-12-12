#!/bin/sh
# Start (or restart) the OLNGO static site on port 3000.
#
# Frees the port whoever owns the current listener, then starts server.ts
# detached so it outlives this shell. Log: .run/server.log
#
#   ./serve.sh
set -e
cd "$(dirname "$0")"
mkdir -p .run

# The database URL lives in the machine's env file: a detached start needs it
# even when this shell never loaded it, or the forms cannot save.
[ -n "$DATABASE_URL" ] || . /etc/profile.d/cto-env-vars.sh 2>/dev/null || true

for _ in $(seq 1 25); do
  pids=$(lsof -t -iTCP:3000 -sTCP:LISTEN 2>/dev/null || true)
  if [ -z "$pids" ]; then break; fi
  kill $pids 2>/dev/null || true
  sleep 0.2
done

setsid nohup bun server.ts > .run/server.log 2>&1 &
sleep 2
cat .run/server.log
