#!/usr/bin/env bash
# Run this ON the VPS while logged in as ubuntu.
# Copies Razorpay keys from Propel into the marketing site .env
set -euo pipefail

PROPEL_ROOT="${PROPEL_ROOT:-/var/www/propel.niyamstack.com}"
SITE_ROOT="${SITE_ROOT:-/var/www/niyamstack.com}"
SITE_ENV="$SITE_ROOT/.env"

echo "Looking for Razorpay keys under $PROPEL_ROOT ..."

KEY_ID=""
KEY_SECRET=""

# 1) Plain .env files
for f in \
  "$PROPEL_ROOT/.env" \
  "$PROPEL_ROOT/backend/.env" \
  "$PROPEL_ROOT/.env.production" \
  "$PROPEL_ROOT/backend/.env.production"
do
  if [[ -f "$f" ]]; then
    echo "Found $f"
    KEY_ID="${KEY_ID:-$(grep -E '^RAZORPAY_KEY_ID=' "$f" | head -1 | cut -d= -f2- | tr -d '"' | tr -d "'")}"
    KEY_SECRET="${KEY_SECRET:-$(grep -E '^RAZORPAY_KEY_SECRET=' "$f" | head -1 | cut -d= -f2- | tr -d '"' | tr -d "'")}"
  fi
done

# 2) systemd EnvironmentFile / unit drop-ins
if [[ -z "$KEY_ID" || -z "$KEY_SECRET" ]]; then
  for f in /etc/systemd/system/propel*.service /etc/systemd/system/propel*.service.d/*.conf; do
    [[ -f "$f" ]] || continue
    echo "Checking $f"
    KEY_ID="${KEY_ID:-$(grep -E 'RAZORPAY_KEY_ID=' "$f" | head -1 | sed -E 's/.*RAZORPAY_KEY_ID=//' | tr -d '"' | tr -d "'")}"
    KEY_SECRET="${KEY_SECRET:-$(grep -E 'RAZORPAY_KEY_SECRET=' "$f" | head -1 | sed -E 's/.*RAZORPAY_KEY_SECRET=//' | tr -d '"' | tr -d "'")}"
  done
fi

# 3) docker / compose env
if [[ -z "$KEY_ID" || -z "$KEY_SECRET" ]]; then
  while IFS= read -r f; do
    echo "Checking $f"
    KEY_ID="${KEY_ID:-$(grep -E '^RAZORPAY_KEY_ID=' "$f" | head -1 | cut -d= -f2- | tr -d '"' | tr -d "'")}"
    KEY_SECRET="${KEY_SECRET:-$(grep -E '^RAZORPAY_KEY_SECRET=' "$f" | head -1 | cut -d= -f2- | tr -d '"' | tr -d "'")}"
  done < <(find "$PROPEL_ROOT" -maxdepth 3 \( -name '*.env' -o -name '.env*' -o -name 'docker-compose*.yml' \) 2>/dev/null | head -40)
fi

if [[ -z "$KEY_ID" || -z "$KEY_SECRET" ]]; then
  echo ""
  echo "Could not find RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET on disk."
  echo "Propel often stores keys in Platform Settings (database), not a file."
  echo ""
  echo "Do this instead:"
  echo "  1) Open Propel platform settings → Payments"
  echo "  2) Copy Key ID and Key Secret"
  echo "  3) Run:"
  echo "     nano $SITE_ENV"
  echo "  4) Paste:"
  cat <<'EOF'
RAZORPAY_KEY_ID=rzp_live_xxxx
RAZORPAY_KEY_SECRET=xxxx
PAYMENTS_PORT=8787
EOF
  exit 1
fi

mkdir -p "$SITE_ROOT"
umask 077
cat > "$SITE_ENV" <<EOF
# Created from Propel Razorpay keys — do not commit
RAZORPAY_KEY_ID=$KEY_ID
RAZORPAY_KEY_SECRET=$KEY_SECRET
PAYMENTS_PORT=8787
EOF
chmod 600 "$SITE_ENV"

echo ""
echo "Created $SITE_ENV"
echo "Key ID starts with: ${KEY_ID:0:10}…"
echo "Secret length: ${#KEY_SECRET}"
echo "Done."
