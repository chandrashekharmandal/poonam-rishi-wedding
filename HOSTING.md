# Put the wedding site online for free

The site is plain HTML/CSS/JS, so it needs no server and costs nothing to host. Pick **one** option.

| Option | Needs | Address you get | Updates |
|---|---|---|---|
| **A. GitHub Pages + script** (recommended) | GitHub account, Terminal | `https://<username>.github.io/poonam-rishi-wedding/` | run `./publish.sh` |
| **B. GitHub Pages in the browser** | GitHub account only | same as A | upload files again on github.com |
| **C. Netlify Drop** | nothing (account optional) | `https://<random-name>.netlify.app` | drag the folder again |
| **D. Cloudflare Pages** | Cloudflare account | `https://<name>.pages.dev` | upload again |

> All four make the site **public**: anyone with the link can open it. Names, dates and the venue in `config.js` will be visible. Share the link only with guests, and keep the live stream unlisted.

---

## A. GitHub Pages with one command

1. Create a free account at github.com (skip if you have one).
2. Open Terminal in this folder and log in once:
   ```bash
   gh auth login
   ```
   Choose *GitHub.com → HTTPS → Login with a web browser*. If it complains about `GITHUB_TOKEN`, run `unset GITHUB_TOKEN` first.
3. Publish (this site uses the personal account):
   ```bash
   GH_USER=chandrashekharmandal ./publish.sh
   ```
   It creates the repository `poonam-rishi-wedding` the first time, switches on GitHub Pages and prints your link (about 1–2 minutes). Use another name with `./publish.sh our-wedding`.
4. **To update:** edit any file, run the same command again.

Behind the scenes, only the website files (from `build.sh`) go to the `gh-pages` branch, which is what visitors see. The full source, including these notes, goes to `main`. Commits use your GitHub no-reply email, so no personal email is published.

**Live now:** https://chandrashekharmandal.github.io/poonam-rishi-wedding/

## B. GitHub Pages without Terminal

1. Run `./build.sh` (or just use the files listed below).
2. On github.com: **New repository** → name `poonam-rishi-wedding` → **Public** → Create.
3. Click **uploading an existing file** and drag in everything from the `site/` folder:
   `index.html, invite.html, wishes.html, ritual-guide.html, 404.html, style.css, config.js, decor.js, couple-scene.js, favicon.svg` → **Commit changes**.
4. **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save.**
5. After a minute the link shows at the top of that page.

## C. Netlify Drop (fastest, about 30 seconds)

1. Run `./build.sh` to make the `site/` folder.
2. Go to **app.netlify.com/drop** and drag the `site` folder onto the page.
3. You get a link right away. Create a free account to keep it (unclaimed sites are deleted after about an hour), and rename it under *Site configuration → Change site name*, e.g. `poonam-rishi.netlify.app`.

## D. Cloudflare Pages

1. Run `./build.sh`.
2. dash.cloudflare.com → **Workers & Pages → Create → Pages → Upload assets** → name it → drag in `site.zip` or the `site` folder → Deploy.

---

## After it's online

- **Blessings wall:** add your Supabase keys to `config.js` (see `SETUP-BLESSINGS.md`) and publish again. Until then each guest only sees their own blessings.
- **Live stream:** paste the YouTube embed link into `liveStreamEmbed` in `config.js` and publish again.
- **Custom domain (optional, about ₹800–1,000/year):** buy e.g. `poonamrishi.in` and connect it in GitHub *Settings → Pages → Custom domain* (or the Netlify/Cloudflare equivalent). HTTPS stays free.
- **QR code for invitations:** paste your link into any free QR generator and print it on the card.
