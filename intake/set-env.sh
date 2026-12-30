#!/usr/bin/env bash
# Change values in .env without showing them or leaving them in shell history, then restart.
#   bash set-env.sh                      asks for the mail and admin-page settings
#   bash set-env.sh MAIL_PASSWORD ...    asks only for the names given
# Enter on an empty line keeps the current value.
set -euo pipefail
cd "$(dirname "$0")"
umask 077
[ -f .env ] || { echo "No .env here. Run: cp .env.example .env" >&2; exit 1; }
[ $# -gt 0 ] || set -- MAIL_PASSWORD MAIL_FROM API_URL ADMIN_URL ACCESS_TEAM ACCESS_AUD ADMIN_EMAIL
changed=0
for key in "$@"; do
  [[ $key =~ ^[A-Z][A-Z0-9_]*$ ]] || { echo "Not a setting name: $key" >&2; exit 1; }
  hide=; [[ $key =~ PASSWORD|SECRET|TOKEN|KEY ]] && hide=-s
  value=
  read -r $hide -p "$key: " value || true
  [ -z "$hide" ] || echo
  # Pasted text can carry hidden characters.
  value=$(printf %s "$value" | LC_ALL=C tr -cd ' -~' | sed 's/^ *//;s/ *$//')
  [ -n "$value" ] || continue
  [[ $value != *"'"* ]] || { echo "$key: a value cannot contain '" >&2; exit 1; }
  { grep -v "^$key=" .env || true; printf "%s='%s'\n" "$key" "$value"; } > .env.new
  mv .env.new .env
  changed=1
done
[ "$changed" = 1 ] || { echo "Nothing changed."; exit 0; }
docker compose up -d
echo "Saved and restarted."
