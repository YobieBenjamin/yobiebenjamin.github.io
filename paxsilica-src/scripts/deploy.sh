#!/usr/bin/env bash
# Publishes dist/ to the target in DEPLOY_TARGET. Nothing is hard-coded.
#   DEPLOY_TARGET=user@host:/var/www/yobie.com/paxsilica   → rsync over SSH (DEPLOY_SSH_KEY optional, key contents)
#   DEPLOY_TARGET=s3://bucket/paxsilica                    → aws s3 sync
#   DEPLOY_TARGET=/local/path/paxsilica                    → copy to a local folder
set -euo pipefail
: "${DEPLOY_TARGET:?Set DEPLOY_TARGET (see scripts/deploy.sh)}"
node scripts/build.mjs --publish
case "$DEPLOY_TARGET" in
  s3://*) aws s3 sync dist/ "$DEPLOY_TARGET" --delete ;;
  *:*)
    if [ -n "${DEPLOY_SSH_KEY:-}" ]; then
      KEY=$(mktemp); printf '%s\n' "$DEPLOY_SSH_KEY" > "$KEY"; chmod 600 "$KEY"
      rsync -az --delete -e "ssh -i $KEY -o StrictHostKeyChecking=accept-new" dist/ "$DEPLOY_TARGET/"; rm -f "$KEY"
    else rsync -az --delete dist/ "$DEPLOY_TARGET/"; fi ;;
  *) mkdir -p "$DEPLOY_TARGET" && rsync -a --delete dist/ "$DEPLOY_TARGET/" ;;
esac
echo "Deployed to $DEPLOY_TARGET"
