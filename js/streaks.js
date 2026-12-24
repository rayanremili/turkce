// Séries : gels, paliers, série à deux, calendrier

Object.assign(I, {
  chev: '<svg class="ico" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>',
  chevl: '<svg class="ico" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>',
  bell: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/></svg>',
  snow: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 2v20M4.9 7l14.2 10M4.9 17 19.1 7M9 4l3 2 3-2M9 20l3-2 3 2"/></svg>',
  heart:
    '<svg class="ico" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-9a4.5 4.5 0 0 1 9-3 4.5 4.5 0 0 1 9 3c-2 4.6-9 9-9 9z"/></svg>',
  wave: '<svg class="ico" viewBox="0 0 24 24"><path d="M7 11V6a1.5 1.5 0 0 1 3 0v4M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V12M16 12V8.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-12.2 4.7L4 15.5a1.6 1.6 0 0 1 2.4-2L7 14"/></svg>',
  book: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7"/></svg>',
});

const MILES = [3, 7, 14, 30, 50, 100, 200, 365];
const MILE_TXT = {
  3: "Trois jours. Tombi commence à te respecter.",
  7: "Une semaine entière. Tu gagnes un gel de série.",
  14: "Deux semaines. Tes neurones parlent déjà un peu turc.",
  30: "Un mois ! Işınsu va le remarquer.",
  50: "Cinquante jours. C'est plus une habitude, c'est un style de vie.",
  100: "Cent jours. Tombi te doit un çay.",
  200: "Deux cents jours. Légende.",
  365: "Un an sans lâcher. Tebrikler, gerçekten.",
};

function logEv(k, x) {
  S.log = [{ k, t: Date.now(), x }, ...(S.log || [])].slice(0, 40);
}

// Un jour manqué est protégé automatiquement si tu as un gel
function applyFreeze() {
  const today = dkey();
  if (S.fzc === today) return;
  S.fzc = today;
  const y = new Date();
  y.setDate(y.getDate() - 1);
  const y2 = new Date();
  y2.setDate(y2.getDate() - 2);
  const yk = dkey(y),
    had = S.days[dkey(y2)] || S.fz[dkey(y2)];
  if (!S.days[yk] && !S.fz[yk] && had && S.frz > 0) {
    S.frz--;
    S.fz[yk] = 1;
    logEv("gel", "Un gel a protégé ta série hier.");
    setTimeout(() => toast("Un gel a protégé ta série hier.", "snow"), 900);
  }
  save();
}

