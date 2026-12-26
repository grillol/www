#!/bin/sh
# Aggiorna luigigrillo.com sulla VPS: scarica da GitHub, fa la build e copia il sito
# nella cartella servita dal container Apache. Il repository sta in
# ~/luigigrillo.com/sorgenti, il sito pubblicato in ~/luigigrillo.com/web.
# Le cartelle elencate in KEEP (Dolibarr in r/, le pagine in qr/) non vengono mai toccate.
#
# Uso, dalla cartella del repository:
#   sh deploy/aggiorna.sh --dry-run    # mostra cosa cambierebbe, senza toccare nulla
#   sh deploy/aggiorna.sh              # aggiorna davvero
set -eu

REPO="$(cd "$(dirname "$0")/.." && pwd)"
WEB="${WEB:-$(dirname "$REPO")/web}"     # cartella accanto al repository, montata in /var/www/html
KEEP="${KEEP:-r qr}"                       # cartelle di web/ da non toccare

test -d "$WEB" || { echo "Non trovo la cartella del sito: $WEB"; exit 1; }
cd "$REPO"

echo "1/3 Scarico gli aggiornamenti da GitHub..."
git pull --ff-only

echo "2/3 Build del sito (dentro un container Node, non serve Node sulla VPS)..."
docker run --rm -u "$(id -u):$(id -g)" -v "$REPO":/app -w /app \
  -e HOME=/tmp -e ASTRO_TELEMETRY_DISABLED=1 node:22-alpine \
  sh -c "npm ci --no-audit --no-fund && npm run build"
test -f dist/index.html

echo "3/3 Copio il sito in $WEB (cartelle protette: $KEEP)..."
EXCLUDES=""
for d in $KEEP; do EXCLUDES="$EXCLUDES --exclude=/$d/"; done
# shellcheck disable=SC2086
rsync -a --delete --itemize-changes $EXCLUDES "$@" "$REPO/dist/" "$WEB/"

echo "Fatto: https://luigigrillo.com"
