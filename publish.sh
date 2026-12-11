#!/usr/bin/env bash
# Publish the wedding site to GitHub Pages (free) — first time and every update.
#   ./publish.sh                                  → repo "poonam-rishi-wedding" on your active gh account
#   GH_USER=chandrashekharmandal ./publish.sh     → use a specific logged-in gh account
#   ./publish.sh my-repo-name                     → use your own repo name
# Needs: git + GitHub CLI (gh), logged in with:  gh auth login
#
# How it works: the website files (see build.sh) go to the "gh-pages" branch, which GitHub Pages serves.
# The full source goes to "main". Commits use your GitHub no-reply email, so no personal email is published.
set -euo pipefail
cd "$(dirname "$0")"

REPO="${1:-poonam-rishi-wedding}"
say(){ printf "\n\033[1;33m%s\033[0m\n" "$*"; }
die(){ printf "\n\033[1;31m✗ %s\033[0m\n" "$*" >&2; exit 1; }

command -v git >/dev/null || die "git is not installed."
command -v gh  >/dev/null || die "GitHub CLI is not installed: https://cli.github.com (or: brew install gh)."

# An old invalid GITHUB_TOKEN would override the real login.
unset GITHUB_TOKEN
if [ -n "${GH_USER:-}" ]; then
  GH_TOKEN="$(gh auth token -h github.com -u "$GH_USER" 2>/dev/null)" || die "Account $GH_USER is not logged in. Run: gh auth login"
  export GH_TOKEN
fi
gh api user >/dev/null 2>&1 || die "You're not logged in to GitHub. Run:  gh auth login   then run this script again."

OWNER="$(gh api user --jq .login)"
UID_="$(gh api user --jq .id)"
AUTHOR=(-c "user.name=${OWNER}" -c "user.email=${UID_}+${OWNER}@users.noreply.github.com")
CRED=(-c credential.helper= -c "credential.helper=!gh auth git-credential")
REMOTE="https://github.com/${OWNER}/${REPO}.git"
URL="https://${OWNER}.github.io/${REPO}/"
say "Publishing as ${OWNER} → ${OWNER}/${REPO}"

# 1. Create the repository the first time
if ! gh repo view "${OWNER}/${REPO}" >/dev/null 2>&1; then
  say "Creating public repository ${OWNER}/${REPO} (GitHub Pages is free for public repos)…"
  gh repo create "${OWNER}/${REPO}" --public --description "Poonam & Rishi — wedding site" >/dev/null
fi

# 2. Source → main
[ -d .git ] || git init -q -b main
git add -A
git diff --cached --quiet || git "${AUTHOR[@]}" commit -q -m "Update wedding site ($(date '+%d %b %Y %H:%M'))" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git "${CRED[@]}" push -q "$REMOTE" HEAD:main
say "Source saved to main."

# 3. Website files → gh-pages
./build.sh >/dev/null
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
cp -R site/. "$TMP"
( cd "$TMP" && git init -q -b gh-pages && git add -A \
  && git "${AUTHOR[@]}" commit -q -m "Publish site ($(date '+%d %b %Y %H:%M'))" \
  && git "${CRED[@]}" push -q -f "$REMOTE" gh-pages )
say "Website uploaded to gh-pages."

# 4. Switch Pages on (first time only)
if ! gh api "repos/${OWNER}/${REPO}/pages" >/dev/null 2>&1; then
  gh api -X POST "repos/${OWNER}/${REPO}/pages" -f "source[branch]=gh-pages" -f "source[path]=/" >/dev/null \
    || die "Could not switch on Pages. On GitHub: repo → Settings → Pages → Deploy from a branch → gh-pages / (root)."
  say "GitHub Pages switched on."
fi

# 5. Wait for GitHub to publish
say "Publishing (usually under 2 minutes)…"
for _ in $(seq 1 40); do
  STATUS="$(gh api "repos/${OWNER}/${REPO}/pages" --jq .status 2>/dev/null || echo pending)"
  [ "$STATUS" = "built" ] && break
  [ "$STATUS" = "errored" ] && die "GitHub reported an error. See https://github.com/${OWNER}/${REPO}/settings/pages"
  sleep 6
done
[ "${STATUS:-}" = "built" ] && say "✓ Live!" || say "Still publishing — the link will work in a minute or two."

printf "\n🌸  Your wedding site:  \033[1m%s\033[0m\n" "${URL}"
printf "    Ritual guide:        %sritual-guide.html\n" "${URL}"
printf "    Live wedding:        %sinvite.html\n" "${URL}"
printf "    Blessings:           %swishes.html\n\n" "${URL}"
printf "To update later: edit the files, then run ./publish.sh again.\n"
