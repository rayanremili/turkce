// Cours : liste des leçons, lecture page par page, exercices tirés des exemples

const plainTr = (t) => (t.includes("→") ? t.split("→")[1] : t).replace(/[[\]]/g, "").trim();
const hl = (t) => esc(t).replace(/\[(.+?)\]/g, '<b class="sfx">$1</b>');

function unitItems(u) {
  const out = [];
  u.parts.forEach((p, pi) =>
    p.ex.forEach((e, ei) =>
      out.push({
        id: `k${u.id}${pi}${ei}`,
        d: "cours",
        tr: [plainTr(e[0])],
        fr: e[1],
        n: e[2] || "",
        u: u.id,
      }),
    ),
  );
  return out;
}

// Les phrases des cours déjà lus entrent dans les révisions
function courseItems() {
  return COURSES.filter((u) => S.cs[u.id]?.read).flatMap(unitItems);
}

function courseLesson(uid) {
  const u = COURSES.find((x) => x.id === uid);
  if (!u) return [];
  const its = shuf(unitItems(u)).slice(0, 12);
  const q = its.map((i, k) => {
    const long = words(i).length >= 3;
    const kinds =
      k < 4
        ? ["listen", "meaning"]
        : ["listen", "meaning", "recall", "dict", ...(long ? ["build", "build"] : [])];
    return { t: pick(kinds), i };
  });
  if (uid === "abc") q.splice(3, 0, { t: "pair" }, { t: "pair" });
  if (["simdi", "gecmis", "gelecek"].includes(uid)) {
    const tn = uid === "simdi" ? ["pres", "presn"] : uid === "gecmis" ? ["past", "pastn"] : ["fut"];
    q.push(conjEx(tn, "conjb"), conjEx(tn, "conj"));
  }
  return q;
}

function afterLesson(L, acc) {
  if (L.mode !== "course" || !L.deck) return;
  const c = (S.cs[L.deck] = { ...(S.cs[L.deck] || {}), read: 1 });
  c.best = Math.max(c.best || 0, acc);
  if (acc >= 60 && !c.done) {
    c.done = dkey();
    logEv("cours", `Cours terminé : ${COURSES.find((u) => u.id === L.deck)?.t}`);
  }
}

V.cours = () => {
  const done = COURSES.filter((u) => S.cs[u.id]?.done).length,
    next = COURSES.find((u) => !S.cs[u.id]?.done);
  return `<h2 class="sec" style="margin-top:10px">Cours</h2>
  <p class="lead">${COURSES.length} leçons courtes pour passer de zéro à tes premières vraies conversations. Lis, écoute chaque exemple, puis entraîne-toi.</p>
  <div class="card cprog"><div><b>${done} / ${COURSES.length}</b><span>leçons terminées</span></div><div class="bar"><i style="width:${pct(done, COURSES.length)}%"></i></div>
  ${next ? `<button class="btn" data-unit2="${next.id}">${done ? "Continuer" : "Commencer"} : ${esc(next.t)}</button>` : `<p>Tu as tout fini. Bravo !</p>`}</div>
  <div class="units">${COURSES.map((u, k) => {
    const st = S.cs[u.id] || {};
    return `<button class="unit2 ${st.done ? "ok" : ""}" data-unit2="${u.id}" style="--c:${u.c}"><span class="un">${st.done ? I.chk : k + 1}</span><div><b>${esc(u.t)}</b><span><em class="lvl">${u.lv}</em>${u.parts.length} parties${st.best ? `, meilleur score ${st.best} %` : ""}</span></div><i class="chev">${I.chev}</i></button>`;
  }).join("")}</div>
  <h2 class="sec">Outils</h2>
  <button class="game wide" data-tab="verbs" style="--c:#e5487a;width:100%"><i>${I.verb}</i><b>Atelier des verbes</b><span>20 verbes, 5 temps, chaque forme découpée en radical, temps et personne.</span></button>`;
};
{
  const verbs = V.verbs;
  V.verbs = () => `<button class="back" data-tab="cours">${I.chevl} Cours</button>` + verbs();
}

