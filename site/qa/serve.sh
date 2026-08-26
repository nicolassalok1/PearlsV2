#!/usr/bin/env bash
# Build de production + (re)démarrage du serveur sur :3100, proprement.
set -e
cd "$(dirname "$0")/.."
for pid in $(pgrep -f "^next-server" 2>/dev/null); do kill "$pid" 2>/dev/null || true; done
sleep 1
npm run build > /tmp/next-build.log 2>&1 || { tail -40 /tmp/next-build.log; exit 1; }
grep -E "✓ Compiled|Generating static pages \(1" /tmp/next-build.log | tail -2
nohup npx next start -p 3100 > /tmp/next.log 2>&1 &
for i in $(seq 1 30); do sleep 1; curl -s -o /dev/null -w "%{http_code}" http://localhost:3100/ | grep -q 200 && { echo "serveur :3100 prêt"; exit 0; }; done
echo "serveur non démarré"; tail -5 /tmp/next.log; exit 1
