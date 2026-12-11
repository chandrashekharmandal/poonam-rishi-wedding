#!/usr/bin/env bash
# Makes a clean "site" folder (only the website files) and site.zip,
# ready to drag into Netlify Drop or Cloudflare Pages.
set -euo pipefail
cd "$(dirname "$0")"
rm -rf site site.zip
mkdir site
cp *.html *.css *.js *.svg .nojekyll site/
(cd site && zip -qr ../site.zip .)
echo "✓ Built: site/ ($(ls site | wc -l | tr -d ' ') files) and site.zip"
