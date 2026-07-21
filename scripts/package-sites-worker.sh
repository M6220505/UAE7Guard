#!/usr/bin/env bash
set -euo pipefail

archive="${1:-/tmp/uae7guard-sites.tar.gz}"
bundle_dir="$(mktemp -d)"
stage_dir="$(mktemp -d)"

npm run sites:build
./node_modules/.bin/wrangler deploy --dry-run --outdir "$bundle_dir"

mkdir -p "$stage_dir/.open-next" "$stage_dir/.openai"
cp "$bundle_dir/worker.js" "$stage_dir/.open-next/worker.js"
cp -R .open-next/assets "$stage_dir/.open-next/assets"
cp .openai/hosting.json "$stage_dir/.openai/hosting.json"
cp wrangler.jsonc "$stage_dir/wrangler.jsonc"

tar -C "$stage_dir" -czf "$archive" .open-next .openai/hosting.json wrangler.jsonc
printf '%s\n' "$archive"
