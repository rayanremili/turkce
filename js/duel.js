// Düello (duel de vitesse), réactions en direct, et finitions des autres jeux

const DUEL_N = 10;
function duelQs(role) {
  const pool = shuf(items().filter((i) => !i.ns && i.fr.length < 60)).slice(0, DUEL_N);
  return pool.map((it) => {
    if (role === "R") return { q: it.tr[0], kind: "tr", opts: chFor(it), right: it.fr };
    const others = shuf(items().filter((x) => x.id !== it.id && !x.ns))
      .slice(0, 3)
      .map((x) => x.tr[0]);
    return { q: it.fr, kind: "fr", opts: shuf([it.tr[0], ...others]), right: it.tr[0] };
  });
}
function duelInit(g, sc) {
  return {
    kind: "duel",
    st: "ready",
    qs: { R: duelQs("R"), I: duelQs("I") },
    rdR: 0,
    rdI: 0,
    start: 0,
    pR: { i: 0, sc: 0, ok: 0, done: 0 },
    pI: { i: 0, sc: 0, ok: 0, done: 0 },
    cur: "R",
    win: null,
    sc,
  };
}
const duelMe = (g) => (SH.ok ? myRole() : g.cur || "R");
function duelHtml(g) {
  const me = duelMe(g),
    op = other(me),
    p = g["p" + me] || {},
    o = g["p" + op] || {},
    now = Date.now();
  const bars = `<div class="dbars">${["R", "I"]
    .map((r) => {
      const x = g["p" + r] || {};
      return `<div class="db ${r === "R" ? "r" : "i"}"><span>${NM[r]}</span><div class="bar"><i style="width:${(x.i / DUEL_N) * 100}%"></i></div><b>${x.sc || 0}</b></div>`;
    })
    .join("")}</div>`;
  if (g.st === "ready") {
    if (!SH.ok)
      return `<div class="empty">${lale("happy", 90, "sway")}<p class="gst">${gt("Chacun son tour sur ce téléphone", "Bu telefonda sırayla")}</p><p>${gt("10 questions, le plus rapide et le plus juste gagne. Rayan commence, puis passe le téléphone.", "10 soru. Önce Rayan oynar, sonra telefonu sana verir.")}</p><button class="btn" data-dgo="R" style="width:100%">${gt("Rayan commence", "Rayan başlasın")}</button></div>`;
    return `<div class="empty">${lale("happy", 90, "sway")}<p class="gst">${gt("Prêts ?", "Hazır mısınız?")}</p><p>${gt("10 questions en même temps. Chaque bonne réponse rapporte plus si tu réponds vite.", "Aynı anda 10 soru. Ne kadar hızlı, o kadar çok puan.")}</p>
    <div class="rdy">${["R", "I"].map((r) => `<div class="${g["rd" + r] ? "on" : ""}"><i>${NM[r][0]}</i><b>${NM[r]}</b><span>${g["rd" + r] ? gt("prêt", "hazır") : gt("en attente", "bekleniyor")}</span></div>`).join("")}</div>
    ${g["rd" + me] ? `<p>${gt("On attend ", "Bekleniyor: ") + NM[op]}...</p>` : `<button class="btn" data-dready="1" style="width:100%">${gt("Je suis prêt", "Hazırım")}</button>`}</div>`;
  }
  if (g.st === "pass")
    return `<div class="empty">${lale("wow", 90, "sway")}<p class="gst">${gt("Rayan a fini !", "Rayan bitirdi!")}</p><p>${gt("Passe le téléphone à Işınsu. Pas de triche, elle n'a pas vu tes réponses.", "Telefonu al, sıra sende.")}</p><button class="btn" data-dgo="I" style="width:100%">Işınsu başlasın</button></div>`;
  if (g.st === "over") {
    const w = g.win,
      mineQ = g.qs[SH.ok ? myRole() : "R"];
    return `<div class="gend" style="margin-top:0">${lale(w === "draw" ? "wow" : "happy", 90, "dance")}<div class="gst">${w === "draw" ? gt("Égalité parfaite !", "Berabere!") : gt(NM[w] + " gagne le duel !", NM[w] + " düelloyu kazandı!")}</div></div>${bars}
    <h3 class="cal-t">${gt("Les réponses", "Cevaplar")}</h3><div class="card" style="padding:4px 16px">${mineQ.map((q) => `<div class="it"><button class="spk sm" data-sayt="${esc(q.kind === "tr" ? q.q : q.right)}" aria-label="Écouter">${I.spk}</button><div><b lang="tr">${esc(q.kind === "tr" ? q.q : q.right)}</b><span>${esc(q.kind === "tr" ? q.right : q.q)}</span></div></div>`).join("")}</div>
    <div class="sbtns"><button class="btn" data-gnew="duel">${gt("Revanche", "Rövanş")}</button></div>`;
  }
  // en jeu
  const startAt = SH.ok ? g.start : g["t" + me];
  if (now < startAt)
    return `<div class="count" id="dcount">${Math.ceil((startAt - now) / 1000)}</div>${bars}`;
  if (p.done)
    return `<div class="empty">${lale("happy", 80, "sway")}<p class="gst">${p.ok}/${DUEL_N} ${gt("bonnes réponses", "doğru")}, ${p.sc} pts</p><p>${SH.ok ? gt("On attend ", "Bekleniyor: ") + NM[op] + "..." : ""}</p></div>${bars}`;
  const q = g.qs[me][p.i];
  if (GM.dq !== me + p.i) {
    GM.dq = me + p.i;
    GM.qT = Date.now();
    if (q.kind === "tr") setTimeout(() => say(q.q), 120);
  }
  return `${bars}<div class="card gq rise"><span class="k" style="--kc:#ff4f87">${p.i + 1} / ${DUEL_N}</span><div class="qt" ${q.kind === "tr" ? 'lang="tr"' : ""}>${esc(q.q)}${q.kind === "tr" ? ` <button class="spk sm" data-sayt="${esc(q.q)}" aria-label="Écouter">${I.spk}</button>` : ""}</div><div class="ch">${q.opts.map((x, k) => `<button data-da="${esc(x)}" ${q.kind === "fr" ? 'lang="tr"' : ""}><kbd>${k + 1}</kbd>${esc(x)}</button>`).join("")}</div></div>`;
}
function duelAnswer(v, btn) {
  const g = gst(),
    me = duelMe(g),
    p = { ...(g["p" + me] || {}) },
    q = g.qs[me][p.i];
  if (!q || p.done || GM.dlock) return;
  GM.dlock = 1;
  const ok = v === q.right,
    dt = (Date.now() - (GM.qT || Date.now())) / 1000;
  tone(ok);
  btn.classList.add(ok ? "good" : "wrongc");
  if (!ok) $$("#gmb .ch button").forEach((b) => b.dataset.da === q.right && b.classList.add("good"));
  if (ok) fly("+" + (100 + Math.max(0, Math.round(100 - dt * 15))), btn);
  p.sc = (p.sc || 0) + (ok ? 100 + Math.max(0, Math.round(100 - dt * 15)) : 0);
  p.ok = (p.ok || 0) + (ok ? 1 : 0);
  p.i++;
  if (p.i >= DUEL_N) p.done = Date.now();
  setTimeout(
    () => {
      GM.dlock = 0;
      const patch = { ["p" + me]: p };
      if (p.done && !SH.ok && me === "R") patch.st = "pass";
      gPatch(patch);
      duelCheckEnd();
    },
    ok ? 350 : 900,
  );
}
function duelCheckEnd() {
  const g = gst();
  if (!g || g.kind !== "duel" || g.st !== "play") return;
  const a = g.pR || {},
    b = g.pI || {},
    late = SH.ok && Date.now() > g.start + 150000;
  if ((a.done && b.done) || late) {
    const win = a.sc === b.sc ? "draw" : a.sc > b.sc ? "R" : "I",
      sc = { ...g.sc };
    if (win !== "draw") sc[win] = (sc[win] || 0) + 1;
    gPatch({ st: "over", win, sc });
    tone("win");
    confetti(140);
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || !GM.open) return;
  const g = gst();
  if (b.dataset.da != null) duelAnswer(b.dataset.da, b);
  else if (b.dataset.dready) {
    const me = myRole(),
      op = other(me),
      patch = { ["rd" + me]: 1 };
    if (g["rd" + op]) Object.assign(patch, { st: "play", start: Date.now() + 3500 });
    gPatch(patch);
    tone("ok");
  } else if (b.dataset.dgo) {
    const r = b.dataset.dgo;
    gPatch({ st: "play", cur: r, ["t" + r]: Date.now() + 3500 });
  } else if (b.dataset.hhint) hangHint();
  else if (b.dataset.rx) sendRx(b.dataset.rx, b);
});

