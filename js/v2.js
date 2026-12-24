// Voix HD, notifications par ntfy, nouveau parcours, icônes et boutons

/* ---------- Icônes ---------- */
I.spk =
  '<svg class="ico spkico" viewBox="0.3 0 24 24"><path class="cone" d="M3.2 9.6c0-.6.4-1 1-1h2.7l4.3-3.5c.7-.6 1.7-.1 1.7.8v12.2c0 .9-1 1.4-1.7.8l-4.3-3.5H4.2c-.6 0-1-.4-1-1z"/><path class="w1" d="M16.2 9.3a3.9 3.9 0 0 1 0 5.4"/><path class="w2" d="M19 6.6a7.8 7.8 0 0 1 0 10.8"/></svg>';
I.turtle =
  '<svg class="ico" viewBox="0 0 24 24"><path d="M3.4 15.6c0-4.8 3-8 6.6-8s6.6 3.2 6.6 8z" fill="currentColor" stroke="none"/><path d="M6.6 12.6h6.8M10 8.4v7" stroke="#fff" stroke-width="1.3" opacity=".55"/><circle cx="19" cy="12.4" r="2.6" fill="currentColor" stroke="none"/><path d="M6.2 16v2.4M13.8 16v2.4" stroke-width="2.8"/><path d="M3.6 15.6 1.6 16.6"/></svg>';
const DI = {
  her: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  isn: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',
  cours:
    '<path d="M4 5.5c2.7-1 5.3-1 8 .8 2.7-1.8 5.3-1.8 8-.8V19c-2.7-1-5.3-1-8 .8-2.7-1.8-5.3-1.8-8-.8z"/><path d="M12 6.3v13.5"/>',
  gun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
  duy: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.5c1.8 2 5.2 2 7 0M9 9.5v.5M15 9.5v.5"/>',
  aile: '<path d="M4 10.5 12 4l8 6.5V20H4z"/><path d="M10 20v-5h4v5"/>',
  mut: '<path d="M7 3v7a2 2 0 0 0 4 0V3M9 10v11M16 3c-1.7 1.5-2.5 3.5-2.5 6.5 0 2 1 3 2.5 3V21"/>',
  sey: '<path d="M10.5 13.5 3 11l1.5-1.5 7.5 1 4.5-5c1-1 2.5-1.3 3-.5.7.6.4 2-.6 3l-5 4.5 1 7.6L13.5 22z"/>',
  muz: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  gel: '<path d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6-5-4.5 6.6-.7z"/>',
  mine: '<rect x="4" y="6" width="13" height="15" rx="2"/><path d="M8 3h10a2 2 0 0 1 2 2v12"/>',
};
const dIco = (d) => `<svg class="ico" viewBox="0 0 24 24">${DI[d] || DI.gel}</svg>`;

