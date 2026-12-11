// Storage that never throws (some embedded/private browsers block localStorage).
window.store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
};

// Edit this one file — every tool reads from it.
window.WEDDING = {
  bride: "Poonam",
  groom: "Rishi",
  hashtag: "#PoonamWedsRishi",
  // Dates are 16–18 Jan 2027. TIMES ARE PLACEHOLDERS — replace with the real muhurat (keep the +05:30).
  ceremonyStart: "2027-01-18T22:00:00+05:30",
  venue: "Venue name, City (to be confirmed)",
  // Paste a YouTube Live / Vimeo embed URL, e.g. https://www.youtube.com/embed/XXXXXXXXXXX
  liveStreamEmbed: "",
  // Shared blessings wall (Supabase, free tier). See SETUP-BLESSINGS.md.
  // Leave empty to keep the wall in each visitor's browser only.
  // The anon/publishable key is designed to be public; never paste the service_role/secret key here.
  supabaseUrl: "",      // e.g. https://abcdxyz.supabase.co
  supabaseAnonKey: "",  // Project Settings → API → anon / publishable key
  // Events: time is ISO with offset. Dates confirmed (16–18 Jan); times are placeholders.
  events: [
    { icon: "🌿", name: { en: "Mehendi", hi: "मेहंदी" },            at: "2027-01-16T11:00:00+05:30" },
    { icon: "🎶", name: { en: "Sangeet", hi: "संगीत" },             at: "2027-01-16T19:00:00+05:30" },
    { icon: "💛", name: { en: "Haldi", hi: "हल्दी" },               at: "2027-01-17T10:00:00+05:30" },
    { icon: "🌙", name: { en: "Pani Nathani", hi: "पानी नथनी" },     at: "2027-01-17T21:00:00+05:30" },
    { icon: "🥂", name: { en: "Reception", hi: "रिसेप्शन" },         at: "2027-01-18T18:00:00+05:30" },
    { icon: "🐎", name: { en: "Baraat", hi: "बारात" },              at: "2027-01-18T20:00:00+05:30" },
    { icon: "🔥", name: { en: "Wedding ceremony (Kanyadaan → Vidaai)", hi: "विवाह संस्कार (कन्यादान से विदाई)" }, at: "2027-01-18T22:00:00+05:30" }
  ],

  // Anime couple in the animated scene. Tweak colours now; send photos later to match faces, hair and outfits.
  characters: {
    bride: { skin: "#f2c9a8", hair: "#24140f", outfit: "#c3112f", outfitDark: "#8e0b22", accent: "#f2c35b", dupatta: "#e2334f" },
    groom: { skin: "#e6b591", hair: "#24140f", outfit: "#f6e7c8", outfitDark: "#d9c49a", accent: "#c9963a", turban: "#d8343f", stole: "#7a1f2b" }
  }
};
