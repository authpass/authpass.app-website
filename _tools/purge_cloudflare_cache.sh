#!/bin/bash

# requires jq: https://stedolan.github.io/jq/

# Sourcing the credentials also expands secret values in a shell trace.
set +x
set -eu

dir="${0%/*}"
cd "$dir/.."

source _tools/secrets/_purgecache_secrets.sh

# Read the header from stdin to keep the token out of the process list.
result=$(curl -fsS "https://api.cloudflare.com/client/v4/zones/$CF_ZONE_ID/purge_cache" \
    -H @- -H "Content-Type: application/json" \
    --data '{"purge_everything":true}' <<< "Authorization: Bearer $CF_API_TOKEN")

if ! jq -e '.success == true' <<< "$result" > /dev/null ; then
  echo "Unsuccessful purge cache request."
  exit 1
fi

echo "SUCCESS 🎉️"