function partnerDays() {
  const out = new Set(),
    add = (t) => t && out.add(dkey(new Date(t)));
  [SH.words, SH.notes, SH.songs, SH.nudges, SH.voices].forEach((l) =>
    (l || []).filter(fromHer).forEach((x) => add(x.t)),
  );
  (SH.asks || []).filter((a) => a.a && a.aby && a.aby !== SH.me).forEach((a) => add(a.at));
  return out;
}
// Série à deux : les jours où vous avez tous les deux fait quelque chose
function coupleStreak() {
  if (!SH.ok) return 0;
  const her = partnerDays(),
    both = (d) => (S.days[dkey(d)] || S.fz[dkey(d)]) && her.has(dkey(d));
  let n = 0;
  const d = new Date();
  if (!both(d)) d.setDate(d.getDate() - 1);
  while (both(d)) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

let lastStreakSeen = null;
function checkMiles() {
  if (partner() || L) return;
  const n = streak();
  if (n > (S.best || 0)) S.best = n;
  if (lastStreakSeen === n) return;
  lastStreakSeen = n;
  const fresh = MILES.filter((m) => n >= m && !S.mil[m]);
  if (!fresh.length) return;
  fresh.forEach((m) => (S.mil[m] = dkey()));
  const top = fresh[fresh.length - 1],
    gift = fresh.some((m) => m >= 7) && S.frz < 2;
  if (gift) S.frz = Math.min(2, S.frz + 1);
  logEv("serie", `Série de ${top} jours`);
  save();
  setTimeout(() => celebrate(top, gift), 350);
}

function flameSvg(sz = 120) {
  return `<svg class="flame" viewBox="0 0 100 120" width="${sz}" height="${sz * 1.2}" aria-hidden="true"><defs><linearGradient id="fg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff4d2e"/><stop offset=".6" stop-color="#ff9a3c"/><stop offset="1" stop-color="#ffd24d"/></linearGradient></defs><path class="f1" d="M50 6c6 22 34 32 34 64a34 34 0 0 1-68 0c0-17 10-25 14-37 6 10 11 13 15 13C42 34 44 22 50 6z" fill="url(#fg)"/><path class="f2" d="M50 52c3 10 16 15 16 30a16 16 0 0 1-32 0c0-8 5-12 7-18 3 5 5 6 7 6-1-7 0-12 2-18z" fill="#fff3b0"/></svg>`;
}

function celebrate(n, gift) {
  const d = document.createElement("div");
  d.className = "cel";
  d.innerHTML = `<div class="celc">${flameSvg(130)}<div class="celn" id="celn">0</div><b>jours d'affilée</b><p>${MILE_TXT[n] || "Continue comme ça !"}</p>${gift ? `<span class="gift">${I.snow} +1 gel de série</span>` : ""}${lale("happy", 76, "dance")}<button class="btn">Continuer</button></div>`;
  document.body.append(d);
  springAnim(
    $(".celc", d),
    (x) => ({
      transform: `scale(${0.6 + 0.4 * x}) translateY(${(1 - x) * 40}px)`,
      opacity: Math.min(1, x * 1.5),
    }),
    { response: 0.5, damping: 0.7, fill: "both" },
  );
  const [f] = springFrames((x) => x, { response: 0.9 });
  let i = 0;
  (function tick() {
    const el = $("#celn", d);
    if (!el) return;
    el.textContent = Math.round(n * f[Math.min(i, f.length - 1)]);
    if (i++ < f.length) requestAnimationFrame(tick);
  })();
  tone("win");
  confetti(180);
  d.querySelector(".btn").onclick = () => d.remove();
}

function streakSheet() {
  const n = streak(),
    cs = coupleStreak(),
    now = new Date(),
    y = now.getFullYear(),
    mo = now.getMonth(),
    first = (new Date(y, mo, 1).getDay() + 6) % 7,
    nd = new Date(y, mo + 1, 0).getDate(),
    mname = now.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  const cells = Array.from({ length: first }, () => "<i></i>").concat(
    Array.from({ length: nd }, (_, k) => {
      const dk = dkey(new Date(y, mo, k + 1)),
        st = S.days[dk] ? "on" : S.fz[dk] ? "fz" : "";
      return `<i class="${st} ${k + 1 === now.getDate() ? "td" : ""}">${st === "on" ? I.fire : st === "fz" ? I.snow : k + 1}</i>`;
    }),
  );
  const r = S.rem,
    hh = String(r.h).padStart(2, "0") + ":" + String(r.m).padStart(2, "0");
  return `<div class="stop">${flameSvg(86)}<div><div class="sbig">${n}</div><b>jour${n > 1 ? "s" : ""} d'affilée</b><p>${todayXP() ? "Fait aujourd'hui. Reviens demain." : "Fais une leçon aujourd'hui pour garder ta série."}</p></div></div>
  <div class="s3"><div><b>${S.best || n}</b><span>meilleure série</span></div><div><b>${cs}</b><span>série à deux</span></div><div><b class="fzn">${S.frz ? I.snow.repeat(S.frz) : "0"}</b><span>gel${S.frz > 1 ? "s" : ""} (max 2)</span></div></div>
  <p class="small" style="text-align:start">Un gel protège ta série si tu rates un jour. Tu en gagnes un à chaque palier à partir de 7 jours. La série à deux compte les jours où vous avez tous les deux fait quelque chose.</p>
  <h3 class="cal-t">${mname[0].toUpperCase() + mname.slice(1)}</h3><div class="cal"><span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span>${cells.join("")}</div>
  <h3 class="cal-t">Rappel quotidien</h3>
  <div class="row"><label for="remon">Me rappeler de pratiquer<small>${remStatus()}</small></label><input type="checkbox" class="sw" id="remon" ${r.on ? "checked" : ""}></div>
  <div class="row"><label for="remt">Heure du rappel</label><input type="time" id="remt" value="${hh}" class="tim"></div>`;
}
document.addEventListener("click", (e) => {
  if (e.target.closest("#streak") && !partner()) {
    openSheet(streakSheet());
    springAnim($("#sb .flame"), (x) => ({ transform: `scale(${0.5 + 0.5 * x})` }), {
      response: 0.5,
      damping: 0.6,
    });
  }
});
