const SUPABASE_URL = (window.SENINLE && window.SENINLE.supabaseUrl) || "";
const SUPABASE_KEY = (window.SENINLE && window.SENINLE.supabaseKey) || "";
{
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const I = {
    spk: '<svg class="ico" viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    fire: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2-5.5 1 1.5 2 2 2.5 2C11 7 11 5 12 3z"/></svg>',
    gem: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18"/></svg>',
    chk: '<svg class="ico" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    home: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z"/></svg>',
    cards:
      '<svg class="ico" viewBox="0 0 24 24"><rect x="4" y="6" width="13" height="15" rx="2"/><path d="M8 3h10a2 2 0 0 1 2 2v12"/></svg>',
    verb: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 7h7v10H4zM13 7h7v10h-7z"/><path d="M11 12h2"/></svg>',
    chat: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    ear: '<svg class="ico" viewBox="0 0 24 24"><path d="M7 10a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-5 1"/><path d="M10 10a2 2 0 0 1 4 0"/></svg>',
    i: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 9v11M9 20h6M9 9h3"/></svg>',
    bolt: '<svg class="ico" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  };

  const DECKS = [
    ["her", "Son turc", "Ses vraies phrases, son argot"],
    ["isn", "De Işınsu", "Ce qu'elle t'envoie dans l'app"],
    ["gun", "Quotidien", "La vie de tous les jours"],
    ["duy", "Sentiments", "Dire ce que tu ressens"],
    ["aile", "Famille", "Politesse avec sa famille"],
    ["mut", "Cuisine", "À table"],
    ["sey", "Voyage", "En Turquie"],
    ["muz", "Musique", "Parler musique"],
    ["gel", "Avenir", "Vos projets"],
    ["mine", "Mes cartes", "Tes mots à toi"],
  ];
  // [turc (variantes séparées par |), français, note, ns = à comprendre mais pas à dire]
  const RAW = {
    her: [
      ["Kolay gelsin.", "Bon courage (à quelqu'un qui travaille).", 'Sa phrase n°1. On répond "Sağ ol."'],
      ["İyiydi.", "C'était bien.", 'Sa réponse à "Nasıl uyudun?". iyi + -ydi = "était".'],
      [
        "Hiçbir şey yapmadım.",
        "Je n'ai rien fait.",
        'yap + ma (négation) + dı (passé) + m (je). Elle l\'écrit "hicbir sey yapmadim".',
      ],
      [
        "Kıyamam.",
        "Oh mon pauvre, ça me fend le cœur.",
        "Sa réponse tendre quand tu dis que tu es fatigué. Avec le son ı.",
      ],
      ["Naber?", "Quoi de neuf ?", 'Contraction de "Ne haber?". On répond "İyidir, senden?"'],
      ["Nereden?|Nerden?", "D'où ?", 'À l\'oral elle dit "nerden".'],
      ["Günaydın.", "Bonjour (le matin).", 'Entre amis, à l\'écrit : "guno".'],
      ["Yani", "C'est-à-dire, genre, bref", 'Son mot de remplissage. "Yani... bilmiyorum."'],
      ["Şey", "Truc, euh...", 'Quand on cherche ses mots : "Şey... nasıl desem?"'],
      ["Valla", "Je te jure, franchement", 'De "vallahi". "Valla çok güzel!"'],
      ["Aynen", "Exactement, grave", 'Pour approuver : "Aynen öyle."'],
      ["Çok mutluyum.", "Je suis très heureuse.", "Ce qu'elle dit quand elle est contente."],
      [
        "Yürü git!",
        "Va-t'en ! Laisse-moi !",
        "Ce qu'elle dit quand elle est énervée. Si tu l'entends, excuse-toi.",
      ],
      ["Anaaa!|Ana!", "Oh là là ! Sérieux ?!", "Sa réaction de surprise. On allonge le a."],
      [
        "Bilmiyom.|Bilmiyorum.",
        "Je sais pas.",
        'Forme parlée de "bilmiyorum" : à l\'oral, -yorum devient souvent -yom.',
      ],
      [
        "amk",
        "Insulte vulgaire (abréviation)",
        "À comprendre dans les messages, pas à dire, surtout pas devant sa famille.",
        1,
      ],
      ["Nasılsın?", "Comment ça va ?", 'Tu le sais déjà. À ses parents : "Nasılsınız?"'],
      ["İyiyim.", "Je vais bien.", "Tu le sais déjà."],
      ["Merhaba.", "Bonjour, salut.", "Tu le sais déjà."],
    ],
    gun: [
      ["Ne yapıyorsun?|Napıyosun?", "Tu fais quoi ?", 'À l\'oral : "napıyosun".'],
      ["Evdeyim.", "Je suis à la maison.", "ev (maison) + de (à) + yim (je suis)."],
      ["İşe gidiyorum.", "Je vais au travail.", "git devient gid devant une voyelle."],
      ["Eve geldim.", "Je suis rentré.", "gel + di + m."],
      ["Yoruldum.", "Je suis fatigué.", 'Au passé en turc : "je me suis fatigué".'],
      ["Uykum var.", "J'ai sommeil.", 'Mot à mot : "mon sommeil existe".'],
      ["Acıktım.", "J'ai faim.", 'Lui aussi au passé : "j\'ai eu faim".'],
      ["Birazdan ararım.", "Je t'appelle dans un instant.", ""],
      ["Geç kaldım.", "Je suis en retard.", ""],
      ["Bugün çok çalıştım.", "J'ai beaucoup travaillé aujourd'hui.", ""],
      [
        "Anlamadım, tekrar eder misin?",
        "Je n'ai pas compris, tu peux répéter ?",
        "La phrase la plus utile pour toi en ce moment.",
      ],
      ["Yavaş konuşur musun?", "Tu peux parler lentement ?", ""],
      ["Ne demek?", "Ça veut dire quoi ?", '"X ne demek?" = "X, ça veut dire quoi ?"'],
      ["Tamam.", "D'accord.", ""],
      ["Görüşürüz.", "À plus.", ""],
      ["İyi geceler.", "Bonne nuit.", ""],
      ["Hadi!", "Allez ! On y va !", ""],
    ],
    duy: [
      ["Seni seviyorum.", "Je t'aime.", ""],
      ["Seni özledim.", "Tu me manques.", 'Mot à mot : "je t\'ai regrettée".'],
      ["Üzgünüm.", "Je suis triste. / Désolé.", ""],
      ["Kızgınım.", "Je suis énervé.", ""],
      ["Merak etme.", "Ne t'inquiète pas.", ""],
      ["Seninle gurur duyuyorum.", "Je suis fier de toi.", ""],
      ["Canım sıkıldı.", "Je m'ennuie, j'ai le cafard.", ""],
      ["Özür dilerim.", "Je m'excuse.", ""],
      ["Çok heyecanlıyım.", "Je suis très impatient.", ""],
      ["Seninle çok mutluyum.", "Je suis très heureux avec toi.", ""],
    ],
    aile: [
      ["Hoş geldiniz.", "Bienvenue.", 'Réponse obligatoire : "Hoş bulduk."'],
      ["Hoş bulduk.", '(réponse à "Hoş geldiniz")', 'Mot à mot : "nous l\'avons trouvé agréable".'],
      ["Memnun oldum.", "Enchanté.", ""],
      ["Nasılsınız?", "Comment allez-vous ?", "Le -sınız marque le respect : utilise-le avec ses parents."],
      ["Elinize sağlık.", "Merci, c'était délicieux.", "À dire à la personne qui a cuisiné. Effet garanti."],
      ["Afiyet olsun.", "Bon appétit.", ""],
      ["Çok güzel olmuş.", "C'est très réussi.", ""],
      ["Teşekkür ederim.", "Merci.", ""],
      ["Rica ederim.", "De rien.", ""],
      ["Sağ olun.", "Merci (poli).", 'Avec un proche : "Sağ ol."'],
      ["Teyze", "Tata (et toute dame plus âgée)", "On appelle aussi ainsi une voisine âgée, par respect."],
      ["Amca", "Tonton (et tout monsieur plus âgé)", ""],
    ],
    mut: [
      ["Çok lezzetli!", "C'est délicieux !", ""],
      ["Çay içer misin?", "Tu veux du thé ?", ""],
      ["Acıktın mı?", "Tu as faim ?", ""],
      ["Ne pişirelim?", "On cuisine quoi ?", ""],
      ["Doydum.", "Je n'ai plus faim.", "Pour refuser poliment de reprendre."],
      ["Biraz daha alır mısın?", "Tu en reprends un peu ?", ""],
      ["Kahvaltı yapalım.", "Prenons le petit-déjeuner.", ""],
      ["Akşam ne yiyelim?", "On mange quoi ce soir ?", "Demande-lui. Tu connais déjà sa réponse."],
    ],
    sey: [
      ["Tuvalet nerede?", "Où sont les toilettes ?", ""],
      ["Bu ne kadar?", "C'est combien ?", ""],
      ["Hesap lütfen.", "L'addition, s'il vous plaît.", ""],
      ["Bir bilet istiyorum.", "Je voudrais un billet.", ""],
      ["Sağa dön.", "Tourne à droite.", "sola = à gauche, düz = tout droit."],
      ["İstanbul'a gitmek istiyorum.|İstanbula gitmek istiyorum.", "Je veux aller à Istanbul.", ""],
      ["Deniz çok güzel.", "La mer est très belle.", ""],
    ],
    muz: [
      ["Bu şarkıyı çok seviyorum.", "J'adore cette chanson.", ""],
      ["Ne dinliyorsun?", "Tu écoutes quoi ?", ""],
      ["Sesi aç.", "Monte le son.", "Sesi kıs = baisse le son."],
      ["Bana bir şarkı söyle.", "Chante-moi une chanson.", ""],
    ],
    gel: [
      ["Türkçe öğreneceğim.", "Je vais apprendre le turc.", ""],
      ["Seneye Türkiye'ye gideceğiz.|Seneye Türkiyeye gideceğiz.", "L'an prochain, on ira en Turquie.", ""],
      ["Hayalim ne, biliyor musun?", "Tu sais quel est mon rêve ?", ""],
      ["Birlikte yapalım.", "Faisons-le ensemble.", ""],
      ["Gelecek hafta ne yapacağız?", "On fait quoi la semaine prochaine ?", ""],
    ],
  };
  const BASE = Object.entries(RAW).flatMap(([d, l]) =>
    l.map((x, i) => ({ id: d + i, d, tr: x[0].split("|"), fr: x[1], n: x[2], ns: !!x[3] })),
  );
  const DIAL = [
    [
      "Günaydın, nasıl uyudun?",
      "Bonjour, bien dormi ?",
      "İyiydi.",
      ["Afiyet olsun.", "Hoş bulduk.", "Görüşürüz."],
      1,
    ],
    [
      "Bugün ne yaptın?",
      "Tu as fait quoi aujourd'hui ?",
      "Hiçbir şey yapmadım.",
      ["Çok lezzetli!", "Rica ederim.", "Sağa dön."],
      1,
    ],
    [
      "Akşam ne yiyelim?",
      "On mange quoi ce soir ?",
      "Seni. 😏",
      ["Kolay gelsin.", "Memnun oldum.", "Hesap lütfen."],
      1,
    ],
    ["Çok yoruldum ya.", "Je suis crevé.", "Kıyamam.", ["Afiyet olsun.", "Aynen.", "Hoş geldiniz."], 1],
    ["Naber?", "Quoi de neuf ?", "İyidir, senden?", ["Hoş bulduk.", "Elinize sağlık.", "Hesap lütfen."]],
    ["Kolay gelsin!", "Bon courage !", "Sağ ol.", ["Afiyet olsun.", "Naber?", "Yürü git!"]],
    ["Hoş geldiniz!", "Bienvenue !", "Hoş bulduk.", ["Rica ederim.", "Kıyamam.", "Görüşürüz."]],
    ["Teşekkür ederim.", "Merci.", "Rica ederim.", ["Hoş bulduk.", "Bilmiyom.", "Anaaa!"]],
    ["Afiyet olsun.", "Bon appétit.", "Elinize sağlık.", ["Hoş geldiniz.", "Geç kaldım.", "Naber?"]],
    ["Seni özledim.", "Tu me manques.", "Ben de seni özledim.", ["Doydum.", "Sağa dön.", "Bu ne kadar?"]],
  ];
  const PAIRS = [
    [
      ["kır", "la campagne"],
      ["kir", "la saleté"],
    ],
    [
      ["kıl", "un poil"],
      ["kil", "l'argile"],
    ],
    [
      ["ılık", "tiède"],
      ["ilik", "la moelle"],
    ],
    [
      ["dış", "l'extérieur"],
      ["diş", "une dent"],
    ],
  ];
  const ITIP =
    'Le ı se dit langue reculée, lèvres détendues, sans sourire : un peu comme le "e" de "le", plus fermé. Le i est le "i" français.';

  const BACK = "aıou",
    VW = "aıoueiöü",
    VL = "çfhkpsşt";
  const lv = (w) => {
    for (let i = w.length - 1; i >= 0; i--) if (VW.includes(w[i])) return w[i];
    return "e";
  };
  const I4 = (v) => ({ a: "ı", ı: "ı", o: "u", u: "u", e: "i", i: "i", ö: "ü", ü: "ü" })[v],
    A2 = (v) => (BACK.includes(v) ? "a" : "e"),
    isV = (c) => VW.includes(c);
  const VERBS = [
    ["gel", "venir"],
    ["git", "aller"],
    ["yap", "faire"],
    ["ye", "manger"],
    ["iç", "boire"],
    ["sev", "aimer"],
    ["konuş", "parler"],
    ["uyu", "dormir"],
    ["oku", "lire"],
    ["bak", "regarder"],
    ["anla", "comprendre"],
    ["yorul", "se fatiguer"],
    ["özle", "(qqn) manquer"],
    ["çalış", "travailler"],
    ["dinle", "écouter"],
    ["bil", "savoir"],
    ["iste", "vouloir"],
    ["gör", "voir"],
    ["al", "prendre"],
    ["otur", "s'asseoir"],
  ];
  const inf = (s) => s + "m" + A2(lv(s)) + "k";
  const PRON = ["ben", "sen", "o", "biz", "siz", "onlar"],
    PFR = ["je", "tu", "il / elle", "nous", "vous", "ils / elles"];
  const TN = {
    pres: "Présent",
    presn: "Présent négatif",
    past: "Passé",
    pastn: "Passé négatif",
    fut: "Futur",
  };
  const RULE = {
    pres: "<b>Radical + -(ı/i/u/ü)yor + personne.</b> La voyelle suit la dernière voyelle du radical. Si le radical finit par a ou e, cette voyelle tombe : anla → anlıyor. Les terminaisons ne changent jamais : -um, -sun, rien, -uz, -sunuz, -lar.",
    presn:
      "<b>Radical + -m(ı/i/u/ü)yor + personne.</b> yapmıyorum, gelmiyorum. À l'oral : bilmiyom = bilmiyorum.",
    past: "<b>Radical + -dı/di/du/dü + -m, -n, rien, -k, -nız, -lar.</b> Après ç f h k p s ş t, le d devient t : yaptım, gittim, geldim.",
    pastn:
      "<b>Radical + -ma/-me + -dı/-di + personne.</b> yapmadım = je n'ai pas fait, gelmedim = je ne suis pas venu.",
    fut: "<b>Radical + -(y)acak/-(y)ecek + personne.</b> Devant une voyelle, le k devient ğ : yapacağım, geleceğiz. Après une voyelle on ajoute y : okuyacak.",
  };
  const IRR =
    "Deux irréguliers : git devient gid devant une voyelle (gidiyorum, gideceğim), ye devient yi (yiyorum, yiyeceğim).";
  function conj(s, t, p) {
    let st = s,
      ts,
      ps;
    if (t === "pres") {
      if (s === "ye") {
        st = "y";
        ts = "iyor";
      } else if (isV(s.at(-1))) {
        st = s.slice(0, -1);
        ts = I4(lv(st)) + "yor";
      } else {
        if (s === "git") st = "gid";
        ts = I4(lv(st)) + "yor";
      }
      ps = ["um", "sun", "", "uz", "sunuz", "lar"][p];
    } else if (t === "presn") {
      ts = "m" + I4(lv(s)) + "yor";
      ps = ["um", "sun", "", "uz", "sunuz", "lar"][p];
    } else if (t === "past" || t === "pastn") {
      ts =
        t === "past"
          ? (VL.includes(s.at(-1)) ? "t" : "d") + I4(lv(s))
          : "m" + A2(lv(s)) + "d" + I4(A2(lv(s)));
      const v = ts.at(-1);
      ps = ["m", "n", "", "k", "n" + v + "z", "l" + A2(v) + "r"][p];
    } else {
      if (s === "git") st = "gid";
      if (s === "ye") st = "yi";
      const a = A2(lv(st)),
        i = I4(a);
      ts = (isV(st.at(-1)) ? "y" : "") + a + "c" + a + "k";
      if (p === 0 || p === 3) ts = ts.slice(0, -1) + "ğ";
      ps = [i + "m", "s" + i + "n", "", i + "z", "s" + i + "n" + i + "z", "l" + a + "r"][p];
    }
    return [st, ts, ps];
  }
  const cj = (s, t, p) => conj(s, t, p).join("");
  const partsHtml = (a) =>
    `<span class="s">${a[0]}</span><em>+</em><span class="t">${a[1]}</span>${a[2] ? `<em>+</em><span class="p">${a[2]}</span>` : ""}`;

  const KEY = "seninle-v1",
    IV = [0, 1, 3, 7, 16, 35];
  const dkey = (d = new Date()) =>
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0");
  const dnum = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const DEF = {
    v: 2,
    t: 0,
    xp: 0,
    days: {},
    p: {},
    c: [],
    goal: 60,
    snd: 1,
    rate: 0.9,
    tenses: ["pres", "past", "pastn"],
    cult: {},
    st: { cj: [0, 0], ls: [0, 0], pr: [0, 0], lessons: 0, perfect: 0 },
    q: {},
    bdg: {},
    vs: "browser",
    cv: "airy",
    bv: "",
    recent: [],
    seenT: 0,
  };
  const fix = (d) => {
    const s = { ...JSON.parse(JSON.stringify(DEF)), ...d };
    s.st = { ...DEF.st, ...(d.st || {}) };
    s.q = s.q || {};
    s.bdg = s.bdg || {};
    return s;
  };
  let S = fix({});
  try {
    const l = localStorage.getItem(KEY);
    if (l) S = fix(JSON.parse(l));
  } catch {}
  let remote = null,
    rT;
  let lastStats = "";
  function pushStats() {
    if (!SH.ok || !SH.owner || SH.preview) return;
    const all = items(),
      weak = all
        .filter((i) => S.p[i.id] && !i.ns)
        .sort((a, b) => S.p[a.id][0] - S.p[b.id][0] || S.p[b.id][3] - S.p[a.id][3])
        .slice(0, 6)
        .map((i) => i.tr[0]);
    const o = {
        xp: S.xp,
        streak: streak(),
        level: level(),
        mastered: mastered(all),
        total: all.length,
        lessons: S.st.lessons,
        today: todayXP(),
        goal: S.goal,
        recent: (S.recent || []).slice(-8),
        weak,
        day: dkey(),
      },
      j = JSON.stringify(o);
    if (j === lastStats) return;
    lastStats = j;
    BK.setStats({ ...o, t: Date.now() }).catch(() => {});
  }
  let stT;
  function save() {
    clearTimeout(stT);
    stT = setTimeout(pushStats, 2500);
    S.t = Date.now();
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch {}
    scheduleSync();
  }

  const SH = {
    db: null,
    me: null,
    owner: true,
    words: [],
    songs: [],
    notes: [],
    asks: [],
    stats: null,
    ok: false,
    preview: false,
  };
  const shItems = () => [
    ...SH.words
      .filter((w) => w.tr)
      .map((w) => ({
        id: "w" + w.id,
        d: "isn",
        tr: [String(w.tr)],
        fr: String(w.fr || "") || "(sens à lui demander)",
        n: String(w.note || ""),
        kind: w.kind,
      })),
    ...SH.asks
      .filter((a) => a.type === "how" && a.a)
      .map((a) => ({
        id: "a" + a.id,
        d: "isn",
        tr: [String(a.a)],
        fr: String(a.q),
        n: String(a.note || ""),
      })),
  ];
  const items = () => [
    ...BASE,
    ...shItems(),
    ...S.c.map((c) => ({ id: c[0], d: "mine", tr: [c[1]], fr: c[2], n: c[3] || "", mine: 1 })),
  ];
  const T0 = () => dnum();
  const streak = () => {
    let n = 0,
      d = new Date();
    if (!S.days[dkey(d)]) d.setDate(d.getDate() - 1);
    while (S.days[dkey(d)]) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  };
  const todayXP = () => S.days[dkey()] || 0;
  const level = () => Math.floor(Math.sqrt(S.xp / 60)) + 1;
  const mastered = (l) => l.filter((i) => (S.p[i.id]?.[0] || 0) >= 3).length;
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const COL = {
    isn: "#ff4f87",
    her: "#e3343a",
    gun: "#0ea89a",
    duy: "#e5487a",
    aile: "#f08c1a",
    mut: "#7a5cf0",
    sey: "#2f8ae0",
    muz: "#c247c9",
    gel: "#1f9d55",
    mine: "#5f6777",
  };

  const QUESTS = [
    ["l", "Termine une leçon", 1, I_("trophy")],
    ["ls", "Réussis 10 écoutes", 10, I_("ear")],
    ["cb", "Fais un combo de 8", 8, I_("bolt")],
  ];
  function I_(n) {
    return n;
  }
  const qday = () => {
    if (S.q.d !== dkey()) S.q = { d: dkey(), l: 0, ls: 0, cb: 0, cl: [] };
    return S.q;
  };
  const BADGES = [
    ["first", "Première leçon", () => S.st.lessons >= 1],
    ["s3", "3 jours d'affilée", () => streak() >= 3],
    ["s7", "Une semaine", () => streak() >= 7],
    ["m10", "10 phrases maîtrisées", () => mastered(items()) >= 10],
    ["m40", "40 phrases maîtrisées", () => mastered(items()) >= 40],
    ["perf", "Leçon parfaite", () => S.st.perfect >= 1],
    ["cj50", "50 verbes réussis", () => S.st.cj[0] >= 50],
    ["ear", "100 écoutes réussies", () => S.st.ls[0] >= 100],
    ["herd", "Tout son turc vu", () => BASE.filter((i) => i.d === "her").every((i) => S.p[i.id])],
    ["lv5", "Niveau 5", () => level() >= 5],
  ];
  function checkBadges() {
    BADGES.forEach(([k, n, f]) => {
      if (!S.bdg[k] && f()) {
        S.bdg[k] = dkey();
        setTimeout(() => {
          toast("Badge débloqué : " + n, "star");
          tone("win");
        }, 400);
      }
    });
  }

  let voice = null,
    voiceKnown = false,
    trVoices = [],
    TTS = null;
  const vrank = (v) =>
    (/natural|neural|online|premium|enhanced|siri/i.test(v.name) ? 0 : /google/i.test(v.name) ? 1 : 2) +
    (v.localService ? 0 : 0.1);
  const pickVoice = () => {
    try {
      const v = speechSynthesis.getVoices();
      voiceKnown = v.length > 0;
      trVoices = v.filter((x) => /^tr/i.test(x.lang)).sort((a, b) => vrank(a) - vrank(b));
      voice = trVoices.find((x) => x.name === S.bv) || trVoices[0] || null;
    } catch {}
  };
  try {
    pickVoice();
    speechSynthesis.onvoiceschanged = pickVoice;
  } catch {}
  const clean = (t) => t.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, "").trim();
  // Les personnages : chacun a sa voix, sa hauteur et son débit.
  const CAST = [
    { n: "Ayşe", g: "f", p: 1.1, r: 1, c: "#ff4f87" },
    { n: "Mehmet", g: "m", p: 0.82, r: 0.95, c: "#2f8ae0" },
    { n: "Zeynep", g: "f", p: 1.22, r: 1.06, c: "#c247c9" },
    { n: "Can", g: "m", p: 0.92, r: 1.08, c: "#1f9d55" },
    { n: "Elif", g: "f", p: 1.02, r: 0.92, c: "#f08c1a" },
    { n: "Emre", g: "m", p: 0.74, r: 1, c: "#7a5cf0" },
    { n: "Nene", g: "f", p: 0.92, r: 0.8, c: "#8d6e63" },
  ];
  const FEM = /yelda|emel|filiz|seda|ayşe|ayse|zeynep|elif|female|kadın|f\b/i;
  const MAS = /ahmet|cem|tolga|kerem|mehmet|emre|male|erkek|m\b/i;
  let curCast = null,
    sayN = 0;
  const castVoice = (c) => {
    if (!trVoices.length) return null;
    const same = trVoices.filter((v) => (c.g === "f" ? FEM : MAS).test(v.name));
    const pool = same.length ? same : trVoices;
    return pool[CAST.indexOf(c) % pool.length];
  };
  const pickCast = () => (S.vmode === "one" ? null : CAST[(Math.random() * CAST.length) | 0]);
  const castChip = () =>
    curCast ? `<span class="who" style="--c:${curCast.c}"><i>${curCast.n[0]}</i>${curCast.n}</span>` : "";
  function sayBrowser(t, slow, btn, c) {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(t);
      u.lang = "tr-TR";
      const v = c ? castVoice(c) : voice;
      if (v) u.voice = v;
      const base = slow ? 0.62 : S.rate;
      u.rate = c ? Math.max(0.5, Math.min(1.4, base * c.r)) : base;
      u.pitch = c ? c.p : 1;
      if (btn) {
        u.onstart = () => btn.classList.add("on");
        u.onend = u.onerror = () => btn.classList.remove("on");
      }
      speechSynthesis.speak(u);
    } catch {}
  }
  async function say(t, slow, btn, c) {
    t = clean(String(t || ""));
    if (!t) return;
    ++sayN;
    const who = c === undefined ? (S.vmode === "one" ? null : curCast || pickCast()) : c;
    sayBrowser(t, slow, btn, who);
  }
  function castDemo(btn) {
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
    next();
  }
  let ac;
  function tone(k) {
    if (!S.snd) return;
    const seq = {
      ok: [
        [660, 0],
        [990, 0.08],
      ],
      bad: [
        [230, 0],
        [175, 0.11],
      ],
      win: [
        [523, 0],
        [659, 0.1],
        [784, 0.2],
        [1046, 0.3],
      ],
      tap: [[880, 0]],
    }[k === true ? "ok" : k === false ? "bad" : k];
    try {
      ac = ac || new AudioContext();
      const t = ac.currentTime;
      seq.forEach(([f, d]) => {
        const o = ac.createOscillator(),
          g = ac.createGain();
        o.type = k === false || k === "bad" ? "triangle" : "sine";
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + d);
        g.gain.exponentialRampToValueAtTime(k === "tap" ? 0.05 : 0.16, t + d + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d + (k === "tap" ? 0.06 : 0.22));
        o.connect(g).connect(ac.destination);
        o.start(t + d);
        o.stop(t + d + 0.25);
      });
    } catch {}
    try {
      navigator.vibrate?.(
        { ok: 12, true: 12, bad: [30, 40, 30], false: [30, 40, 30], win: [20, 30, 20, 30, 40], tap: 6 }[k],
      );
    } catch {}
  }

  // Ressorts précalculés pour les animations Web (même modèle que spring())
  function springFrames(build, { response = 0.4, damping = 1, from = 0, to = 1, v = 0 } = {}) {
    const k = (2 * Math.PI) / response,
      kk = k * k,
      c = (4 * Math.PI * damping) / response,
      dt = 1 / 60,
      out = [];
    let x = from,
      vel = v;
    for (let i = 0; i < 150; i++) {
      out.push(build(x));
      for (let j = 0; j < 4; j++) {
        vel += (-kk * (x - to) - c * vel) * (dt / 4);
        x += vel * (dt / 4);
      }
      if (Math.abs(x - to) < 0.0005 && Math.abs(vel) < 0.01) break;
    }
    out.push(build(to));
    return [out, (out.length * 1000) / 60];
  }
  function springAnim(el, build, opts = {}) {
    if (!el) return;
    if (calm) return el.animate([{ opacity: 0.6 }, { opacity: 1 }], { duration: 160 });
    const [f, d] = springFrames(build, opts);
    return el.animate(f, { duration: d, easing: "linear", fill: opts.fill || "none" });
  }
  function spring(from, to, v, { response = 0.4, damping = 1 } = {}, onUp, onDone) {
    if (calm) {
      onUp(to);
      onDone?.();
      return { stop() {}, x: to, v: 0 };
    }
    const k = ((2 * Math.PI) / response) ** 2,
      c = (4 * Math.PI * damping) / response,
      st = {
        x: from,
        v,
        id: 0,
        stop() {
          cancelAnimationFrame(st.id);
        },
      };
    let last = performance.now();
    const tick = (t) => {
      const dt = Math.min(0.032, Math.max(0, (t - last) / 1000));
      last = t;
      for (let i = 0; i < 4; i++) {
        st.v += ((-k * (st.x - to) - c * st.v) * dt) / 4;
        st.x += (st.v * dt) / 4;
      }
      onUp(st.x);
      if (Math.abs(st.v) < 2 && Math.abs(st.x - to) < 0.3) {
        st.x = to;
        onUp(to);
        onDone?.();
      } else st.id = requestAnimationFrame(tick);
    };
    st.id = requestAnimationFrame(tick);
    return st;
  }
  const project = (v, d = 0.998) => ((v / 1000) * d) / (1 - d);
  const rubber = (o, dim, c = 0.55) => (o * dim * c) / (dim + c * Math.abs(o));
  function tracker() {
    let h = [];
    return {
      add(x, y, t) {
        h.push([x, y, t]);
        h = h.filter((p) => t - p[2] < 90);
      },
      v() {
        if (h.length < 2) return [0, 0];
        const a = h[0],
          b = h.at(-1),
          dt = (b[2] - a[2]) / 1000 || 1;
        return [(b[0] - a[0]) / dt, (b[1] - a[1]) / dt];
      },
      reset() {
        h = [];
      },
    };
  }

  function lale(m = "happy", sz = 64, cls = "") {
    const eyes =
      m === "sad"
        ? '<path d="M33 52q5 3 10 0M57 52q5 3 10 0"/><path d="M66 57q1 4-1 6" stroke="#5bb6ff"/>'
        : m === "wow"
          ? '<circle cx="38" cy="51" r="6" fill="#2b1a0f" stroke="none"/><circle cx="62" cy="51" r="6" fill="#2b1a0f" stroke="none"/><circle cx="40" cy="49" r="2" fill="#fff" stroke="none"/><circle cx="64" cy="49" r="2" fill="#fff" stroke="none"/>'
          : '<path d="M32 53q6-7 12 0M56 53q6-7 12 0"/>';
    const mouth =
      m === "sad"
        ? '<path d="M44 71q6-4 12 0"/>'
        : m === "wow"
          ? '<ellipse cx="50" cy="71" rx="4" ry="5" fill="#2b1a0f" stroke="none"/>'
          : '<path d="M42 67q4 5 8 0q4 5 8 0"/>';
    return `<svg class="lale ${cls}" viewBox="0 0 100 120" width="${sz}" height="${sz * 1.2}" aria-hidden="true"><path d="M78 104c14-4 18-22 8-30" stroke="#e8892b" stroke-width="9" stroke-linecap="round" fill="none"/>
 <ellipse cx="50" cy="96" rx="30" ry="22" fill="#f4a340"/><ellipse cx="50" cy="100" rx="17" ry="14" fill="#ffe2c2"/><ellipse cx="36" cy="116" rx="9" ry="5" fill="#f4a340"/><ellipse cx="64" cy="116" rx="9" ry="5" fill="#f4a340"/>
 <path d="M18 40 22 8l24 18zM82 40 78 8 54 26z" fill="#f4a340"/><path d="M24 30l1-14 12 9zM76 30l-1-14-12 9z" fill="#ffb3a7"/>
 <circle cx="50" cy="56" r="32" fill="#f4a340"/><path d="M44 27q6-3 12 0M41 35q9-4 18 0M50 24v12" stroke="#d9762a" stroke-width="3.5" stroke-linecap="round" fill="none"/>
 <ellipse cx="50" cy="68" rx="14" ry="10" fill="#ffe2c2"/><path d="M46 62h8l-4 4z" fill="#ff8f8f"/><ellipse cx="28" cy="64" rx="5" ry="3" fill="#ff9e8a" opacity=".6"/><ellipse cx="72" cy="64" rx="5" ry="3" fill="#ff9e8a" opacity=".6"/>
 <g stroke="#2b1a0f" stroke-width="3" stroke-linecap="round" fill="none">${eyes}${mouth}</g><g stroke="#c9905a" stroke-width="1.6" stroke-linecap="round"><path d="M20 64h12M20 70l12-2M80 64H68M80 70l-12-2"/></g></svg>`;
  }

  const KC = {
    intro: "#f5a300",
    listen: "#0ea89a",
    meaning: "#2f8ae0",
    recall: "#e3343a",
    dict: "#7a5cf0",
    conj: "#e5487a",
    conjb: "#e5487a",
    build: "#f08c1a",
    reply: "#c247c9",
    pair: "#5f6777",
    shadow: "#1f9d55",
  };

  const trl = (s) => s.replace(/I/g, "ı").replace(/İ/g, "i").toLowerCase();
  const norm = (s) =>
    trl(clean(s))
      .replace(/[\''`]/g, "")
      .replace(/[.,!?...;:\"\""()\-]/g, " ")
      .replace(/(.)\1{2,}/g, "$1$1")
      .replace(/\s+/g, " ")
      .trim();
  const strip = (s) =>
    s.replace(/[çğıöşüâî]/g, (c) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i" })[c]);
  const lev = (a, b) => {
    const m = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      let p = m[0];
      m[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const t = m[j];
        m[j] = Math.min(m[j] + 1, m[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1));
        p = t;
      }
    }
    return m[b.length];
  };
  function grade(inp, alts) {
    const a = norm(inp);
    if (!a) return "bad";
    const A = alts.map(norm);
    if (A.includes(a)) return "ok";
    if (A.some((x) => strip(x) === strip(a))) return "acc";
    if (A.some((x) => x.length >= 6 && lev(strip(x), strip(a)) <= 1)) return "typo";
    return "bad";
  }

  const shuf = (a) => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pick = (a) => a[(Math.random() * a.length) | 0];
  const words = (i) =>
    clean(i.tr[0])
      .replace(/[.!?,...]/g, "")
      .split(/\s+/)
      .filter(Boolean);
  const conjEx = (tenses = S.tenses, t) => ({
    t: t || (Math.random() < 0.35 ? "conjb" : "conj"),
    v: pick(VERBS),
    tn: pick(tenses),
    p: (Math.random() * 6) | 0,
  });
  const noAudio = () => (S.na || 0) > Date.now();
  const AUD = { listen: "meaning", dict: "recall", shadow: "meaning", pair: null };
  function exFor(i) {
    const b = S.p[i.id]?.[0] || 0,
      canB = words(i).length >= 3;
    if (i.ns) return { t: "listen", i };
    const o =
      b <= 1
        ? ["listen", "meaning", "listen", ...(canB ? ["build", "build"] : [])]
        : b <= 3
          ? ["recall", "dict", "listen", "shadow", ...(canB ? ["build"] : [])]
          : ["recall", "dict", "shadow"];
    return { t: pick(o), i };
  }
  function lessonPlan(deck) {
    const T = T0(),
      pool = items().filter((i) => !deck || i.d === deck),
      seen = pool.filter((i) => S.p[i.id]);
    const due = seen
        .filter((i) => S.p[i.id][1] <= T)
        .sort((a, b) => S.p[a.id][0] - S.p[b.id][0])
        .slice(0, 8),
      fresh = pool.filter((i) => !S.p[i.id]).slice(0, deck ? 5 : 4);
    return { due, fresh, seen };
  }
  function buildLesson(mode, deck) {
    let q = [];
    if (mode === "verbs") q = Array.from({ length: 12 }, () => conjEx());
    else if (mode === "pairs") q = Array.from({ length: 10 }, () => ({ t: "pair" }));
    else if (mode === "listen") {
      const s = items().filter((i) => S.p[i.id]);
      q = shuf(s.length >= 4 ? s : BASE.slice(0, 20))
        .slice(0, 12)
        .map((i) => ({ t: Math.random() < 0.4 && !i.ns ? "dict" : "listen", i }));
    } else if (mode === "reply")
      q = shuf(DIAL)
        .slice(0, 8)
        .map((d) => ({ t: "reply", d }));
    else if (mode === "build") {
      const s = items().filter((i) => words(i).length >= 3 && !i.ns);
      q = shuf(s.filter((i) => S.p[i.id]).length >= 4 ? s.filter((i) => S.p[i.id]) : s)
        .slice(0, 10)
        .map((i) => ({ t: "build", i }));
    } else if (mode === "shadow") {
      const s = items().filter((i) => !i.ns);
      q = shuf(s.filter((i) => S.p[i.id]).length >= 4 ? s.filter((i) => S.p[i.id]) : s.slice(0, 30))
        .slice(0, 8)
        .map((i) => ({ t: "shadow", i }));
    } else {
      const { due, fresh, seen } = lessonPlan(deck);
      let rest = due.map(exFor);
      if (!deck)
        rest.push(
          conjEx(S.tenses, "conj"),
          conjEx(S.tenses, "conjb"),
          conjEx(),
          { t: "reply", d: pick(DIAL) },
          { t: "pair" },
        );
      if (rest.length + fresh.length * 2 < 8)
        shuf(seen.filter((i) => !due.includes(i)))
          .slice(0, 8 - rest.length - fresh.length * 2)
          .forEach((i) => rest.push(exFor(i)));
      rest = shuf(rest);
      fresh.forEach((i) => {
        q.push({ t: "intro", i });
        if (rest.length) q.push(rest.shift());
        q.push({ t: "listen", i });
      });
      q.push(...rest);
      fresh
        .filter((i) => !i.ns)
        .forEach((i) => q.push({ t: words(i).length >= 3 && Math.random() < 0.5 ? "build" : "recall", i }));
    }
    if (noAudio())
      q = q.map((e) => (e.t in AUD ? (AUD[e.t] && e.i ? { ...e, t: AUD[e.t] } : null) : e)).filter(Boolean);
    return q;
  }
  let L = null;
  function openLs() {
    $("#ls").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function startLesson(mode = "daily", deck) {
    closeSheet();
    if (mode === "swipe") return startSwipe(deck);
    if (mode === "match") return startMatch(deck);
    const q = buildLesson(mode, deck);
    if (!q.length) {
      toast("Rien à revoir ici pour l'instant.");
      return;
    }
    L = {
      q,
      i: 0,
      ok: 0,
      n: 0,
      xp: 0,
      combo: 0,
      best: 0,
      up: new Set(),
      miss: [],
      newc: 0,
      mode,
      lv: level(),
    };
    openLs();
    show();
  }
  function addXP(n, el) {
    L && (L.xp += n);
    S.xp += n;
    S.days[dkey()] = (S.days[dkey()] || 0) + n;
    if (el) fly("+" + n, el);
  }
  function setItem(i, ok) {
    const T = T0(),
      p = S.p[i.id] || [0, T, 0, 0];
    if (ok) {
      if (!L || !L.up.has(i.id)) {
        p[0] = Math.min(5, p[0] + 1);
        p[1] = T + IV[p[0]];
        L?.up.add(i.id);
      }
      p[2]++;
    } else {
      p[0] = 0;
      p[1] = T;
      p[3]++;
    }
    S.p[i.id] = p;
  }

  const chFor = (i, n = 3) => {
    const others = shuf(items().filter((x) => x.fr !== i.fr && x.id !== i.id)),
      same = others.filter((x) => x.d === i.d);
    return shuf([i.fr, ...[...new Set([...same, ...others].map((x) => x.fr))].slice(0, n)]);
  };
  const keysHtml =
    '<div class="keys">' +
    "çğıöşü"
      .split("")
      .map((k) => `<button data-key="${k}" type="button" aria-label="Insérer ${k}">${k}</button>`)
      .join("") +
    "</div>";
  const spkBig = (slow = 1) =>
    `<div class="play"><button class="pbtn" data-say="0" aria-label="Écouter">${I.spk}</button>${slow ? `<button class="slow" data-say="1" aria-label="Écouter lentement">0.6×</button>` : ""}</div>`;
  const KIND = {
    intro: "NOUVEAU",
    listen: "ÉCOUTE",
    meaning: "LECTURE",
    recall: "À TOI DE LE DIRE",
    dict: "DICTÉE",
    conj: "CONJUGAISON",
    conjb: "CONSTRUIS LE VERBE",
    build: "CONSTRUIS LA PHRASE",
    reply: "CONVERSATION",
    pair: "LE SON ı",
    shadow: "RÉPÈTE À VOIX HAUTE",
  };
  const choices = (list, lang) =>
    `<div class="ch">${list.map((c, k) => `<button data-ch="${esc(c)}" ${lang ? 'lang="tr"' : ""}><kbd>${k + 1}</kbd>${esc(c)}</button>`).join("")}</div>`;
  function variants(s, n = 2) {
    const out = new Set(),
      sw = { ı: "iuü", i: "ıuü", u: "ıiü", ü: "ıiu", a: "e", e: "a" };
    for (let k = 0; k < s.length && out.size < 8; k++) {
      const c = s[k];
      if (sw[c]) for (const r of sw[c]) out.add(s.slice(0, k) + r + s.slice(k + 1));
      if (c === "d" || c === "t") out.add(s.slice(0, k) + (c === "d" ? "t" : "d") + s.slice(k + 1));
    }
    out.delete(s);
    const a = shuf([...out]).slice(0, n);
    while (a.length < n) a.push(["m", "n", "k", "lar", "iz", "sın"][a.length + n] || "um");
    return a;
  }

  function show() {
    const e = L.q[L.i];
    $("#lp i").style.width = (L.i / L.q.length) * 100 + "%";
    combo();
    const ft = $("#ft");
    ft.className = "";
    $("#fb").hidden = true;
    const go = $("#go");
    go.hidden = false;
    go.disabled = false;
    if (!e) return finish();
    L.cur = { e, ans: null, hint: 0 };
    curCast = ["listen", "dict", "pair", "shadow", "intro", "reply", "meaning"].includes(e.t)
      ? pickCast()
      : null;
    $("#ls").style.setProperty("--kc", KC[e.t]);
    let h = `<div class="khead"><span class="k">${KIND[e.t]}</span>${castChip()}</div>`,
      speakNow = null;
    if (e.t === "intro") {
      const i = e.i;
      h += `<div class="big" lang="tr">${esc(i.tr[0])}</div>${spkBig()}<p style="font-size:1.2rem;color:var(--ink);font-weight:600">${esc(i.fr)}</p>${i.n ? `<div class="note">${esc(i.n)}</div>` : ""}${i.ns ? `<div class="note" style="border-color:var(--warn)"><b>À comprendre, pas à dire.</b></div>` : ""}`;
      speakNow = i.tr[0];
      go.textContent = "Je l'ai";
    } else if (e.t === "listen" || e.t === "meaning") {
      const i = e.i;
      L.cur.say = i.tr[0];
      L.cur.right = i.fr;
      h +=
        e.t === "listen"
          ? `<div class="qt">Que veut dire cette phrase ?</div>${spkBig()}<div id="rev" hidden class="big" lang="tr" style="font-size:1.5rem">${esc(i.tr[0])}</div>`
          : `<div class="qt">Que veut dire :</div><div style="display:flex;gap:14px;align-items:center"><button class="spk" data-say="0" aria-label="Écouter">${I.spk}</button><div class="big" lang="tr">${esc(i.tr[0])}</div></div>`;
      h += choices(chFor(i));
      if (e.t === "listen") speakNow = i.tr[0];
      go.hidden = true;
    } else if (e.t === "recall") {
      const i = e.i;
      L.cur.say = i.tr[0];
      h += `<div class="qt">Dis-le en turc</div><div class="big" style="font-size:1.8rem">${esc(i.fr)}</div><input type="text" id="inp" class="ans" lang="tr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Écris en turc...">${keysHtml}<button class="x" id="hint" style="align-self:flex-start">Un indice</button>`;
      go.textContent = "Vérifier";
      go.disabled = true;
    } else if (e.t === "dict") {
      const i = e.i;
      L.cur.say = i.tr[0];
      h += `<div class="qt">Écris ce que tu entends</div>${spkBig()}<input type="text" id="inp" class="ans" lang="tr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Écris en turc...">${keysHtml}`;
      speakNow = i.tr[0];
      go.textContent = "Vérifier";
      go.disabled = true;
    } else if (e.t === "conj") {
      const [v, fr] = e.v;
      L.cur.right = cj(v, e.tn, e.p);
      L.cur.say = PRON[e.p] + " " + L.cur.right;
      h += `<div class="qt">Conjugue</div><div class="parts"><span class="s">${PRON[e.p]}</span><em>+</em><span class="t">${inf(v)}</span><em>+</em><span class="p">${TN[e.tn]}</span></div><p>${PFR[e.p]}, ${esc(fr)}</p><input type="text" id="inp" class="ans" lang="tr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${PRON[e.p]} ...">${keysHtml}`;
      go.textContent = "Vérifier";
      go.disabled = true;
    } else if (e.t === "conjb") {
      const [v, fr] = e.v,
        a = conj(v, e.tn, e.p);
      L.cur.right = a.join("");
      L.cur.say = PRON[e.p] + " " + L.cur.right;
      L.cur.sel = ["", "", ""];
      const rows = [
        ["Radical", a[0] !== v ? shuf([a[0], v]) : [a[0]]],
        ["Temps", shuf([a[1], ...variants(a[1])])],
        ["Personne", a[2] ? shuf([a[2], ...variants(a[2])]) : ["(rien)"]],
      ];
      if (rows[0][1].length === 1) L.cur.sel[0] = a[0];
      if (!a[2]) L.cur.sel[2] = "";
      L.cur.need = [1, 1, a[2] ? 1 : 0];
      h += `<div class="qt">Construis le verbe</div><div class="parts"><span class="s">${PRON[e.p]}</span><em>+</em><span class="t">${inf(v)}</span><em>+</em><span class="p">${TN[e.tn]}</span></div><p>${PFR[e.p]}, ${esc(fr)}</p><div class="preview" id="pv" lang="tr"></div><div class="slots">${rows.map(([n, o], r) => `<div class="slot"><b>${n}</b><div>${o.map((x) => `<button class="tl" data-sl="${r}" data-val="${x === "(rien)" ? "" : x}" aria-pressed="${(r === 0 && o.length === 1) || x === "(rien)"}" lang="tr">${x}</button>`).join("")}</div></div>`).join("")}</div>`;
      go.textContent = "Vérifier";
    } else if (e.t === "build") {
      const i = e.i,
        w = words(i),
        others = shuf(
          items()
            .flatMap(words)
            .filter((x) => !w.map(norm).includes(norm(x))),
        ).slice(0, Math.min(3, Math.max(2, 6 - w.length)));
      L.cur.say = i.tr[0];
      L.cur.tiles = shuf([...w, ...[...new Set(others)]]).map((t, k) => ({ k, t }));
      L.cur.line = [];
      h += `<div class="qt">Traduis en turc</div><div style="display:flex;gap:12px;align-items:center"><p style="font-size:1.2rem;color:var(--ink);font-weight:650">${esc(i.fr)}</p></div><div class="line" id="line"></div><div class="bank" id="bank"></div>`;
      go.textContent = "Vérifier";
      go.disabled = true;
    } else if (e.t === "reply") {
      const d = e.d;
      L.cur.right = d[2];
      L.cur.say = d[2];
      L.cur.say0 = d[0];
      h += `<div class="qt">${d[4] ? "Tu lui écris ça. Elle répond quoi ?" : "On te dit ça. Tu réponds ?"}</div><div class="bub"><button class="spk sm" data-say="0" aria-label="Écouter">${I.spk}</button><div><b lang="tr">${esc(d[0])}</b><small>${esc(d[1])}</small></div></div>${choices(shuf([d[2], ...d[3]]), 1)}`;
      speakNow = d[0];
      go.hidden = true;
    } else if (e.t === "pair") {
      const pr = pick(PAIRS),
        k = (Math.random() * 2) | 0;
      L.cur.right = pr[k][0];
      L.cur.say = pr[k][0];
      L.cur.pair = pr;
      h += `<div class="qt">Quel mot entends-tu ?</div>${spkBig()}<div class="ch two">${pr.map((w) => `<button data-ch="${w[0]}"><b lang="tr">${w[0]}</b><span>${w[1]}</span></button>`).join("")}</div>`;
      speakNow = pr[k][0];
      go.hidden = true;
    } else if (e.t === "shadow") {
      const i = e.i;
      L.cur.say = i.tr[0];
      h += `<div class="qt">Écoute, puis répète à voix haute</div>${spkBig()}<div class="big" lang="tr">${esc(i.tr[0])}</div><p>${esc(i.fr)}</p><div class="note">Imite la mélodie, pas seulement les mots. Réécoute autant que tu veux, puis dis honnêtement comment c\'était.</div>`;
      speakNow = i.tr[0];
      go.hidden = true;
      h += `<div class="swb"><button class="ghost" data-sh="0">Difficile</button><button class="ghost" data-sh="1">Bien</button><button class="ghost" data-sh="2">Facile</button></div>`;
    }
    if (["listen", "dict", "pair", "shadow"].includes(e.t))
      h += `<button class="x" id="skipa" style="align-self:center;margin-top:auto">Je ne peux pas écouter maintenant</button>`;
    const ex = $("#ex");
    ex.className = "";
    ex.innerHTML = h;
    ex.scrollTop = 0;
    if (!calm) {
      void ex.offsetWidth;
      ex.className = "enter";
    }
    if (e.t === "build") drawTiles(true);
    if (e.t === "conjb") conjbUpd();
    if (speakNow) setTimeout(() => say(speakNow, 0, $(".pbtn") || $(".bub .spk")), calm ? 0 : 180);
    $("#inp")?.focus({ preventScroll: true });
  }

  function drawTiles(first) {
    const c = L.cur,
      rect = {};
    if (!first) $$(".tl[data-k]").forEach((b) => (rect[b.dataset.k] = b.getBoundingClientRect()));
    $("#line").innerHTML = c.line
      .map((k) => `<button class="tl" data-k="${k}" lang="tr">${esc(c.tiles[k].t)}</button>`)
      .join("");
    $("#bank").innerHTML = c.tiles
      .map(
        (t) =>
          `<button class="tl ${c.line.includes(t.k) ? "ph" : ""}" ${c.line.includes(t.k) ? 'tabindex="-1" aria-hidden="true"' : `data-k="${t.k}"`} lang="tr">${esc(t.t)}</button>`,
      )
      .join("");
    if (!first && !calm)
      $$(".tl[data-k]").forEach((b) => {
        const r0 = rect[b.dataset.k];
        if (!r0) return;
        const r = b.getBoundingClientRect(),
          dx = r0.left - r.left,
          dy = r0.top - r.top;
        if (dx || dy)
          b.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], {
            duration: 420,
            easing: "cubic-bezier(.2,.9,.25,1)",
          });
      });
    $("#go").disabled = !c.line.length;
  }
  function conjbUpd() {
    const c = L.cur;
    $("#pv").innerHTML = c.sel
      .map((x, k) =>
        x
          ? `<span style="color:${["var(--ink)", "var(--red)", "var(--tq)"][k]}">${x}</span>`
          : c.need[k] || k === 0
            ? '<span style="color:var(--line)">...</span>'
            : "",
      )
      .join("");
    $("#go").disabled = c.sel.some((x, k) => (c.need[k] || k === 0) && !x);
  }

  function answer(v, el) {
    const c = L.cur;
    if (c.ans) return;
    const e = c.e;
    let r = "bad",
      right = c.right;
    if (e.t === "recall" || e.t === "dict") {
      r = grade(v, e.i.tr);
      if (r === "ok" && c.hint) r = "hinted";
      right = e.i.tr[0];
    } else if (e.t === "build") {
      r = grade(c.line.map((k) => c.tiles[k].t).join(" "), e.i.tr);
      if (r !== "ok") r = "bad";
      right = e.i.tr[0];
    } else if (e.t === "conj") {
      const g = grade(v, [right]);
      r = g === "typo" ? "bad" : g;
    } else if (e.t === "conjb") r = c.sel.join("") === right ? "ok" : "bad";
    else if (e.t === "shadow") r = ["bad", "ok", "ok"][v];
    else r = v === right ? "ok" : "bad";
    c.ans = r;
    const good = r !== "bad";
    L.n++;
    const Q = qday();
    if (good) {
      L.ok++;
      L.combo++;
      L.best = Math.max(L.best, L.combo);
      Q.cb = Math.max(Q.cb, L.combo);
      addXP(r === "ok" ? 10 + Math.min(L.combo, 5) * 2 : 6, el || $("#go"));
    } else {
      L.combo = 0;
      if (!e.r && e.t !== "shadow") L.q.push({ ...e, r: 1 });
    }
    if (e.i) {
      if (e.t === "shadow" && v === 2) {
        setItem(e.i, true);
        const p = S.p[e.i.id];
        p[0] = Math.min(5, p[0] + 1);
        p[1] = T0() + IV[p[0]];
      } else setItem(e.i, good);
      if (!good) L.miss.push(e.i);
    }
    const sk = { conj: "cj", conjb: "cj", pair: "pr", listen: "ls", dict: "ls" }[e.t];
    if (sk) {
      S.st[sk][0] += good ? 1 : 0;
      S.st[sk][1]++;
    }
    if (good && (e.t === "listen" || e.t === "dict")) Q.ls++;
    save();
    tone(good);
    $$(".ch button").forEach((b) => {
      b.disabled = true;
      if (b.dataset.ch === right) {
        b.classList.add("good");
        springAnim(b, (x) => ({ transform: `scale(${1 + 0.06 * Math.sin(x * Math.PI)})` }), {
          response: 0.35,
          damping: 0.6,
        });
      } else if (b.dataset.ch === v) b.classList.add("wrongc");
    });
    $$(".tl").forEach((b) => (b.disabled = true));
    $("#rev") && ($("#rev").hidden = false);
    const inp = $("#inp");
    if (inp) inp.readOnly = true;
    if (!good && !calm) {
      const t = inp || $(".ch") || $("#line") || $(".slots");
      t?.classList.remove("shake");
      void t?.offsetWidth;
      t?.classList.add("shake");
    }
    if (e.t === "shadow") return next();
    const ft = $("#ft");
    ft.className = good ? (r === "ok" ? "ok" : "near") : "bad";
    const titles = {
      ok: pick(["Bravo !", "Parfait !", "Aynen !", "Süper!", "Harika!", "Exactement !"]),
      acc: "Presque : attention aux lettres turques",
      typo: "Presque : une petite faute",
      hinted: "Correct, avec un indice",
      bad: pick(["Pas tout à fait", "Presque...", "On y retourne"]),
    };
    let body = "";
    if (e.i)
      body = `<p><b lang="tr">${esc(e.i.tr[0])}</b>, ${esc(e.i.fr)}</p>${e.i.n ? `<p style="color:var(--soft)">${esc(e.i.n)}</p>` : ""}`;
    if (e.t === "conj" || e.t === "conjb")
      body = `<div class="parts">${partsHtml(conj(e.v[0], e.tn, e.p))}</div><p style="color:var(--soft)">${RULE[e.tn].replace(/<\/?b>/g, "")}</p>`;
    if (e.t === "reply")
      body = `<p><b lang="tr">${esc(right)}</b>${e.d[4] ? ", c'est sa vraie réponse." : ""}</p>`;
    if (e.t === "pair")
      body = `<p><b lang="tr">${c.pair.map((w) => w[0] + "</b> = " + w[1]).join(', <b lang="tr">')}</p><p style="color:var(--soft)">${ITIP}</p>`;
    $("#fb").innerHTML =
      `<div class="fbh">${lale(good ? (r === "ok" ? "happy" : "wow") : "sad", 40, good ? "hop" : "")}<strong>${titles[r]}</strong></div>${body}<button class="ghost" data-say="0">${I.spk} Réécouter</button>`;
    $("#fb").hidden = false;
    if (!calm) {
      $("#fb").className = "";
      void $("#fb").offsetWidth;
      $("#fb").className = "";
      springAnim($("#ft"), (x) => ({ transform: `translateY(${(1 - x) * 60}px)` }), {
        response: 0.38,
        damping: 0.82,
      });
    }
    const go = $("#go");
    go.hidden = false;
    go.disabled = false;
    go.textContent = "Continuer";
    go.focus({ preventScroll: true });
    if (e.t !== "listen" && e.t !== "pair") say(c.say || right, 0);
    combo(1);
    if (level() > L.lv) {
      L.lv = level();
      setTimeout(() => {
        toast("Niveau " + L.lv + " atteint !", "star");
        confetti(80);
      }, 300);
    }
  }
  function combo(pop) {
    const c = $("#combo");
    c.innerHTML = L && L.combo >= 3 ? I.fire + L.combo : "";
    if (pop && L.combo >= 3 && !calm) {
      c.classList.remove("pop");
      void c.offsetWidth;
      c.classList.add("pop");
    }
  }
  function next() {
    L.i++;
    show();
  }
  function finish() {
    $("#lp i").style.width = "100%";
    $("#combo").textContent = "";
    const acc = L.n ? Math.round((L.ok / L.n) * 100) : 100,
      miss = [...new Map(L.miss.map((i) => [i.id, i])).values()];
    S.st.lessons++;
    if (acc === 100 && L.n >= 6) S.st.perfect++;
    qday().l++;
    const goalHit = todayXP() >= S.goal && todayXP() - L.xp < S.goal;
    save();
    checkBadges();
    const ex = $("#ex");
    ex.className = "done";
    ex.innerHTML = `<div class="rise">${lale(acc >= 70 ? "happy" : "wow", 110, "dance")}</div><div class="big rise">${acc >= 90 ? "Harika!" : acc >= 70 ? "Çok iyi!" : "Devam!"}</div><p class="rise" style="font-size:1.05rem">${acc >= 90 ? "Excellent travail." : acc >= 70 ? "Très bien. Tes erreurs reviendront demain." : "Les phrases ratées reviendront jusqu'à ce qu'elles rentrent."}${goalHit ? " Objectif du jour atteint !" : ""}</p>
 <div class="stats rise"><div style="--c:#f5a300"><b>+${L.xp}</b><span>XP</span></div><div style="--c:var(--ok)"><b>${acc}%</b><span>réussite</span></div><div style="--c:#f0761d"><b>${L.best}</b><span>meilleur combo</span></div></div>
 ${L.newc ? `<p class="rise">${L.newc} nouvelle${L.newc > 1 ? "s" : ""} phrase${L.newc > 1 ? "s" : ""} apprise${L.newc > 1 ? "s" : ""}.</p>` : ""}
 ${miss.length ? `<div class="note rise" style="text-align:start;width:100%"><b>À revoir</b>${miss.map((i) => `<div style="margin-top:6px"><span lang="tr" style="color:var(--ink);font-weight:650">${esc(i.tr[0])}</span>, ${esc(i.fr)}</div>`).join("")}</div>` : ""}`;
    $("#fb").hidden = true;
    $("#ft").className = "";
    const go = $("#go");
    go.hidden = false;
    go.disabled = false;
    go.textContent = "Terminer";
    L.done = 1;
    tone("win");
    confetti(acc >= 70 ? 160 : 60);
  }
  function closeLesson() {
    try {
      speechSynthesis.cancel();
    } catch {}
    $("#ls").hidden = true;
    document.body.style.overflow = "";
    L = null;
    render();
  }

  let SW = null;
  function startSwipe(deck) {
    let pool = items().filter((i) => !deck || i.d === deck),
      seen = pool.filter((i) => S.p[i.id]);
    const T = T0();
    const list = (
      seen.length >= 5
        ? shuf(seen).sort((a, b) => (S.p[a.id][1] <= T ? 0 : 1) - (S.p[b.id][1] <= T ? 0 : 1))
        : pool.slice(0, 15)
    ).slice(0, 15);
    L = {
      mode: "swipe",
      xp: 0,
      combo: 0,
      best: 0,
      up: new Set(),
      q: list,
      i: 0,
      ok: 0,
      n: 0,
      miss: [],
      newc: 0,
      lv: level(),
    };
    openLs();
    $("#ft").className = "";
    $("#fb").hidden = true;
    $("#go").hidden = true;
    $("#ex").className = "";
    $("#ex").innerHTML =
      `<span class="k">RÉVISION ÉCLAIR</span><div class="qt">Tu connais ? Touche pour retourner, glisse à droite si tu savais, à gauche sinon.</div><div class="stack" id="stack"></div><div class="swb"><button class="ghost" data-swb="-1">À revoir</button><button class="ghost" data-swb="0">Retourner</button><button class="ghost" data-swb="1">Je savais</button></div>`;
    stackDraw();
  }
  function stackDraw() {
    const st = $("#stack");
    if (!st) return;
    $("#lp i").style.width = (L.i / L.q.length) * 100 + "%";
    const rest = L.q.slice(L.i, L.i + 3);
    if (!rest.length) {
      L.n = L.q.length;
      return finish();
    }
    st.innerHTML = rest
      .map(
        (i, k) =>
          `<div class="fc" data-k="${k}" style="z-index:${3 - k};transform:translateY(${k * 14}px) scale(${1 - k * 0.05});opacity:${k === 2 ? 0.6 : 1}"><div class="stamp l">À REVOIR</div><div class="stamp r">JE SAVAIS</div><div class="fi"><div class="face"><small>${DECKS.find((d) => d[0] === i.d)[1]}</small><div class="big" lang="tr">${esc(i.tr[0])}</div><button class="spk" data-sayt="${esc(i.tr[0])}" aria-label="Écouter">${I.spk}</button></div><div class="face bk"><small>Traduction</small><div class="big" style="font-size:1.6rem">${esc(i.fr)}</div>${i.n ? `<p>${esc(i.n)}</p>` : ""}</div></div></div>`,
      )
      .join("");
    const top = st.querySelector('[data-k="0"]');
    bindCard(top, rest[0]);
    say(rest[0].tr[0]);
  }
  function bindCard(el, item) {
    let x = 0,
      y = 0,
      sx,
      sy,
      dragging = false,
      moved = false,
      sp = [],
      tr = tracker();
    const W = () => el.offsetWidth;
    const put = () => {
      el.style.transform = `translate(${x}px,${y}px) rotate(${x / 18}deg)`;
      const p = Math.min(1, Math.abs(x) / 90);
      $(".stamp.r", el).style.opacity = x > 0 ? p : 0;
      $(".stamp.l", el).style.opacity = x < 0 ? p : 0;
    };
    el.onpointerdown = (e) => {
      if (e.target.closest(".spk")) return;
      sp.forEach((s) => s.stop());
      dragging = true;
      moved = false;
      sx = e.clientX - x;
      sy = e.clientY - y;
      tr.reset();
      tr.add(e.clientX, e.clientY, e.timeStamp);
      el.setPointerCapture(e.pointerId);
    };
    el.onpointermove = (e) => {
      if (!dragging) return;
      const nx = e.clientX - sx,
        ny = e.clientY - sy;
      if (!moved && Math.hypot(nx - x, ny - y) < 8 && Math.abs(nx) < 8) return;
      moved = true;
      x = nx;
      y = rubber(ny, 300);
      tr.add(e.clientX, e.clientY, e.timeStamp);
      put();
    };
    el.onpointerup = (e) => {
      if (!dragging) return;
      dragging = false;
      if (!moved) {
        el.classList.toggle("flip");
        tone("tap");
        return;
      }
      const [vx, vy] = tr.v(),
        px = x + project(vx);
      if (Math.abs(px) > W() * 0.45) return fling(px > 0 ? 1 : -1, vx);
      sp = [
        spring(x, 0, vx, { response: 0.4, damping: 0.75 }, (v) => {
          x = v;
          put();
        }),
        spring(y, 0, vy, { response: 0.4, damping: 0.75 }, (v) => {
          y = v;
          put();
        }),
      ];
    };
    el.onpointercancel = () => {
      dragging = false;
      sp = [
        spring(x, 0, 0, {}, (v) => {
          x = v;
          put();
        }),
        spring(y, 0, 0, {}, (v) => {
          y = v;
          put();
        }),
      ];
    };
    el.fling = (dir, v = 0) => {
      sp.forEach((s) => s.stop());
      const good = dir > 0;
      setItem(item, good);
      L.n++;
      if (good) {
        L.ok++;
        L.combo++;
        L.best = Math.max(L.best, L.combo);
        addXP(5, $('[data-swb="1"]'));
      } else {
        L.combo = 0;
        L.miss.push(item);
      }
      save();
      tone(good);
      combo(1);
      const end = dir * (innerWidth + W());
      el.style.pointerEvents = "none";
      spring(
        x,
        end,
        Math.max(Math.abs(v), 1600) * dir,
        { response: 0.5, damping: 1 },
        (v2) => {
          x = v2;
          put();
        },
        () => {
          L.i++;
          stackDraw();
        },
      );
      $$('.fc:not([data-k="0"])').forEach((c, k) => {
        c.style.transition = "transform .5s cubic-bezier(.2,.9,.25,1),opacity .5s";
        c.style.transform = `translateY(${k * 14}px) scale(${1 - k * 0.05})`;
        c.style.opacity = 1;
      });
    };
    const fling = (d, v) => el.fling(d, v);
  }

  function startMatch(deck) {
    let pool = items().filter((i) => !i.ns && (!deck || i.d === deck));
    const s = pool.filter((i) => S.p[i.id]);
    pool = shuf(s.length >= 5 ? s : pool).slice(0, 5);
    L = {
      mode: "match",
      xp: 0,
      combo: 0,
      best: 0,
      up: new Set(),
      q: pool,
      i: 0,
      ok: 0,
      n: 0,
      miss: [],
      newc: 0,
      lv: level(),
      t0: performance.now(),
      left: pool.length,
      sel: null,
      err: 0,
    };
    openLs();
    $("#go").hidden = true;
    $("#ft").className = "";
    $("#fb").hidden = true;
    const a = shuf(pool.map((i) => ({ id: i.id, t: i.tr[0], s: "tr" }))),
      b = shuf(pool.map((i) => ({ id: i.id, t: i.fr, s: "fr" })));
    $("#ex").className = "enter";
    $("#ex").innerHTML =
      `<span class="k">PAIRES</span><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="qt">Relie chaque phrase à sa traduction</div><span class="timer" id="tm">0 s</span></div><div class="mg">${a
        .map((x, k) => [x, b[k]])
        .flat()
        .map(
          (x) =>
            `<button data-m="${x.id}" data-s="${x.s}" ${x.s === "tr" ? 'lang="tr"' : ""}>${esc(x.t)}</button>`,
        )
        .join("")}</div>`;
    const tk = () => {
      if (!L || L.mode !== "match" || L.done) return;
      $("#tm").textContent = Math.round((performance.now() - L.t0) / 1000) + " s";
      requestAnimationFrame(tk);
    };
    tk();
  }
  function matchTap(b) {
    if (b.classList.contains("gone")) return;
    const s = L.sel;
    if (b.dataset.s === "tr") say(b.textContent);
    if (!s || s.dataset.s === b.dataset.s) {
      s?.classList.remove("sel");
      b.classList.add("sel");
      L.sel = b;
      tone("tap");
      return;
    }
    L.sel = null;
    s.classList.remove("sel");
    L.n++;
    if (s.dataset.m === b.dataset.m) {
      [s, b].forEach((x) => x.classList.add("ok2"));
      tone(true);
      L.ok++;
      L.combo++;
      L.best = Math.max(L.best, L.combo);
      addXP(6, b);
      const it = L.q.find((i) => i.id === b.dataset.m);
      setItem(it, true);
      setTimeout(() => [s, b].forEach((x) => x.classList.add("gone")), 350);
      L.left--;
      $("#lp i").style.width = ((L.q.length - L.left) / L.q.length) * 100 + "%";
      if (!L.left) {
        const t = Math.round((performance.now() - L.t0) / 1000);
        save();
        setTimeout(() => {
          finish();
          $("#ex p").insertAdjacentHTML("beforeend", ` Paires reliées en ${t} s.`);
        }, 600);
      }
    } else {
      L.combo = 0;
      L.err++;
      [s, b].forEach((x) => {
        x.classList.remove("no");
        void x.offsetWidth;
        x.classList.add("no");
      });
      tone(false);
    }
    combo(1);
  }

  function toast(t, ic) {
    $$(".toast").forEach((x) => x.remove());
    const d = document.createElement("div");
    d.className = "toast";
    d.setAttribute("role", "status");
    d.innerHTML = (ic ? I[ic] : "") + "<span></span>";
    d.lastChild.textContent = t;
    document.body.append(d);
    springAnim(
      d,
      (x) => ({
        transform: `translateX(-50%) scale(${0.55 + 0.45 * x},${0.7 + 0.3 * x})`,
        opacity: Math.min(1, x * 2),
      }),
      { response: 0.42, damping: 0.72, fill: "both" },
    );
    setTimeout(() => {
      const a = springAnim(
        d,
        (x) => ({ transform: `translateX(-50%) scale(${1 - 0.4 * x},${1 - 0.3 * x})`, opacity: 1 - x }),
        { response: 0.3, fill: "both" },
      );
      setTimeout(() => d.remove(), 320);
    }, 2400);
  }
  function fly(t, el) {
    if (calm || !el) return;
    const r = el.getBoundingClientRect(),
      d = document.createElement("div");
    d.className = "fly";
    d.textContent = t;
    d.style.left = r.left + r.width / 2 - 20 + "px";
    d.style.top = r.top - 10 + "px";
    document.body.append(d);
    setTimeout(() => d.remove(), 950);
  }
  function confetti(n = 140) {
    if (calm) return;
    const c = $("#cf"),
      x = c.getContext("2d");
    c.hidden = false;
    c.width = innerWidth * devicePixelRatio;
    c.height = innerHeight * devicePixelRatio;
    x.scale(devicePixelRatio, devicePixelRatio);
    const cols = ["#e3343a", "#0ea89a", "#f5b301", "#2f8ae0", "#e5487a", "#7a5cf0"],
      P = Array.from({ length: n }, () => ({
        x: innerWidth / 2 + (Math.random() - 0.5) * 80,
        y: innerHeight * 0.42,
        vx: (Math.random() - 0.5) * 14,
        vy: -Math.random() * 15 - 5,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.4,
        w: 6 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        c: pick(cols),
      }));
    let t0 = performance.now();
    (function f(t) {
      x.clearRect(0, 0, innerWidth, innerHeight);
      const age = (t - t0) / 1000;
      P.forEach((p) => {
        p.vy += 0.42;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        x.save();
        x.globalAlpha = Math.max(0, 1 - age / 2.6);
        x.translate(p.x, p.y);
        x.rotate(p.r);
        x.fillStyle = p.c;
        x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2)));
        x.restore();
      });
      if (age < 2.6) requestAnimationFrame(f);
      else {
        c.hidden = true;
        x.setTransform(1, 0, 0, 1, 0, 0);
      }
    })(t0);
  }

  let shY = 0,
    shSp = null;
  // La page recule derrière la feuille, en suivant sa position
  function setSh(sh, y) {
    sh.style.transform = `translateY(${y}px)`;
    const h = sh.offsetHeight || 1,
      p = calm ? 0 : Math.max(0, Math.min(1, 1 - y / h)),
      w = $(".wrap");
    w.style.transformOrigin = `50% ${scrollY + 40}px`;
    w.style.transform = p > 0.01 ? `scale(${1 - 0.05 * p}) translateY(${p * 8}px)` : "";
    w.style.borderRadius = p > 0.01 ? p * 22 + "px" : "";
    $("#tabs").style.opacity = 1 - p * 0.6;
  }
  function openSheet(html) {
    const sh = $("#sheet"),
      sc = $("#scrim");
    $("#sb").innerHTML = html;
    sh.hidden = false;
    sc.hidden = false;
    requestAnimationFrame(() => (sc.style.opacity = 1));
    const h = sh.offsetHeight;
    shSp?.stop();
    shY = shY > 0 && shY < h ? shY : h;
    shSp = spring(shY, 0, 0, { response: 0.35, damping: 1 }, (v) => {
      shY = v;
      setSh(sh, v);
    });
  }
  function closeSheet(v = 0) {
    const sh = $("#sheet");
    if (sh.hidden) return;
    const h = sh.offsetHeight;
    $("#scrim").style.opacity = 0;
    shSp?.stop();
    shSp = spring(
      shY,
      h + 20,
      v,
      { response: 0.32, damping: 1 },
      (x) => {
        shY = x;
        setSh(sh, x);
      },
      () => {
        sh.hidden = true;
        $("#scrim").hidden = true;
        shY = 0;
      },
    );
  }
  {
    const g = $("#grab"),
      sh = $("#sheet"),
      tr = tracker();
    let on = false,
      sy = 0;
    g.onpointerdown = (e) => {
      on = true;
      shSp?.stop();
      sy = e.clientY - shY;
      tr.reset();
      tr.add(0, e.clientY, e.timeStamp);
      g.setPointerCapture(e.pointerId);
    };
    g.onpointermove = (e) => {
      if (!on) return;
      let y = e.clientY - sy;
      if (y < 0) y = rubber(y, 200);
      shY = y;
      setSh(sh, y);
      $("#scrim").style.opacity = Math.max(0, 1 - y / sh.offsetHeight);
      tr.add(0, e.clientY, e.timeStamp);
    };
    g.onpointerup = g.onpointercancel = (e) => {
      if (!on) return;
      on = false;
      const v = tr.v()[1],
        end = shY + project(v);
      if (end > sh.offsetHeight * 0.4) closeSheet(v);
      else {
        $("#scrim").style.opacity = 1;
        shSp = spring(shY, 0, v, { response: 0.3, damping: 0.8 }, (x) => {
          shY = x;
          setSh(sh, x);
        });
      }
    };
    $("#scrim").onclick = () => closeSheet();
  }

  Object.assign(I, {
    eye: '<svg class="ico" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  });
  Object.assign(I, {
    x: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    trophy:
      '<svg class="ico" viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M9.5 17h5"/></svg>',
    star: '<svg class="ico" viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.8-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.8z"/></svg>',
    gear: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>',
    search:
      '<svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    swipe:
      '<svg class="ico" viewBox="0 0 24 24"><rect x="5" y="4" width="11" height="15" rx="2"/><path d="M19 8v10a2 2 0 0 1-2 2H9"/></svg>',
    match:
      '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="4" width="7" height="7" rx="2"/><rect x="14" y="13" width="7" height="7" rx="2"/><path d="M10 7.5h3a2 2 0 0 1 2 2V13"/></svg>',
    mic: '<svg class="ico" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    build:
      '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="14" width="7" height="6" rx="1.5"/><rect x="14" y="14" width="7" height="6" rx="1.5"/><rect x="8.5" y="5" width="7" height="6" rx="1.5"/></svg>',
    play: '<svg class="ico" viewBox="0 0 24 24"><path d="M7 5v14l12-7z"/></svg>',
    lock: '<svg class="ico" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  });
  Object.assign(I, {
    xox: '<svg class="ico" viewBox="0 0 24 24"><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>',
    balloon:
      '<svg class="ico" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 1 6 6c0 4-3 7-6 7s-6-3-6-7a6 6 0 0 1 6-6zM12 16l-1 2h2zM12 18c0 2-2 2-2 4"/></svg>',
    timer:
      '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
    xR: '<svg viewBox="0 0 40 40" class="mk"><path d="M10 10l20 20M30 10 10 30" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>',
    xI: '<svg viewBox="0 0 40 40" class="mk"><circle cx="20" cy="20" r="11" stroke="currentColor" stroke-width="6" fill="none"/></svg>',
    duo: '<svg class="ico" viewBox="0 0 24 24"><circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19c0-3 2-5 5-5s5 2 5 5M11 19c0-3 2-5 5-5s5 2 5 5"/></svg>',
  });
  QUESTS.forEach((q) => (q[3] = I[{ trophy: "trophy", ear: "ear", bolt: "bolt" }[q[3]]]));

  const TABS = [
    ["home", "Parcours", I.home],
    ["play", "Jouer", I.play],
    ["verbs", "Verbes", I.verb],
    ["cards", "Cartes", I.cards],
    ["isinsu", "Işınsu", I.chat],
  ];
  let tab = "home",
    open = null,
    vsel = "gel",
    tsel = "pres",
    qry = "",
    resetArm = 0;
  const greet = () => {
    const h = new Date().getHours();
    return h < 12 ? "Günaydın" : h < 18 ? "İyi günler" : "İyi akşamlar";
  };
  const deckItems = (d) => items().filter((i) => i.d === d);
  const V = {
    home() {
      const g = S.goal,
        x = todayXP(),
        C = 2 * Math.PI * 46,
        pl = lessonPlan(),
        done = x >= g,
        Q = qday();
      const wd = ["L", "M", "M", "J", "V", "S", "D"],
        w = [...Array(7)].map((_, k) => {
          const d = new Date();
          d.setDate(d.getDate() - 6 + k);
          return { l: wd[(d.getDay() + 6) % 7], on: !!S.days[dkey(d)], t: k === 6 };
        });
      const ds = DECKS.filter((d) => d[0] !== "mine" || S.c.length),
        cur = ds.findIndex(([d]) => deckItems(d).some((i) => !S.p[i.id])),
        xs = [0, 58, 82, 58, 0, -58, -82, -58];
      const learned = items().filter((i) => !i.ns),
        pod = learned[dnum() % learned.length];
      return `<p class="date">${(() => {
        const d = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
        return d[0].toUpperCase() + d.slice(1);
      })()}</p><section class="hero"><div><small>${greet()}, Rayan</small><h1>${done ? "Objectif atteint !" : S.st.lessons ? "Leçon du jour" : "Ta première leçon"}</h1><p>${pl.fresh.length ? pl.fresh.length + " nouvelles phrases" : "Révisions"}, ${pl.due.length} à revoir, verbes, écoute</p><button class="btn wh" data-go="daily">${done ? "Encore une leçon" : "Commencer"}</button></div>
 ${lale(done ? "happy" : "happy", 70, "sway")}<div class="ring" aria-label="${x} XP sur ${g} aujourd\'hui"><svg viewBox="0 0 108 108"><circle class="b" cx="54" cy="54" r="46"/><circle class="f" cx="54" cy="54" r="46" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - Math.min(1, x / g))}"/></svg><div><strong>${x}</strong><span>/ ${g} XP</span></div></div></section>
 ${(() => {
   const n = SH.notes.filter(fromHer).sort((a, b) => b.t - a.t)[0];
   return n
     ? `<div class="love"><small>Işınsu\'dan not, ${fmtD(n.t)}</small><p lang="tr">${esc(n.text)}</p></div>`
     : "";
 })()}<div class="week" aria-label="7 derniers jours">${w.map((d) => `<div><i class="${d.on ? "on" : ""} ${d.t ? "t" : ""}">${d.on ? I.fire : ""}</i>${d.l}</div>`).join("")}</div>
 ${(() => {
   const g = gst();
   return g && g.st !== "over"
     ? `<button class="card gnow" data-gopen="1" style="margin-top:14px"><span class="gdot"></span><div><b>${GNAME[g.kind][0]} avec Işınsu</b><span>${turnLine(g)}</span></div><em>Ouvrir</em></button>`
     : "";
 })()}<h2 class="sec">Quêtes du jour</h2><div class="card quests">${QUESTS.map(([k, n, goal, ic]) => {
   const v = Math.min(goal, Q[k] || 0),
     cl = Q.cl.includes(k);
   return `<div class="qu"><span class="qi">${ic}</span><div><b>${n}</b><div class="bar"><i style="width:${pct(v, goal)}%;${cl ? "background:var(--ok)" : ""}"></i></div></div>${cl ? `<span class="gb" style="color:var(--ok)">${I.chk}</span>` : v >= goal ? `<button class="claim" data-claim="${k}">+20</button>` : `<span class="gb">${v}/${goal}</span>`}</div>`;
 }).join("")}</div>
 <h2 class="sec">Phrase du jour</h2><button class="card pod" data-sayt="${esc(pod.tr[0])}" style="width:100%;text-align:start"><span class="spk">${I.spk}</span><div><small>${DECKS.find((d) => d[0] === pod.d)[1].toUpperCase()}</small><b lang="tr">${esc(pod.tr[0])}</b><span style="color:var(--soft)">${esc(pod.fr)}</span></div></button>
 <h2 class="sec">Ton parcours</h2><div class="path">${ds
   .map(([d, n], k) => {
     const l = deckItems(d),
       m = mastered(l),
       sn = l.filter((i) => S.p[i.id]).length,
       r = 40,
       Cc = 2 * Math.PI * r;
     return `<div class="unit" style="--x:${xs[k % 8]}px"><button class="node ${k === cur ? "cur" : ""}" data-unit="${d}" style="--c:${COL[d]}" aria-label="${n}"><svg class="r" viewBox="0 0 102 102"><circle class="rb" cx="51" cy="51" r="${r + 5}"/><circle class="rf" cx="51" cy="51" r="${r + 5}" stroke-dasharray="${2 * Math.PI * (r + 5)}" stroke-dashoffset="${2 * Math.PI * (r + 5) * (1 - sn / l.length)}"/></svg><strong>${k + 1}</strong>${m === l.length && l.length ? `<span class="crown">${I.star}</span>` : ""}</button><b>${n}</b><span>${m}/${l.length} maîtrisées</span></div>`;
   })
   .join("")}</div>
 <h2 class="sec">Badges, niveau ${level()}</h2><div class="badges">${BADGES.map(([k, n]) => `<div class="bd ${S.bdg[k] ? "on" : ""}"><i>${S.bdg[k] ? I.star : I.lock}</i><span>${n}</span></div>`).join("")}</div>`;
    },
    play() {
      const G = [
        ["daily", "Leçon du jour", "Le mélange idéal pour aujourd'hui", "#e3343a", I.star, 1],
        ["swipe", "Révision éclair", "Glisse les cartes : je savais ou à revoir", "#2f8ae0", I.swipe],
        ["match", "Paires", "Relie 5 phrases à leur sens, chrono", "#7a5cf0", I.match],
        ["listen", "Écoute", "Ta priorité : comprendre à l'oral", "#0ea89a", I.ear],
        ["build", "Construire", "Remets les mots dans l'ordre", "#f08c1a", I.build],
        ["verbs", "Verbes", "12 conjugaisons d'affilée", "#e5487a", I.verb],
        ["reply", "Conversation", "Ses vraies réponses", "#c247c9", I.chat],
        ["shadow", "Répète", "Écoute et imite à voix haute", "#1f9d55", I.mic],
        ["pairs", "Le son ı", "kır ou kir ? dış ou diş ?", "#5f6777", I.i],
      ];
      const cs = S.st.cj,
        ls = S.st.ls,
        pr = S.st.pr,
        all = items();
      return `<h2 class="sec" style="margin-top:10px">À deux avec Işınsu</h2>${lobbyHtml()}<h2 class="sec">Seul</h2><div class="games">${G.map(([k, n, d, c, ic, w]) => `<button class="game ${w ? "wide" : ""}" data-go="${k}" style="--c:${c}"><i>${ic}</i><b>${n}</b><span>${d}</span></button>`).join("")}</div>
 <h2 class="sec">Tes 12 dernières semaines</h2><div class="card heat">${(() => {
   const days = [];
   const d = new Date();
   d.setDate(d.getDate() - 83 - ((d.getDay() + 6) % 7) + 6);
   for (let k = 0; k < 84; k++) {
     const x = new Date(d);
     x.setDate(d.getDate() + k);
     days.push(x);
   }
   const mx = Math.max(S.goal, ...Object.values(S.days));
   return `<div class="hg">${days
     .map((x) => {
       const n = S.days[dkey(x)] || 0,
         lv = n ? Math.min(4, 1 + Math.floor((n / mx) * 4)) : 0;
       return `<i class="h${lv}" title="${dkey(x)} : ${n} XP"></i>`;
     })
     .join(
       "",
     )}</div><div class="hl"><span>${Object.keys(S.days).length} jours de pratique</span><span>moins <i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i> plus</span></div>`;
 })()}</div>
 <h2 class="sec">Tes stats</h2><div class="card quests">${[
   ["Phrases maîtrisées", mastered(all), all.length, mastered(all) + "/" + all.length],
   ["Écoute", ...ls, ls[1] ? pct(...ls) + " %" : "-"],
   ["Conjugaison", ...cs, cs[1] ? pct(...cs) + " %" : "-"],
   ["Le son ı", ...pr, pr[1] ? pct(...pr) + " %" : "-"],
 ]
   .map(
     ([n, a, b, t]) =>
       `<div class="qu" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${n}</b><div class="bar"><i style="width:${pct(a, b)}%"></i></div></div><span class="gb">${t}</span></div>`,
   )
   .join("")}</div>`;
    },
    cards() {
      const all = items(),
        q = norm(qry);
      const hit = (i) => !q || strip(norm(i.tr.join(" "))).includes(strip(q)) || norm(i.fr).includes(q);
      return `<h2 class="sec" style="margin-top:10px">Tes cartes</h2><p class="lead">Chaque phrase revient juste avant que tu l\'oublies : demain, dans 3 jours, 1 semaine, 2 semaines, 1 mois.</p>
 <div class="search">${I.search}<input type="text" id="qry" placeholder="Chercher en turc ou en français" value="${esc(qry)}" autocomplete="off"></div>
 ${DECKS.map(([d, n, s]) => {
   const l = all.filter((i) => i.d === d),
     f = l.filter(hit),
     m = mastered(l),
     isOpen = open === d || (q && f.length);
   if (q && !f.length) return "";
   return `<div class="card deck"><button class="dh" data-open="${d}" aria-expanded="${!!isOpen}"><i style="--c:${COL[d]}">${n[0]}</i><b>${n}</b><span>${d === "mine" && !l.length ? "Ajoute les mots de ses messages et de ses séries" : s}</span><em>${l.length ? m + "/" + l.length : "+"}</em></button>${
     isOpen
       ? `<div class="items">${d === "aile" ? `<p style="font-size:.9rem;padding:8px 0">Elle a répondu \"bilmiyom\" pour la famille : ce sont les formules de politesse standard. Fais-les-lui valider.</p>` : ""}${f
           .map((i) => {
             const b = S.p[i.id]?.[0] || 0;
             return `<div class="it"><button class="spk sm" data-sayt="${esc(i.tr[0])}" aria-label="Écouter">${I.spk}</button><div><b lang="tr">${esc(i.tr[0])}</b><span>${esc(i.fr)}</span></div><div style="display:grid;justify-items:end;gap:4px"><div class="dots" title="Niveau ${b}/5">${[1, 2, 3, 4, 5].map((k) => `<i class="${k <= b ? "on" : ""}"></i>`).join("")}</div>${i.mine ? `<button class="x" data-del="${i.id}">Supprimer</button>` : ""}</div></div>`;
           })
           .join("")}
 ${d === "mine" ? `<div class="add"><input type="text" id="ntr" lang="tr" placeholder="En turc" autocomplete="off"><input type="text" id="nfr" placeholder="En français" autocomplete="off"><input type="text" id="nno" placeholder="Note : où tu l\'as entendu" autocomplete="off"><button class="btn tq" id="nadd">Ajouter la carte</button></div>` : ""}</div>`
       : ""
   }</div>`;
 }).join("")}`;
    },
    verbs() {
      const s = vsel,
        fr = VERBS.find((v) => v[0] === s)[1];
      return `<h2 class="sec" style="margin-top:10px">Atelier des verbes</h2><p class="lead">Ton point faible selon elle. Un verbe turc se construit comme du code : radical + temps + personne. Touche une ligne pour l\'entendre.</p>
 <div class="vchips" role="group" aria-label="Verbe">${VERBS.map((v) => `<button data-v="${v[0]}" aria-pressed="${v[0] === s}" lang="tr">${inf(v[0])}</button>`).join("")}</div>
 <div class="seg" role="group" aria-label="Temps">${Object.entries(TN)
   .map(([k, n]) => `<button data-tn="${k}" aria-pressed="${k === tsel}">${n}</button>`)
   .join("")}</div>
 <div class="card conj"><div style="padding:13px 0 5px;display:flex;justify-content:space-between;gap:10px"><b lang="tr" style="font-size:1.1rem">${inf(s)}</b><span style="color:var(--soft);font-weight:600">${esc(fr)}</span></div>${PRON.map(
   (p, i) => {
     const a = conj(s, tsel, i);
     return `<button class="cr" data-sayt="${p} ${a.join("")}"><small lang="tr">${p}</small><span class="w" lang="tr"><span>${a[0]}</span><span class="t">${a[1]}</span><span class="p">${a[2]}</span></span><span class="spk sm" aria-hidden="true">${I.spk}</span></button>`;
   },
 ).join("")}</div>
 <div class="legend"><span><i style="background:var(--ink)"></i>radical</span><span><i style="background:var(--red)"></i>temps</span><span><i style="background:var(--tq)"></i>personne</span></div>
 <div class="card rule">${RULE[tsel]}<br><br>${IRR}</div>
 <h2 class="sec">Temps dans tes leçons</h2><div class="seg">${Object.entries(TN)
   .map(([k, n]) => `<button data-les="${k}" aria-pressed="${S.tenses.includes(k)}">${n}</button>`)
   .join("")}</div>
 <button class="btn" data-go="verbs" style="width:100%;margin-top:8px">S\'entraîner : 12 verbes</button>`;
    },
    isinsu() {
      const learned = items().filter((i) => (S.p[i.id]?.[0] || 0) >= 1 && !i.ns),
        src = (learned.length >= 5 ? learned : BASE.filter((i) => i.d === "gun"))
          .sort((a, b) => (S.p[a.id]?.[0] || 0) - (S.p[b.id]?.[0] || 0))
          .slice(0, 5);
      const m1 =
        S.m1 ||
        `Selam 😊 Bu cümleleri benim için sesli kaydeder misin? Önce yavaş, sonra normal hızda. Teşekkürler!\n\n${src.map((i, k) => k + 1 + ". " + i.tr[0]).join("\n")}`;
      const pool = learned.length ? learned : BASE.filter((i) => i.d === "duy"),
        day = pool[dnum() % pool.length];
      const M = [
        [
          "m1",
          "Demande-lui des vocaux",
          "Elle a proposé d'enregistrer des phrases. Voici les 5 que tu maîtrises le moins.",
          m1,
        ],
        [
          "m2",
          "Fais-toi corriger",
          "Écris 3 phrases en turc sur un de ses sujets : la vie de tous les jours, la cuisine, les voyages, la musique ou vos projets.",
          S.m2 || "Bu cümleleri düzeltir misin? 🙏\n\n1. \n2. \n3. ",
        ],
        [
          "m3",
          "Demande-lui ses expressions",
          'Pour les proverbes, elle a répondu "vardır" : il y en a. À toi de les récupérer.',
          S.m3 || 'Ankette "deyimler vardır" demiştin 😄 Bana 3 tane öğretir misin? Anlamlarıyla birlikte.',
        ],
        [
          "m4",
          "Écris-lui en turc aujourd'hui",
          "La phrase du jour, tirée de ce que tu as appris.",
          S.m4 || day.tr[0],
        ],
      ];
      const CU = [
        ["ask", "Aşk-ı Memnu", "Série, épisode 1 avec les sous-titres turcs"],
        ["iss", "Issız Adam", "Film, note 3 mots que tu entends"],
        ["s1", "Koca Yaşlı Şişko Dünya", "Chanson, écoute-la 3 fois, puis demande-lui le sens du refrain"],
        ["s2", "Re", "Chanson, même méthode"],
        ["s3", "Arsız Gönül", "Chanson, même méthode"],
      ];
      return `<h2 class="sec" style="margin-top:10px">Ce qu\'elle a dit, ce que l\'app en fait</h2><div class="card said">${[
        ["Comprendre à l'oral d'abord", "Chaque leçon commence par l'écoute"],
        ["Ta compréhension : 1/5", "Phrases courtes, voix ralentie"],
        ["Conjugaison : ton point faible", "3 verbes par leçon + atelier"],
        ["Son difficile : ı", "Exercice kır / kir"],
        ["Correction en fin de phrase", "Après ta réponse, jamais pendant"],
        ["Style décontracté", "Ses formes parlées : napıyosun, bilmiyom"],
        ["Objectif à 3 mois", "Progresser dans les conversations simples"],
      ]
        .map(([a, b]) => `<div class="row"><span>${a}</span><span>${b}</span></div>`)
        .join("")}</div>
 <h2 class="sec">Missions avec elle</h2>${M.map(([k, t, d, txt]) => `<div class="card mis"><h3>${t}</h3><p style="font-size:.93rem">${d}</p><textarea id="${k}" lang="tr">${esc(txt)}</textarea><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button class="btn tq" data-copy="${k}" style="min-height:46px">Copier le message</button>${S[k] ? `<button class="x" data-rst="${k}">Réinitialiser</button>` : ""}<span class="ok" id="ok-${k}"></span></div></div>`).join("")}
 <h2 class="sec">Ses recommandations</h2><div class="card" style="padding:4px 18px">${CU.map(([k, t, d]) => `<label class="cult"><input type="checkbox" data-cu="${k}" ${S.cult[k] ? "checked" : ""}><span><b lang="tr">${t}</b><small>${d}</small></span></label>`).join("")}</div>
 <p class="lead" style="margin-top:12px">Ajoute dans \"Mes cartes\" les mots de ses séries et chansons : ils entreront dans tes révisions.</p>`;
    },
  };

  const mine = (x) => x.by && x.by === SH.me;
  const fromHer = (x) => x.by && x.by !== SH.me;
  const fmtD = (t) => {
    if (!t) return "";
    const d = new Date(t),
      n = new Date();
    return d.toDateString() === n.toDateString()
      ? d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
      : d.toLocaleDateString(SH.owner && !SH.preview ? "fr-FR" : "tr-TR", { day: "numeric", month: "short" });
  };
  const KIND_W = {
    phrase: ["Cümle", "Phrase", "p"],
    kelime: ["Kelime", "Mot", "w"],
    deyim: ["Deyim", "Expression", "d"],
  };
  const GRAD = [
    ["#ff4f87", "#ff7a59"],
    ["#7a5cf0", "#2f8ae0"],
    ["#0ea89a", "#1f9d55"],
    ["#f08c1a", "#f5b301"],
    ["#c247c9", "#ff4f87"],
    ["#2f8ae0", "#0ea89a"],
  ];
  const safeUrl = (u) => (/^https:\/\//i.test(String(u || "")) ? String(u) : "");
  const STATIC_SONGS = [
    ["Koca Yaşlı Şişko Dünya", "", ""],
    ["Re", "", ""],
    ["Arsız Gönül", "", ""],
  ];
  const newCount = () =>
    SH.ok
      ? [...SH.words, ...SH.songs, ...SH.notes, ...SH.asks.filter((a) => a.a)].filter(
          (x) => fromHer(x) && Math.max(x.t || 0, x.at || 0) > (S.seenT || 0),
        ).length
      : 0;
  async function dbAdd(col, o) {
    if (!SH.ok) return toast("Base de données indisponible ici.");
    try {
      await BK.add(col, { ...o, t: Date.now() });
      tone("ok");
      return 1;
    } catch (e) {
      toast(
        e?.code === "quota_exceeded"
          ? "La base est pleine."
          : "Enregistrement refusé. As-tu le droit d'écrire ici ?",
      );
      return 0;
    }
  }
  async function dbDel(col, id) {
    try {
      await BK.del(col, id);
    } catch {
      toast("Suppression refusée.");
    }
  }
  const songRow = (s, k, del) => {
    const g = GRAD[k % GRAD.length],
      u = safeUrl(s.link);
    return `<div class="song"><span class="cov" style="--a:${g[0]};--b:${g[1]}">${esc(String(s.title || "?").trim()[0] || "?").toUpperCase()}</span><div><b lang="tr">${esc(s.title)}</b><span>${esc(s.artist || "")}${s.note ? (s.artist ? ", " : "") + esc(s.note) : ""}</span></div><div style="display:flex;gap:6px;align-items:center">${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${SH.owner && !SH.preview ? "Écouter" : "Dinle"}</a>` : ""}${del ? `<button class="x" data-del2="songs/${esc(s.id)}">${SH.owner && !SH.preview ? "Suppr." : "Sil"}</button>` : ""}</div></div>`;
  };

  V.isinsu = function () {
    const learned = items().filter((i) => (S.p[i.id]?.[0] || 0) >= 1 && !i.ns),
      src = (learned.length >= 5 ? learned : BASE.filter((i) => i.d === "gun"))
        .sort((a, b) => (S.p[a.id]?.[0] || 0) - (S.p[b.id]?.[0] || 0))
        .slice(0, 5);
    const m1 =
      S.m1 ||
      `Selam 😊 Bu cümleleri benim için sesli kaydeder misin? Önce yavaş, sonra normal hızda. Teşekkürler!\n\n${src.map((i, k) => k + 1 + ". " + i.tr[0]).join("\n")}`;
    const her = SH.words.filter(fromHer),
      asks = [...SH.asks].sort((a, b) => b.t - a.t),
      notes = SH.notes.filter(fromHer).sort((a, b) => b.t - a.t),
      songs = [...SH.songs].sort((a, b) => b.t - a.t);
    let h = `<h2 class="sec" style="margin-top:10px">Avec Işınsu</h2>`;
    if (!SH.ok)
      h += `<div class="card form"><h3>Espace partagé indisponible ici</h3><p>Ajoute ta config Supabase dans js/config.js (voir le README) pour partager des mots, des questions et une playlist avec elle. Sans ça, l\'app marche en solo.</p></div>`;
    else {
      h += `<div class="card form" style="background:linear-gradient(135deg,#ffe3ec,var(--card) 70%)"><div style="display:flex;gap:12px;align-items:center">${lale("happy", 48, "sway")}<div><h3>Son espace, en turc</h3><p style="font-size:.92rem">Envoie-lui le lien de l'app. Elle crée son compte, choisit "Je viens aider" et tape ce code :</p><div class="code">${esc(BK.code || "")}</div><p style="font-size:.92rem">Dans son espace, elle ajoute des mots, répond à tes questions, remplit la playlist et voit tes progrès.</p></div></div><button class="ghost" data-prev="1">Voir son espace</button></div>`;
      if (notes[0])
        h += `<div class="love"><small>Işınsu\'dan not, ${fmtD(notes[0].t)}</small><p lang="tr">${esc(notes[0].text)}</p></div>`;
      h += `<h2 class="sec">Demande-lui</h2><div class="card form"><div class="seg" style="margin:0">${[
        ["how", "Comment on dit... ?"],
        ["fix", "Corrige ma phrase"],
      ]
        .map(([k, n]) => `<button data-at="${k}" aria-pressed="${(S.at || "how") === k}">${n}</button>`)
        .join("")}</div>
  <textarea id="askq" placeholder="${(S.at || "how") === "how" ? "En français : 'Comment dit-on : tu es la plus belle ?'" : "En turc : écris ta phrase, elle la corrige"}" ${S.at === "fix" ? 'lang="tr"' : ""}></textarea><button class="btn" id="asksend">Envoyer à Işınsu</button>
  ${asks.length ? `<div>${asks.map((a) => `<div class="ask"><div style="display:flex;gap:8px;align-items:center;justify-content:space-between"><span class="tag ${a.type === "how" ? "d" : "p"}">${a.type === "how" ? "Comment on dit" : "Correction"}</span><span style="color:var(--soft);font-size:.82rem">${a.a ? "Répondu " + fmtD(a.at) : "En attente"}${mine(a) ? `, <button class="x" data-del2="asks/${esc(a.id)}">Suppr.</button>` : ""}</span></div><div class="qq" ${a.type === "fix" ? 'lang="tr"' : ""}>${esc(a.q)}</div>${a.a ? `<div class="aa" lang="tr">${esc(a.a)}${a.note ? `<br><small style="color:var(--soft)">${esc(a.note)}</small>` : ""}</div>${a.type === "how" ? `<small style="color:var(--ok);font-weight:700">Ajoutée à tes cartes \"De Işınsu\"</small>` : ""}` : ""}</div>`).join("")}</div>` : ""}</div>`;
      h += `<h2 class="sec">Ses ajouts</h2><div class="card" style="padding:4px 18px">${
        her.length
          ? her
              .sort((a, b) => b.t - a.t)
              .slice(0, 12)
              .map(
                (w) =>
                  `<div class="it"><button class="spk sm" data-sayt="${esc(w.tr)}" aria-label="Écouter">${I.spk}</button><div><b lang="tr">${esc(w.tr)}</b><span>${esc(w.fr || "(sens à lui demander)")}${w.note ? ", " + esc(w.note) : ""}</span></div><span class="tag ${(KIND_W[w.kind] || KIND_W.phrase)[2]}">${(KIND_W[w.kind] || KIND_W.phrase)[1]}</span></div>`,
              )
              .join("") +
            `<div style="padding:12px 0"><button class="btn" data-go="deck" data-deck="isn" style="width:100%">Apprendre ses ${her.length} ajout${her.length > 1 ? "s" : ""}</button></div>`
          : `<div class="empty">${lale("wow", 54)}<p>Rien pour l\'instant. Dès qu\'elle ajoute une phrase, un mot ou une expression, ça arrive ici et dans tes leçons.</p></div>`
      }</div>`;
    }
    h += `<h2 class="sec">Votre playlist</h2><div class="card" style="padding:4px 18px">${songs.map((s, k) => songRow(s, k, mine(s))).join("")}${STATIC_SONGS.map((s, k) => songRow({ title: s[0], note: "Recommandée dans son questionnaire" }, k + songs.length, 0)).join("")}</div>
 ${SH.ok ? `<div class="card form" style="margin-top:10px"><h3>Ajouter une chanson</h3><input type="text" id="sgt" placeholder="Titre" lang="tr" autocomplete="off"><input type="text" id="sga" placeholder="Artiste" autocomplete="off"><input type="text" id="sgl" placeholder="Lien YouTube ou Spotify (https://...)" autocomplete="off"><button class="btn tq" id="sgadd">Ajouter</button></div>` : ""}
 <h2 class="sec">Ses recommandations</h2><div class="card" style="padding:4px 18px">${[
   ["ask", "Aşk-ı Memnu", "Série, épisode 1 avec les sous-titres turcs"],
   ["iss", "Issız Adam", "Film, note 3 mots que tu entends"],
 ]
   .map(
     ([k, t, d]) =>
       `<label class="cult"><input type="checkbox" data-cu="${k}" ${S.cult[k] ? "checked" : ""}><span><b lang="tr">${t}</b><small>${d}</small></span></label>`,
   )
   .join("")}</div>
 <h2 class="sec">Messages prêts à envoyer</h2><div class="card mis"><h3>Demande-lui des vocaux</h3><p style="font-size:.93rem">Les 5 phrases que tu maîtrises le moins. Sa voix vaut mieux que n\'importe quelle voix de synthèse.</p><textarea id="m1" lang="tr">${esc(m1)}</textarea><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button class="btn tq" data-copy="m1" style="min-height:46px">Copier le message</button>${S.m1 ? `<button class="x" data-rst="m1">Réinitialiser</button>` : ""}<span class="ok" id="ok-m1"></span></div></div>`;
    return h;
  };

  const P = {
    rayan() {
      const st = SH.stats,
        notes = SH.notes.filter(mine).sort((a, b) => b.t - a.t);
      return `${SH.preview ? `<div class="banner">Aperçu de l\'espace d\'Işınsu. Ce que tu ajoutes ici sera signé par toi.<button data-prev="0">Quitter</button></div>` : ""}
 <section class="hero ph" style="grid-template-columns:minmax(0,1fr);background:radial-gradient(120% 90% at 100% 0%,#ff9a6a 0%,transparent 55%),linear-gradient(150deg,#ff4f87,#e3343a)"><div style="position:relative;z-index:1"><small>${greet()}, Işınsu</small><h1>Rayan Türkçe öğreniyor</h1><p>${st ? `Bugün ${st.day === dkey() ? st.today : 0} / ${st.goal} XP.` : "Henüz ilerleme yok."} Ona yardım etmek için aşağıdan bir şey ekle.</p>
 ${st ? `<div class="stat4"><div><b>${st.streak}</b><span>gün seri</span></div><div><b>${st.level}</b><span>seviye</span></div><div><b>${st.mastered}</b><span>öğrenilen</span></div><div><b>${st.xp}</b><span>XP</span></div></div>` : ""}</div>${lale("happy", 86, "sway")}</section>
 ${(() => {
   const g = gst();
   return g && g.st !== "over"
     ? `<button class="card gnow" data-gopen="1" style="margin-top:14px"><span class="gdot"></span><div><b>${GNAME[g.kind][1]}, Rayan ile</b><span>${turnLine(g)}</span></div><em>Aç</em></button>`
     : "";
 })()}
 ${st?.weak?.length ? `<h2 class="sec">Zorlandığı cümleler</h2><p class="lead">Bunları ona WhatsApp\'tan sesli gönderebilirsin: önce yavaş, sonra normal hızda.</p><div class="chips">${st.weak.map((w) => `<span lang="tr">${esc(w)}</span>`).join("")}</div>` : ""}
 ${st?.recent?.length ? `<h2 class="sec">Son öğrendikleri</h2><div class="chips">${st.recent.map((w) => `<span lang="tr">${esc(w)}</span>`).join("")}</div>` : ""}
 <h2 class="sec">Ona bir not bırak</h2><div class="card form"><textarea id="note" placeholder="Rayan\'ın ana sayfasında görünecek. Türkçe yaz!"></textarea><button class="btn" id="notesend" style="background:#ff4f87;box-shadow:0 4px 0 #c42d63">Notu gönder</button>
 ${notes
   .slice(0, 4)
   .map(
     (n) =>
       `<div class="ask"><div class="aa">${esc(n.text)}</div><small style="color:var(--soft)">${fmtD(n.t)}, <button class="x" data-del2="notes/${esc(n.id)}">Sil</button></small></div>`,
   )
   .join("")}</div>`;
    },
    ekle() {
      const k = S.wk || "phrase",
        w = SH.words.filter(mine).sort((a, b) => b.t - a.t);
      return `<h2 class="sec" style="margin-top:10px">Rayan\'a öğret</h2><p class="lead">Eklediğin her şey Rayan\'ın derslerine girer ve tekrar kartı olur.</p>
 <div class="card form"><div class="seg" style="margin:0">${Object.entries(KIND_W)
   .map(([x, n]) => `<button data-wk="${x}" aria-pressed="${k === x}">${n[0]}</button>`)
   .join("")}</div>
 <input type="text" id="wtr" lang="tr" placeholder="${k === "kelime" ? "Kelime, örneğin: tatlım" : k === "deyim" ? "Deyim, örneğin: Göz var nizam var" : "Cümle, örneğin: Bugün seni çok özledim"}" autocomplete="off">
 <input type="text" id="wfr" placeholder="Anlamı (Fransızca veya İngilizce)" autocomplete="off"><input type="text" id="wno" placeholder="Not: ne zaman kullanılır? (isteğe bağlı)" autocomplete="off">
 <button class="btn" id="wadd">Ekle</button></div>
 <h2 class="sec">Eklediklerin, ${w.length}</h2><div class="card" style="padding:4px 18px">${w.length ? w.map((x) => `<div class="it"><button class="spk sm" data-sayt="${esc(x.tr)}" aria-label="Dinle">${I.spk}</button><div><b lang="tr">${esc(x.tr)}</b><span>${esc(x.fr || "")}${x.note ? ", " + esc(x.note) : ""}</span></div><div style="display:grid;justify-items:end;gap:4px"><span class="tag ${(KIND_W[x.kind] || KIND_W.phrase)[2]}">${(KIND_W[x.kind] || KIND_W.phrase)[0]}</span><button class="x" data-del2="words/${esc(x.id)}">Sil</button></div></div>`).join("") : `<div class="empty">${lale("wow", 54)}<p>Henüz bir şey eklemedin. Her gün bir cümle bile çok işe yarar.</p></div>`}</div>`;
    },
    sorular() {
      const open = SH.asks.filter((a) => !a.a).sort((a, b) => a.t - b.t),
        done = SH.asks.filter((a) => a.a).sort((a, b) => b.at - a.at);
      return `<h2 class="sec" style="margin-top:10px">Rayan\'ın soruları</h2><p class="lead">Rayan nasıl söyleneceğini sorar ya da cümlesini düzeltmeni ister. Cevapların onun kartları olur.</p>
 ${open.length ? open.map((a) => `<div class="card form" style="margin-bottom:10px"><span class="tag ${a.type === "how" ? "d" : "p"}">${a.type === "how" ? "Türkçe nasıl denir?" : "Düzelt lütfen"}</span><div style="font-size:1.15rem;font-weight:700" ${a.type === "fix" ? 'lang="tr"' : ""}>${esc(a.q)}</div><textarea id="ans-${esc(a.id)}" lang="tr" placeholder="${a.type === "how" ? "Türkçesi..." : "Doğrusu..."}">${a.type === "fix" ? esc(a.q) : ""}</textarea><input type="text" id="anote-${esc(a.id)}" placeholder="Kısa açıklama (isteğe bağlı)" autocomplete="off"><button class="btn tq" data-answer="${esc(a.id)}">Cevapla</button></div>`).join("") : `<div class="card empty">${lale("happy", 60, "sway")}<p>Bekleyen soru yok. Rayan sorduğunda burada görünecek.</p></div>`}
 ${done.length ? `<h2 class="sec">Cevaplananlar</h2><div class="card" style="padding:4px 18px">${done.map((a) => `<div class="ask"><div class="qq">${esc(a.q)}</div><div class="aa" lang="tr">${esc(a.a)}</div></div>`).join("")}</div>` : ""}`;
    },
    muzik() {
      const songs = [...SH.songs].sort((a, b) => b.t - a.t);
      return `<h2 class="sec" style="margin-top:10px">Ortak çalma listesi</h2><p class="lead">Rayan\'ın dinlemesini istediğin şarkılar. Neden sevdiğini de yaz, motivasyon olur.</p>
 <div class="card form"><input type="text" id="sgt" placeholder="Şarkı adı" lang="tr" autocomplete="off"><input type="text" id="sga" placeholder="Sanatçı" autocomplete="off"><input type="text" id="sgl" placeholder="YouTube veya Spotify linki (https://...)" autocomplete="off"><input type="text" id="sgn" placeholder="Neden bu şarkı?" autocomplete="off"><button class="btn" id="sgadd">Listeye ekle</button></div>
 <div class="card" style="padding:4px 18px;margin-top:12px">${songs.length ? songs.map((s, k) => songRow(s, k, 1)).join("") : `<div class="empty">${lale("wow", 54)}<p>Liste boş. İlk şarkıyı sen ekle.</p></div>`}</div>`;
    },
  };
  const PTABS = [
    ["rayan", "Rayan", I.home],
    ["oyun", "Oyunlar", I.duo],
    ["ekle", "Ekle", I.cards],
    ["sorular", "Sorular", I.chat],
    ["muzik", "Müzik", I.play],
  ];
  P.oyun = () => `<h2 class="sec" style="margin-top:10px">Rayan ile oyna</h2>${lobbyHtml()}`;

  const GM = { open: false, local: null, tick: 0 };
  const myRole = () => (partner() ? "I" : "R");
  const NM = { R: "Rayan", I: "Işınsu" };
  const gt = (fr, tr) => (partner() ? tr : fr);
  const gst = () => (SH.ok ? SH.game : GM.local);
  const other = (r) => (r === "R" ? "I" : "R");
  const can = (r) => !SH.ok || myRole() === r;
  async function gSet(st) {
    st = { ...st, by: myRole(), t: Date.now() };
    if (SH.ok) {
      SH.game = st;
      gDraw();
      try {
        await BK.gameSet(st);
      } catch {
        toast(gt("La partie n'a pas pu être créée.", "Oyun başlatılamadı."));
      }
    } else {
      GM.local = st;
      gDraw();
    }
  }
  async function gPatch(p) {
    p = { ...p, by: myRole(), t: Date.now() };
    if (SH.ok) {
      SH.game = { ...SH.game, ...p };
      gDraw();
      try {
        await BK.gamePatch(p);
      } catch {
        toast(gt("Coup non envoyé, vérifie ta connexion.", "Hamle gönderilemedi."));
      }
    } else {
      GM.local = { ...GM.local, ...p };
      gDraw();
    }
  }
  function gameChanged(prev) {
    const g = SH.game;
    if (GM.open) return gDraw();
    if (g && g.by && g.by !== myRole() && (!prev || prev.t !== g.t)) {
      if (!prev || prev.kind !== g.kind || (g.st !== prev.st && (g.st === "play" || g.st === "set"))) {
        toast(
          gt(
            NM[g.by] + " t'attend pour une partie de " + GNAME[g.kind][0],
            NM[g.by] + " seni " + GNAME[g.kind][1] + " oynamaya çağırıyor",
          ),
          "play",
        );
        tone("win");
      }
      if (!L) render();
    }
  }
  const GNAME = {
    xox: ["Dil XOX", "Dil XOX"],
    hang: ["Pendu", "Adam Asmaca"],
    tabu: ["Taboo", "Anlat Bakalım"],
  };
  const ALPHA = "abcçdefgğhıijklmnoöpqrsştuüvwxyz".split("");
  const deacc = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  function lobbyHtml() {
    const g = gst(),
      live = g && g.st !== "over";
    const G = [
      [
        "xox",
        "#2f8ae0",
        I.xox,
        gt(
          "Morpion des langues : pour poser ta marque, traduis la phrase. Elle traduit du français, toi du turc.",
          "Dil morpionu: işaret koymak için cümleyi çevir. Sen Fransızcadan, Rayan Türkçeden.",
        ),
      ],
      [
        "hang",
        "#7a5cf0",
        I.balloon,
        gt(
          "Elle cache un mot turc, tu crèves des ballons à chaque erreur. Puis vous échangez.",
          "Bir kelime sakla, Rayan harf tahmin etsin. Her hata bir balon patlatır.",
        ),
      ],
      [
        "tabu",
        "#f08c1a",
        I.timer,
        gt(
          "60 secondes : elle fait deviner des mots en turc sans dire les mots interdits. Ou toi, pour t'entraîner à parler.",
          "60 saniye: yasak kelimeleri söylemeden anlat. Rayan da anlatabilir, konuşma pratiği olur.",
        ),
      ],
    ];
    return `${live ? `<button class="card gnow" data-gopen="1"><span class="gdot"></span><div><b>${gt("Partie en cours : ", "Devam eden oyun: ")}${GNAME[g.kind][partner() ? 1 : 0]}</b><span>${turnLine(g)}</span></div><em>${gt("Ouvrir", "Aç")}</em></button>` : ""}
 <div class="duo">${G.map(([k, c, ic, d]) => `<button class="game duo-g" data-gnew="${k}" style="--c:${c}"><i>${ic}</i><b>${GNAME[k][partner() ? 1 : 0]}</b><span>${d}</span></button>`).join("")}</div>
 <p class="lead" style="margin-top:10px">${SH.ok ? gt("Ça marche en direct sur vos deux téléphones. Ouvrez l'app chacun de votre côté.", "İki telefonda canlı çalışır. İkiniz de uygulamayı açın.") : gt("Sans compte partagé, vous jouez à deux sur ce téléphone.", "Ortak hesap yoksa bu telefonda birlikte oynarsınız.")}</p>`;
  }
  function turnLine(g) {
    if (!g) return "";
    if (g.kind === "xox")
      return g.win
        ? gt("Terminée", "Bitti")
        : can(g.turn)
          ? gt("À toi de jouer", "Sıra sende")
          : gt("Au tour de ", "Sıra ") + NM[g.turn] + gt("", "'da");
    if (g.kind === "hang")
      return g.st === "set"
        ? can(g.setter)
          ? gt("Choisis le mot", "Kelimeyi seç")
          : NM[g.setter] + gt(" choisit le mot", " kelimeyi seçiyor")
        : g.st === "play"
          ? can(other(g.setter))
            ? gt("À toi de deviner", "Tahmin et")
            : NM[other(g.setter)] + gt(" devine", " tahmin ediyor")
          : gt("Terminée", "Bitti");
    if (g.kind === "tabu")
      return g.st === "play"
        ? gt("Manche en cours", "Tur devam ediyor")
        : g.st === "ready"
          ? gt("Prêt à commencer", "Başlamaya hazır")
          : gt("Terminée", "Bitti");
    return "";
  }
  function gNew(kind) {
    const g = gst();
    if (g && g.st !== "over" && g.kind !== kind && !GM.confirm) {
      GM.confirm = kind;
      return openSheet(
        `<h2>${gt("Arrêter la partie en cours ?", "Devam eden oyun bitsin mi?")}</h2><p style="margin:8px 0 16px">${gt("Une seule partie à la fois. La partie de " + GNAME[g.kind][0] + " sera perdue.", "Aynı anda tek oyun. " + GNAME[g.kind][1] + " oyunu silinecek.")}</p><div class="sbtns"><button class="btn" data-gnew="${kind}">${gt("Nouvelle partie", "Yeni oyun")}</button><button class="ghost" data-gopen="1">${gt("Reprendre la partie", "Oyuna dön")}</button></div>`,
      );
    }
    GM.confirm = 0;
    closeSheet();
    const sc = g?.kind === kind && g.sc ? g.sc : { R: 0, I: 0 };
    if (kind === "xox") {
      const first = g?.kind === "xox" && g.first ? other(g.first) : "R";
      gSet({
        kind,
        st: "play",
        b: Array(9).fill(""),
        turn: first,
        first,
        q: null,
        last: null,
        win: null,
        sc,
      });
    }
    if (kind === "hang") {
      const setter = g?.kind === "hang" && g.setter ? other(g.setter) : "I";
      gSet({ kind, st: "set", setter, word: "", hint: "", gs: [], win: null, sc });
    }
    if (kind === "tabu") {
      const teller = g?.kind === "tabu" && g.teller ? g.teller : "I";
      gSet({
        kind,
        st: "ready",
        teller,
        deck: tabuDeck(teller),
        i: 0,
        ends: 0,
        rs: 0,
        log: [],
        g: null,
        best: g?.kind === "tabu" ? g.best || 0 : 0,
        sc,
      });
    }
    gOpen();
  }
  function gOpen() {
    closeSheet();
    GM.open = true;
    $("#gm").hidden = false;
    document.body.style.overflow = "hidden";
    gDraw();
    clearInterval(GM.tick);
    GM.tick = setInterval(() => {
      const g = gst();
      if (g?.kind === "tabu" && g.st === "play") tabuTick();
    }, 250);
  }
  function gClose() {
    GM.open = false;
    clearInterval(GM.tick);
    $("#gm").hidden = true;
    document.body.style.overflow = "";
    render();
  }

  function gDraw() {
    if (!GM.open) return;
    const g = gst(),
      b = $("#gmb");
    if (!g) {
      b.innerHTML = `<div class="empty">${lale("wow", 80)}<p>${gt("Pas de partie. Choisis un jeu.", "Oyun yok. Bir oyun seç.")}</p></div>`;
      return;
    }
    $("#gmt").textContent = GNAME[g.kind][partner() ? 1 : 0];
    $("#gms").innerHTML =
      `<span class="sp r">Rayan <b>${g.sc?.R || 0}</b></span><span class="sp i"><b>${g.sc?.I || 0}</b> Işınsu</span>`;
    const keep = $("#tg")?.value,
      ki = GM.di;
    GM.di = g.i;
    b.innerHTML = g.kind === "xox" ? xoxHtml(g) : g.kind === "hang" ? hangHtml(g) : tabuHtml(g);
    if (keep && $("#tg") && ki === g.i) $("#tg").value = keep;
    if (g.kind === "hang" && g.st === "set" && can(g.setter)) $("#hw")?.focus({ preventScroll: true });
    if ($("#tg")) $("#tg").focus({ preventScroll: true });
    tabuTick();
  }

  const LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  const winOf = (b) => {
    for (const l of LINES)
      if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[1]] === b[l[2]]) return { w: b[l[0]], l };
    return b.every(Boolean) ? { w: "draw", l: [] } : null;
  };
  function xoxQ(who, cell) {
    const pool = items().filter((i) => !i.ns && i.fr.length < 60),
      it = pick(pool);
    if (who === "R") return { who, cell, kind: "tr", text: it.tr[0], opts: chFor(it), right: it.fr };
    const others = shuf(pool.filter((x) => x.id !== it.id))
      .slice(0, 3)
      .map((x) => x.tr[0]);
    return { who, cell, kind: "fr", text: it.fr, opts: shuf([it.tr[0], ...others]), right: it.tr[0] };
  }
  function xoxHtml(g) {
    const w = g.win ? winOf(g.b) : null,
      me = can(g.turn);
    let h = `<p class="gst">${g.win ? (g.win === "draw" ? gt("Match nul !", "Berabere!") : gt(NM[g.win] + " gagne !", NM[g.win] + " kazandı!")) : me ? gt((SH.ok ? "À toi" : NM[g.turn] + ", à toi") + " : choisis une case", "Sıra " + (SH.ok ? "sende" : NM[g.turn] + "'da") + ": bir kare seç") : gt("Au tour de " + NM[g.turn], "Sıra " + NM[g.turn] + "'da")}</p>
 <div class="xb">${g.b.map((c, k) => `<button class="xc ${c ? "x" + c : ""} ${w?.l.includes(k) ? "wl" : ""} ${g.q?.cell === k ? "qc" : ""}" data-xc="${k}" ${c || g.win || g.q || !me ? "disabled" : ""} aria-label="Case ${k + 1}">${c ? (c === "R" ? I.xR : I.xI) : ""}</button>`).join("")}</div>`;
    if (g.last && !g.q)
      h += `<p class="glast">${NM[g.last.who]} : ${g.last.ok ? gt("bonne réponse, case prise.", "doğru, kareyi aldı.") : gt("raté, la case reste libre.", "yanlış, kare boş kaldı.")} <b lang="tr">${esc(g.last.tr || "")}</b>${g.last.fr ? " = " + esc(g.last.fr) : ""}</p>`;
    if (g.q) {
      const q = g.q,
        mine = can(q.who);
      h += `<div class="card gq rise"><span class="k" style="--kc:${q.who === "R" ? "#2f8ae0" : "#ff4f87"}">${mine ? (q.kind === "tr" ? gt("Traduis en français", "Fransızcaya çevir") : gt("Traduis en turc", "Türkçeye çevir")) : NM[q.who] + gt(" réfléchit...", " düşünüyor...")}</span>
  <div class="qt" ${q.kind === "tr" ? 'lang="tr"' : ""}>${esc(q.text)}${q.kind === "tr" ? ` <button class="spk sm" data-sayt="${esc(q.text)}" aria-label="Écouter">${I.spk}</button>` : ""}</div>
  <div class="ch">${q.opts.map((o, k) => `<button data-xa="${esc(o)}" ${mine ? "" : "disabled"} ${q.kind === "fr" ? 'lang="tr"' : ""}><kbd>${k + 1}</kbd>${esc(o)}</button>`).join("")}</div></div>`;
    }
    if (g.win)
      h += `<div class="gend">${lale(g.win === "draw" ? "wow" : "happy", 70, "dance")}<button class="btn" data-gnew="xox">${gt("Revanche", "Rövanş")}</button></div>`;
    return h;
  }
  function xoxCell(k) {
    const g = gst();
    if (!can(g.turn) || g.b[k] || g.q) return;
    tone("tap");
    const q = xoxQ(g.turn, k);
    gPatch({ q });
    if (q.kind === "tr") say(q.text);
  }
  function xoxAns(v, btn) {
    const g = gst(),
      q = g.q;
    if (!q || !can(q.who)) return;
    const ok = v === q.right;
    tone(ok);
    if (!ok && btn) btn.classList.add("wrongc");
    const b = [...g.b];
    if (ok) b[q.cell] = q.who;
    const w = winOf(b),
      sc = { ...g.sc };
    if (w && w.w !== "draw") sc[w.w] = (sc[w.w] || 0) + 1;
    const last = {
      who: q.who,
      ok,
      tr: q.kind === "tr" ? q.text : q.right,
      fr: q.kind === "tr" ? q.right : q.text,
    };
    setTimeout(
      () => {
        gPatch({ b, q: null, turn: other(q.who), last, win: w ? w.w : null, st: w ? "over" : "play", sc });
        if (w && w.w !== "draw") {
          confetti(120);
          tone("win");
        }
        if (q.kind === "fr" || !ok) say(last.tr);
      },
      ok ? 250 : 700,
    );
    if (ok && btn) btn.classList.add("good");
  }

  const hangNorm = (w, setter) => {
    w = trl(w.trim());
    return setter === "R" ? deacc(w) : w;
  };
  function hangHtml(g) {
    const guesser = other(g.setter),
      word = g.word || "",
      letters = [...word],
      gs = g.gs || [],
      bad = gs.filter((l) => !word.includes(l)),
      left = 7 - bad.length;
    if (g.st === "set") {
      if (!can(g.setter))
        return `<div class="empty">${lale("happy", 80, "sway")}<p>${NM[g.setter] + gt(" choisit un mot secret...", " gizli bir kelime seçiyor...")}</p></div>`;
      return `<p class="gst">${SH.ok ? "" : NM[g.setter] + ", "}${g.setter === "I" ? gt("choisis un mot turc", "Rayan için Türkçe bir kelime seç") : gt("choisis un mot français pour Işınsu", "choisis un mot français pour Işınsu")}${SH.ok ? "" : gt(" (l'autre ne regarde pas !)", " (diğeri bakmasın!)")}</p>
  <div class="card form"><input type="text" id="hw" ${g.setter === "I" ? 'lang="tr"' : ""} placeholder="${g.setter === "I" ? "Örneğin: dondurma" : "Par exemple : fromage"}" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="24" ${SH.ok ? "" : 'style="-webkit-text-security:disc"'}>
  <input type="text" id="hh" placeholder="${g.setter === "I" ? "İpucu (Fransızca): une glace" : "Indice (en turc) : peynir değil..."}" autocomplete="off" maxlength="60"><button class="btn" id="hgo">${gt("Cacher le mot", "Kelimeyi sakla")}</button>
  ${
    g.setter === "I"
      ? `<p style="font-size:.9rem">${gt("", "Fikir: ")}${shuf([
          "kedi",
          "çiçek",
          "gökkuşağı",
          "kahvaltı",
          "şemsiye",
          "dondurma",
          "kelebek",
          "deniz",
          "yıldız",
          "bisiklet",
        ])
          .slice(0, 4)
          .map((w) => `<button class="x" data-hs="${w}">${w}</button>`)
          .join(" ")}</p>`
      : ""
  }</div>`;
    }
    const done = g.st === "over",
      show = done || can(g.setter);
    let h = `<p class="gst">${done ? (g.win === guesser ? gt(NM[guesser] + " a trouvé !", NM[guesser] + " buldu!") : gt("Plus de ballons ! Le mot était :", "Balonlar bitti! Kelime:")) : can(guesser) ? gt("Devine le mot", "Kelimeyi tahmin et") : NM[guesser] + gt(" devine ton mot", " kelimeni tahmin ediyor")}</p>
 <div class="balloons">${Array.from({ length: 7 }, (_, k) => `<span class="bl ${k < left ? "" : "pop"}" style="--h:${[350, 200, 45, 280, 160, 20, 120][k]}"><i></i></span>`).join("")}${lale(left > 2 ? "happy" : left ? "wow" : "sad", 62, left > 2 ? "sway" : "")}</div>
 ${g.hint ? `<p class="ghint">${gt("Indice", "İpucu")} : <b>${esc(g.hint)}</b></p>` : ""}
 <div class="slots2" ${g.setter === "I" ? 'lang="tr"' : ""}>${letters.map((c) => (ALPHA.includes(c) ? `<span class="${gs.includes(c) ? "on" : show ? "ghost2" : ""}">${gs.includes(c) || show ? esc(c) : ""}</span>` : `<span class="sp2">${esc(c)}</span>`)).join("")}</div>`;
    if (!done)
      h += `<div class="kb">${ALPHA.map((l) => `<button data-hl="${l}" class="${gs.includes(l) ? (word.includes(l) ? "ok" : "no") : ""}" ${gs.includes(l) || !can(guesser) ? "disabled" : ""}>${l}</button>`).join("")}</div>`;
    else
      h += `<div class="gend"><button class="spk" data-sayt="${esc(word)}" aria-label="Écouter">${I.spk}</button><button class="btn" data-gnew="hang">${gt("Nouvelle manche, rôles inversés", "Yeni tur, roller değişsin")}</button></div>`;
    return h;
  }
  function hangSet() {
    const g = gst(),
      w = hangNorm($("#hw").value, g.setter);
    if (w.replace(/[^a-zçğıöşü]/g, "").length < 2)
      return toast(gt("Écris un mot d'au moins 2 lettres.", "En az 2 harfli bir kelime yaz."));
    gPatch({ st: "play", word: w, hint: $("#hh").value.trim(), gs: [] });
    tone("ok");
  }
  function hangLetter(l) {
    const g = gst(),
      guesser = other(g.setter);
    if (!can(guesser) || g.st !== "play" || (g.gs || []).includes(l)) return;
    const gs = [...(g.gs || []), l],
      word = g.word,
      ok = word.includes(l);
    tone(ok);
    const bad = gs.filter((x) => !word.includes(x)).length,
      won = [...word].every((c) => !ALPHA.includes(c) || gs.includes(c)),
      lost = bad >= 7,
      sc = { ...g.sc };
    if (won) sc[guesser] = (sc[guesser] || 0) + 1;
    if (lost) sc[g.setter] = (sc[g.setter] || 0) + 1;
    gPatch({ gs, ...(won || lost ? { st: "over", win: won ? guesser : g.setter, sc } : {}) });
    if (won) {
      confetti(120);
      tone("win");
      if (g.setter === "I") say(word);
    }
  }

  const TABU = [
    ["Çay", "thé", "içmek", "bardak", "sıcak"],
    ["Kahvaltı", "petit-déjeuner", "sabah", "yemek", "peynir"],
    ["Deniz", "la mer", "su", "mavi", "yüzmek"],
    ["Kedi", "chat", "hayvan", "miyav", "köpek"],
    ["İstanbul", "Istanbul", "şehir", "köprü", "Boğaz"],
    ["Telefon", "téléphone", "aramak", "mesaj", "ekran"],
    ["Uyku", "le sommeil", "yatak", "gece", "yorgun"],
    ["Yağmur", "la pluie", "su", "bulut", "şemsiye"],
    ["Doğum günü", "anniversaire", "pasta", "hediye", "yaş"],
    ["Futbol", "football", "top", "gol", "maç"],
    ["Okul", "école", "öğretmen", "ders", "öğrenci"],
    ["Araba", "voiture", "sürmek", "yol", "tekerlek"],
    ["Kahve", "café", "içmek", "Türk", "fincan"],
    ["Simit", "simit (pain au sésame)", "susam", "ekmek", "yuvarlak"],
    ["Baklava", "baklava", "tatlı", "fıstık", "şerbet"],
    ["Uçak", "avion", "uçmak", "havalimanı", "pilot"],
    ["Düğün", "mariage", "gelin", "damat", "evlenmek"],
    ["Kış", "hiver", "soğuk", "kar", "mevsim"],
    ["Plaj", "plage", "deniz", "kum", "güneş"],
    ["Ayna", "miroir", "bakmak", "yüz", "cam"],
    ["Ev", "maison", "oda", "yaşamak", "kapı"],
    ["Müzik", "musique", "şarkı", "dinlemek", "ses"],
    ["Pazar", "dimanche / marché", "gün", "hafta", "alışveriş"],
    ["Dondurma", "glace", "soğuk", "tatlı", "yaz"],
    ["Bilgisayar", "ordinateur", "ekran", "klavye", "internet"],
    ["Saat", "montre / heure", "zaman", "kol", "dakika"],
    ["Kitap", "livre", "okumak", "sayfa", "yazar"],
    ["Güneş", "soleil", "sarı", "sıcak", "gökyüzü"],
    ["Hediye", "cadeau", "vermek", "paket", "doğum günü"],
    ["Mutfak", "cuisine", "yemek", "ocak", "evde"],
  ];
  function tabuDeck(teller) {
    if (teller === "I") return shuf(TABU).map((c) => ({ w: c[0], fr: c[1], no: c.slice(2) }));
    const pool = items().filter((i) => !i.ns && i.tr[0].split(" ").length <= 3),
      l = pool.filter((i) => S.p[i.id]);
    return shuf(l.length >= 8 ? l : pool)
      .slice(0, 30)
      .map((i) => ({ w: i.tr[0], fr: i.fr, no: [] }));
  }
  const tLeft = (g) => Math.max(0, Math.ceil(((g.ends || 0) - Date.now()) / 1000));
  function tabuHtml(g) {
    const tell = can(g.teller),
      guesser = other(g.teller),
      c = g.deck[g.i];
    if (g.st === "ready")
      return `<div class="empty">${lale("happy", 86, "sway")}<p class="gst">${NM[g.teller] + gt(" fait deviner", " anlatıyor")}, ${NM[guesser] + gt(" devine", " tahmin ediyor")}.</p><p>${g.teller === "I" ? gt("Elle décrit le mot en turc sans dire les 3 mots interdits.", "Kelimeyi Türkçe anlat, 3 yasak kelimeyi söyleme.") : gt("Tu décris le mot en turc avec tes mots à toi. Elle devine.", "Rayan kelimeyi Türkçe anlatır, sen tahmin edersin.")} ${SH.ok ? gt("Appelez-vous ou soyez ensemble.", "Telefonda ya da yan yana oynayın.") : ""}</p>
  <div class="sbtns" style="width:100%">${tell ? `<button class="btn" id="tgo">${gt("Lancer les 60 secondes", "60 saniyeyi başlat")}</button>` : `<p>${gt("En attente de ", "Bekleniyor: ") + NM[g.teller]}</p>`}<button class="ghost" data-tswap="1">${gt("Inverser les rôles", "Rolleri değiştir")}</button></div></div>`;
    if (g.st === "over")
      return `<div class="gend" style="margin-top:0">${lale(g.rs >= 5 ? "happy" : "wow", 80, "dance")}<div class="big">${g.rs} ${gt("mot" + (g.rs > 1 ? "s" : ""), "kelime")}</div><p>${gt("Record : ", "Rekor: ") + (g.best || 0)}</p></div>
  <div class="card" style="padding:4px 16px;margin-top:12px">${g.log.map((x) => `<div class="it"><button class="spk sm" data-sayt="${esc(x.w)}" aria-label="Écouter">${I.spk}</button><div><b lang="tr">${esc(x.w)}</b><span>${esc(x.fr)}</span></div><span class="tag ${x.ok ? "d" : "p"}">${x.ok ? gt("trouvé", "bildi") : gt("passé", "pas")}</span></div>`).join("")}</div>
  <div class="sbtns"><button class="btn" data-gnew="tabu">${gt("Rejouer", "Tekrar")}</button><button class="ghost" data-tswap="1">${gt("Inverser les rôles", "Rolleri değiştir")}</button></div>`;
    const t = tLeft(g);
    let h = `<div class="tring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="tb"/><circle cx="60" cy="60" r="52" class="tf" id="tf" stroke-dasharray="${2 * Math.PI * 52}"/></svg><div><b id="tsec">${t}</b><span>${g.rs} ${gt("trouvé" + (g.rs > 1 ? "s" : ""), "bildi")}</span></div></div>`;
    if (tell)
      h += `<div class="tcard rise" lang="tr"><b>${esc(c.w)}</b>${c.no.length ? `<div>${c.no.map((n) => `<span>${esc(n)}</span>`).join("")}</div>` : `<p>${esc(c.fr)}</p>`}</div>
  ${g.g && g.g.i === g.i ? `<p class="glast">${NM[guesser]} : <b>${esc(g.g.text)}</b></p>` : ""}
  <div class="tbtn"><button class="ghost" data-tb="pass">${gt("Passer", "Pas")}</button><button class="ghost" data-tb="no" style="color:var(--bad)">${gt("Mot interdit", "Yasak!")}</button><button class="btn tq" data-tb="ok">${gt("Trouvé !", "Bildi!")}</button></div>`;
    else
      h += `<div class="tcard back"><b>?</b><p>${NM[g.teller] + gt(" te décrit un mot. Écoute et écris ta réponse.", " bir kelime anlatıyor. Dinle ve yaz.")}</p></div><form id="tf2" class="af"><input type="text" id="tg" lang="tr" placeholder="${gt("Ta réponse en turc", "Cevabın")}" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn">${gt("Proposer", "Gönder")}</button></form>`;
    return h;
  }
  function tabuTick() {
    const g = gst();
    if (!g || g.kind !== "tabu" || g.st !== "play") return;
    const t = Math.max(0, (g.ends - Date.now()) / 1000),
      f = $("#tf"),
      s = $("#tsec");
    if (f) {
      const C = 2 * Math.PI * 52;
      f.style.strokeDashoffset = C * (1 - t / 60);
      f.style.stroke = t < 10 ? "var(--bad)" : "var(--tq)";
    }
    if (s) s.textContent = Math.ceil(t);
    if (t <= 0 && can(g.teller) && !GM.ending) {
      GM.ending = 1;
      tone("win");
      gPatch({
        st: "over",
        best: Math.max(g.best || 0, g.rs),
        sc: { ...g.sc, [g.teller]: (g.sc?.[g.teller] || 0) + g.rs },
      }).then(() => (GM.ending = 0));
      if (g.rs >= 3) confetti(100);
    }
    if (can(g.teller) && g.g && g.g.i === g.i && g.g.t !== GM.lastG) {
      GM.lastG = g.g.t;
      const c = g.deck[g.i];
      if (strip(norm(g.g.text)) === strip(norm(c.w))) tabuMark("ok");
    }
  }
  function tabuMark(k) {
    const g = gst();
    if (!can(g.teller) || g.st !== "play") return;
    const c = g.deck[g.i],
      ok = k === "ok";
    tone(ok ? true : k === "no" ? false : "tap");
    const log = [...g.log, { w: c.w, fr: c.fr, ok }],
      rs = Math.max(0, g.rs + (ok ? 1 : k === "no" ? -1 : 0)),
      i = (g.i + 1) % g.deck.length;
    gPatch({ i, rs, log });
    if (ok) fly("+1", $('[data-tb="ok"]'));
  }
  function tabuStart() {
    const g = gst();
    if (!can(g.teller)) return;
    GM.ending = 0;
    gPatch({ st: "play", ends: Date.now() + 60000, rs: 0, log: [], i: 0, deck: tabuDeck(g.teller), g: null });
    tone("ok");
  }
  function tabuSwap() {
    const g = gst(),
      teller = other(g.teller);
    gPatch({ teller, st: "ready", deck: tabuDeck(teller), i: 0, rs: 0, log: [], g: null });
  }

  const settingsHtml =
    () => `<h2>Réglages</h2><div style="margin-top:8px"><div class="row"><span>Objectif quotidien</span><div class="seg" style="margin:0">${[30, 60, 100].map((n) => `<button data-goal="${n}" aria-pressed="${S.goal === n}">${n}</button>`).join("")}</div></div>
 <div style="padding:13px 0;border-top:1px solid var(--line)"><span style="font-weight:600">Voix</span>
 <div class="seg" style="margin:8px 0 6px"><button data-vm="cast" aria-pressed="${S.vmode !== "one"}">Plusieurs personnages</button><button data-vm="one" aria-pressed="${S.vmode === "one"}">Une seule voix</button></div>
 <small style="display:block;color:var(--soft)">${S.vmode !== "one" ? "Ayşe, Mehmet, Zeynep, Can, Elif, Emre et Nene parlent chacun à leur façon. Leur voix dépend de celles installées sur ton téléphone." : "Choisis la voix, de la plus naturelle à la plus robotique."}</small>
 ${S.vmode === "one" ? `<div class="vlist">${trVoices.map((x) => `<button data-bv="${esc(x.name)}" aria-pressed="${voice?.name === x.name}">${esc(x.name)}<small>${vrank(x) < 1 ? "naturelle" : vrank(x) < 2 ? "bonne" : "basique"}</small></button>`).join("")}</div>` : `<div class="cast">${CAST.map((c) => `<button data-cast="${CAST.indexOf(c)}" style="--c:${c.c}"><i>${c.n[0]}</i><span>${c.n}</span></button>`).join("")}</div>`}
 ${!trVoices.length ? `<p style="font-size:.9rem;margin-top:6px">${voiceKnown ? 'Aucune voix turque sur cet appareil. iPhone : Réglages > Accessibilité > Contenu énoncé > Voix > Turc, et prends les voix "améliorées". Android : Paramètres > Synthèse vocale > Google, télécharge le turc.' : "Voix du navigateur par défaut."}</p>` : `<p style="font-size:.85rem;margin-top:6px;color:var(--soft)">${trVoices.length} voix turque${trVoices.length > 1 ? "s" : ""} sur cet appareil. Sur ordinateur, Microsoft Edge propose des voix turques très naturelles.</p>`}
 <button class="ghost" id="vtest" style="margin-top:6px">Écouter</button></div>
 <div class="row"><label for="rate">Vitesse de la voix</label><input type="range" id="rate" min=".7" max="1.2" step=".05" value="${S.rate}"></div>
 <div class="row"><label for="snd">Sons et vibrations</label><input type="checkbox" class="sw" id="snd" ${S.snd ? "checked" : ""}></div>
 <div class="row"><span>Sauvegarde<small>Copie ta progression.</small></span><button class="ghost" id="bk">Copier</button></div>
 <div class="row"><span>Restaurer<small>Colle une sauvegarde.</small></span><button class="ghost" id="rs">Coller</button></div>
 <div id="rsrow" hidden style="display:grid;gap:10px;padding-bottom:12px"><textarea id="rstxt" placeholder="Colle ta sauvegarde ici"></textarea><button class="btn" id="rsgo">Restaurer</button></div>
 ${BK.kind === "supa" ? `<div class="row"><span>Compte<small>${esc(BK.name || "")}${SH.owner && BK.code ? ', code pour Işınsu : <b style="letter-spacing:.15em">' + esc(BK.code) + "</b>" : ""}</small></span><button class="ghost" id="logout">Se déconnecter</button></div><div class="row" style="display:grid;gap:8px"><span>Changer mon mot de passe</span><div style="display:flex;gap:8px"><input type="password" id="np" placeholder="Nouveau mot de passe" autocomplete="new-password" minlength="8"><button class="ghost" id="npgo">Valider</button></div></div>` : ""}
 <div class="row"><label for="na">Pas d'écoute pendant 1 h<small>Pour le métro ou la bibliothèque : les exercices audio passent en lecture.</small></label><input type="checkbox" class="sw" id="na" ${noAudio() ? "checked" : ""}></div>
 <div class="row"><span>Tout recommencer</span><button class="ghost" id="reset" style="color:var(--bad)">${resetArm ? "Confirmer" : "Remettre à zéro"}</button></div></div>`;
  const unitHtml = (d) => {
    const D = DECKS.find((x) => x[0] === d),
      l = deckItems(d),
      m = mastered(l),
      sn = l.filter((i) => S.p[i.id]).length;
    return `<div style="display:flex;gap:14px;align-items:center;margin-bottom:6px"><span class="node" style="--c:${COL[d]};width:56px;height:56px;box-shadow:none"><strong style="font-size:1.2rem">${DECKS.indexOf(D) + 1}</strong></span><div><h2>${D[1]}</h2><p>${D[2]}, ${sn}/${l.length} vues, ${m} maîtrisées</p></div></div>
 <div class="bar"><i style="width:${pct(sn, l.length)}%;background:${COL[d]}"></i></div>
 <div class="sbtns"><button class="btn" data-go="deck" data-deck="${d}">${sn < l.length ? "Apprendre la suite" : "Réviser ce paquet"}</button><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><button class="ghost" data-go="swipe" data-deck="${d}">Révision éclair</button><button class="ghost" data-go="match" data-deck="${d}">Paires</button></div></div>
 <div>${l
   .slice(0, 30)
   .map(
     (i) =>
       `<div class="it"><button class="spk sm" data-sayt="${esc(i.tr[0])}" aria-label="Écouter">${I.spk}</button><div><b lang="tr">${esc(i.tr[0])}</b><span>${esc(i.fr)}</span></div><div class="dots">${[1, 2, 3, 4, 5].map((k) => `<i class="${k <= (S.p[i.id]?.[0] || 0) ? "on" : ""}"></i>`).join("")}</div></div>`,
   )
   .join("")}</div>`;
  };

  const partner = () => !SH.owner || SH.preview;
  let pend = 0;
  // Barre d'onglets flottante : la pastille glisse d'un onglet à l'autre et se laisse attraper
  const TI = { idx: -1, x: null, w: 0, sp: null, drag: false };
  function indTarget(i) {
    const bs = $$("#tabs button"),
      b = bs[i];
    return b ? { x: b.offsetLeft + 4, w: b.offsetWidth - 8 } : null;
  }
  function putInd(x, w, sc = 1) {
    const el = $("#tind");
    if (!el) return;
    TI.x = x;
    if (w) TI.w = w;
    el.style.width = TI.w + "px";
    el.style.transform = `translateX(${x}px) scaleX(${sc})`;
  }
  function moveInd(v) {
    const t = indTarget(TI.idx);
    if (!t) return;
    TI.sp?.stop();
    if (TI.x === null || v === null) return putInd(t.x, t.w);
    TI.sp = spring(TI.x, t.x, v || 0, { response: 0.38, damping: 0.78 }, (x) =>
      putInd(x, t.w, 1 + Math.min(0.18, Math.abs(x - t.x) / 400)),
    );
  }
  addEventListener("resize", () => moveInd(null));
  {
    const bar = $("#tabs div"),
      tr = tracker();
    let sx = 0,
      on = false,
      x0 = 0;
    bar.addEventListener("pointerdown", (e) => {
      on = true;
      TI.drag = false;
      sx = e.clientX;
      x0 = TI.x ?? 0;
      tr.reset();
      tr.add(e.clientX, 0, e.timeStamp);
    });
    bar.addEventListener("pointermove", (e) => {
      if (!on) return;
      const dx = e.clientX - sx;
      if (!TI.drag && Math.abs(dx) < 10) return;
      if (!TI.drag) {
        TI.drag = true;
        bar.setPointerCapture(e.pointerId);
        TI.sp?.stop();
      }
      tr.add(e.clientX, 0, e.timeStamp);
      const max = bar.offsetWidth - TI.w - 4;
      let x = x0 + dx;
      if (x < 4) x = 4 - rubber(4 - x, 120);
      if (x > max) x = max + rubber(x - max, 120);
      putInd(x, 0, 1.08);
      const i = $$("#tabs button").findIndex(
        (b) => x + TI.w / 2 >= b.offsetLeft && x + TI.w / 2 < b.offsetLeft + b.offsetWidth,
      );
      $$("#tabs button").forEach((b, k) => b.classList.toggle("hov", k === i));
    });
    const end = (e) => {
      if (!on) return;
      on = false;
      if (!TI.drag) return;
      const v = tr.v()[0],
        px = TI.x + project(v, 0.99) + TI.w / 2,
        bs = $$("#tabs button");
      let best = 0;
      bs.forEach((b, k) => {
        if (
          Math.abs(b.offsetLeft + b.offsetWidth / 2 - px) <
          Math.abs(bs[best].offsetLeft + bs[best].offsetWidth / 2 - px)
        )
          best = k;
      });
      bs.forEach((b) => b.classList.remove("hov"));
      const k = bs[best].dataset.tab;
      tone("tap");
      if (k !== tab) {
        tab = k;
        render(1);
        scrollTo({ top: 0 });
      }
      moveInd(v);
      setTimeout(() => (TI.drag = false), 0);
    };
    bar.addEventListener("pointerup", end);
    bar.addEventListener("pointercancel", end);
    bar.addEventListener("click", (e) => TI.drag && e.stopPropagation(), true);
  }
  // Les compteurs défilent jusqu'à leur nouvelle valeur
  function countUp(el, ic, to) {
    const from = +(el.dataset.v ?? to);
    el.dataset.v = to;
    if (from === to || calm) return (el.innerHTML = ic + "<span>" + to + "</span>");
    el.innerHTML = ic + "<span></span>";
    const sp = el.lastChild,
      [f] = springFrames((x) => x, { response: 0.6 });
    let i = 0;
    const tick = () => {
      sp.textContent = Math.round(from + (to - from) * f[Math.min(i, f.length - 1)]);
      if (i++ < f.length) requestAnimationFrame(tick);
    };
    tick();
    springAnim(el, (x) => ({ transform: `scale(${1 + 0.12 * Math.sin(x * Math.PI)})` }), {
      response: 0.4,
      damping: 0.6,
    });
  }
  // Le haut de page se couvre d'une matière floue seulement quand le contenu passe dessous
  addEventListener("scroll", () => $("#top").classList.toggle("edge", scrollY > 4), { passive: true });
  function skeleton() {
    return `<div class="skel"><i style="height:190px"></i><i style="height:40px;width:70%"></i><i style="height:150px"></i><i style="height:120px"></i></div>`;
  }
  function render(anim) {
    const pa = partner(),
      T = pa ? PTABS : TABS,
      VV = pa ? P : V;
    if (!VV[tab]) tab = T[0][0];
    const ae = document.activeElement;
    if (!anim && ae && $("#view").contains(ae) && /INPUT|TEXTAREA/.test(ae.tagName) && ae.value) {
      pend = 1;
      return;
    }
    pend = 0;
    if (tab === "isinsu" && !pa) {
      S.seenT = Date.now();
      try {
        localStorage.setItem(KEY, JSON.stringify(S));
      } catch {}
    }
    const st = pa ? SH.stats : null;
    $("#streak").innerHTML = I.fire + (pa ? (st?.streak ?? 0) : streak());
    countUp($("#xpp"), I.gem, pa ? (st?.xp ?? 0) : S.xp);
    $("#gear").innerHTML = I.gear;
    document.documentElement.lang = pa ? "tr" : "fr";
    const nc = pa ? SH.asks.filter((a) => !a.a).length : newCount();
    $("#tabs div").style.gridTemplateColumns = `repeat(${T.length},minmax(0,1fr))`;
    const prevIdx = TI.idx;
    TI.idx = T.findIndex((t) => t[0] === tab);
    $("#tabs div").innerHTML =
      '<span id="tind" aria-hidden="true"></span>' +
      T.map(
        ([k, n, ic]) =>
          `<button data-tab="${k}" ${tab === k ? 'aria-current="page"' : ""}>${ic}${n}${nc && (k === "isinsu" || k === "sorular") && tab !== k ? '<i class="tabdot"></i>' : ""}</button>`,
      ).join("");
    const v = $("#view");
    v.innerHTML = VV[tab]();
    v.className = "";
    if (anim) {
      const dir = prevIdx < 0 || prevIdx === TI.idx ? 0 : TI.idx > prevIdx ? 1 : -1;
      springAnim(
        v,
        (x) => ({
          transform: `translateX(${(1 - x) * dir * 34}px) translateY(${dir ? 0 : (1 - x) * 10}px)`,
          opacity: Math.min(1, 0.2 + x),
        }),
        { response: 0.42 },
      );
    }
    moveInd(anim ? 0 : null);
  }
  document.addEventListener("focusout", () =>
    setTimeout(() => {
      if (pend && !$("#view").contains(document.activeElement)) render();
    }, 50),
  );
  async function copy(t) {
    try {
      await navigator.clipboard.writeText(t);
      return 1;
    } catch {
      return 0;
    }
  }

  document.addEventListener(
    "pointerdown",
    (e) => {
      const b = e.target.closest(".ch button:not(:disabled),.tl:not(:disabled),.mg button") || null;
      if (b && S.snd) tone("tap");
    },
    { passive: true },
  );
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("button,[data-cu]");
    if (!b) return;
    const d = b.dataset;
    if (d.prev) {
      SH.preview = d.prev === "1";
      tab = SH.preview ? "rayan" : "isinsu";
      render(1);
      scrollTo({ top: 0 });
    } else if (d.at) {
      S.at = d.at;
      save();
      render();
    } else if (b.id === "asksend") {
      const q = $("#askq").value.trim();
      if (!q) return toast("Écris ta question.");
      if (await dbAdd("asks", { type: S.at || "how", q, a: "", note: "", at: 0 })) {
        toast("Envoyé à Işınsu.", "star");
        fly("✓", b);
        $("#askq").value = "";
        render();
      }
    } else if (b.id === "sgadd") {
      const t = $("#sgt").value.trim(),
        l = $("#sgl").value.trim();
      if (!t) return toast(partner() ? "Şarkı adını yaz." : "Écris le titre.");
      if (l && !safeUrl(l))
        return toast(partner() ? "Link https:// ile başlamalı." : "Le lien doit commencer par https://");
      if (
        await dbAdd("songs", {
          title: t,
          artist: $("#sga").value.trim(),
          link: l,
          note: $("#sgn")?.value.trim() || "",
        })
      ) {
        confetti(50);
        $("#sgt").value = "";
        render();
      }
    } else if (b.id === "notesend") {
      const t = $("#note").value.trim();
      if (!t) return toast("Bir şey yaz.");
      if (await dbAdd("notes", { text: t.slice(0, 600) })) {
        confetti(60);
        toast("Not gönderildi.", "star");
        $("#note").value = "";
        render();
      }
    } else if (d.wk) {
      S.wk = d.wk;
      render();
    } else if (b.id === "wadd") {
      const tr = $("#wtr").value.trim();
      if (!tr) return toast("Türkçesini yaz.");
      if (
        await dbAdd("words", {
          kind: S.wk || "phrase",
          tr: tr.slice(0, 300),
          fr: $("#wfr").value.trim().slice(0, 300),
          note: $("#wno").value.trim().slice(0, 300),
        })
      ) {
        fly("+1", b);
        toast("Eklendi. Rayan'ın derslerine girecek.", "star");
        ["#wtr", "#wfr", "#wno"].forEach((s) => ($(s).value = ""));
        render();
      }
    } else if (d.answer) {
      const a = $("#ans-" + d.answer).value.trim();
      if (!a) return toast("Cevabı yaz.");
      try {
        await BK.update("asks", d.answer, {
          a: a.slice(0, 500),
          note: $("#anote-" + d.answer)
            .value.trim()
            .slice(0, 300),
          at: Date.now(),
          aby: SH.me,
        });
        tone("win");
        confetti(60);
        toast("Cevap gönderildi.", "star");
      } catch {
        toast("Gönderilemedi.");
      }
    } else if (d.del2) {
      const [c, id] = d.del2.split("/");
      dbDel(c, id);
    } else if (d.bv) {
      S.vs = "browser";
      S.bv = d.bv;
      pickVoice();
      save();
      $("#sb").innerHTML = settingsHtml();
      say("Merhaba! Bugün birlikte Türkçe çalışalım mı?");
    } else if (b.id === "vtest") castDemo(b);
    else if (d.vm) {
      S.vmode = d.vm;
      save();
      $("#sb").innerHTML = settingsHtml();
    } else if (d.cast) {
      const c = CAST[+d.cast];
      say(`Merhaba, ben ${c.n}. Nasılsın?`, 0, null, c);
    } else if (b.id === "npgo") changePassword();
    else if (b.id === "logout") logout();
    else if (d.gnew) gNew(d.gnew);
    else if (d.gopen) gOpen();
    else if (b.id === "gmx") gClose();
    else if (d.xc != null) xoxCell(+d.xc);
    else if (d.xa != null) xoxAns(d.xa, b);
    else if (d.hl) hangLetter(d.hl);
    else if (b.id === "hgo") hangSet();
    else if (d.hs) {
      $("#hw").value = d.hs;
    } else if (b.id === "tgo") tabuStart();
    else if (d.tb) tabuMark(d.tb);
    else if (d.tswap) tabuSwap();
    else if (d.al) {
      AT.lang = d.al;
      authDraw();
    } else if (d.role) {
      AT.role = d.role;
      BK.name = $("#an")?.value.trim() || BK.name;
      authDraw();
    } else if (b.id === "ago") spaceGo();
    else if (b.id === "skipa") {
      S.na = Date.now() + 36e5;
      save();
      toast("Audio coupé pendant 1 h.");
      L.q = L.q
        .map((e, k) => (k < L.i ? e : e.t in AUD ? (AUD[e.t] && e.i ? { ...e, t: AUD[e.t] } : null) : e))
        .filter(Boolean);
      show();
    } else if (d.tab) {
      if (tab !== d.tab) {
        tab = d.tab;
        resetArm = 0;
        render(1);
        scrollTo({ top: 0 });
      }
    } else if (d.go) {
      startLesson(d.go, d.deck);
    } else if (d.unit) {
      openSheet(unitHtml(d.unit));
    } else if (b.id === "gear") {
      openSheet(settingsHtml());
    } else if (d.claim) {
      const Q = qday();
      if (!Q.cl.includes(d.claim)) {
        Q.cl.push(d.claim);
        S.xp += 20;
        S.days[dkey()] = (S.days[dkey()] || 0) + 20;
        fly("+20", b);
        save();
        tone("win");
        confetti(70);
        setTimeout(() => render(), 250);
      }
    } else if (d.say != null && L) {
      const c = L.cur,
        t = c.e.t === "reply" && !c.ans ? c.say0 : c.e.t === "intro" ? c.e.i.tr[0] : c.say;
      say(t, d.say === "1", b.classList.contains("pbtn") || b.classList.contains("spk") ? b : null);
    } else if (d.sayt) {
      say(d.sayt, 0, b.classList.contains("spk") ? b : $(".spk", b));
    } else if (d.ch && L) answer(d.ch, b);
    else if (d.sh && L) answer(+d.sh, b);
    else if (d.m && L) matchTap(b);
    else if (d.swb && L) {
      const top = $('.fc[data-k="0"]');
      if (!top) return;
      if (d.swb === "0") {
        top.classList.toggle("flip");
        tone("tap");
      } else top.fling(+d.swb);
    } else if (d.k != null && L && L.cur?.e.t === "build" && !L.cur.ans) {
      const c = L.cur,
        k = +d.k;
      c.line = c.line.includes(k) ? c.line.filter((x) => x !== k) : [...c.line, k];
      if (!c.line.includes(k) || 1) say(c.tiles[k].t);
      drawTiles();
    } else if (d.sl != null && L && !L.cur.ans) {
      const c = L.cur;
      c.sel[+d.sl] = d.val;
      $$(`[data-sl="${d.sl}"]`).forEach((x) => x.setAttribute("aria-pressed", x === b));
      conjbUpd();
    } else if (d.key) {
      const i = $("#inp");
      if (i && !i.readOnly) {
        const p = i.selectionStart ?? i.value.length;
        i.value = i.value.slice(0, p) + d.key + i.value.slice(i.selectionEnd ?? p);
        i.focus();
        i.setSelectionRange(p + 1, p + 1);
        i.dispatchEvent(new Event("input", { bubbles: true }));
      }
    } else if (b.id === "hint") {
      const c = L.cur,
        w = c.e.i.tr[0];
      c.hint = Math.min(w.length, c.hint + Math.max(2, Math.ceil(w.length / 4)));
      const i = $("#inp");
      i.value = w.slice(0, c.hint);
      i.focus();
      i.dispatchEvent(new Event("input", { bubbles: true }));
    } else if (b.id === "go") {
      if (L.done) return closeLesson();
      const c = L.cur;
      if (c.e.t === "intro") {
        const i = c.e.i;
        if (!S.p[i.id]) {
          S.p[i.id] = [0, T0(), 0, 0];
          S.recent = [...(S.recent || []), i.tr[0]].slice(-12);
          L.newc++;
          addXP(2, b);
          save();
        }
        next();
      } else if (!c.ans) answer($("#inp")?.value || "", b);
      else next();
    } else if (b.id === "quit") closeLesson();
    else if (d.goal) {
      S.goal = +d.goal;
      save();
      $$("[data-goal]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      render();
    } else if (d.open) {
      open = open === d.open ? null : d.open;
      render();
    } else if (d.del) {
      S.c = S.c.filter((c) => c[0] !== d.del);
      delete S.p[d.del];
      save();
      render();
    } else if (b.id === "nadd") {
      const tr = $("#ntr").value.trim(),
        fr = $("#nfr").value.trim();
      if (!tr || !fr) return toast("Remplis le turc et le français.");
      S.c.push(["c" + Date.now(), tr, fr, $("#nno").value.trim()]);
      save();
      render();
      toast("Carte ajoutée à tes révisions.", "star");
    } else if (d.v) {
      vsel = d.v;
      render();
      say(inf(vsel));
    } else if (d.tn) {
      tsel = d.tn;
      render();
    } else if (d.les) {
      const k = d.les,
        has = S.tenses.includes(k);
      if (has && S.tenses.length === 1) return toast("Garde au moins un temps.");
      S.tenses = has ? S.tenses.filter((x) => x !== k) : [...S.tenses, k];
      save();
      render();
    } else if (d.copy) {
      const ok = await copy($("#" + d.copy).value);
      $("#ok-" + d.copy).textContent = ok
        ? "Copié. Colle-le-lui sur WhatsApp."
        : "Copie bloquée : sélectionne le texte.";
      if (ok) tone("ok");
      else $("#" + d.copy).select();
    } else if (d.rst) {
      delete S[d.rst];
      save();
      render();
    } else if (b.id === "bk") {
      const ok = await copy(JSON.stringify(S));
      toast(ok ? "Sauvegarde copiée." : "Copie bloquée par le navigateur.");
    } else if (b.id === "rs") {
      $("#rsrow").hidden = false;
      $("#rstxt").focus();
    } else if (b.id === "rsgo") {
      try {
        const d = JSON.parse($("#rstxt").value);
        if (!d.p) throw 0;
        S = fix(d);
        save();
        closeSheet();
        render();
        toast("Progression restaurée.");
      } catch {
        toast("Sauvegarde illisible.");
      }
    } else if (b.id === "reset") {
      if (!resetArm) {
        resetArm = 1;
        $("#sb").innerHTML = settingsHtml();
        return;
      }
      S = fix({});
      save();
      resetArm = 0;
      closeSheet();
      render();
      toast("Tout est remis à zéro.");
    }
  });
  document.addEventListener("submit", (e) => {
    if (e.target.id === "af") {
      e.preventDefault();
      authSubmit();
    }
    if (e.target.id === "tf2") {
      e.preventDefault();
      const g = gst(),
        x = $("#tg").value.trim();
      if (!x) return;
      $("#tg").value = "";
      gPatch({ g: { i: g.i, text: x.slice(0, 60), t: Date.now() } });
      tone("tap");
    }
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "inp" && L && !L.cur.ans) $("#go").disabled = !t.value.trim();
    else if (t.id === "qry") {
      qry = t.value;
      const p = t.selectionStart;
      render();
      const n = $("#qry");
      n.focus();
      n.setSelectionRange(p, p);
    } else if (t.id === "rate") {
      S.rate = +t.value;
      save();
    } else if (t.id === "snd") {
      S.snd = t.checked ? 1 : 0;
      save();
    } else if (t.id === "na") {
      S.na = t.checked ? Date.now() + 36e5 : 0;
      save();
      toast(t.checked ? "Audio coupé pendant 1 h." : "Audio réactivé.");
    } else if (/^m[1-4]$/.test(t.id)) {
      S[t.id] = t.value;
      save();
    } else if (t.dataset.cu) {
      S.cult[t.dataset.cu] = t.checked ? 1 : 0;
      save();
      if (t.checked) {
        tone("ok");
        fly("✓", t);
      }
    }
  });
  document.addEventListener("keydown", (e) => {
    if (!$("#sheet").hidden && e.key === "Escape") return closeSheet();
    if (GM.open) {
      if (e.key === "Escape") gClose();
      else if (/^[1-4]$/.test(e.key) && document.activeElement?.tagName !== "INPUT") {
        const c = $$("#gmb .ch button")[e.key - 1];
        c && !c.disabled && c.click();
      } else if (/^[a-zçğıöşü]$/i.test(e.key) && document.activeElement?.tagName !== "INPUT") {
        const k = $(`[data-hl="${trl(e.key)}"]`);
        k && !k.disabled && k.click();
      }
      return;
    }
    if (!L || $("#ls").hidden) return;
    if (e.key === "Enter") {
      const g = $("#go");
      if (!g.hidden && !g.disabled) {
        e.preventDefault();
        g.click();
      }
    } else if (e.key === "Escape") closeLesson();
    else if (L.mode === "swipe" && (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === " ")) {
      e.preventDefault();
      const top = $('.fc[data-k="0"]');
      if (!top) return;
      if (e.key === " ") top.classList.toggle("flip");
      else top.fling(e.key === "ArrowRight" ? 1 : -1);
    } else if (/^[1-4]$/.test(e.key) && document.activeElement?.id !== "inp") {
      const c = $$(".ch button")[e.key - 1];
      c && !c.disabled && c.click();
    }
  });

  qday();
  checkBadges();
  render();

  const COLS = ["words", "songs", "notes", "asks"];
  const BK = {
    kind: null,
    sb: null,
    space: null,
    role: null,
    code: null,
    name: "",
    async add(col, o) {
      const { error } = await this.sb.from(col).insert({ ...toRow(col, o), space_id: this.space });
      if (error) throw error;
      refetch(col);
    },
    async update(col, id, o) {
      const { error } = await this.sb.from(col).update(toRow(col, o)).eq("id", id);
      if (error) throw error;
      refetch(col);
    },
    async del(col, id) {
      const { error } = await this.sb.from(col).delete().eq("id", id);
      if (error) throw error;
      refetch(col);
    },
    async setStats(o) {
      await this.sb.from("stats").upsert({ space_id: this.space, data: o, t: o.t });
    },
    async gameSet(st) {
      const { error } = await this.sb.from("games").upsert({ space_id: this.space, state: st, t: st.t });
      if (error) throw error;
    },
    async gamePatch(p) {
      const { error } = await this.sb.rpc("game_patch", { p_space: this.space, p_patch: p });
      if (error) throw error;
    },
    async saveProgress() {
      if (this.kind === "supa") await this.sb.from("progress").upsert({ user_id: SH.me, data: S, t: S.t });
    },
  };
  const toRow = (col, o) => {
    const r = { ...o };
    delete r.by;
    if (col === "notes" && "text" in r) {
      r.body = r.text;
      delete r.text;
    }
    if ("at" in r) {
      r.answered_at = r.at;
      delete r.at;
    }
    if ("aby" in r) {
      r.answered_by = r.aby;
      delete r.aby;
    }
    return r;
  };
  const fromRow = (r) => ({ ...r, by: r.author, text: r.body, at: r.answered_at, aby: r.answered_by });
  async function refetch(col) {
    if (BK.kind !== "supa") return;
    const { data } = await BK.sb
      .from(col)
      .select("*")
      .eq("space_id", BK.space)
      .order("t", { ascending: false })
      .limit(500);
    if (data) {
      SH[col] = data.map(fromRow);
      if (!L) render();
    }
  }
  let syncT;
  function scheduleSync() {
    if (!BK.kind) return;
    clearTimeout(syncT);
    syncT = setTimeout(() => BK.saveProgress().catch(() => {}), 1200);
  }

  // Connexion, inscription avec code, mot de passe oublié
  const AT = { step: "login", err: "", info: "", busy: 0, lang: "fr", email: "", name: "", cd: 0 };
  const tt = (fr, tr) => (AT.lang === "tr" ? tr : fr);
  function authShow(step) {
    const a = $("#auth");
    a.hidden = false;
    document.body.style.overflow = "hidden";
    AT.step = step;
    authDraw();
  }
  const pwScore = (p) =>
    !p
      ? 0
      : Math.min(
          4,
          (p.length >= 8) + (p.length >= 12) + (/[A-Z]/.test(p) && /[a-z]/.test(p)) + /[\d\W]/.test(p),
        );
  const PW = [
    ["", ""],
    ["Faible", "Zayıf"],
    ["Moyen", "Orta"],
    ["Bon", "İyi"],
    ["Très bon", "Çok iyi"],
  ];
  const pwField = (id, ph, ac, meter) =>
    `<label class="pw"><input type="password" id="${id}" placeholder="${ph}" autocomplete="${ac}" minlength="8" required><button type="button" class="eye" data-eye="${id}" aria-label="${tt("Afficher le mot de passe", "Şifreyi göster")}">${I.eye}</button></label>${meter ? `<div class="meter" id="pwm"><i></i><span></span></div>` : ""}`;
  function authDraw() {
    const s = AT.step,
      a = $("#authin"),
      busy = AT.busy ? "disabled" : "";
    const head = (t, p) => `<h2>${t}</h2>${p ? `<p class="asub">${p}</p>` : ""}`;
    let h = `<div class="alang"><button data-al="fr" aria-pressed="${AT.lang === "fr"}">Français</button><button data-al="tr" aria-pressed="${AT.lang === "tr"}">Türkçe</button></div>
    <div class="abrand">${lale("happy", 76, "sway")}<h1>Seninle</h1><p>${tt("Apprendre le turc à deux", "Türkçeyi birlikte öğrenmek")}</p></div><div class="acard">`;
    if (s === "login" || s === "signup")
      h += `<div class="atabs" role="tablist"><button role="tab" data-as="login" aria-selected="${s === "login"}">${tt("Connexion", "Giriş")}</button><button role="tab" data-as="signup" aria-selected="${s === "signup"}">${tt("Inscription", "Kayıt")}</button></div>`;
    if (s === "login")
      h += `<form id="af" class="af" novalidate><label class="fl">${tt("E-mail", "E-posta")}<input type="email" id="ae" autocomplete="email" inputmode="email" value="${esc(AT.email)}" required></label>
      <label class="fl">${tt("Mot de passe", "Şifre")}${pwField("ap", "", "current-password")}</label>
      <button type="button" class="x right" data-as="forgot">${tt("Mot de passe oublié ?", "Şifremi unuttum")}</button>
      <button class="btn" ${busy}>${AT.busy ? tt("Connexion...", "Giriş yapılıyor...") : tt("Se connecter", "Giriş yap")}</button></form>`;
    else if (s === "signup")
      h += `<form id="af" class="af" novalidate><label class="fl">${tt("Prénom", "Ad")}<input type="text" id="an0" autocomplete="given-name" value="${esc(AT.name)}" required maxlength="40"></label>
      <label class="fl">${tt("E-mail", "E-posta")}<input type="email" id="ae" autocomplete="email" inputmode="email" value="${esc(AT.email)}" required></label>
      <label class="fl">${tt("Mot de passe", "Şifre")}${pwField("ap", tt("8 caractères minimum", "En az 8 karakter"), "new-password", 1)}</label>
      <label class="fl">${tt("Confirme le mot de passe", "Şifreyi tekrarla")}${pwField("ap2", "", "new-password")}</label>
      <button class="btn" ${busy}>${AT.busy ? tt("Création...", "Oluşturuluyor...") : tt("Créer mon compte", "Hesap oluştur")}</button>
      <p class="small">${tt("Tu vas recevoir un code par e-mail pour confirmer ton adresse.", "E-postana bir doğrulama kodu gelecek.")}</p></form>`;
    else if (s === "verify" || s === "reset")
      h += `${head(s === "verify" ? tt("Vérifie ton e-mail", "E-postanı doğrula") : tt("Nouveau mot de passe", "Yeni şifre"), tt("Code envoyé à ", "Kod gönderildi: ") + `<b>${esc(AT.email)}</b>`)}
      <form id="af" class="af" novalidate><input type="text" id="otp" class="otp" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="10" placeholder="••••••" aria-label="${tt("Code reçu par e-mail", "E-postadaki kod")}">
      ${s === "reset" ? `<label class="fl">${tt("Nouveau mot de passe", "Yeni şifre")}${pwField("ap", tt("8 caractères minimum", "En az 8 karakter"), "new-password", 1)}</label><label class="fl">${tt("Confirme", "Tekrarla")}${pwField("ap2", "", "new-password")}</label>` : ""}
      <button class="btn" ${busy}>${AT.busy ? tt("Vérification...", "Doğrulanıyor...") : s === "verify" ? tt("Confirmer", "Doğrula") : tt("Changer le mot de passe", "Şifreyi değiştir")}</button></form>
      <div class="arow"><button class="x" id="resend" ${AT.cd > 0 ? "disabled" : ""}>${AT.cd > 0 ? tt(`Renvoyer le code dans ${AT.cd} s`, `${AT.cd} sn sonra tekrar gönder`) : tt("Renvoyer le code", "Kodu tekrar gönder")}</button><button class="x" data-as="login">${tt("Retour", "Geri")}</button></div>
      <p class="small">${tt("Pas reçu ? Regarde dans les spams.", "Gelmedi mi? Spam klasörüne bak.")}</p>`;
    else if (s === "forgot")
      h += `${head(tt("Mot de passe oublié", "Şifremi unuttum"), tt("On t'envoie un code pour en choisir un nouveau.", "Yeni şifre için sana bir kod gönderelim."))}
      <form id="af" class="af" novalidate><label class="fl">${tt("E-mail", "E-posta")}<input type="email" id="ae" autocomplete="email" inputmode="email" value="${esc(AT.email)}" required></label>
      <button class="btn" ${busy}>${tt("Envoyer le code", "Kodu gönder")}</button></form><div class="arow"><button class="x" data-as="login">${tt("Retour à la connexion", "Girişe dön")}</button></div>`;
    else if (s === "space")
      h += `${head(tt("Dernière étape", "Son adım"), tt("Dis-nous qui tu es.", "Kim olduğunu söyle."))}<div class="af"><label class="fl">${tt("Prénom", "Ad")}<input type="text" id="an" autocomplete="given-name" value="${esc(BK.name || AT.name)}" maxlength="40"></label>
      <div class="role"><button data-role="learner" aria-pressed="${AT.role === "learner"}"><b>${tt("J'apprends le turc", "Türkçe öğreniyorum")}</b><span>${tt("Je crée notre espace et j'invite l'autre", "Ortak alanı ben açıyorum")}</span></button><button data-role="partner" aria-pressed="${AT.role === "partner"}"><b>${tt("Je viens aider", "Yardım etmeye geldim")}</b><span>${tt("J'ai reçu un code", "Bana bir kod verildi")}</span></button></div>
      ${AT.role === "partner" ? `<input type="text" id="ac" class="otp" placeholder="ABC123" autocapitalize="characters" maxlength="6" aria-label="${tt("Code d'invitation", "Davet kodu")}">` : ""}
      <button class="btn" id="ago" ${AT.role && !AT.busy ? "" : "disabled"}>${tt("C'est parti", "Başlayalım")}</button></div><div class="arow"><button class="x" id="logout">${tt("Changer de compte", "Hesap değiştir")}</button></div>`;
    else if (s === "config")
      h += `${head(tt("Configuration à corriger", "Ayar hatası"), esc(AT.err))}<p class="small">${tt("Ouvre js/config.js et vérifie l'URL et la clé (voir le README).", "js/config.js dosyasını kontrol et.")}</p>`;
    h += `</div>${s !== "config" ? `<p class="aerr" role="alert">${esc(AT.err)}</p><p class="ainfo" role="status">${esc(AT.info)}</p>` : ""}`;
    const keep = {};
    a.querySelectorAll("input").forEach((x) => x.id && (keep[x.id] = x.value));
    const was = document.activeElement?.id;
    a.innerHTML = h;
    a.querySelectorAll("input").forEach((x) => {
      if (keep[x.id] && !x.value) x.value = keep[x.id];
    });
    if (was && $("#" + was)) return $("#" + was).focus({ preventScroll: true });
    const f = $("#otp") || $("#an0") || $("#ae");
    if (f && !f.value) f.focus({ preventScroll: true });
  }
  function authErr(e) {
    const m = String(e?.message || e || ""),
      st = e?.status;
    if (/invalid login/i.test(m))
      return tt("E-mail ou mot de passe incorrect.", "E-posta veya şifre yanlış.");
    if (/not confirmed/i.test(m))
      return tt("Adresse pas encore confirmée. Entre le code reçu.", "Adres henüz doğrulanmadı. Kodu gir.");
    if (/already registered|already been registered|exists/i.test(m))
      return tt(
        "Un compte existe déjà avec cet e-mail. Connecte-toi.",
        "Bu e-posta ile hesap var. Giriş yap.",
      );
    if (st === 429 || /rate limit|too many|seconds/i.test(m))
      return tt("Trop d'essais. Attends une minute et réessaie.", "Çok fazla deneme. Bir dakika bekle.");
    if (/token|otp|expired/i.test(m))
      return tt("Code incorrect ou expiré.", "Kod yanlış veya süresi dolmuş.");
    if (/signups? not allowed|disabled/i.test(m))
      return tt(
        "Les inscriptions sont fermées. Demande à Rayan de créer ton compte.",
        "Kayıtlar kapalı. Hesabını Rayan açsın.",
      );
    if (/password/i.test(m) && /least|short|weak/i.test(m))
      return tt("Mot de passe trop court ou trop simple.", "Şifre çok kısa veya basit.");
    if (/invalid path|failed to fetch|network|load failed/i.test(m))
      return tt(
        "Impossible de joindre Supabase. Vérifie l'URL dans js/config.js et ta connexion.",
        "Supabase'e bağlanılamıyor. URL'yi kontrol et.",
      );
    if (/email/i.test(m) && /invalid/i.test(m)) return tt("Adresse e-mail invalide.", "Geçersiz e-posta.");
    return m || tt("Une erreur est survenue.", "Bir hata oluştu.");
  }
  function cooldown() {
    AT.cd = 60;
    const t = setInterval(() => {
      AT.cd--;
      const b = $("#resend");
      if (b) {
        b.disabled = AT.cd > 0;
        b.textContent =
          AT.cd > 0
            ? tt(`Renvoyer le code dans ${AT.cd} s`, `${AT.cd} sn sonra tekrar gönder`)
            : tt("Renvoyer le code", "Kodu tekrar gönder");
      }
      if (AT.cd <= 0) clearInterval(t);
    }, 1000);
  }
  const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
  async function authRun(fn) {
    AT.busy = 1;
    AT.err = AT.info = "";
    authDraw();
    try {
      const r = await fn();
      if (r?.error) throw r.error;
      return r || {};
    } catch (e) {
      AT.err = authErr(e);
      return null;
    } finally {
      AT.busy = 0;
      if (!$("#auth").hidden) authDraw();
    }
  }
  function checkPw() {
    const p = $("#ap").value,
      p2 = $("#ap2")?.value;
    if (p.length < 8)
      return tt("Le mot de passe doit faire au moins 8 caractères.", "Şifre en az 8 karakter olmalı.");
    if (p2 !== undefined && p !== p2)
      return tt("Les deux mots de passe ne sont pas pareils.", "Şifreler aynı değil.");
    return "";
  }
  async function authSubmit() {
    const s = AT.step,
      ae = $("#ae");
    if (ae) AT.email = ae.value.trim().toLowerCase();
    if (ae && !emailOk(AT.email)) {
      AT.err = tt("Adresse e-mail invalide.", "Geçersiz e-posta.");
      return authDraw();
    }
    if (s === "login") {
      const p = $("#ap").value;
      const r = await authRun(() => BK.sb.auth.signInWithPassword({ email: AT.email, password: p }));
      if (!r && /confirm/i.test(AT.err)) {
        await BK.sb.auth.resend({ type: "signup", email: AT.email });
        cooldown();
        return authShow("verify");
      }
      if (r?.data?.session) await supaReady(r.data.session);
    } else if (s === "signup") {
      AT.name = $("#an0").value.trim();
      if (!AT.name) {
        AT.err = tt("Écris ton prénom.", "Adını yaz.");
        return authDraw();
      }
      const bad = checkPw();
      if (bad) {
        AT.err = bad;
        return authDraw();
      }
      const p = $("#ap").value;
      const r = await authRun(() =>
        BK.sb.auth.signUp({ email: AT.email, password: p, options: { data: { name: AT.name } } }),
      );
      if (!r) return;
      if (r.data?.user && !r.data.user.identities?.length) {
        AT.err = authErr("already registered");
        AT.step = "login";
        return authDraw();
      }
      if (r.data?.session) return supaReady(r.data.session);
      cooldown();
      authShow("verify");
    } else if (s === "verify") {
      const code = $("#otp").value.replace(/\D/g, "");
      if (code.length < 6) {
        AT.err = tt("Entre le code reçu par e-mail.", "E-postadaki kodu gir.");
        return authDraw();
      }
      const r = await authRun(() => BK.sb.auth.verifyOtp({ email: AT.email, token: code, type: "signup" }));
      if (r?.data?.session) await supaReady(r.data.session);
    } else if (s === "forgot") {
      const r = await authRun(() => BK.sb.auth.resetPasswordForEmail(AT.email));
      if (!r) return;
      cooldown();
      authShow("reset");
    } else if (s === "reset") {
      const code = $("#otp").value.replace(/\D/g, ""),
        bad = code.length < 6 ? tt("Entre le code reçu par e-mail.", "E-postadaki kodu gir.") : checkPw();
      if (bad) {
        AT.err = bad;
        return authDraw();
      }
      const p = $("#ap").value;
      const r = await authRun(async () => {
        const v = await BK.sb.auth.verifyOtp({ email: AT.email, token: code, type: "recovery" });
        if (v.error) return v;
        const u = await BK.sb.auth.updateUser({ password: p });
        return u.error ? u : v;
      });
      if (r?.data?.session) {
        toast(tt("Mot de passe changé.", "Şifre değişti."), "star");
        await supaReady(r.data.session);
      }
    }
  }
  async function resendCode() {
    if (AT.cd > 0) return;
    const r = await authRun(() =>
      AT.step === "reset"
        ? BK.sb.auth.resetPasswordForEmail(AT.email)
        : BK.sb.auth.resend({ type: "signup", email: AT.email }),
    );
    if (r) {
      AT.info = tt("Nouveau code envoyé.", "Yeni kod gönderildi.");
      cooldown();
      authDraw();
    }
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("#auth button");
    if (!b) return;
    if (b.dataset.as) {
      AT.err = AT.info = "";
      const ae = $("#ae");
      if (ae) AT.email = ae.value.trim();
      authShow(b.dataset.as);
    } else if (b.dataset.eye) {
      const i = $("#" + b.dataset.eye);
      i.type = i.type === "password" ? "text" : "password";
      b.classList.toggle("on", i.type === "text");
    } else if (b.id === "resend") resendCode();
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "ap" && $("#pwm")) {
      const sc = pwScore(e.target.value),
        m = $("#pwm");
      m.dataset.s = sc;
      m.querySelector("span").textContent = e.target.value ? PW[sc][AT.lang === "tr" ? 1 : 0] : "";
    }
    if (e.target.id === "otp") e.target.value = e.target.value.replace(/\D/g, "");
    if (e.target.id === "ac") e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  });
  async function changePassword() {
    const p = $("#np").value;
    if (p.length < 8) return toast("8 caractères minimum.");
    const { error } = await BK.sb.auth.updateUser({ password: p });
    if (error) return toast(authErr(error));
    $("#np").value = "";
    toast("Mot de passe changé.", "star");
  }
  async function spaceGo() {
    const n = $("#an").value.trim();
    if (!n) {
      AT.err = tt("Écris ton prénom.", "Adını yaz.");
      return authDraw();
    }
    const code = ($("#ac")?.value || "").trim().toUpperCase();
    if (AT.role === "partner" && code.length !== 6) {
      AT.err = tt("Le code fait 6 caractères.", "Kod 6 karakter olmalı.");
      return authDraw();
    }
    BK.name = n;
    const r = await authRun(() =>
      AT.role === "learner"
        ? BK.sb.rpc("create_space", { p_name: n })
        : BK.sb.rpc("join_space", { p_code: code, p_name: n }),
    );
    if (!r) {
      if (/code introuvable/i.test(AT.err))
        AT.err = tt("Code introuvable. Vérifie-le avec Rayan.", "Kod bulunamadı. Rayan'a sor.");
      else if (/function|schema cache/i.test(AT.err))
        AT.err = tt(
          "La base n'est pas prête : lance supabase/schema.sql dans le SQL Editor.",
          "Veritabanı hazır değil.",
        );
      return authDraw();
    }
    await supaReady((await BK.sb.auth.getSession()).data.session);
  }
  async function supaReady(session) {
    if (!session) return authShow("login");
    SH.me = session.user.id;
    const { data: sp } = await BK.sb.rpc("my_space");
    const m = sp?.[0];
    if (!m) return authShow("space");
    BK.space = m.space_id;
    BK.role = m.role;
    BK.code = m.invite_code;
    BK.name = m.name || "";
    SH.owner = m.role === "learner";
    SH.ok = true;
    if (!SH.owner) tab = "rayan";
    $("#auth").hidden = true;
    document.body.style.overflow = "";
    $("#view").innerHTML = skeleton();
    if (SH.owner) {
      const { data } = await BK.sb.from("progress").select("data,t").eq("user_id", SH.me).maybeSingle();
      if (data && (data.t || 0) > (S.t || 0)) {
        S = fix(data.data);
        pickVoice();
        try {
          localStorage.setItem(KEY, JSON.stringify(S));
        } catch {}
      } else if (!data || (data.t || 0) < (S.t || 0)) scheduleSync();
    }
    await Promise.all(COLS.map(refetch));
    const st = async () => {
      const { data } = await BK.sb.from("stats").select("data").eq("space_id", BK.space).maybeSingle();
      SH.stats = data?.data || null;
      if (!SH.owner) render();
    };
    await st();
    const gf = async () => {
      const { data } = await BK.sb.from("games").select("state").eq("space_id", BK.space).maybeSingle();
      const prev = SH.game;
      SH.game = data?.state || null;
      gameChanged(prev);
    };
    await gf();
    const ch = BK.sb.channel("space-" + BK.space);
    ch.on(
      "postgres_changes",
      { event: "*", schema: "public", table: "games", filter: "space_id=eq." + BK.space },
      gf,
    );
    COLS.forEach((c) =>
      ch.on(
        "postgres_changes",
        { event: "*", schema: "public", table: c, filter: "space_id=eq." + BK.space },
        () => refetch(c),
      ),
    );
    ch.on(
      "postgres_changes",
      { event: "*", schema: "public", table: "stats", filter: "space_id=eq." + BK.space },
      st,
    ).subscribe();
    render(1);
    if (SH.owner) setTimeout(pushStats, 1500);
  }
  // Accepte l'URL du projet même collée avec /rest/v1 ou depuis le tableau de bord
  function normUrl(u) {
    u = String(u || "").trim();
    const m = u.match(/([a-z0-9]{15,})\.supabase\.(co|in)/i) || u.match(/project\/([a-z0-9]{15,})/i);
    if (m) return "https://" + m[1].toLowerCase() + ".supabase.co";
    return u.replace(/\/(rest|auth|realtime)\/v1.*$/i, "").replace(/\/+$/, "");
  }
  function configProblem(url, key) {
    key = String(key || "").trim();
    if (!/^https:\/\/[^/]+$/.test(url))
      return "L'URL Supabase n'est pas bonne. Elle doit ressembler à https://xxxx.supabase.co";
    if (/^sb_secret_/.test(key))
      return "Tu as mis la clé secrète. Remplace-la tout de suite par la clé anon ou publishable : la clé secrète donne accès à toute la base.";
    try {
      const role = JSON.parse(atob(key.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).role;
      if (role === "service_role")
        return "Tu as mis la clé service_role. Remplace-la par la clé anon : celle-ci donne accès à toute la base.";
    } catch {}
    if (!/^eyJ|^sb_publishable_/.test(key))
      return "La clé Supabase ne semble pas bonne. Prends la clé anon (elle commence par eyJ).";
    return "";
  }
  async function bootSupa() {
    BK.kind = "supa";
    try {
      await new Promise((ok, no) => {
        const s = document.createElement("script");
        s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/dist/umd/supabase.min.js";
        s.onload = ok;
        s.onerror = no;
        document.head.append(s);
      });
      const url = normUrl(SUPABASE_URL),
        why = configProblem(url, SUPABASE_KEY);
      if (why) {
        AT.err = why;
        return authShow("config");
      }
      BK.sb = supabase.createClient(url, SUPABASE_KEY.trim());
      const { data } = await BK.sb.auth.getSession();
      await supaReady(data.session);
    } catch (e) {
      BK.kind = null;
      toast("Connexion à Supabase impossible. Mode solo.");
    }
  }
  async function logout() {
    if (BK.kind === "supa") {
      await BK.sb.auth.signOut();
      try {
        localStorage.removeItem(KEY);
      } catch {}
      location.reload();
    }
  }

  const SUPA_ON = SUPABASE_URL && SUPABASE_KEY;
  if (SUPA_ON) bootSupa();
}

if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