// Petits dessins d'Istanbul le long du chemin
const DECO = {
  cay: '<svg viewBox="0 0 64 64"><ellipse cx="32" cy="56" rx="20" ry="4" fill="#d6a24a"/><ellipse cx="32" cy="54" rx="15" ry="3" fill="#e9bd66"/><path d="M21 14h22c0 8-5 11-5 18s6 9 6 16c0 4-5 6-12 6s-12-2-12-6c0-7 6-9 6-16s-5-10-5-18z" fill="#ffffffcc" stroke="#cfd8e3" stroke-width="2"/><path d="M24.5 24h15c-1 3-3.5 5-3.5 8s5 7 5 13c0 3-4 5-9 5s-9-2-9-5c0-6 5-10 5-13s-2.5-5-3.5-8z" fill="#c8361f"/><path d="M26 16h3" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
  simit:
    '<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="20" fill="none" stroke="#b5651d" stroke-width="12"/><circle cx="32" cy="34" r="20" fill="none" stroke="#d98b3a" stroke-width="7"/>' +
    [...Array(14)]
      .map((_, k) => {
        const a = (k / 14) * 6.283,
          r = k % 2 ? 17 : 23;
        return `<ellipse cx="${(32 + Math.cos(a) * r).toFixed(1)}" cy="${(34 + Math.sin(a) * r).toFixed(1)}" rx="1.6" ry="1" fill="#fff4d6" transform="rotate(${k * 26} ${(32 + Math.cos(a) * r).toFixed(1)} ${(34 + Math.sin(a) * r).toFixed(1)})"/>`;
      })
      .join("") +
    "</svg>",
  nazar:
    '<svg viewBox="0 0 64 64"><path d="M32 2v8" stroke="#c9a227" stroke-width="2"/><circle cx="32" cy="36" r="24" fill="#1a4fb8"/><circle cx="32" cy="36" r="16" fill="#fff"/><circle cx="32" cy="36" r="10.5" fill="#5fb7f0"/><circle cx="32" cy="36" r="5.5" fill="#111"/><circle cx="25" cy="27" r="3" fill="#ffffff90"/></svg>',
  galata:
    '<svg viewBox="0 0 64 64"><path d="M32 2 20 22h24z" fill="#4a5a78"/><rect x="21" y="22" width="22" height="5" rx="1" fill="#e8dcc6"/><rect x="22.5" y="27" width="19" height="31" fill="#d9c7a7"/><rect x="18" y="56" width="28" height="6" rx="1.5" fill="#bfa982"/>' +
    [0, 1, 2]
      .map((k) => `<rect x="${25 + k * 5.5}" y="31" width="3" height="6" rx="1.5" fill="#6b5a44"/>`)
      .join("") +
    '<rect x="29" y="44" width="6" height="10" rx="3" fill="#6b5a44"/><path d="M32 2v-1" stroke="#c9a227" stroke-width="3"/></svg>',
  lale: '<svg viewBox="0 0 64 64"><path d="M32 60V30" stroke="#2f9e57" stroke-width="3.5" stroke-linecap="round"/><path d="M32 52c-9-2-14-9-14-16 7 1 12 6 14 12M32 48c7-2 11-8 11-14-6 1-10 5-11 10" fill="#3dbb68"/><path d="M20 12c3 4 6 5 8 5l4-11 4 11c2 0 5-1 8-5 1 10-2 20-12 20s-13-10-12-20z" fill="#e0303b"/><path d="M32 6l4 11c-1 3-2 9-4 15-2-6-3-12-4-15z" fill="#ff5a63"/></svg>',
  vapur:
    '<svg viewBox="0 0 64 64"><path d="M6 40h52l-6 12H12z" fill="#f5f7fa" stroke="#c6ccd8" stroke-width="2"/><rect x="16" y="28" width="30" height="12" rx="2" fill="#fff" stroke="#c6ccd8" stroke-width="2"/>' +
    [0, 1, 2, 3]
      .map((k) => `<rect x="${19 + k * 6.5}" y="31" width="4" height="4" rx="1" fill="#5fb7f0"/>`)
      .join("") +
    '<rect x="28" y="16" width="7" height="12" fill="#e0303b"/><rect x="28" y="16" width="7" height="3" fill="#222"/><path d="M2 58c5-3 9-3 14 0s9 3 14 0 9-3 14 0 9 3 14 0" stroke="#5fb7f0" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
  marti:
    '<svg viewBox="0 0 64 64"><path d="M6 30c8-10 16-10 26 2 10-12 18-12 26-2" stroke="#55627a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 40c5-6 10-6 14-1" stroke="#9aa6ba" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
};
const DECO_ORDER = ["cay", "galata", "simit", "lale", "nazar", "vapur", "marti"];
const CHEST = (open) =>
  `<svg viewBox="0 0 64 64"><rect x="8" y="28" width="48" height="28" rx="4" fill="${open ? "#c98a2b" : "#b9c0cc"}"/><path d="M8 32c0-12 10-20 24-20s24 8 24 20z" fill="${open ? "#e3a63b" : "#cfd5de"}" ${open ? 'transform="rotate(-24 10 30)"' : ""}/><rect x="8" y="30" width="48" height="5" fill="${open ? "#8a5a17" : "#9aa2b0"}"/><rect x="27" y="30" width="10" height="12" rx="2" fill="${open ? "#ffd34d" : "#e6e9ef"}"/>${open ? '<path d="M18 22l-4-6M32 18v-8M46 22l4-6" stroke="#ffd34d" stroke-width="3" stroke-linecap="round"/>' : ""}</svg>`;

