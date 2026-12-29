#!/bin/bash

# Builds the site and uploads it to https://authpass-new.codeux.design/, which
# is protected by a password. Never touches https://authpass.app/.

set -xeu

cd "${0%/*}/.."

server=herbert@web.sphene.net
target=public_html/authpass-new.codeux.design

if [[ $# -gt 1 || ( $# -eq 1 && $1 != --drafts ) ]]; then
    echo "Usage: $0 [--drafts]" >&2
    exit 2
fi

npm test
site=public
if [[ ${1:-} == --drafts ]]; then
    ./gradlew renderDraftPreview
    site=build/draft-preview/public
fi
test -s "$site/index.html"
test -s "$site/articles/index.html"

# The password protection goes first, and rsync leaves it alone.
ssh -p 22031 "$server" "test -s .htpasswd-authpass-preview && mkdir -p $target"
rsync -e "ssh -p 22031" -a _tools/preview.htaccess "$server:$target/.htaccess"
rsync -e "ssh -p 22031" -a --delete --exclude=/.htaccess "$site/" "$server:$target/"

echo "Synced to https://authpass-new.codeux.design/"
