// Sa vraie voix : Işınsu enregistre des phrases, Rayan envoie sa prononciation pour qu'elle la note

const URLS = {};
let VOICE = {};
const vkey = (s) => strip(norm(String(s || "")));
const voiceOk = () =>
  BK.kind === "supa" && !!navigator.mediaDevices?.getUserMedia && "MediaRecorder" in window;

async function signVoices() {
  const need = (SH.voices || []).filter((v) => v.path && !URLS[v.path]).map((v) => v.path);
  if (need.length) {
    const { data } = await BK.sb.storage.from("voices").createSignedUrls(need, 6 * 3600);
    (data || []).forEach((d) => d.signedUrl && (URLS[d.path] = d.signedUrl));
  }
  VOICE = {};
  (SH.voices || [])
    .filter((v) => v.kind === "voice" && URLS[v.path])
    .sort((a, b) => a.t - b.t)
    .forEach((v) => (VOICE[v.key] = { ...v, url: URLS[v.path] }));
}

let herAudio = null;
// Appelée par say() : si elle a enregistré la phrase, on joue sa voix
function herVoice(t, btn, slow) {
  if (S.hv === 0) return false;
  const v = VOICE[vkey(t)];
  if (!v) return false;
  try {
    speechSynthesis.cancel();
    herAudio?.pause();
    herAudio = new Audio(v.url);
    herAudio.playbackRate = slow ? 0.75 : 1;
    btn?.classList.add("on");
    herAudio.onended = herAudio.onerror = () => btn?.classList.remove("on");
    herAudio.play().catch(() => btn?.classList.remove("on"));
    return true;
  } catch {
    return false;
  }
}
const herChip = () => {
  const i = L?.cur?.e?.i;
  return i && VOICE[vkey(i.tr[0])] && S.hv !== 0
    ? `<span class="who" style="--c:#ff4f87"><i>I</i>Voix d'Işınsu</span>`
    : "";
};

/* ---------- enregistreur ---------- */
const REC = { mr: null, chunks: [], t0: 0, raf: 0, blob: null, el: null, stream: null, ctx: null };
const recMime = () =>
  ["audio/webm;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg"].find((m) =>
    MediaRecorder.isTypeSupported?.(m),
  ) || "";
function recSlot(tr, kind, label) {
  if (!voiceOk()) return "";
  return `<div class="rec" data-rtr="${esc(tr)}" data-rkind="${kind}"><button class="recb" data-recb="1" aria-label="${kind === "check" ? "Enregistrer ma prononciation" : "Kaydet"}"><i class="lvl"></i>${I.mic}</button><div class="recs"><b>${label || (kind === "check" ? "Envoie ta prononciation à Işınsu" : "Kaydet")}</b><span class="rect">${kind === "check" ? "Touche pour enregistrer, touche encore pour arrêter" : "Kaydetmek için dokun"}</span></div></div>`;
}
async function recToggle(btn) {
  const box = btn.closest(".rec");
  if (REC.mr && REC.mr.state === "recording") return REC.mr.stop();
  try {
    REC.stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true },
    });
  } catch {
    return toast(
      tx("Micro refusé. Autorise-le dans les réglages du navigateur.", "Mikrofona izin verilmedi."),
    );
  }
  const mime = recMime();
  REC.mr = new MediaRecorder(REC.stream, mime ? { mimeType: mime } : undefined);
  REC.chunks = [];
  REC.el = box;
  REC.t0 = performance.now();
  REC.mr.ondataavailable = (e) => e.data.size && REC.chunks.push(e.data);
  REC.mr.onstop = () => recDone(box);
  REC.mr.start();
  box.classList.add("on");
  tone("tap");
  // niveau du micro en direct sur l'anneau
  try {
    REC.ctx = new AudioContext();
    const an = REC.ctx.createAnalyser(),
      buf = new Uint8Array(256);
    an.fftSize = 512;
    REC.ctx.createMediaStreamSource(REC.stream).connect(an);
    const lvl = $(".lvl", box),
      txt = $(".rect", box);
    (function tick() {
      if (!REC.mr || REC.mr.state !== "recording") return;
      an.getByteTimeDomainData(buf);
      let m = 0;
      for (const v of buf) m = Math.max(m, Math.abs(v - 128));
      lvl.style.transform = `scale(${1 + Math.min(0.7, m / 60)})`;
      const s = (performance.now() - REC.t0) / 1000;
      txt.textContent = `0:${String(Math.floor(s)).padStart(2, "0")} ${tx("Touche pour arrêter", "Durdurmak için dokun")}`;
      if (s > 12) return REC.mr.stop();
      REC.raf = requestAnimationFrame(tick);
    })();
  } catch {}
}
function recDone(box) {
  cancelAnimationFrame(REC.raf);
  REC.stream?.getTracks().forEach((t) => t.stop());
  REC.ctx?.close().catch(() => {});
  box.classList.remove("on");
  REC.blob = new Blob(REC.chunks, { type: REC.mr.mimeType || "audio/webm" });
  REC.dur = Math.round((performance.now() - REC.t0) / 100) / 10;
  REC.mr = null;
  if (REC.dur < 0.6) return toast(tx("Trop court, réessaie.", "Çok kısa, tekrar dene."));
  $(".recs", box).innerHTML =
    `<div class="recact"><button class="ghost" data-recplay="1">${I.spk} ${tx("Écouter", "Dinle")}</button><button class="btn tq" data-recsend="1">${tx("Envoyer", "Gönder")}</button><button class="x" data-recredo="1">${tx("Refaire", "Tekrar")}</button></div>`;
}
async function recSend(box, btn) {
  if (!REC.blob) return;
  btn.disabled = true;
  btn.textContent = "...";
  const ext = REC.blob.type.includes("mp4") ? "m4a" : REC.blob.type.includes("ogg") ? "ogg" : "webm",
    path = `${BK.space}/${crypto.randomUUID()}.${ext}`,
    tr = box.dataset.rtr,
    kind = box.dataset.rkind;
  const up = await BK.sb.storage.from("voices").upload(path, REC.blob, { contentType: REC.blob.type });
  if (up.error) {
    btn.disabled = false;
    return toast(tx("Envoi impossible : ", "Gönderilemedi: ") + up.error.message);
  }
  if (await dbAdd("voices", { kind, key: vkey(tr), tr, path, dur: REC.dur, rating: 0, comment: "" })) {
    REC.blob = null;
    toast(
      kind === "check" ? "Envoyé. Işınsu va te noter." : "Kaydedildi. Rayan artık senin sesini duyacak.",
      "star",
    );
    confetti(40);
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const box = b.closest(".rec");
  if (b.dataset.recb) recToggle(b);
  else if (b.dataset.recplay && REC.blob) new Audio(URL.createObjectURL(REC.blob)).play();
  else if (b.dataset.recsend) recSend(box, b);
  else if (b.dataset.recredo) {
    REC.blob = null;
    box.outerHTML = recSlot(box.dataset.rtr, box.dataset.rkind);
  } else if (b.dataset.vplay) {
    const a = new Audio(URLS[b.dataset.vplay]);
    b.classList.add("on");
    a.onended = () => b.classList.remove("on");
    a.play().catch(() => b.classList.remove("on"));
  } else if (b.dataset.vdel) dbDel("voices", b.dataset.vdel);
  else if (b.dataset.star) {
    const id = b.dataset.vid;
    $$(`[data-vid="${id}"][data-star]`).forEach((x) =>
      x.classList.toggle("on", +x.dataset.star <= +b.dataset.star),
    );
    b.closest(".chk").dataset.rate = b.dataset.star;
  } else if (b.dataset.rate) rateCheck(b.dataset.rate, b);
  else if (b.id === "hvtog") {
    S.hv = S.hv === 0 ? 1 : 0;
    save();
    render();
  }
});
async function rateCheck(id, btn) {
  const box = btn.closest(".chk"),
    r = +box.dataset.rate || 0;
  if (!r) return toast("Önce yıldız seç.");
  try {
    await BK.update("voices", id, {
      rating: r,
      comment: $("textarea", box).value.trim().slice(0, 300),
      rated_at: Date.now(),
    });
    tone("win");
    toast("Gönderildi.", "star");
  } catch {
    toast("Gönderilemedi.");
  }
}

