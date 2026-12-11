# Make the blessings wall shared (about 10 minutes, free)

Right now `wishes.html` keeps blessings in each visitor's own browser. Follow these steps so **every guest sees every blessing**, live.

## 1. Create a Supabase project
1. Go to supabase.com → sign up (free) → **New project**. Pick a region near most guests (e.g. Mumbai).
2. Wait ~1 minute for it to start.

## 2. Create the table
1. In the project, open **SQL Editor** → **New query**.
2. Paste everything from [`supabase-setup.sql`](supabase-setup.sql) → **Run**. It should say "Success".

This creates a `wishes` table where guests can **only add and read** blessings. They can't edit or delete anything, and lengths are limited (name 60, message 500 characters).

## 3. Put the keys in `config.js`
In Supabase: **Project Settings → API** (or **API Keys**):
- **Project URL** → `supabaseUrl`
- **anon** key (older projects, starts with `eyJ…`) or **publishable** key (`sb_publishable_…`) → `supabaseAnonKey`

```js
supabaseUrl: "https://abcdxyz.supabase.co",
supabaseAnonKey: "sb_publishable_…",
```

> ⚠️ Never use the **service_role** / **secret** key. Anyone can see `config.js`; the anon/publishable key is made to be public, and the table's rules keep it safe.

## 4. Check it
Open `wishes.html`. The note above the wall should say **"🌍 Live wall"**. Send a test blessing, then open the page on your phone: it should be there too. New blessings appear for everyone within 15 seconds.

## Moderating
- **Hide a wish:** Supabase → **Table Editor → wishes** → set `hidden` to `true`. It disappears from the wall within 15 seconds.
- **Delete a wish:** same table → select the row → delete.
- **Download all blessings:** use the page's *Export JSON* button, or in Table Editor → *Export → CSV*.

## Good to know
- The free tier is plenty for a wedding (thousands of blessings, many visitors).
- Free projects **pause after 7 days of no activity**. Open the wall now and then before the wedding, and export a backup afterwards.
- There's no spam filter. If the link spreads beyond guests, hide unwanted wishes as above. If it gets bad, ask for a CAPTCHA (e.g. Cloudflare Turnstile) to be added.
