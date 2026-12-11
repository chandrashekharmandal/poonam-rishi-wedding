# Poonam & Rishi — Taking the wedding to a large audience

Legend: ✅ built in this folder · 🧩 buildable next · 🚀 needs a backend / paid service

## 1. Reach (let people who can't travel attend)
- ✅ **Live-stream wedding site** (`invite.html`) — countdown, embedded YouTube/Vimeo live, schedule that auto-converts to the viewer's timezone, EN/HI toggle.
- 🧩 **Multi-camera + multi-language stream** — OBS (free) with 2–3 phones/cameras; separate audio tracks for Hindi / English commentary by a friend.
- 🧩 **AI live captions & translation** — YouTube auto-captions, or Whisper + translation for Hindi ↔ English / Punjabi / Gujarati etc.
- 🚀 **Watch-party rooms** — families gather in Zoom/Meet/Discord "Table" rooms while the stream plays; one room per city or family.
- 🧩 **Replay + highlights** — auto-cut highlight reel (CapCut / Descript) published within 24h; full replay link on the site.

## 2. Participation (remote guests feel part of it)
- ✅ **Blessings & wishes wall** (`wishes.html`) — text, emoji and video-link wishes, shareable; export as a keepsake book.
- 🧩 **Video-blessing collector** — guests record 30s clips via a link (Google Form / Tally / Cloudinary upload widget); auto-stitched into a montage to play at the reception.
- 🧩 **Live reactions** — hearts/petals floating over the stream (WebSocket / Ably / Supabase Realtime).
- 🧩 **Shagun / gift page** — UPI QR + international options (Wise/PayPal/Stripe), plus a charity-donation option ("in lieu of gifts").
- 🧩 **Trivia & couple quiz** — "How well do you know Poonam & Rishi?" live leaderboard (Kahoot-style).

## 3. Understanding (bring people who don't know the traditions)
- ✅ **Ritual guide** (`ritual-guide.html`) — each ceremony explained in plain English + Hindi, so international friends follow along.
- 🧩 **AI "Ask about the wedding" chatbot** — answers FAQ (dress code, schedule, travel, rituals) from a knowledge sheet; WhatsApp bot version.
- 🧩 **Pronouncer & glossary** — audio for names, mantras' meanings.

## 4. Memories (content that outlives the day)
- 🧩 **Shared photo album with face grouping** — Google Photos / Immich shared album + QR on tables; guests upload, everyone finds their pictures.
- 🧩 **Hashtag aggregator** — `#PoonamWedsRishi` posts pulled into one live gallery.
- 🧩 **Instagram AR filter** — Spark AR / Snap Lens with a mehendi/sehra/dupatta overlay and the hashtag.
- 🧩 **AI-assisted keepsakes** — turn the day into a printed photobook, a love-story video, or a Hindi/English "story of us" page.
- 🧩 **Wedding podcast / audio diary** — voice notes from family, 5 min each, published as a private feed.

## 5. Logistics (make it smooth for large crowds)
- 🧩 **RSVP + meal preferences + travel** — Tally/Google Form → Sheet; reminder via WhatsApp Business API.
- 🧩 **Per-guest QR entry pass** for the physical venue + head-count dashboard.
- 🧩 **Travel & stay map** — Google My Maps with hotels, shuttle times, nearby sights.
- 🚀 **WhatsApp broadcast bot** — schedule changes pushed to all guests, multilingual.

## Suggested order
1. Fill `config.js`, host the folder free (Netlify Drop / GitHub Pages / Cloudflare Pages).
2. Set up the YouTube Live (unlisted) stream, paste embed URL → `liveStreamEmbed`.
3. Share `invite.html` link + hashtag on invites and WhatsApp.
4. Add a real backend for the wishes wall (Supabase / Firebase) — currently it stores in the browser only.
5. Do a full tech rehearsal (camera, audio, internet backup, SIM hotspot) a week before.

## Notes
- Date/time in `config.js` is a **placeholder** — replace with the real muhurat.
- Get family consent before streaming/publishing, especially for children and elders; consider an unlisted stream + password page.
