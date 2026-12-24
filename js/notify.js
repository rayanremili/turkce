// Notifications : centre de notifications, coucous, rappels, notifications push

const VAPID = (window.SENINLE && window.SENINLE.vapidPublicKey) || "";
const otherName = () => (partner() ? "Rayan" : "Işınsu");
const tx = (fr, tr) => (partner() ? tr : fr);
const ago = (t) => {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return tx("à l'instant", "şimdi");
  if (m < 60) return tx(`il y a ${m} min`, `${m} dk önce`);
  const h = Math.round(m / 60);
  if (h < 24) return tx(`il y a ${h} h`, `${h} sa önce`);
  const d = Math.round(h / 24);
  return tx(`il y a ${d} j`, `${d} gün önce`);
};
const NUDGE = {
  coucou: { e: "👋", fr: "un coucou", tr: "bir selam" },
  kalp: { e: "❤️", fr: "plein d'amour", tr: "sevgi" },
  haydi: { e: "💪", fr: "un coup de motivation : au travail !", tr: "motivasyon: hadi çalış!" },
  cay: { e: "🍵", fr: "un çay virtuel", tr: "sanal bir çay" },
};

function events() {
  if (!SH.ok) return (S.log || []).map((l) => ({ t: l.t, c: "#f5a300", ic: "star", x: l.x }));
  const ev = [],
    her = fromHer,
    pa = partner(),
    nm = otherName();
  (SH.words || [])
    .filter(her)
    .forEach((w) =>
      ev.push({
        t: w.t,
        c: "#ff4f87",
        ic: "cards",
        x: tx(`${nm} a ajouté "${w.tr}"`, `${nm} "${w.tr}" ekledi`),
        go: pa ? "ekle" : "isinsu",
      }),
    );
  (SH.notes || [])
    .filter(her)
    .forEach((n) =>
      ev.push({
        t: n.t,
        c: "#ff4f87",
        ic: "heart",
        x: tx(`${nm} t'a laissé un mot`, `${nm} sana bir not bıraktı`),
        go: pa ? "rayan" : "home",
      }),
    );
  (SH.songs || [])
    .filter(her)
    .forEach((s) =>
      ev.push({
        t: s.t,
        c: "#c247c9",
        ic: "play",
        x: tx(`Nouvelle chanson : ${s.title}`, `Yeni şarkı: ${s.title}`),
        go: pa ? "ekle" : "isinsu",
      }),
    );
  (SH.nudges || [])
    .filter(her)
    .forEach((n) =>
      ev.push({
        t: n.t,
        c: "#f08c1a",
        ic: "wave",
        x: `${nm} ${tx("t'envoie", "sana gönderdi:")} ${(NUDGE[n.kind] || NUDGE.coucou)[pa ? "tr" : "fr"]} ${(NUDGE[n.kind] || NUDGE.coucou).e}`,
      }),
    );
  (SH.asks || []).forEach((a) => {
    if (pa && !mine(a) && !a.a)
      ev.push({ t: a.t, c: "#2f8ae0", ic: "chat", x: `Rayan soruyor: ${a.q}`, go: "sorular" });
    if (!pa && a.a && a.aby && a.aby !== SH.me)
      ev.push({ t: a.at, c: "#0ea89a", ic: "chat", x: `Işınsu a répondu : ${a.q}`, go: "isinsu" });
  });
  (SH.voices || []).forEach((v) => {
    if (!pa && her(v) && v.kind === "voice")
      ev.push({
        t: v.t,
        c: "#ff4f87",
        ic: "spk",
        x: `Işınsu a enregistré "${v.tr}" avec sa voix`,
        go: "isinsu",
      });
    if (!pa && v.kind === "check" && mine(v) && v.rating)
      ev.push({
        t: v.rated_at || v.t,
        c: "#f5a300",
        ic: "star",
        x: `Ta prononciation de "${v.tr}" : ${"★".repeat(v.rating)}${"☆".repeat(3 - v.rating)}`,
        go: "isinsu",
      });
    if (pa && v.kind === "check" && !mine(v) && !v.rating)
      ev.push({
        t: v.t,
        c: "#f5a300",
        ic: "mic",
        x: `Rayan telaffuzunu dinlemeni bekliyor: "${v.tr}"`,
        go: "ses",
      });
  });
  const g = SH.game;
  if (g && g.by && g.by !== myRole() && g.st !== "over")
    ev.push({
      t: g.t,
      c: "#2f8ae0",
      ic: "duo",
      x: tx(`Partie de ${GNAME[g.kind]?.[0]} en cours`, `${GNAME[g.kind]?.[1]} oyunu seni bekliyor`),
      game: 1,
    });
  if (!pa)
    (S.log || []).forEach((l) =>
      ev.push({ t: l.t, c: "#f5a300", ic: l.k === "gel" ? "snow" : "star", x: l.x }),
    );
  return ev
    .filter((e) => e.t)
    .sort((a, b) => b.t - a.t)
    .slice(0, 40);
}
function bellDraw() {
  const n = events().filter((e) => e.t > (S.nT || 0)).length;
  $("#bell").innerHTML = I.bell + (n ? `<i class="bdg">${n > 9 ? "9+" : n}</i>` : "");
}
function bellSheet() {
  const ev = events(),
    seen = S.nT || 0;
  S.nT = Date.now();
  save();
  return `<h2>${tx("Notifications", "Bildirimler")}</h2>${ev.length ? `<div class="nlist">${ev.map((e, k) => `<button class="nev ${e.t > seen ? "new" : ""}" data-nev="${k}" style="--c:${e.c}"><i>${I[e.ic] || I.star}</i><div><b>${esc(e.x)}</b><span>${ago(e.t)}</span></div></button>`).join("")}</div>` : `<div class="empty">${lale("wow", 70)}<p>${tx("Rien de neuf pour l'instant.", "Şimdilik yeni bir şey yok.")}</p></div>`}
  ${pushRow()}`;
}
let EVC = [];
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.id === "bell") {
    EVC = events();
    openSheet(bellSheet());
    bellDraw();
  } else if (b.dataset.nev != null) {
    const ev = EVC[+b.dataset.nev];
    closeSheet();
    if (ev?.game) return gOpen();
    if (ev?.go) {
      tab = ev.go;
      render(1);
      scrollTo({ top: 0 });
    }
  } else if (b.dataset.nudge) sendNudge(b.dataset.nudge, b);
  else if (b.id === "pushon") enablePush(b);
  else if (b.id === "rnote") sendNote();
});

