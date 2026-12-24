// Pages d'accueil de Rayan et d'Işınsu

const TOMBI = [
  "Miyav. 5 minutes de turc et je te laisse tranquille.",
  "Je suis un chat d'Istanbul. Je parle turc depuis ma naissance, moi.",
  "Astuce : le ı, c'est un i qui fait la tête.",
  "Un çay, une leçon. C'est la règle.",
  'Si tu dis "Elinize sağlık" à sa mère, elle t\'adopte.',
  "Kolay gelsin ! Ça veut dire bon courage. Je te le dis.",
  'Les Turcs disent "Afiyet olsun" avant ET après le repas. Moi aussi.',
  'Napıyosun ? C\'est "ne yapıyorsun" quand on a la flemme.',
  "Hier tu as appris. Aujourd'hui tu révises. Demain tu impressionnes.",
];
const dayPick = (l, salt = 0) => l[(dnum() + salt) % l.length];
const niceDate = () => {
  const d = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
  return d[0].toUpperCase() + d.slice(1);
};

function pathHtml() {
  const ds = DECKS.filter(([d]) => deckItems(d).length),
    cur = ds.findIndex(([d]) => deckItems(d).some((i) => !S.p[i.id])),
    xs = [0, 58, 82, 58, 0, -58, -82, -58];
  return `<div class="path">${ds
    .map(([d, n], k) => {
      const l = deckItems(d),
        m = mastered(l),
        sn = l.filter((i) => S.p[i.id]).length,
        R = 45,
        C = 2 * Math.PI * R;
      return `<div class="unit" style="--x:${xs[k % 8]}px"><button class="node ${k === cur ? "cur" : ""}" data-unit="${d}" style="--c:${COL[d]}" aria-label="${n}"><svg class="r" viewBox="0 0 102 102"><circle class="rb" cx="51" cy="51" r="${R}"/><circle class="rf" cx="51" cy="51" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - sn / l.length)}"/></svg><strong>${k + 1}</strong>${m === l.length ? `<span class="crown">${I.star}</span>` : ""}</button><b>${n}</b><span>${m}/${l.length} maîtrisées</span></div>`;
    })
    .join("")}</div>`;
}
function questsHtml() {
  const Q = qday();
  return `<div class="card quests">${QUESTS.map(([k, n, goal, ic]) => {
    const v = Math.min(goal, Q[k] || 0),
      cl = Q.cl.includes(k);
    return `<div class="qu"><span class="qi">${ic}</span><div><b>${n}</b><div class="bar"><i style="width:${pct(v, goal)}%;${cl ? "background:var(--ok)" : ""}"></i></div></div>${cl ? `<span class="gb" style="color:var(--ok)">${I.chk}</span>` : v >= goal ? `<button class="claim" data-claim="${k}">+20</button>` : `<span class="gb">${v}/${goal}</span>`}</div>`;
  }).join("")}</div>`;
}
function proverbHtml() {
  const [tr, lit, sense] = dayPick(ATASOZU);
  return `<button class="card prov" data-flip="1"><div class="pf"><small>Expression du jour</small><b lang="tr">${esc(tr)}</b><span>Mot à mot : "${esc(lit)}"</span><em>Touche pour le vrai sens</em></div><div class="pb"><small>Ce que ça veut dire</small><b>${esc(sense)}</b><span class="spk sm" data-sayt="${esc(tr)}">${I.spk}</span></div></button>`;
}
function gameNow(lang) {
  const g = gst();
  return g && g.st !== "over"
    ? `<button class="card gnow" data-gopen="1"><span class="gdot"></span><div><b>${GNAME[g.kind][lang]}${lang ? ", Rayan ile" : " avec Işınsu"}</b><span>${turnLine(g)}</span></div><em>${lang ? "Aç" : "Ouvrir"}</em></button>`
    : "";
}

V.home = () => {
  const g = S.goal,
    x = todayXP(),
    C = 2 * Math.PI * 46,
    pl = lessonPlan(),
    done = x >= g,
    n = streak(),
    all = items(),
    next = COURSES.find((u) => !S.cs[u.id]?.done),
    note = (SH.notes || []).filter(fromHer).sort((a, b) => b.t - a.t)[0],
    cs = coupleStreak();
  const wd = ["L", "M", "M", "J", "V", "S", "D"],
    w = [...Array(7)].map((_, k) => {
      const d = new Date();
      d.setDate(d.getDate() - 6 + k);
      const dk = dkey(d);
      return { l: wd[(d.getDay() + 6) % 7], on: !!S.days[dk], fz: !!S.fz[dk], t: k === 6 };
    });
  return `<div class="hello"><div><p>${niceDate()}</p><h1>${greet()}, Rayan</h1></div></div>
  ${remDue() ? `<button class="card remb" data-go="daily"><i>${I.bell}</i><div><b>C'est l'heure de ta leçon</b><span>${remLine()}</span></div><em>Go</em></button>` : ""}
  <section class="hero hx">
    <div class="hcopy"><small>${done ? "Objectif atteint" : S.st.lessons ? "Leçon du jour" : "Ta première leçon"}</small><h1>${done ? "Tebrikler ! Tu peux t'arrêter là, ou continuer." : pl.fresh.length ? `${pl.fresh.length} nouvelles phrases t'attendent` : `${pl.due.length || "Quelques"} phrases à revoir`}</h1>
    <p>${pl.due.length} à revoir, verbes, écoute. Environ 6 minutes.</p><button class="btn wh" data-go="daily">${done ? "Encore une leçon" : "Commencer"}</button></div>
    <div class="ring" aria-label="${x} XP sur ${g} aujourd'hui"><svg viewBox="0 0 108 108"><circle class="b" cx="54" cy="54" r="46"/><circle class="f" cx="54" cy="54" r="46" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - Math.min(1, x / g))}"/></svg><div><strong>${x}</strong><span>/ ${g} XP</span></div></div>
    <div class="tombi">${lale(done ? "happy" : "wow", 64, "sway")}<span class="bubble">${esc(dayPick(TOMBI, 3))}</span></div>
  </section>
  <div class="tiles3">
    <button class="t3 fire" id="streak3"><i>${I.fire}</i><b>${n}</b><span>jour${n > 1 ? "s" : ""} de série</span></button>
    <button class="t3 blue" data-tab="cards"><i>${I.cards}</i><b>${mastered(all)}</b><span>phrases maîtrisées</span></button>
    <button class="t3 pink" data-tab="isinsu"><i>${I.heart}</i><b>${cs}</b><span>série à deux</span></button>
  </div>
  <div class="week" aria-label="7 derniers jours">${w.map((d) => `<div><i class="${d.on ? "on" : d.fz ? "fz" : ""} ${d.t ? "t" : ""}">${d.on ? I.fire : d.fz ? I.snow : ""}</i>${d.l}</div>`).join("")}</div>
  ${gameNow(0)}
  ${next ? `<h2 class="sec">Ton cours</h2><button class="card cnext" data-unit2="${next.id}" style="--c:${next.c}"><span class="un">${COURSES.indexOf(next) + 1}</span><div><small>${next.lv}, ${S.cs[next.id]?.read ? "à t'entraîner" : "à lire"}</small><b>${esc(next.t)}</b><span>${esc(next.intro.slice(0, 90))}...</span></div><i class="chev">${I.chev}</i></button>` : ""}
  ${
    SH.ok
      ? `<h2 class="sec">Işınsu</h2><div class="card duo2">${note ? `<div class="love" style="margin:0 0 12px"><small>Son dernier message, ${fmtD(note.t)}</small><p lang="tr">${esc(note.text)}</p></div>` : ""}<div class="nudges">${["coucou", "kalp", "cay"].map((k) => `<button data-nudge="${k}"><span>${NUDGE[k].e}</span>${{ coucou: "Coucou", kalp: "Je t'aime", cay: "Un çay ?" }[k]}</button>`).join("")}</div></div>`
      : ""
  }
  <h2 class="sec">Pour rire un peu</h2>${proverbHtml()}
  <h2 class="sec">Quêtes du jour</h2>${questsHtml()}
  <h2 class="sec">Tes thèmes</h2>${pathHtml()}
  <h2 class="sec">Badges, niveau ${level()}</h2><div class="badges">${BADGES.map(([k, nm]) => `<div class="bd ${S.bdg[k] ? "on" : ""}"><i>${S.bdg[k] ? I.star : I.lock}</i><span>${nm}</span></div>`).join("")}</div>`;
};

// Accueil d'Işınsu
P.rayan = () => {
  const st = SH.stats,
    note = (SH.notes || []).filter(fromHer).sort((a, b) => b.t - a.t)[0],
    mineN = (SH.notes || []).filter(mine).sort((a, b) => b.t - a.t),
    openQ = (SH.asks || []).filter((a) => !a.a).length,
    checks = (SH.voices || []).filter((v) => v.kind === "check" && !v.rating).length,
    cs = coupleStreak();
  const d = new Date().toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" });
  return `${SH.preview ? `<div class="banner">Aperçu de l'espace d'Işınsu. Ce que tu ajoutes ici sera signé par toi.<button data-prev="0">Quitter</button></div>` : ""}
  <div class="hello"><div><p>${d[0].toUpperCase() + d.slice(1)}</p><h1>${greet()}, Işınsu</h1></div></div>
  <section class="hero hx her"><div class="hcopy"><small>Rayan'ın Türkçesi</small><h1>${st ? (st.day === dkey() && st.today ? "Bugün çalıştı" : "Bugün henüz çalışmadı") : "Henüz ilerleme yok"}</h1>
  <p>${st ? `${st.streak} gün seri, seviye ${st.level}, ${st.mastered} cümle öğrendi.` : "Rayan ilk dersini yapınca burada görünecek."}</p>
  ${st && !(st.day === dkey() && st.today) ? `<button class="btn wh" data-nudge="haydi">Ona "Hadi çalış!" gönder</button>` : `<button class="btn wh" data-nudge="kalp">Ona sevgi gönder</button>`}</div>
  <div class="tombi">${lale("happy", 64, "sway")}<span class="bubble">${st?.streak > 2 ? `${st.streak} gün! Gurur duy.` : "Miyav! Rayan'a yardım edelim."}</span></div></section>
  <div class="tiles3">
    <button class="t3 blue" data-tab="sorular"><i>${I.chat}</i><b>${openQ}</b><span>soru bekliyor</span></button>
    <button class="t3 fire" data-tab="ses"><i>${I.mic}</i><b>${checks}</b><span>telaffuz kontrolü</span></button>
    <button class="t3 pink" data-tab="oyun"><i>${I.heart}</i><b>${cs}</b><span>ortak seri</span></button>
  </div>
  ${gameNow(1)}
  ${note ? `<div class="love"><small>Rayan'dan not, ${fmtD(note.t)}</small><p>${esc(note.text)}</p></div>` : ""}
  <div class="card duo2" style="margin-top:14px"><div class="nudges">${["coucou", "kalp", "cay"].map((k) => `<button data-nudge="${k}"><span>${NUDGE[k].e}</span>${{ coucou: "Selam", kalp: "Seni seviyorum", cay: "Çay?" }[k]}</button>`).join("")}</div></div>
  ${st?.weak?.length ? `<h2 class="sec">Zorlandığı cümleler</h2><p class="lead">Bunları "Sesler" sekmesinden kendi sesinle kaydedebilirsin.</p><div class="chips">${st.weak.map((w) => `<span lang="tr">${esc(w)}</span>`).join("")}</div>` : ""}
  ${st?.recent?.length ? `<h2 class="sec">Son öğrendikleri</h2><div class="chips">${st.recent.map((w) => `<span lang="tr">${esc(w)}</span>`).join("")}</div>` : ""}
  <h2 class="sec">Ona bir not bırak</h2><div class="card form"><textarea id="note" placeholder="Rayan'ın ana sayfasında görünecek. Türkçe yaz!"></textarea><button class="btn" id="notesend" style="background:#ff4f87;box-shadow:0 4px 0 #c42d63">Notu gönder</button>
  ${mineN
    .slice(0, 3)
    .map(
      (n) =>
        `<div class="ask"><div class="aa">${esc(n.text)}</div><small style="color:var(--soft)">${fmtD(n.t)}, <button class="x" data-del2="notes/${esc(n.id)}">Sil</button></small></div>`,
    )
    .join("")}</div>
  <h2 class="sec">Fransızca bir deyim</h2>${frProverb()}`;
};
const FR_IDIOMS = [
  ["Avoir le cafard", "Hamamböceğine sahip olmak", "Moralin bozuk olmak, canı sıkılmak."],
  ["Poser un lapin", "Bir tavşan koymak", "Buluşmaya gelmemek, ekmek."],
  ["Coûter les yeux de la tête", "Kafanın gözlerine mal olmak", "Çok pahalı olmak."],
  ["Avoir un coup de foudre", "Bir yıldırım darbesi yemek", "İlk görüşte aşık olmak."],
  ["Avoir la flemme", "Tembellik sahibi olmak", "Hiçbir şey yapmak istememek."],
  ["Tomber dans les pommes", "Elmaların içine düşmek", "Bayılmak."],
  ["Mettre son grain de sel", "Tuz tanesini koymak", "Sorulmadan fikir söylemek."],
];
function frProverb() {
  const [fr, lit, sense] = dayPick(FR_IDIOMS);
  return `<button class="card prov" data-flip="1"><div class="pf"><small>Rayan'ın dilinden</small><b>${esc(fr)}</b><span>Kelimesi kelimesine: "${esc(lit)}"</span><em>Gerçek anlamı için dokun</em></div><div class="pb"><small>Anlamı</small><b>${esc(sense)}</b></div></button>`;
}

