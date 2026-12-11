// Shared decorations: toran garland, mandala, drifting petals, gold names, footer, scroll reveal.
// Load at the end of <body>, after the page's own script.
(function(){
  const W = window.WEDDING || {};
  const hero = document.querySelector("header.hero");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Names with a decorative ampersand
  const names = document.getElementById("names");
  if (names && W.bride){
    names.innerHTML = "";
    const amp = Object.assign(document.createElement("span"), { className: "amp", textContent: "&" });
    names.append(W.bride, amp, W.groom);
    names.setAttribute("aria-label", `${W.bride} and ${W.groom}`);
  }

  if (hero){
    // Mandala: concentric rings of petals, drawn in gold
    const ring = (r, n, len, wid, extra = "") => {
      let s = "";
      for (let i = 0; i < n; i++){
        const a = 360 / n * i;
        s += `<path transform="rotate(${a} 300 300)" d="M300 ${300 - r} q ${wid} ${-len / 2} 0 ${-len} q ${-wid} ${len / 2} 0 ${len}" ${extra}/>`;
      }
      return s;
    };
    const dots = (r, n, size) => Array.from({ length: n }, (_, i) => {
      const a = (Math.PI * 2 / n) * i;
      return `<circle cx="${(300 + r * Math.cos(a)).toFixed(1)}" cy="${(300 + r * Math.sin(a)).toFixed(1)}" r="${size}"/>`;
    }).join("");
    const m = document.createElement("div");
    m.className = "mandala"; m.setAttribute("aria-hidden", "true");
    m.innerHTML = `<svg viewBox="0 0 600 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f3d58b"/><stop offset=".5" stop-color="#c9963a"/><stop offset="1" stop-color="#fbe7b0"/></linearGradient></defs>
      <g fill="none" stroke="url(#g)" stroke-width="1.2">
        <circle cx="300" cy="300" r="40"/><circle cx="300" cy="300" r="62"/>
        ${ring(40, 12, 34, 10)}
        ${ring(72, 16, 50, 14)}
        <circle cx="300" cy="300" r="128"/><circle cx="300" cy="300" r="134" stroke-dasharray="2 6"/>
        ${ring(134, 24, 60, 14)}
        ${ring(200, 32, 44, 10)}
        <circle cx="300" cy="300" r="250"/>
        ${ring(250, 48, 34, 7)}
        <circle cx="300" cy="300" r="292" stroke-dasharray="1 5"/>
      </g>
      <g fill="#f3d58b">${dots(100, 24, 2.2)}${dots(222, 48, 1.6)}${dots(270, 64, 1.3)}</g></svg>`;
    hero.prepend(m);

    // Toran: alternating marigold strands and mango leaves
    const t = document.createElement("div");
    t.className = "toran"; t.setAttribute("aria-hidden", "true");
    const count = Math.max(14, Math.round(innerWidth / 46));
    let html = "";
    for (let i = 0; i < count; i++){
      const len = 3 + ((i * 7) % 4) + (i % 2 ? 2 : 0);
      let beads = "";
      for (let k = 0; k < len; k++) beads += `<i class="${k % 4 === 2 ? "r" : k % 5 === 4 ? "w" : ""}"></i>`;
      html += `<div class="strand" style="animation-delay:${(-i * 0.37).toFixed(2)}s">${beads}${i % 2 ? "<b></b>" : ""}</div>`;
    }
    t.innerHTML = html;
    hero.prepend(t);

    // Drifting petals
    if (!calm){
      const p = document.createElement("div");
      p.className = "hero-petals"; p.setAttribute("aria-hidden", "true");
      p.innerHTML = Array.from({ length: 18 }, (_, i) =>
        `<span class="${i % 3 === 0 ? "r" : ""}" style="left:${(Math.random() * 100).toFixed(1)}%;animation-duration:${(9 + Math.random() * 10).toFixed(1)}s;animation-delay:${(-Math.random() * 18).toFixed(1)}s;scale:${(0.6 + Math.random() * 0.8).toFixed(2)}"></span>`).join("");
      hero.prepend(p);
    }
  }

  // Footer
  const foot = document.getElementById("foot");
  if (foot && W.hashtag){
    foot.innerHTML = "";
    foot.append(Object.assign(document.createElement("div"), { className: "tag", textContent: W.hashtag }));
    foot.append(Object.assign(document.createElement("div"), { className: "small", textContent: `${W.bride} · ${W.groom} · with love` }));
  }

  // Scroll reveal (also used for content rendered later)
  const io = "IntersectionObserver" in window && !calm
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 })
    : null;
  window.reveal = root => (root || document).querySelectorAll("main section, .reveal-item").forEach(el => {
    if (el.dataset.rv) return; el.dataset.rv = 1;
    if (!io) return;
    el.classList.add("reveal"); io.observe(el);
  });
  window.reveal();
})();