/* ---------- coucous ---------- */
async function sendNudge(kind, btn) {
  if (!SH.ok) return toast(tx("Il faut le compte partagé pour ça.", "Bunun için ortak hesap gerekli."));
  if ((S.nudgeT || 0) > Date.now() - 20000)
    return toast(tx("Doucement, un coucou toutes les 20 secondes.", "Yavaş, 20 saniyede bir."));
  S.nudgeT = Date.now();
  if (await dbAdd("nudges", { kind })) {
    flyEmoji(NUDGE[kind].e, btn);
    toast(tx(`Envoyé à ${otherName()}.`, `${otherName()}'a gönderildi.`), "heart");
  }
}
function flyEmoji(e, el) {
  if (calm || !el) return;
  const r = el.getBoundingClientRect();
  for (let k = 0; k < 6; k++) {
    const d = document.createElement("div");
    d.className = "emo";
    d.textContent = e;
    d.style.left = r.left + r.width / 2 + "px";
    d.style.top = r.top + "px";
    document.body.append(d);
    const dx = (Math.random() - 0.5) * 160,
      dy = -120 - Math.random() * 120;
    springAnim(
      d,
      (x) => ({ transform: `translate(${dx * x}px,${dy * x}px) scale(${0.6 + x})`, opacity: 1 - x * 0.9 }),
      { response: 0.9 + Math.random() * 0.4 },
    ).onfinish = () => d.remove();
  }
}
function showNudge(n) {
  const k = NUDGE[n.kind] || NUDGE.coucou,
    d = document.createElement("div");
  d.className = "cel nud";
  d.innerHTML = `<div class="celc"><div class="bigemo">${k.e}</div>${lale("happy", 90, "dance")}<b>${otherName()} ${tx("t'envoie", "sana gönderdi:")}</b><p style="font-size:1.2rem">${k[partner() ? "tr" : "fr"]}</p><div class="sbtns" style="width:100%"><button class="btn" data-nudge="${n.kind === "haydi" ? "kalp" : n.kind}">${tx("Renvoyer", "Sen de gönder")} ${k.e}</button><button class="ghost" data-close="1">${tx("Fermer", "Kapat")}</button></div></div>`;
  document.body.append(d);
  springAnim(
    $(".celc", d),
    (x) => ({ transform: `scale(${0.7 + 0.3 * x})`, opacity: Math.min(1, x * 1.6) }),
    { response: 0.45, damping: 0.65, fill: "both" },
  );
  tone("win");
  d.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]") || e.target.closest("[data-nudge]") || e.target === d)
      setTimeout(() => d.remove(), 50);
  });
  if (n.kind === "haydi" && !partner()) setTimeout(() => toast("Allez, une petite leçon ?", "bolt"), 1800);
}
function watchNudges() {
  const last = (SH.nudges || []).filter(fromHer).sort((a, b) => b.t - a.t)[0];
  if (!last) return;
  if (S.nuSeen === undefined) {
    S.nuSeen = last.t;
    return;
  }
  if (last.t > S.nuSeen && Date.now() - last.t < 3600e3) {
    S.nuSeen = last.t;
    save();
    showNudge(last);
  }
}