const UNITS = [
  { t: "Ton turc à toi", s: "Ses phrases, ses mots, tes cours", c: "#e3343a", d: ["her", "isn", "cours"] },
  {
    t: "La vie à deux",
    s: "Le quotidien, les sentiments, la famille",
    c: "#0ea89a",
    d: ["gun", "duy", "aile"],
  },
  {
    t: "Le monde",
    s: "Cuisine, voyage, musique, projets",
    c: "#7a5cf0",
    d: ["mut", "sey", "muz", "gel", "mine"],
  },
];

/* ---------- Le parcours ---------- */
pathHtml = function () {
  const has = (d) => deckItems(d).length > 0;
  const all = UNITS.flatMap((u) => u.d.filter(has));
  const cur = all.find((d) => deckItems(d).some((i) => !S.p[i.id])) || all[all.length - 1];
  S.chest = S.chest || {};
  let k = 0,
    h = "";
  UNITS.forEach((u, ui) => {
    const ds = u.d.filter(has);
    if (!ds.length) return;
    const done = ds.filter((d) => mastered(deckItems(d)) === deckItems(d).length).length;
    h += `<div class="ubanner" style="--c:${u.c}"><div><small>Unité ${ui + 1}</small><b>${u.t}</b><span>${u.s}</span></div><button class="ub" data-tab="cours" aria-label="Voir les cours">${dIco("cours")}</button><i class="ubar"><i style="width:${pct(done, ds.length)}%"></i></i></div>`;
    const xs = [0, -70, -96, -60, 10, 76, 96, 60];
    const pts = [];
    let rows = "";
    ds.forEach((d, j) => {
      const l = deckItems(d),
        seen = l.filter((i) => S.p[i.id]).length,
        m = mastered(l),
        full = m === l.length,
        isCur = d === cur,
        x = xs[(k + j) % xs.length],
        y = 96 + j * 150,
        C = 2 * Math.PI * 44;
      pts.push([x, y, full || seen > 0 || isCur]);
      const deco = DECO_ORDER[(k + j) % DECO_ORDER.length],
        side = x > 0 ? -1 : 1,
        dx = Math.max(-140, Math.min(140, x + side * 112)) - x;
      rows += `<div class="pn" style="--x:${x}px;top:${y - 40}px">
        ${isCur ? `<span class="go">${S.st.lessons ? "Devam" : "Başla"}<i></i></span>` : ""}
        <button class="node2 ${full ? "gold" : seen ? "on" : ""} ${isCur ? "cur" : ""}" data-unit="${d}" style="--c:${COL[d]}" aria-label="${esc(DECKS.find((x) => x[0] === d)?.[1] || d)}">
          <svg class="r" viewBox="0 0 100 100"><circle class="rb" cx="50" cy="50" r="44"/><circle class="rf" cx="50" cy="50" r="44" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - seen / l.length)}"/></svg>
          <span class="nf">${full ? I.star : dIco(d)}</span>
        </button>
        <b>${esc(DECKS.find((x) => x[0] === d)?.[1] || d)}</b><em>${m}/${l.length}</em>
        ${isCur ? `<span class="pcat" style="--dx:${dx}px">${lale("happy", 54, "sway")}</span>` : j % 2 === 1 ? `<button class="chest ${S.chest[d] ? "open" : seen >= Math.min(5, l.length) ? "ready" : ""}" data-chest="${d}" style="--dx:${dx}px" aria-label="Coffre">${CHEST(S.chest[d])}</button>` : `<span class="deco" style="--dx:${dx}px">${DECO[deco]}</span>`}
      </div>`;
    });
    k += ds.length;
    const H = 96 + (ds.length - 1) * 150 + 96;
    let dpath = "",
      dlit = "";
    pts.forEach(([x, y, lit], j) => {
      const seg = j ? ` C ${pts[j - 1][0]} ${pts[j - 1][1] + 66}, ${x} ${y - 66}, ${x} ${y}` : `M ${x} ${y}`;
      dpath += seg;
      if (j === 0) dlit = seg;
      else if (lit && pts[j - 1][2]) dlit += seg;
    });
    h += `<div class="road" style="height:${H}px"><svg class="rd" viewBox="-170 0 340 ${H}" width="340" height="${H}"><path d="${dpath}" class="rd0"/><path d="${dpath}" class="rd1"/>${pts.filter((p) => p[2]).length > 1 ? `<path d="${dlit}" class="rd2" style="stroke:${u.c}"/>` : ""}</svg>${rows}</div>`;
  });
  return `<div class="path2">${h}</div>`;
};