// Onglet Işınsu de Rayan : on ajoute les mots pour elle, sa voix, la prononciation
{
  const base = V.isinsu;
  V.isinsu = () => {
    let h = base();
    if (!SH.ok) return h;
    const checks = (SH.voices || []).filter((v) => v.kind === "check" && mine(v)).sort((a, b) => b.t - a.t),
      herV = (SH.voices || []).filter((v) => v.kind === "voice").length;
    const extra = `<h2 class="sec">Laisse-lui un mot</h2><div class="card form"><textarea id="rnotet" placeholder="Il s'affiche sur son accueil. Essaie en turc !"></textarea><button class="btn" id="rnote" style="background:#ff4f87;box-shadow:0 4px 0 #c42d63">Envoyer</button></div>
    <h2 class="sec">Sa voix</h2><div class="card form"><div class="row" style="padding:0"><span>Utiliser la voix d'Işınsu<small>${herV} phrase${herV > 1 ? "s" : ""} enregistrée${herV > 1 ? "s" : ""}. Quand elle a enregistré une phrase, c'est sa voix que tu entends à la place de la voix de synthèse.</small></span><button class="ghost" id="hvtog">${S.hv === 0 ? "Activer" : "Désactiver"}</button></div></div>
    <h2 class="sec">Ta prononciation</h2><div class="card" style="padding:4px 16px">${
      checks.length
        ? checks
            .slice(0, 12)
            .map(
              (v) =>
                `<div class="it"><button class="spk sm" data-vplay="${esc(v.path)}" aria-label="Écouter">${I.spk}</button><div><b lang="tr">${esc(v.tr)}</b><span>${v.rating ? `${"★".repeat(v.rating)}${"☆".repeat(3 - v.rating)}${v.comment ? ", " + esc(v.comment) : ""}` : "Işınsu ne t'a pas encore noté"}</span></div></div>`,
            )
            .join("")
        : `<p style="padding:14px 0">Dans l'exercice "Répète", enregistre-toi : Işınsu écoute et te donne une note avec un conseil.</p>`
    }</div>`;
    return h.replace(`<h2 class="sec">Votre playlist</h2>`, extra + `<h2 class="sec">Votre playlist</h2>`);
  };
  const ek = P.ekle,
    mu = P.muzik;
  P.ekle = () => ek() + mu();
}

document.addEventListener("click", (e) => {
  const f = e.target.closest("[data-flip]");
  const sp = e.target.closest(".prov [data-sayt]");
  if (sp) return say(sp.dataset.sayt, 0, sp);
  if (f) {
    f.classList.toggle("on");
    tone("tap");
  }
  if (e.target.closest("#streak3")) $("#streak").click();
});