/* ---------- mots de Rayan pour elle ---------- */
async function sendNote() {
  const t = $("#rnotet").value.trim();
  if (!t) return toast("Écris ton message.");
  if (await dbAdd("notes", { text: t.slice(0, 600) })) {
    $("#rnotet").value = "";
    toast("Envoyé. Il s'affiche sur son accueil.", "heart");
    confetti(40);
  }
}

/* ---------- rappels ---------- */
const pushCapable = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone;
function remStatus() {
  if (!S.rem.on) return "Désactivé";
  if (S.pushOn) return "Notification sur ton téléphone, même app fermée";
  if (isIOS && !standalone()) return "Ajoute l'app à l'écran d'accueil pour recevoir les notifications";
  return "Rappel affiché quand l'app est ouverte";
}
function pushRow() {
  if (!pushCapable())
    return `<p class="small">${tx("Ce navigateur ne gère pas les notifications.", "Bu tarayıcı bildirimleri desteklemiyor.")}</p>`;
  if (isIOS && !standalone())
    return `<div class="note">${tx("Sur iPhone : touche Partager puis \"Sur l'écran d'accueil\", ouvre l'app depuis l'icône, puis active les notifications ici.", 'iPhone\'da: Paylaş, sonra "Ana Ekrana Ekle". Uygulamayı simgeden aç ve bildirimleri buradan aç.')}</div>`;
  return `<div class="row"><span>${tx("Notifications sur ce téléphone", "Bu telefonda bildirimler")}<small>${S.pushOn ? tx("Activées", "Açık") : tx("Pour savoir quand l'autre t'écrit ou te défie", "Diğeri yazınca veya oyuna çağırınca haber al")}</small></span><button class="ghost" id="pushon">${S.pushOn ? tx("Tester", "Dene") : tx("Activer", "Aç")}</button></div>`;
}
const b64 = (s) => {
  const p = "=".repeat((4 - (s.length % 4)) % 4),
    raw = atob((s + p).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
};
async function enablePush(btn) {
  if (!pushCapable()) return toast(tx("Notifications non disponibles ici.", "Bildirim yok."));
  const perm = await Notification.requestPermission();
  if (perm !== "granted")
    return toast(
      tx(
        "Notifications refusées. Tu peux les autoriser dans les réglages du navigateur.",
        "Bildirimlere izin verilmedi.",
      ),
    );
  if (S.pushOn) {
    const reg = await navigator.serviceWorker.ready;
    reg.showNotification("Seninle", {
      body: tx("Les notifications marchent.", "Bildirimler çalışıyor."),
      icon: "icons/icon-192.png",
    });
    return;
  }
  if (!(BK.kind === "supa" && VAPID)) {
    S.pushOn = 0;
    save();
    return toast(
      tx(
        "Notifications locales activées. Pour les recevoir app fermée, configure le push (voir docs/notifications.md).",
        "Yerel bildirimler açık.",
      ),
    );
  }
  try {
    const reg = await navigator.serviceWorker.ready,
      sub =
        (await reg.pushManager.getSubscription()) ||
        (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(VAPID) }));
    await syncPush(sub);
    S.pushOn = 1;
    save();
    toast(tx("Notifications activées.", "Bildirimler açıldı."), "bell");
    if (!$("#sheet").hidden)
      $("#sb").innerHTML = $("#sb h2")?.textContent === "Réglages" ? settingsHtml() : bellSheet();
  } catch (e) {
    toast(tx("Impossible d'activer les notifications : ", "Açılamadı: ") + (e.message || e));
  }
}
async function syncPush(sub) {
  if (BK.kind !== "supa") return;
  if (!sub) {
    const reg = await navigator.serviceWorker.ready;
    sub = await reg.pushManager.getSubscription();
  }
  if (!sub) return;
  const j = sub.toJSON();
  await BK.sb.from("push_subs").upsert(
    {
      endpoint: j.endpoint,
      user_id: SH.me,
      space_id: BK.space,
      role: SH.owner ? "learner" : "partner",
      sub: j,
      rem_on: !!S.rem.on,
      rem_h: S.rem.h,
      rem_m: S.rem.m,
      tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
    { onConflict: "endpoint" },
  );
}
function setReminder(on, time) {
  if (time) {
    const [h, m] = time.split(":").map(Number);
    S.rem.h = h;
    S.rem.m = m;
  }
  if (on !== undefined) S.rem.on = on ? 1 : 0;
  save();
  if (S.rem.on && "Notification" in window && Notification.permission === "default")
    Notification.requestPermission();
  if (S.pushOn) syncPush().catch(() => {});
  const st = $("#remon")?.closest(".row")?.querySelector("small");
  if (st) st.textContent = remStatus();
}
document.addEventListener("change", (e) => {
  if (e.target.id === "remon") setReminder(e.target.checked);
  if (e.target.id === "remt") setReminder(undefined, e.target.value);
});
// Si le push n'est pas configuré, on rappelle quand l'app est ouverte
function remDue() {
  if (partner() || !S.rem.on || todayXP() > 0) return false;
  const n = new Date();
  return n.getHours() * 60 + n.getMinutes() >= S.rem.h * 60 + S.rem.m;
}
function startReminderClock() {
  setInterval(async () => {
    if (!remDue() || S.remShown === dkey()) return;
    S.remShown = dkey();
    save();
    if (!L) render();
    if (S.pushOn || !("Notification" in window) || Notification.permission !== "granted") return;
    try {
      const reg = await navigator.serviceWorker.ready;
      reg.showNotification("Seninle", { body: remLine(), icon: "icons/icon-192.png", tag: "rappel" });
    } catch {}
  }, 60000);
}
function remLine() {
  const n = streak();
  return pick([
    n ? `Ta série de ${n} jour${n > 1 ? "s" : ""} t'attend.` : "5 minutes de turc aujourd'hui ?",
    "Tombi s'ennuie. Une petite leçon ?",
    "Hadi! Une leçon et c'est réglé.",
    "Işınsu serait fière. Allez, une leçon.",
  ]);
}

function afterRender() {
  const ind = $("#tind");
  if (ind) ind.style.opacity = TI.idx < 0 ? 0 : 1;
  checkMiles();
  if (SH.ok) watchNudges();
}