document.addEventListener("click", (e) => {
  const c = e.target.closest("[data-chest]");
  if (!c) return;
  const k = c.dataset.chest;
  S.chest = S.chest || {};
  if (S.chest[k]) return toast("Coffre déjà ouvert. Le prochain t'attend plus loin.", "star");
  if (!c.classList.contains("ready")) {
    c.animate(
      [
        { transform: "translateX(-50%) rotate(0)" },
        { transform: "translateX(-50%) rotate(-8deg)" },
        { transform: "translateX(-50%) rotate(8deg)" },
        { transform: "translateX(-50%) rotate(0)" },
      ],
      { duration: 360 },
    );
    tone("bad");
    return toast("Fermé. Apprends 5 phrases de l'étape d'avant pour l'ouvrir.", "lock");
  }
  S.chest[k] = 1;
  addXP(25, c);
  tone("win");
  confetti(90);
  save();
  setTimeout(render, 700);
});

/* ---------- Voix HD (Google, via la fonction tts de Supabase) ---------- */
const HD = new Map();
let hdA = null,
  hdFail = 0;
const hdOn = () => !!(window.SENINLE?.hdVoices && BK.kind === "supa" && S.hd !== 0);
function hdAudio() {
  if (!hdA) {
    hdA = new Audio();
    hdA.preload = "auto";
  }
  return hdA;
}
// iPhone n'autorise le son qu'après un geste : on débloque le lecteur au premier toucher.
function silentWav() {
  const n = 800,
    b = new ArrayBuffer(44 + n),
    v = new DataView(b),
    w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, "RIFF");
  v.setUint32(4, 36 + n, true);
  w(8, "WAVE");
  w(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true);
  v.setUint32(28, 8000, true);
  v.setUint16(32, 1, true);
  v.setUint16(34, 8, true);
  w(36, "data");
  v.setUint32(40, n, true);
  for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
  return URL.createObjectURL(new Blob([b], { type: "audio/wav" }));
}
document.addEventListener(
  "pointerdown",
  () => {
    if (!hdOn()) return;
    const a = hdAudio();
    if (a.src) return;
    a.src = silentWav();
    a.play().catch(() => {});
  },
  { capture: true },
);
async function hdUrl(t, voice, rate) {
  const key = voice + "|" + rate + "|" + t;
  if (HD.has(key)) return HD.get(key);
  const ctl = new AbortController(),
    tm = setTimeout(() => ctl.abort(), 7000);
  try {
    const {
      data: { session },
    } = await BK.sb.auth.getSession();
    const r = await fetch(normUrl(SUPABASE_URL) + "/functions/v1/tts", {
      method: "POST",
      signal: ctl.signal,
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_KEY,
        Authorization: "Bearer " + (session?.access_token || SUPABASE_KEY),
      },
      body: JSON.stringify({ text: t, voice, rate }),
    });
    if (!r.ok) throw new Error("tts " + r.status);
    const u = (await r.json()).url;
    HD.set(key, u);
    return u;
  } finally {
    clearTimeout(tm);
  }
}
async function hdSay(t, slow, btn, c) {
  try {
    hdA?.pause();
  } catch {}
  if (!hdOn() || hdFail > 2) return false;
  const voice = "tr-TR-Chirp3-HD-" + (c?.hd || S.hdv || "Aoede"),
    rate = +(slow ? 0.7 : Math.max(0.6, Math.min(1.3, S.rate * (c ? c.r : 1)))).toFixed(2),
    my = sayN;
  try {
    speechSynthesis.cancel();
  } catch {}
  btn?.classList.add("on", "ld");
  try {
    const u = await hdUrl(t, voice, rate);
    btn?.classList.remove("ld");
    if (my !== sayN) {
      btn?.classList.remove("on");
      return true;
    }
    const a = hdAudio();
    a.onended = a.onerror = a.onpause = () => btn?.classList.remove("on");
    a.src = u;
    await a.play();
    hdFail = 0;
    return true;
  } catch {
    btn?.classList.remove("on", "ld");
    hdFail++;
    return false;
  }
}
// La démo des personnages passe aussi par les voix HD
castDemo = async function (btn) {
  if (!hdOn()) {
    const list = S.vmode === "one" ? [null] : CAST.slice(0, 4);
    let k = 0;
    const next = () => {
      const c = list[k++];
      if (k > list.length) return btn?.classList.remove("on");
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(c ? `Merhaba, ben ${c.n}.` : "Merhaba, nasılsın?");
        u.lang = "tr-TR";
        const v = c ? castVoice(c) : voice;
        if (v) u.voice = v;
        u.pitch = c ? c.p : 1;
        u.rate = c ? S.rate * c.r : S.rate;
        u.onend = u.onerror = next;
        btn?.classList.add("on");
        speechSynthesis.speak(u);
      } catch {}
    };
    return next();
  }
  for (const c of CAST.slice(0, 4)) {
    await hdSay(`Merhaba, ben ${c.n}.`, 0, btn, c);
    await new Promise((r) => (hdA.onended = hdA.onerror = r));
  }
  btn?.classList.remove("on");
};
function hdRow() {
  if (!window.SENINLE?.hdVoices || BK.kind !== "supa") return "";
  return `<div class="row"><label for="hdon">Voix HD<small>Voix turques naturelles, générées une fois puis gardées en mémoire. Sans réseau, l'app reprend les voix du téléphone.</small></label><input type="checkbox" class="sw" id="hdon" ${S.hd !== 0 ? "checked" : ""}></div>`;
}
document.addEventListener("change", (e) => {
  if (e.target.id === "hdon") {
    S.hd = e.target.checked ? 1 : 0;
    hdFail = 0;
    save();
    if (S.hd) say("Merhaba! Ben Mira. Sesim nasıl?", 0, null, CAST[0]);
  }
});

