// Animated anime-style couple under the mandap, beside the sacred fire.
// Usage: CoupleScene.mount(element, { captions: ["Day 1 · Mehendi", ...] })
// Character colours come from WEDDING.characters in config.js.
// Faces/hair/outfits are separate SVG groups (#groom, #bride) so they can be redrawn from photos later.
(function(){
  const CSS = `
  .scene{position:relative;border-radius:26px;overflow:hidden;box-shadow:0 0 0 1px rgba(201,150,58,.6),0 0 0 7px var(--paper,#fffaf0),0 0 0 8px rgba(201,150,58,.6),0 30px 50px -28px rgba(58,8,18,.8);background:#1d0717}
  .scene svg{display:block;width:100%;height:auto}
  .scene .cap{position:absolute;left:50%;top:14px;translate:-50% 0;padding:9px 22px;border-radius:999px;white-space:nowrap;
    background:rgba(29,7,23,.66);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);box-shadow:inset 0 0 0 1px rgba(243,213,139,.5);
    color:#f6e3bd;font-family:var(--display,Georgia,serif);font-style:italic;font-size:clamp(.95rem,2.4vw,1.25rem);transition:opacity .5s}
  .scene .cap.fade{opacity:0}
  .scene .pp{position:absolute;top:12px;right:12px;width:38px;height:38px;padding:0;border-radius:50%;font-size:.9rem;letter-spacing:0;
    background:rgba(29,7,23,.55);color:#f3d58b;box-shadow:inset 0 0 0 1px rgba(243,213,139,.5)}
  .scene.paused *{animation-play-state:paused!important}
  .scene .b,.scene .leanR,.scene .leanL{transform-box:fill-box}
  .scene .blink{transform-origin:center;animation:cs-blink 4.6s infinite}
  .scene .blink.late{animation-delay:1.7s}
  .scene .bob{animation:cs-bob 3.2s ease-in-out infinite}
  .scene .bob.late{animation-delay:-1.6s}
  .scene .leanR{transform-origin:50% 100%;animation:cs-leanR 9s ease-in-out infinite}
  .scene .leanL{transform-origin:50% 100%;animation:cs-leanL 9s ease-in-out infinite}
  .scene .flutter{transform-origin:50% 0;animation:cs-flutter 3.6s ease-in-out infinite}
  .scene .plume{transform-origin:50% 100%;animation:cs-plume 2.4s ease-in-out infinite}
  .scene .flame{transform-origin:50% 100%;animation:cs-flame 1.1s ease-in-out infinite}
  .scene .flame.f2{animation-duration:1.4s;animation-delay:-.4s}
  .scene .flame.f3{animation-duration:.9s;animation-delay:-.2s}
  .scene .glow{transform-origin:center;animation:cs-glow 2s ease-in-out infinite}
  .scene .tw{animation:cs-tw 3s ease-in-out infinite}
  .scene .petal{animation:cs-fall linear infinite}
  .scene .heart{transform-origin:center;animation:cs-heart 9s ease-in-out infinite}
  .scene .strand{transform-origin:50% 0;animation:cs-sway 5s ease-in-out infinite}
  .scene .tie{animation:cs-tie 3.2s ease-in-out infinite}
  .scene .spark{transform-origin:center;animation:cs-spark 2.2s ease-out infinite}
  @keyframes cs-blink{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.08)}}
  @keyframes cs-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  @keyframes cs-leanR{0%,60%,100%{transform:rotate(0)}72%,88%{transform:rotate(3deg)}}
  @keyframes cs-leanL{0%,60%,100%{transform:rotate(0)}72%,88%{transform:rotate(-3deg)}}
  @keyframes cs-flutter{0%,100%{transform:skewX(0) rotate(0)}50%{transform:skewX(-5deg) rotate(1.5deg)}}
  @keyframes cs-plume{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
  @keyframes cs-flame{0%,100%{transform:scale(1,1) skewX(0)}33%{transform:scale(.92,1.12) skewX(4deg)}66%{transform:scale(1.06,.9) skewX(-4deg)}}
  @keyframes cs-glow{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}
  @keyframes cs-tw{0%,100%{opacity:.25}50%{opacity:1}}
  @keyframes cs-fall{0%{transform:translate(0,-30px) rotate(0)}100%{transform:translate(50px,500px) rotate(600deg)}}
  @keyframes cs-heart{0%,62%,100%{opacity:0;transform:translateY(10px) scale(.3)}70%{opacity:1;transform:translateY(0) scale(1.1)}86%{opacity:1;transform:translateY(-26px) scale(1)}94%{opacity:0;transform:translateY(-40px) scale(.9)}}
  @keyframes cs-sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
  @keyframes cs-tie{0%,100%{transform:translateY(0)}50%{transform:translateY(4px)}}
  @keyframes cs-spark{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-60px) scale(.3)}}
  @media (prefers-reduced-motion:reduce){.scene *{animation:none!important}}`;

  const eye = (x, y, iris, lashes) => `
    <g class="blink b ${x > 0 ? "late" : ""}">
      <ellipse cx="${x}" cy="${y}" rx="9.5" ry="12.5" fill="#fff"/>
      <ellipse cx="${x}" cy="${y + 1}" rx="7.5" ry="10.5" fill="${iris}"/>
      <ellipse cx="${x}" cy="${y + 3}" rx="4.2" ry="6" fill="#120806"/>
      <circle cx="${x - 3}" cy="${y - 4}" r="3.2" fill="#fff"/>
      <circle cx="${x + 3}" cy="${y + 5}" r="1.5" fill="#fff" opacity=".9"/>
      <path d="M${x - 11} ${y - 9} Q${x} ${y - 16} ${x + 11} ${y - 9}" stroke="#1a0d0a" stroke-width="${lashes ? 3.4 : 2.6}" fill="none" stroke-linecap="round"/>
      ${lashes ? `<path d="M${x + (x > 0 ? 10 : -10)} ${y - 9} l${x > 0 ? 5 : -5} -4" stroke="#1a0d0a" stroke-width="2.2" stroke-linecap="round"/>` : ""}
    </g>`;

  function groom(c){
    return `<g id="groom" transform="translate(272 0)"><g class="leanR"><g class="bob">
      <ellipse cx="0" cy="404" rx="56" ry="8" fill="#000" opacity=".3"/>
      <!-- legs & mojari -->
      <rect x="-22" y="330" width="17" height="66" rx="7" fill="${c.outfitDark}"/>
      <rect x="5" y="330" width="17" height="66" rx="7" fill="${c.outfitDark}"/>
      <ellipse cx="-15" cy="398" rx="15" ry="6" fill="${c.accent}"/><ellipse cx="15" cy="398" rx="15" ry="6" fill="${c.accent}"/>
      <!-- sherwani -->
      <path d="M-36 214 Q-44 282 -50 348 Q0 358 50 348 Q44 282 36 214 Q0 198 -36 214Z" fill="${c.outfit}"/>
      <path d="M-50 340 Q0 350 50 340 L50 348 Q0 358 -50 348Z" fill="${c.accent}" opacity=".8"/>
      <line x1="0" y1="212" x2="0" y2="352" stroke="${c.outfitDark}" stroke-width="2"/>
      ${[230, 250, 270, 290, 310].map(y => `<circle cx="0" cy="${y}" r="3" fill="${c.accent}"/>`).join("")}
      <!-- stole / dupatta (gathbandhan starts here) -->
      <path d="M-30 214 Q0 262 40 300" stroke="${c.stole}" stroke-width="13" fill="none" stroke-linecap="round"/>
      <!-- arms -->
      <path d="M-36 220 Q-56 262 -48 300" stroke="${c.outfit}" stroke-width="18" fill="none" stroke-linecap="round"/>
      <path d="M36 220 Q56 258 52 296" stroke="${c.outfit}" stroke-width="18" fill="none" stroke-linecap="round"/>
      <circle cx="-48" cy="304" r="8.5" fill="${c.skin}"/><circle cx="52" cy="300" r="8.5" fill="${c.skin}"/>
      <!-- neck + collar -->
      <rect x="-10" y="194" width="20" height="22" rx="6" fill="${c.skin}"/>
      <path d="M-16 206 Q0 216 16 206 L16 214 Q0 222 -16 214Z" fill="${c.outfitDark}"/>
      <!-- head -->
      <ellipse cx="-55" cy="160" rx="7" ry="10" fill="${c.skin}"/><ellipse cx="55" cy="160" rx="7" ry="10" fill="${c.skin}"/>
      <circle cx="0" cy="152" r="56" fill="${c.skin}"/>
      <path d="M-54 150 Q-58 118 -46 108 L-40 140Z M54 150 Q58 118 46 108 L40 140Z" fill="${c.hair}"/>
      <!-- safa (turban) -->
      <path d="M-62 138 Q-66 74 0 70 Q66 74 62 138 Q34 114 0 118 Q-34 114 -62 138Z" fill="${c.turban}"/>
      <path d="M-56 120 Q0 84 56 104 M-60 132 Q-4 96 58 118 M-48 98 Q4 74 50 88" stroke="#000" stroke-opacity=".18" stroke-width="3" fill="none"/>
      <path d="M-60 136 Q-34 114 0 118 Q34 114 60 136" stroke="${c.accent}" stroke-width="3" fill="none"/>
      <path d="M-58 120 Q-84 150 -76 196 Q-66 168 -52 140Z" fill="${c.turban}" opacity=".9"/>
      <g class="plume b"><path d="M2 96 Q-6 60 14 34 Q10 64 8 96Z" fill="#fff7e8" stroke="${c.accent}" stroke-width="1.5"/></g>
      <circle cx="4" cy="98" r="8" fill="${c.accent}"/><circle cx="4" cy="98" r="3.5" fill="#c3112f"/>
      <!-- face -->
      <path d="M-30 136 Q-20 131 -9 135 M9 135 Q20 131 30 136" stroke="#1a0d0a" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${eye(-20, 158, "#5a3220", false)}${eye(20, 158, "#5a3220", false)}
      <ellipse cx="-33" cy="178" rx="9" ry="5" fill="#ff7a8a" opacity=".35"/><ellipse cx="33" cy="178" rx="9" ry="5" fill="#ff7a8a" opacity=".35"/>
      <path d="M-2 171 q2 3 4 0" stroke="#b07a5a" stroke-width="2" fill="none"/>
      <path d="M-9 184 Q0 192 9 184" stroke="#6b2a1f" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    </g></g></g>`;
  }

  function bride(c){
    return `<g id="bride" transform="translate(528 0)"><g class="leanL"><g class="bob late">
      <ellipse cx="0" cy="404" rx="70" ry="9" fill="#000" opacity=".3"/>
      <!-- back hair -->
      <path d="M-52 150 Q-60 230 -40 262 L40 262 Q60 230 52 150Z" fill="${c.hair}"/>
      <!-- lehenga -->
      <path d="M-30 258 Q-72 330 -92 398 Q0 414 92 398 Q72 330 30 258Z" fill="${c.outfit}"/>
      <path d="M-89 386 Q0 402 89 386" stroke="${c.accent}" stroke-width="9" fill="none"/>
      <path d="M-84 370 Q0 384 84 370" stroke="${c.accent}" stroke-width="2" fill="none" stroke-dasharray="2 7"/>
      ${[-60, -36, -12, 12, 36, 60].map((x, i) => `<circle cx="${x}" cy="${330 + (i % 2) * 18}" r="3" fill="${c.accent}" opacity=".85"/>`).join("")}
      <!-- choli -->
      <path d="M-32 210 Q-38 236 -32 262 Q0 270 32 262 Q38 236 32 210 Q0 198 -32 210Z" fill="${c.outfitDark}"/>
      <path d="M-32 258 Q0 268 32 258" stroke="${c.accent}" stroke-width="4" fill="none"/>
      <!-- arms + bangles -->
      <path d="M-32 218 Q-52 254 -44 290" stroke="${c.skin}" stroke-width="13" fill="none" stroke-linecap="round"/>
      <path d="M32 218 Q50 254 46 292" stroke="${c.skin}" stroke-width="13" fill="none" stroke-linecap="round"/>
      ${[278, 284].map(y => `<path d="M-51 ${y} h14" stroke="${c.accent}" stroke-width="4" stroke-linecap="round"/><path d="M39 ${y + 2} h14" stroke="${c.accent}" stroke-width="4" stroke-linecap="round"/>`).join("")}
      <path d="M-50 288 h12 M40 290 h12" stroke="#c3112f" stroke-width="4" stroke-linecap="round"/>
      <circle cx="-44" cy="296" r="7.5" fill="${c.skin}"/><circle cx="46" cy="298" r="7.5" fill="${c.skin}"/>
      <!-- neck + necklace -->
      <rect x="-9" y="192" width="18" height="22" rx="6" fill="${c.skin}"/>
      <path d="M-18 204 Q0 226 18 204" stroke="${c.accent}" stroke-width="4" fill="none"/>
      <circle cx="0" cy="222" r="5" fill="${c.accent}"/><circle cx="0" cy="222" r="2" fill="#2f8a4a"/>
      <!-- head -->
      <circle cx="0" cy="152" r="54" fill="${c.skin}"/>
      <path d="M0 98 Q-46 98 -54 150 Q-40 120 -4 110Z M0 98 Q46 98 54 150 Q40 120 4 110Z" fill="${c.hair}"/>
      <!-- jhumkas -->
      <circle cx="-54" cy="176" r="4" fill="${c.accent}"/><path d="M-60 180 h12 l-6 12z" fill="${c.accent}"/>
      <circle cx="54" cy="176" r="4" fill="${c.accent}"/><path d="M48 180 h12 l-6 12z" fill="${c.accent}"/>
      <!-- maang tikka + bindi -->
      <path d="M0 98 L0 118" stroke="${c.accent}" stroke-width="2"/><circle cx="0" cy="122" r="5.5" fill="${c.accent}"/><circle cx="0" cy="122" r="2.2" fill="#c3112f"/>
      <circle cx="0" cy="136" r="2.6" fill="#c3112f"/>
      <!-- face -->
      <path d="M-30 138 Q-20 133 -9 137 M9 137 Q20 133 30 138" stroke="#1a0d0a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      ${eye(-20, 160, "#4a2618", true)}${eye(20, 160, "#4a2618", true)}
      <ellipse cx="-32" cy="180" rx="9" ry="5" fill="#ff6f86" opacity=".45"/><ellipse cx="32" cy="180" rx="9" ry="5" fill="#ff6f86" opacity=".45"/>
      <path d="M-2 173 q2 3 4 0" stroke="#b07a5a" stroke-width="2" fill="none"/>
      <path d="M-7 185 Q0 191 7 185" stroke="#b3122e" stroke-width="3" fill="none" stroke-linecap="round"/>
      <!-- nath (nose ring) with chain to ear -->
      <circle cx="7" cy="180" r="9" fill="none" stroke="${c.accent}" stroke-width="1.8"/><circle cx="14" cy="186" r="1.8" fill="#c3112f"/>
      <path d="M15 176 Q36 166 50 150" stroke="${c.accent}" stroke-width="1" fill="none" stroke-dasharray="1.5 2"/>
      <!-- dupatta veil -->
      <path d="M-64 168 Q-70 94 0 86 Q70 94 64 168 Q56 120 0 108 Q-56 120 -64 168Z" fill="${c.dupatta}" opacity=".93"/>
      <path d="M-64 168 Q-70 94 0 86 Q70 94 64 168" stroke="${c.accent}" stroke-width="3.5" fill="none"/>
      <path d="M-64 166 Q-74 230 -54 300 Q-44 250 -46 196Z" fill="${c.dupatta}" opacity=".85"/>
      <g class="flutter b"><path d="M62 160 Q86 230 70 320 Q92 300 100 330 Q96 250 66 150Z" fill="${c.dupatta}" opacity=".8"/>
        <path d="M70 320 Q92 300 100 330" stroke="${c.accent}" stroke-width="3" fill="none"/></g>
      ${[-40, -20, 0, 20, 40].map(x => `<circle cx="${x}" cy="${100 + Math.abs(x) * 0.25}" r="1.8" fill="${c.accent}"/>`).join("")}
    </g></g></g>`;
  }

  function mandap(){
    let strands = "";
    for (let i = 0; i < 15; i++){
      const x = 140 + i * 37, top = 128 - Math.sin((i / 14) * Math.PI) * 74 + 6, n = 3 + (i % 3);
      let beads = "";
      for (let k = 0; k < n; k++) beads += `<circle cx="${x}" cy="${top + 6 + k * 11}" r="6" fill="${k % 3 === 1 ? "#d6334f" : "#f4a81d"}" stroke="#b5520f" stroke-width=".8"/>`;
      strands += `<g class="strand b" style="animation-delay:${-i * 0.3}s">${beads}</g>`;
    }
    return `
      <rect x="112" y="116" width="24" height="288" rx="6" fill="url(#gold)"/><rect x="664" y="116" width="24" height="288" rx="6" fill="url(#gold)"/>
      <rect x="104" y="392" width="40" height="12" rx="3" fill="url(#gold)"/><rect x="656" y="392" width="40" height="12" rx="3" fill="url(#gold)"/>
      <path d="M100 136 Q400 22 700 136" stroke="url(#gold)" stroke-width="14" fill="none" stroke-linecap="round"/>
      <path d="M126 142 Q263 196 400 142 Q537 196 674 142" stroke="#f4a81d" stroke-width="9" stroke-dasharray="0 11" stroke-linecap="round" fill="none"/><path d="M126 142 Q263 196 400 142 Q537 196 674 142" stroke="#d6334f" stroke-width="7" stroke-dasharray="0 33" stroke-dashoffset="-5" stroke-linecap="round" fill="none"/>
      ${strands}`;
  }

  function mount(el, opts = {}){
    if (!document.getElementById("cs-style")){
      const s = document.createElement("style"); s.id = "cs-style"; s.textContent = CSS; document.head.appendChild(s);
    }
    const C = (window.WEDDING && window.WEDDING.characters) || {};
    const b = Object.assign({ skin:"#f2c9a8", hair:"#24140f", outfit:"#c3112f", outfitDark:"#8e0b22", accent:"#f2c35b", dupatta:"#e2334f" }, C.bride);
    const g = Object.assign({ skin:"#e6b591", hair:"#24140f", outfit:"#f6e7c8", outfitDark:"#d9c49a", accent:"#c9963a", turban:"#d8343f", stole:"#7a1f2b" }, C.groom);
    const rnd = (a, z) => (a + Math.random() * (z - a)).toFixed(1);
    const stars = Array.from({ length: 40 }, () => `<circle class="tw" cx="${rnd(0, 800)}" cy="${rnd(0, 200)}" r="${rnd(.6, 1.8)}" fill="#fff" style="animation-delay:${rnd(-3, 0)}s"/>`).join("");
    const petals = Array.from({ length: 16 }, (_, i) => `<ellipse class="petal" cx="${rnd(0, 760)}" cy="0" rx="4" ry="6" fill="${i % 3 ? "#f4a81d" : "#d6334f"}" opacity=".85" style="animation-duration:${rnd(6, 12)}s;animation-delay:${rnd(-12, 0)}s"/>`).join("");
    const sparks = Array.from({ length: 6 }, (_, i) => `<circle class="spark" cx="${392 + i * 3}" cy="340" r="2" fill="#ffd27a" style="animation-delay:${(i * 0.37).toFixed(2)}s"/>`).join("");

    el.classList.add("scene");
    el.innerHTML = `
      <svg viewBox="0 0 800 450" role="img" aria-label="Animated illustration: the bride and groom standing together under the mandap beside the sacred fire">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d0717"/><stop offset=".6" stop-color="#4a1028"/><stop offset="1" stop-color="#6e1a2c"/></linearGradient>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a5a1c"/><stop offset=".35" stop-color="#f3d58b"/><stop offset=".6" stop-color="#c9963a"/><stop offset="1" stop-color="#fbe7b0"/></linearGradient>
          <radialGradient id="fireglow"><stop offset="0" stop-color="#ffb347" stop-opacity=".75"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient>
          <linearGradient id="fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff5a00"/><stop offset=".55" stop-color="#ffb000"/><stop offset="1" stop-color="#fff3b0"/></linearGradient>
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a1424"/><stop offset="1" stop-color="#2a0812"/></linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#sky)"/>
        ${stars}
        <path d="M712 60 a26 26 0 1 0 22 40 a20 20 0 1 1 -22 -40z" fill="#fbe7b0" opacity=".9"/>
        <rect y="398" width="800" height="52" fill="url(#floor)"/>
        <path d="M0 400 H800" stroke="#c9963a" stroke-opacity=".5"/>
        ${mandap()}
        <ellipse class="glow b" cx="400" cy="360" rx="120" ry="80" fill="url(#fireglow)"/>
        ${groom(g)}
        ${bride(b)}
        <!-- gathbandhan: groom's stole tied to bride's dupatta -->
        <g class="tie"><path d="M312 300 Q400 350 486 300" stroke="${g.stole}" stroke-width="6" fill="none" stroke-linecap="round"/>
          <circle cx="399" cy="325" r="6" fill="${g.accent}"/></g>
        <!-- agni kund -->
        <path d="M362 402 L438 402 L428 376 L372 376Z" fill="#9c5a1c" stroke="#f3d58b" stroke-width="1.5"/>
        <path d="M368 388 H432" stroke="#f3d58b" stroke-opacity=".5"/>
        <g transform="translate(400 378)">
          <path class="flame f2 b" d="M-18 0 Q-24 -24 -10 -44 Q-8 -24 0 -16 Q-4 -8 -18 0Z" fill="url(#fl)"/>
          <path class="flame f3 b" d="M18 0 Q24 -24 10 -44 Q8 -24 0 -16 Q4 -8 18 0Z" fill="url(#fl)"/>
          <path class="flame b" d="M-12 0 Q-18 -34 0 -66 Q18 -34 12 0Z" fill="url(#fl)"/>
          <path class="flame f2 b" d="M-5 0 Q-8 -18 0 -36 Q8 -18 5 0Z" fill="#fff3b0"/>
        </g>
        ${sparks}
        <path class="heart b" d="M400 230 c-10 -14 -30 -6 -24 10 c4 10 24 22 24 22 c0 0 20 -12 24 -22 c6 -16 -14 -24 -24 -10z" fill="#ff5c7a" stroke="#fff" stroke-width="2"/>
        ${petals}
      </svg>
      <button class="pp" type="button" aria-label="Pause animation">❚❚</button>
      <div class="cap" aria-live="polite"></div>`;

    const btn = el.querySelector(".pp");
    btn.onclick = () => {
      const paused = el.classList.toggle("paused");
      btn.textContent = paused ? "▶" : "❚❚";
      btn.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
    };
    const caps = opts.captions || [];
    const cap = el.querySelector(".cap");
    if (!caps.length){ cap.remove(); return; }
    let i = 0;
    cap.textContent = caps[0];
    setInterval(() => {
      if (el.classList.contains("paused")) return;
      cap.classList.add("fade");
      setTimeout(() => { i = (i + 1) % caps.length; cap.textContent = caps[i]; cap.classList.remove("fade"); }, 500);
    }, 3200);
  }
  window.CoupleScene = { mount };
})();