/* ---------- indice au pendu ---------- */
function hangHint() {
  const g = gst();
  if (!g || g.kind !== "hang" || g.st !== "play" || !can(other(g.setter))) return;
  const left = [...new Set([...g.word])].filter((c) => ALPHA.includes(c) && !(g.gs || []).includes(c));
  if (!left.length) return;
  gPatch({ hn: (g.hn || 0) + 1 });
  hangLetter(pick(left));
}

/* ---------- réactions en direct ---------- */
const RX = ["😂", "👏", "😍", "🔥", "😱", "🤔"];
document
  .querySelector("#gm")
  .insertAdjacentHTML(
    "beforeend",
    `<div id="gmr" hidden>${RX.map((e) => `<button data-rx="${e}" aria-label="Réaction ${e}">${e}</button>`).join("")}</div>`,
  );
function sendRx(e, btn) {
  if ((GM.rxT || 0) > Date.now() - 800) return;
  GM.rxT = Date.now();
  gPatch({ ["rx" + myRole()]: { e, t: Date.now() } });
  flyEmoji(e, btn);
}
function bigRx(e) {
  const d = document.createElement("div");
  d.className = "bigrx";
  d.textContent = e;
  document.body.append(d);
  springAnim(
    d,
    (x) => ({
      transform: `translate(-50%,${(1 - x) * 80}px) scale(${0.3 + 0.9 * x})`,
      opacity: Math.min(1, x * 2),
    }),
    { response: 0.5, damping: 0.55, fill: "both" },
  );
  setTimeout(() => {
    springAnim(
      d,
      (x) => ({ transform: `translate(-50%,${-x * 60}px) scale(${1.2 - 0.4 * x})`, opacity: 1 - x }),
      { response: 0.4, fill: "both" },
    );
    setTimeout(() => d.remove(), 500);
  }, 1100);
}