/* ---------- Notifications refusées : l'aide, et ntfy en plan B ---------- */
function browserKind() {
  const u = navigator.userAgent;
  if (/FBAN|FBAV|Instagram|Line\/|WhatsApp|Snapchat|TikTok/i.test(u)) return "inapp";
  if (isIOS) return "ios";
  if (/SamsungBrowser/i.test(u)) return "samsung";
  if (/Android/i.test(u)) return "android";
  if (/Firefox/i.test(u)) return "firefox";
  if (/Edg\//i.test(u)) return "edge";
  if (/Safari/i.test(u) && !/Chrome/i.test(u)) return "safari";
  return "chrome";
}
const UNBLOCK = {
  inapp: [
    "Tu as ouvert le lien depuis une autre app (WhatsApp, Instagram...). Ces navigateurs intégrés refusent toujours les notifications.",
    'Touche ⋮ ou Partager, puis "Ouvrir dans Chrome" ou "Ouvrir dans Safari".',
    "Recommence depuis là.",
  ],
  ios: [
    "Sur iPhone, les notifications ne marchent que si l'app est installée.",
    "Dans Safari, touche Partager puis \"Sur l'écran d'accueil\".",
    "Ouvre Seninle depuis la nouvelle icône, puis Réglages > Activer.",
    "Si tu avais refusé : Réglages de l'iPhone > Notifications > Seninle > Autoriser.",
  ],
  android: [
    "Touche le petit cadenas (ou ⚙) à gauche de l'adresse du site.",
    "Autorisations > Notifications > Autoriser.",
    "Recharge la page puis touche Activer. Si tu as installé l'app : appui long sur l'icône > Infos > Notifications.",
  ],
  samsung: [
    "Menu ≡ > Paramètres > Sites et téléchargements > Notifications.",
    "Trouve le site dans la liste bloquée et autorise-le.",
    "Recharge la page puis touche Activer.",
  ],
  chrome: [
    "Clique sur l'icône à gauche de l'adresse (cadenas ou réglages).",
    "Notifications > Autoriser.",
    "Recharge la page puis clique sur Activer.",
  ],
  edge: [
    "Clique sur le cadenas à gauche de l'adresse.",
    "Autorisations pour ce site > Notifications > Autoriser.",
    "Recharge la page.",
  ],
  firefox: [
    "Clique sur le cadenas à gauche de l'adresse.",
    'À côté de "Notifications : bloqué", clique sur la croix pour retirer le blocage.',
    "Recharge la page puis clique sur Activer.",
  ],
  safari: [
    "Safari > Réglages > Sites web > Notifications.",
    'Choisis "Autoriser" pour ce site.',
    "Recharge la page.",
  ],
};
function deniedHtml() {
  const st = UNBLOCK[browserKind()];
  return `<h2>${tx("Débloquer les notifications", "Bildirimlerin kilidini aç")}</h2>
  <p>${tx("Une fois refusées, aucun site ne peut redemander : c'est le navigateur qui décide, pour protéger tout le monde du spam. Il faut les réautoriser toi-même, ça prend 20 secondes.", "Bir kez reddedilince site tekrar soramaz. Tarayıcı ayarlarından izin vermen gerekiyor.")}</p>
  <ol class="steps">${st.map((x) => `<li><span>${esc(x)}</span></li>`).join("")}</ol>
  <button class="btn" id="pushretry">${tx("C'est fait, réessayer", "Tamam, tekrar dene")}</button>
  <div class="orl"><span>${tx("ou", "ya da")}</span></div>
  ${ntfyCard()}`;
}

// ntfy : une app gratuite (Android et iPhone) qui reçoit des notifications sans rien autoriser dans le navigateur.
const NTFY_SRV = "https://ntfy.sh";
function ntfyCard() {
  if (BK.kind !== "supa")
    return `<p class="small">${tx("Le plan B (app ntfy) marche avec un espace partagé.", "ntfy için ortak alan gerekli.")}</p>`;
  const on = !!S.ntfy;
  return `<div class="card ntfy"><div class="nth"><span class="nlogo">ntfy</span><div><b>${tx("Plan B : l'app ntfy", "B planı: ntfy uygulaması")}</b><span>${on ? tx("Activé sur ce téléphone", "Bu telefonda açık") : tx("Gratuite, sans compte, marche partout", "Ücretsiz, hesapsız")}</span></div></div>
  ${
    on
      ? `<p class="small">${tx("Nom à suivre dans ntfy :", "ntfy'de takip edilecek ad:")} <b class="mono">${esc(S.ntfy)}</b></p><div class="sbtns"><button class="ghost" id="ntfytest">${tx("Tester", "Dene")}</button><button class="ghost" id="ntfyoff">${tx("Désactiver", "Kapat")}</button></div>`
      : `<ol class="steps"><li><span>${tx("Installe ntfy", "ntfy'yi indir")} : <a href="https://play.google.com/store/apps/details?id=io.heckel.ntfy" target="_blank" rel="noopener">Android</a> ${tx("ou", "ya da")} <a href="https://apps.apple.com/app/ntfy/id1625396347" target="_blank" rel="noopener">iPhone</a></span></li><li><span>${tx("Touche Activer ici : on crée ton nom secret.", "Burada Aç'a dokun: gizli adın oluşturulur.")}</span></li><li><span>${tx("Dans ntfy, touche + et colle ce nom. C'est tout.", "ntfy'de + simgesine dokun ve adı yapıştır.")}</span></li></ol><button class="btn tq" id="ntfyon">${tx("Activer ntfy", "ntfy'yi aç")}</button>`
  }</div>`;
}
const rnd = (n) =>
  [...crypto.getRandomValues(new Uint8Array(n))]
    .map((x) => "abcdefghijkmnpqrstuvwxyz23456789"[x % 32])
    .join("");
async function ntfyLoad() {
  if (BK.kind !== "supa") return;
  const { data } = await BK.sb.from("ntfy").select("*").eq("space_id", BK.space);
  SH.ntfy = data || [];
}
async function ntfySave(topic) {
  if (topic)
    await BK.sb.from("ntfy").upsert(
      {
        space_id: BK.space,
        user_id: SH.me,
        role: SH.owner ? "learner" : "partner",
        topic,
        rem_on: !!S.rem.on,
        rem_h: S.rem.h,
        rem_m: S.rem.m,
        tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
      { onConflict: "space_id,user_id" },
    );
  else await BK.sb.from("ntfy").delete().eq("space_id", BK.space).eq("user_id", SH.me);
  await ntfyLoad();
}
function ntfySend(topic, title, message, tags) {
  return fetch(NTFY_SRV, {
    method: "POST",
    body: JSON.stringify({
      topic,
      title,
      message,
      tags: tags ? [tags] : [],
      click: location.origin + location.pathname,
    }),
  }).catch(() => {});
}
// Prévient l'autre (texte en turc pour Işınsu, en français pour Rayan)
function ntfyOther(fr, trt, tag) {
  const o = (SH.ntfy || []).find((r) => r.user_id !== SH.me);
  if (!o) return;
  const toHer = o.role === "partner";
  ntfySend(o.topic, "Seninle", toHer ? trt : fr, tag);
}
const NTX = {
  coucou: ["Işınsu te fait coucou", "Rayan sana selam gönderdi", "wave"],
  kalp: ["Işınsu t'envoie plein d'amour", "Rayan sana sevgi gönderdi", "heart"],
  haydi: ["Işınsu dit : au travail !", "Rayan: hadi!", "muscle"],
  cay: ["Işınsu t'offre un çay", "Rayan sana sanal bir çay ısmarladı", "tea"],
};
function ntfyEvent(col, op, o) {
  if (!SH.ntfy?.length) return;
  const cut = (s) => String(s || "").slice(0, 140);
  if (col === "nudges") {
    const n = NTX[o.kind] || NTX.coucou;
    return ntfyOther(n[0], n[1], n[2]);
  }
  if (col === "notes")
    return ntfyOther("Un mot d'Işınsu : " + cut(o.text), "Rayan'dan not: " + cut(o.text), "love_letter");
  if (col === "words" && op === "INSERT")
    return ntfyOther(
      `Nouveau mot d'Işınsu : ${cut(o.tr)}`,
      `Rayan yeni bir şey ekledi: ${cut(o.tr)}`,
      "sparkles",
    );
  if (col === "asks" && op === "INSERT")
    return ntfyOther("Işınsu te pose une question", "Rayan bir soru sordu: " + cut(o.q), "question");
  if (col === "asks" && op === "UPDATE" && o.a)
    return ntfyOther("Işınsu t'a répondu : " + cut(o.a), "Rayan cevap verdi", "speech_balloon");
  if (col === "voices" && op === "INSERT")
    return o.kind === "voice"
      ? ntfyOther(`Işınsu a enregistré "${cut(o.tr)}" avec sa voix`, "Yeni ses", "microphone")
      : ntfyOther("Nouvelle prononciation", `Rayan "${cut(o.tr)}" dedi. Dinle ve puan ver!`, "microphone");
  if (col === "voices" && op === "UPDATE" && o.rating)
    return ntfyOther(
      `Ta prononciation : ${"★".repeat(o.rating)}${o.comment ? " " + cut(o.comment) : ""}`,
      "Puan verildi",
      "star",
    );
}
{
  const add = BK.add,
    upd = BK.update,
    gp = BK.gamePatch;
  BK.add = async function (col, o) {
    await add.call(this, col, o);
    ntfyEvent(col, "INSERT", o);
  };
  BK.update = async function (col, id, o) {
    await upd.call(this, col, id, o);
    ntfyEvent(col, "UPDATE", o);
  };
  BK.gamePatch = async function (p) {
    await gp.call(this, p);
    if (p && p.turn) {
      const o = (SH.ntfy || []).find((r) => r.user_id !== SH.me);
      const hisTurn = o && (p.turn === "I") === (o.role === "partner");
      if (hisTurn) ntfyOther("À toi de jouer !", "Sıra sende!", "game_die");
    }
  };
}
// Le bouton Activer : si le navigateur a déjà refusé, on montre l'aide au lieu d'un message sec.
enablePush = (function (orig) {
  return async function (btn) {
    if (!pushCapable() || (isIOS && !standalone()) || Notification.permission === "denied") {
      openSheet(deniedHtml());
      return;
    }
    const before = Notification.permission;
    await orig(btn);
    if (Notification.permission === "denied" && before !== "denied") openSheet(deniedHtml());
  };
})(enablePush);
pushRow = (function (orig) {
  return function () {
    const denied = "Notification" in window && Notification.permission === "denied";
    const base = denied
      ? `<div class="row"><span>${tx("Notifications bloquées", "Bildirimler engelli")}<small>${tx("Le navigateur les a refusées. Touche Aide pour les débloquer.", "Tarayıcı engelledi.")}</small></span><button class="ghost" id="pushhelp">${tx("Aide", "Yardım")}</button></div>`
      : orig();
    return (
      base +
      (BK.kind === "supa"
        ? `<div class="row"><span>${tx("Plan B : app ntfy", "B planı: ntfy")}<small>${S.ntfy ? tx("Activé", "Açık") : tx("Si le navigateur refuse les notifications", "Tarayıcı izin vermezse")}</small></span><button class="ghost" id="ntfyopen">${S.ntfy ? tx("Voir", "Gör") : tx("Utiliser", "Kullan")}</button></div>`
        : "") +
      hdRow()
    );
  };
})(pushRow);
document.addEventListener("click", async (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.id === "pushhelp") openSheet(deniedHtml());
  else if (b.id === "ntfyopen")
    openSheet(`<h2>${tx("Notifications avec ntfy", "ntfy ile bildirimler")}</h2>${ntfyCard()}`);
  else if (b.id === "pushretry") {
    if (Notification.permission === "granted") {
      $("#sheet .x, [data-close]")?.click();
      enablePush(b);
    } else if (Notification.permission === "default") enablePush(b);
    else toast(tx("Toujours bloqué. Suis les étapes puis recharge la page.", "Hâlâ engelli."));
  } else if (b.id === "ntfyon") {
    const t = "seninle-" + rnd(12);
    try {
      await ntfySave(t);
      S.ntfy = t;
      save();
      try {
        await navigator.clipboard.writeText(t);
      } catch {}
      $("#sb").innerHTML =
        `<h2>${tx("Notifications avec ntfy", "ntfy ile bildirimler")}</h2>${ntfyCard()}<p class="small">${tx("Le nom est copié. Ouvre ntfy, touche +, colle-le et valide.", "Ad kopyalandı. ntfy'de + simgesine dokun ve yapıştır.")}</p><a class="btn" style="display:grid;place-items:center;text-decoration:none" href="ntfy://${NTFY_SRV.replace("https://", "")}/${t}">${tx("Ouvrir ntfy", "ntfy'yi aç")}</a>`;
    } catch {
      toast(tx("Lance d'abord la migration 004 dans Supabase.", "Önce 004 göçünü çalıştır."));
    }
  } else if (b.id === "ntfytest") {
    ntfySend(
      S.ntfy,
      "Seninle",
      tx(
        "Ça marche ! Tu recevras ici les messages d'Işınsu.",
        "Çalışıyor! Rayan'ın mesajları buraya gelecek.",
      ),
      "tada",
    );
    toast(tx("Envoyé. Regarde ton téléphone.", "Gönderildi."), "bell");
  } else if (b.id === "ntfyoff") {
    await ntfySave(null).catch(() => {});
    S.ntfy = "";
    save();
    $("#sb").innerHTML = `<h2>${tx("Notifications avec ntfy", "ntfy ile bildirimler")}</h2>${ntfyCard()}`;
  }
});
// le rappel suit aussi ntfy
setReminder = (function (orig) {
  return function (on, time) {
    orig(on, time);
    if (S.ntfy && BK.kind === "supa") ntfySave(S.ntfy).catch(() => {});
  };
})(setReminder);

/* ---------- Boutons : retour élastique au relâchement ---------- */
document.addEventListener(
  "pointerdown",
  (e) => {
    const b = e.target.closest(".btn,.ghost,.ch button,.node2,.spk,.pbtn,.slow,.t3,.nudges button,.chest");
    if (!b || b.disabled) return;
    b.classList.add("prs");
    const up = () => {
      b.classList.remove("prs");
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
    };
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
  },
  { passive: true },
);

afterRender = (function (orig) {
  return function () {
    orig();
    if (BK.kind === "supa" && BK.space && !SH._nl) {
      SH._nl = 1;
      ntfyLoad().catch(() => {});
    }
  };
})(afterRender);