/* ---------- lecteur de cours ---------- */
const CV = { u: null, i: 0, x: 0 };
document.body.insertAdjacentHTML(
  "beforeend",
  `<div id="cv" hidden role="dialog" aria-modal="true"><div id="cvh"><button id="cvx" aria-label="Fermer">${I.x}</button><div id="cvd"></div></div><section id="cvb"></section><footer id="cvf"><button class="ghost" id="cvp">Précédent</button><button class="btn" id="cvn">Suivant</button></footer></div>`,
);
const cvPages = () => CV.u.parts.length + 2;
function openUnit(id) {
  CV.u = COURSES.find((u) => u.id === id);
  if (!CV.u) return;
  CV.i = 0;
  $("#cv").hidden = false;
  $("#cv").style.setProperty("--c", CV.u.c);
  document.body.style.overflow = "hidden";
  cvDraw(0);
}
function cvClose() {
  $("#cv").hidden = true;
  document.body.style.overflow = "";
  try {
    speechSynthesis.cancel();
  } catch {}
  render();
}
function cvPage(i) {
  const u = CV.u;
  if (i === 0)
    return `<span class="lvl big2">${u.lv}</span><h1 class="cvt">${esc(u.t)}</h1><p class="cvi">${esc(u.intro)}</p>
    <ol class="cvl">${u.parts.map((p) => `<li>${esc(p.h)}</li>`).join("")}</ol><div class="cvtom">${lale("happy", 70, "sway")}<p>Touche chaque exemple pour l'entendre.</p></div>`;
  if (i <= u.parts.length) {
    const p = u.parts[i - 1];
    return `<span class="k" style="--kc:${u.c}">Partie ${i} sur ${u.parts.length}</span><h2 class="cvt">${esc(p.h)}</h2><p class="cvi">${esc(p.p)}</p>
    <div class="exs">${p.ex.map((e) => `<button class="exr" data-sayt="${esc(plainTr(e[0]))}"><span class="spk sm">${I.spk}</span><div><b lang="tr">${hl(e[0])}</b><span>${esc(e[1])}</span>${e[2] ? `<small>${esc(e[2])}</small>` : ""}</div></button>`).join("")}</div>`;
  }
  const n = unitItems(u).length;
  return `<div class="empty" style="padding-top:30px">${lale("happy", 100, "dance")}<h2 class="cvt">Prêt à t'entraîner ?</h2><p>${Math.min(12, n)} exercices sur les ${n} phrases de ce cours : écoute, traduction, phrases à reconstruire. Elles reviendront ensuite dans tes révisions.</p><button class="btn" id="cvgo" style="width:100%">Commencer les exercices</button></div>`;
}
function cvDraw(dir) {
  const b = $("#cvb"),
    last = CV.i === cvPages() - 1;
  b.innerHTML = `<div class="cvpage">${cvPage(CV.i)}</div>`;
  b.scrollTop = 0;
  $("#cvd").innerHTML = Array.from(
    { length: cvPages() },
    (_, k) => `<i class="${k === CV.i ? "on" : k < CV.i ? "past" : ""}"></i>`,
  ).join("");
  $("#cvp").style.visibility = CV.i ? "visible" : "hidden";
  $("#cvn").hidden = last;
  if (dir)
    springAnim(
      $(".cvpage"),
      (x) => ({ transform: `translateX(${(1 - x) * dir * 60}px)`, opacity: Math.min(1, 0.3 + x) }),
      { response: 0.42 },
    );
  if (last && !S.cs[CV.u.id]?.read) {
    S.cs[CV.u.id] = { ...(S.cs[CV.u.id] || {}), read: 1 };
    save();
  }
}
function cvGo(d) {
  const n = CV.i + d;
  if (n < 0 || n >= cvPages())
    return springAnim(
      $(".cvpage"),
      (x) => ({ transform: `translateX(${Math.sin(x * Math.PI) * -d * 18}px)` }),
      { response: 0.3 },
    );
  CV.i = n;
  tone("tap");
  cvDraw(d);
}
// Glisser d'une page à l'autre, avec l'élan du doigt
{
  const b = $("#cvb"),
    tr = tracker();
  let sx = 0,
    sy = 0,
    on = 0,
    horiz = null;
  b.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button,input")) return;
    on = 1;
    horiz = null;
    sx = e.clientX;
    sy = e.clientY;
    tr.reset();
    tr.add(e.clientX, 0, e.timeStamp);
  });
  b.addEventListener("pointermove", (e) => {
    if (!on) return;
    const dx = e.clientX - sx,
      dy = e.clientY - sy;
    if (horiz === null && Math.hypot(dx, dy) > 10) horiz = Math.abs(dx) > Math.abs(dy);
    if (!horiz) return;
    tr.add(e.clientX, 0, e.timeStamp);
    const edge = (dx > 0 && CV.i === 0) || (dx < 0 && CV.i === cvPages() - 1);
    $(".cvpage").style.transform = `translateX(${edge ? rubber(dx, 300) : dx}px)`;
  });
  const end = () => {
    if (!on) return;
    on = 0;
    const pg = $(".cvpage");
    if (!horiz || !pg) return;
    const cur = new DOMMatrix(getComputedStyle(pg).transform).m41,
      v = tr.v()[0],
      p = cur + project(v, 0.99),
      w = b.offsetWidth;
    if (Math.abs(p) > w * 0.3 && !((p > 0 && CV.i === 0) || (p < 0 && CV.i === cvPages() - 1))) {
      pg.style.transform = "";
      return cvGo(p < 0 ? 1 : -1);
    }
    spring(cur, 0, v, { response: 0.35, damping: 0.85 }, (x) => (pg.style.transform = `translateX(${x}px)`));
  };
  b.addEventListener("pointerup", end);
  b.addEventListener("pointercancel", end);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.unit2) openUnit(b.dataset.unit2);
  else if (b.id === "cvx") cvClose();
  else if (b.id === "cvn") cvGo(1);
  else if (b.id === "cvp") cvGo(-1);
  else if (b.id === "cvgo") {
    const id = CV.u.id;
    $("#cv").hidden = true;
    startLesson("course", id);
  }
});
document.addEventListener("keydown", (e) => {
  if ($("#cv").hidden) return;
  if (e.key === "ArrowRight") cvGo(1);
  else if (e.key === "ArrowLeft") cvGo(-1);
  else if (e.key === "Escape") cvClose();
});