/* ---------- après chaque dessin d'un jeu ---------- */
function gAfter(g) {
  $("#gmr").hidden = !SH.ok;
  const rx = g["rx" + other(myRole())];
  if (GM.rxSeen === undefined) GM.rxSeen = rx?.t || 0;
  else if (rx && rx.t > GM.rxSeen) {
    GM.rxSeen = rx.t;
    bigRx(rx.e);
  }
  if (g.kind === "xox" && g.win && g.win !== "draw") drawWinLine(g);
  if (g.kind === "tabu" && g.st === "play" && GM.card !== g.i) {
    GM.card = g.i;
    springAnim(
      $(".tcard"),
      (x) => ({ transform: `perspective(800px) rotateY(${(1 - x) * 90}deg) scale(${0.9 + 0.1 * x})` }),
      { response: 0.45, damping: 0.75 },
    );
  }
  if (g.kind === "tabu" && g.st === "play") {
    const t = tLeft(g);
    if (t <= 5 && t > 0 && GM.tk !== t) {
      GM.tk = t;
      tone("tap");
    }
  }
  clearInterval(GM.dt);
  if (g.kind === "duel" && g.st === "play") {
    const startAt = SH.ok ? g.start : g["t" + duelMe(g)];
    if (Date.now() < startAt)
      GM.dt = setInterval(() => {
        const c = $("#dcount");
        if (!c) return clearInterval(GM.dt);
        const n = Math.ceil((startAt - Date.now()) / 1000);
        if (n <= 0) {
          clearInterval(GM.dt);
          return gDraw();
        }
        if (c.textContent !== String(n)) {
          c.textContent = n;
          tone("tap");
          springAnim(c, (x) => ({ transform: `scale(${1.6 - 0.6 * x})`, opacity: Math.min(1, x * 2) }), {
            response: 0.4,
            damping: 0.6,
          });
        }
      }, 100);
    duelCheckEnd();
  }
}
function drawWinLine(g) {
  const w = winOf(g.b),
    xb = $(".xb");
  if (!w || !xb || $(".wline", xb)) return;
  const cells = $$(".xc", xb),
    r0 = xb.getBoundingClientRect(),
    c = (k) => {
      const r = cells[k].getBoundingClientRect();
      return [r.left - r0.left + r.width / 2, r.top - r0.top + r.height / 2];
    },
    [a, b] = [c(w.l[0]), c(w.l[2])];
  xb.insertAdjacentHTML(
    "beforeend",
    `<svg class="wline" viewBox="0 0 ${r0.width} ${r0.height}"><line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:${w.w === "R" ? "#2f6fe0" : "#ff4f87"}"/></svg>`,
  );
}