/* ---------- espace d'Işınsu : enregistrer ---------- */
P.ses = () => {
  const st = SH.stats || {},
    mineV = (SH.voices || []).filter((v) => v.kind === "voice"),
    has = (t) => mineV.find((v) => v.key === vkey(t)),
    checks = (SH.voices || []).filter((v) => v.kind === "check" && !v.rating).sort((a, b) => a.t - b.t),
    pool = [
      ...new Set([
        ...(st.weak || []),
        ...(st.recent || []),
        ...(SH.words || []).filter(mine).map((w) => w.tr),
        ...COURSES.flatMap((u) => u.parts[0].ex.slice(0, 2).map((e) => plainTr(e[0]))),
      ]),
    ].slice(0, 30);
  if (!voiceOk())
    return `<h2 class="sec" style="margin-top:10px">Sesler</h2><div class="card form"><p>Ses kaydı için uygulamayı Supabase sürümünde, https üzerinden aç.</p></div>`;
  return `<h2 class="sec" style="margin-top:10px">Senin sesin</h2><p class="lead">Kaydettiğin cümleler Rayan'ın derslerinde yapay ses yerine senin sesinle çalar. Doğal konuş, normal hızda.</p>
  ${checks.length ? `<h2 class="sec">Rayan'ın telaffuzu (${checks.length})</h2>` + checks.map((v) => `<div class="card chk" data-rate="0"><div class="chkh"><button class="spk" data-vplay="${esc(v.path)}" aria-label="Dinle">${I.spk}</button><div><b lang="tr">${esc(v.tr)}</b><span>${ago(v.t)}</span></div></div><div class="stars">${[1, 2, 3].map((k) => `<button data-star="${k}" data-vid="${esc(v.id)}" aria-label="${k} yıldız">★</button>`).join("")}</div><textarea placeholder="Bir ipucu ver: hangi ses yanlış?"></textarea><button class="btn tq" data-rate="${esc(v.id)}">Puanla</button></div>`).join("") : ""}
  <h2 class="sec">Kaydedilecek cümleler</h2><div class="card" style="padding:4px 16px">${pool
    .map((t) => {
      const v = has(t);
      return `<div class="vrow"><div><b lang="tr">${esc(t)}</b>${v ? `<span class="tag d">kaydedildi</span>` : ""}</div><div class="vact">${v ? `<button class="spk sm" data-vplay="${esc(v.path)}" aria-label="Dinle">${I.spk}</button>${mine(v) ? `<button class="x" data-vdel="${esc(v.id)}">Sil</button>` : ""}` : ""}</div>${v ? "" : recSlot(t, "voice", "Kaydet")}</div>`;
    })
    .join("")}</div>`;
};
