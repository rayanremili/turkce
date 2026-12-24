// Cours de turc, niveau A1 à A2.
// Les crochets marquent le suffixe dans un exemple : kitap[lar] s'affiche avec "lar" en couleur.
// Chaque exemple : [turc, français, note facultative]

window.COURSES = [
  {
    id: "abc",
    t: "L'alphabet et les sons",
    lv: "A1",
    c: "#e3343a",
    intro:
      "Bonne nouvelle : le turc se lit comme il s'écrit. Chaque lettre a toujours le même son. Une fois les 8 lettres spéciales connues, tu peux lire n'importe quel mot.",
    parts: [
      {
        h: "Les lettres qui changent par rapport au français",
        p: 'c se dit "dj", ç se dit "tch", ş se dit "ch". Le u se dit "ou" et le ü se dit comme le u français. Le ö se dit "eu" et le e est toujours prononcé (entre é et è).',
        ex: [
          ["cam", "vitre", 'c = dj : "djam"'],
          ["çay", "thé", 'ç = tch : "tchaï"'],
          ["şeker", "sucre", 'ş = ch : "chéker"'],
          ["su", "eau", 'u = ou : "sou"'],
          ["gül", "rose", "ü = u français"],
          ["göz", "œil", 'ö = eu : "geuz"'],
        ],
      },
      {
        h: "Le ı sans point et le ğ",
        p: 'Le ı (sans point) n\'existe pas en français : dis "i" en reculant la langue, sans sourire, presque comme le "e" de "le". Le ğ ne se prononce pas : il allonge la voyelle d\'avant.',
        ex: [
          ["kız", "fille", "le ı : ni i, ni é"],
          ["ılık", "tiède", "deux ı de suite"],
          ["dağ", "montagne", 'ğ allonge : "daa"'],
          ["değil", "ne pas être", '"dé-il"'],
        ],
      },
      {
        h: "L'accent tonique",
        p: "En général, on appuie sur la dernière syllabe : merhaBA, günayDIN, teşekkürLER. Les prénoms et les noms de lieux font exception (İsTANbul, ANkara).",
        ex: [
          ["merhaba", "bonjour", 'accent sur "ba"'],
          ["teşekkürler", "merci", 'accent sur "ler"'],
          ["hayır", "non", "le h se prononce, comme un souffle"],
        ],
      },
    ],
  },
  {
    id: "uyum",
    t: "L'harmonie vocalique",
    lv: "A1",
    c: "#0ea89a",
    intro:
      'C\'est la règle la plus importante du turc. Les suffixes changent de voyelle pour "aller avec" le mot. Il y a deux familles de voyelles : arrière (a ı o u) et avant (e i ö ü).',
    parts: [
      {
        h: "Les suffixes à 2 formes : a ou e",
        p: "Si la dernière voyelle du mot est a, ı, o ou u, le suffixe prend a. Si c'est e, i, ö ou ü, il prend e. Exemple : le pluriel -lar / -ler.",
        ex: [
          ["kitap[lar]", "des livres", "dernière voyelle a, donc -lar"],
          ["ev[ler]", "des maisons", "dernière voyelle e, donc -ler"],
          ["kedi[ler]", "des chats", "i est une voyelle avant"],
          ["çocuk[lar]", "des enfants", "u est une voyelle arrière"],
          ["göz[ler]", "des yeux", "ö est une voyelle avant"],
        ],
      },
      {
        h: "Les suffixes à 4 formes : ı, i, u ou ü",
        p: "a et ı donnent ı. e et i donnent i. o et u donnent u. ö et ü donnent ü. C'est le cas de la question mı / mi / mu / mü, qui s'écrit séparée du mot.",
        ex: [
          ["Kız [mı]?", "C'est une fille ?", "a/ı donnent ı"],
          ["Güzel [mi]?", "C'est beau ?", "e/i donnent i"],
          ["Doğru [mu]?", "C'est vrai ?", "o/u donnent u"],
          ["Türk [mü]?", "Il est turc ?", "ö/ü donnent ü"],
        ],
      },
      {
        h: "Après un mot fini par une voyelle",
        p: "Quand le mot finit par une voyelle et que le suffixe commence aussi par une voyelle, on glisse une consonne de liaison, souvent y.",
        ex: [
          ["araba[lar]", "des voitures", "pas de souci, le suffixe commence par l"],
          ["hasta[yım]", "je suis malade", "y de liaison entre a et ım"],
          ["Ankara['ya]", "à Ankara", "y de liaison"],
        ],
      },
    ],
  },
  {
    id: "selam",
    t: "Saluer et être poli",
    lv: "A1",
    c: "#f08c1a",
    intro:
      "Les Turcs ont une formule pour chaque situation. Les connaître fait tout de suite très bonne impression, surtout avec la famille.",
    parts: [
      {
        h: "Bonjour et au revoir",
        p: 'Attention au piège : celui qui part dit "Hoşça kal", celui qui reste répond "Güle güle" (littéralement "en souriant").',
        ex: [
          ["Merhaba", "Bonjour, salut", "marche tout le temps"],
          ["Günaydın", "Bonjour (le matin)", ""],
          ["İyi akşamlar", "Bonsoir", ""],
          ["İyi geceler", "Bonne nuit", ""],
          ["Hoşça kal", "Au revoir (dit par celui qui part)", ""],
          ["Güle güle", "Au revoir (dit par celui qui reste)", "mot à mot : en souriant"],
        ],
      },
      {
        h: "Comment ça va ?",
        p: "Nasılsın avec les proches, Nasılsınız avec les parents et les personnes plus âgées. On renvoie toujours la question.",
        ex: [
          ["Nasılsın?", "Comment vas-tu ?", ""],
          ["Nasılsınız?", "Comment allez-vous ?", "forme polie"],
          ["İyiyim, sen?", "Je vais bien, et toi ?", ""],
          ["Fena değil.", "Pas mal.", ""],
        ],
      },
      {
        h: "Les formules magiques",
        p: "Elles n'ont pas d'équivalent exact en français. On les dit à des moments précis, et les oublier se remarque.",
        ex: [
          ["Kolay gelsin.", "Bon courage", "à quelqu'un qui travaille"],
          ["Afiyet olsun.", "Bon appétit", "aussi après le repas"],
          ["Elinize sağlık.", "Merci, c'était délicieux", "à la personne qui a cuisiné"],
          ["Geçmiş olsun.", "Bon rétablissement", "aussi après un souci ou un accident"],
          ["Hayırlı olsun.", "Félicitations", "pour un achat, un travail, une nouvelle maison"],
          ["Kusura bakma.", "Excuse-moi, ne m'en veux pas", ""],
        ],
      },
    ],
  },
  {
    id: "olmak",
    t: "Être : je suis, tu es",
    lv: "A1",
    c: "#2f8ae0",
    intro:
      "En turc, il n'y a pas de verbe \"être\" séparé au présent. On colle un suffixe à la fin du nom ou de l'adjectif, en suivant l'harmonie à 4 formes.",
    parts: [
      {
        h: "Les suffixes",
        p: "je : -(y)ım, tu : -sın, il/elle : rien, nous : -(y)ız, vous : -sınız, ils : -lar (souvent omis). Les voyelles changent selon l'harmonie (ı, i, u, ü).",
        ex: [
          ["Yorgun[um].", "Je suis fatigué.", "u donne -um"],
          ["Öğrenci[yim].", "Je suis étudiant.", "y de liaison après i"],
          ["Mutlu[sun].", "Tu es heureuse.", ""],
          ["O evde.", "Il est à la maison.", "rien pour il/elle"],
          ["Hazır[ız].", "Nous sommes prêts.", ""],
          ["Türk [müsünüz]?", "Vous êtes turc ?", "question + vous"],
        ],
      },
      {
        h: "Dire non : değil",
        p: 'Pour la négation, on ajoute "değil" après le mot et le suffixe de personne va sur değil.',
        ex: [
          ["Yorgun değil[im].", "Je ne suis pas fatigué.", ""],
          ["Kızgın değil[sin].", "Tu n'es pas fâchée.", ""],
          ["Sorun değil.", "Ce n'est pas un problème.", ""],
        ],
      },
      {
        h: "Poser la question",
        p: "La question mı/mi/mu/mü porte le suffixe de personne : Yorgun musun? (tu es fatigué ?).",
        ex: [
          ["Yorgun [musun]?", "Tu es fatiguée ?", ""],
          ["Hazır [mısın]?", "Tu es prête ?", ""],
          ["Evde [misin]?", "Tu es à la maison ?", ""],
        ],
      },
    ],
  },
  {
    id: "sayi",
    t: "Les nombres et les prix",
    lv: "A1",
    c: "#7a5cf0",
    intro:
      'Les nombres turcs sont très logiques : on assemble les dizaines et les unités, sans exception à retenir comme "soixante-dix".',
    parts: [
      {
        h: "De 1 à 10",
        p: "bir, iki, üç, dört, beş, altı, yedi, sekiz, dokuz, on.",
        ex: [
          ["bir", "un", ""],
          ["iki", "deux", ""],
          ["üç", "trois", ""],
          ["dört", "quatre", ""],
          ["beş", "cinq", ""],
          ["altı", "six", ""],
          ["yedi", "sept", ""],
          ["sekiz", "huit", ""],
          ["dokuz", "neuf", ""],
          ["on", "dix", ""],
        ],
      },
      {
        h: "Les dizaines et la suite",
        p: "yirmi (20), otuz (30), kırk (40), elli (50), altmış (60), yetmiş (70), seksen (80), doksan (90), yüz (100), bin (1000). On colle simplement : yirmi beş = 25.",
        ex: [
          ["on bir", "onze", ""],
          ["yirmi beş", "vingt-cinq", ""],
          ["yüz elli", "cent cinquante", ""],
          ["iki bin yirmi yedi", "deux mille vingt-sept", ""],
        ],
      },
      {
        h: "Combien ?",
        p: "Kaç pour compter, ne kadar pour un prix. Après un nombre, le nom reste au singulier : iki çay (pas çaylar).",
        ex: [
          ["İki çay lütfen.", "Deux thés, s'il vous plaît.", "singulier après un nombre"],
          ["Bu ne kadar?", "C'est combien ?", ""],
          ["Kırk lira.", "Quarante livres.", ""],
          ["Kaç yaşındasın?", "Tu as quel âge ?", ""],
          ["Yirmi yaşındayım.", "J'ai vingt ans.", ""],
        ],
      },
    ],
  },
  {
    id: "varyok",
    t: "Il y a, j'ai : var et yok",
    lv: "A1",
    c: "#1f9d55",
    intro:
      'Le turc n\'a pas de verbe "avoir". Pour dire "il y a" ou "j\'ai", on utilise var (il y a) et yok (il n\'y a pas). Deux mots qu\'on entend partout.',
    parts: [
      {
        h: "Il y a / il n'y a pas",
        p: "Var et yok se placent à la fin. Pour une question : var mı?",
        ex: [
          ["Evde çay var.", "Il y a du thé à la maison.", ""],
          ["Ekmek yok.", "Il n'y a pas de pain.", ""],
          ["Wi-fi var mı?", "Il y a le wifi ?", ""],
          ["Sorun yok.", "Pas de problème.", "très courant"],
        ],
      },
      {
        h: "J'ai, je n'ai pas",
        p: 'On dit littéralement "mon chat existe" : le possessif sur l\'objet, puis var ou yok.',
        ex: [
          ["Kedim var.", "J'ai un chat.", "kedi + m (mon)"],
          ["Param yok.", "Je n'ai pas d'argent.", "para + m"],
          ["Zamanım yok.", "Je n'ai pas le temps.", ""],
          ["Bir fikrim var.", "J'ai une idée.", ""],
          ["Kardeşin var mı?", "Tu as des frères et sœurs ?", ""],
        ],
      },
    ],
  },
  {
    id: "iyelik",
    t: "Mon, ton, son : les possessifs",
    lv: "A1",
    c: "#e5487a",
    intro:
      'Le possessif est un suffixe sur le nom. "Mon livre" se dit kitabım. Tu peux ajouter benim (de moi) devant pour insister.',
    parts: [
      {
        h: "Les suffixes",
        p: "mon : -(ı)m, ton : -(ı)n, son : -(s)ı, notre : -(ı)mız, votre : -(ı)nız, leur : -ları. Après une voyelle, on enlève la voyelle du suffixe.",
        ex: [
          ["ev[im]", "ma maison", ""],
          ["anne[m]", "ma mère", "après une voyelle : juste -m"],
          ["baba[n]", "ton père", ""],
          ["ev[i]", "sa maison", ""],
          ["araba[sı]", "sa voiture", "s de liaison après une voyelle"],
          ["ev[imiz]", "notre maison", ""],
        ],
      },
      {
        h: "Les consonnes qui s'adoucissent",
        p: "Quand un mot finit par p, ç, t ou k et qu'on ajoute une voyelle, la consonne devient b, c, d ou ğ.",
        ex: [
          ["kitap → kita[bım]", "mon livre", "p devient b"],
          ["ağaç → ağa[cı]", "son arbre", "ç devient c"],
          ["köpek → köpe[ğim]", "mon chien", "k devient ğ"],
          ["renk → ren[gi]", "sa couleur", "après n, k devient g"],
        ],
      },
    ],
  },
  {
    id: "hal",
    t: "Où, vers où, d'où : les cas",
    lv: "A2",
    c: "#c247c9",
    intro:
      "Là où le français met une préposition (à, de, vers), le turc ajoute un suffixe. Trois suffixes suffisent pour se déplacer et parler de lieux.",
    parts: [
      {
        h: "Où ? -de / -da (le locatif)",
        p: "-de ou -da selon l'harmonie. Après ç f h k p s ş t, le d devient t : -te, -ta.",
        ex: [
          ["ev[de]", "à la maison", ""],
          ["okul[da]", "à l'école", ""],
          ["Paris['te]", "à Paris", "s donne -te"],
          ["mutfak[ta]", "dans la cuisine", "k donne -ta"],
          ["Neredesin? İş[teyim].", "Tu es où ? Je suis au travail.", ""],
        ],
      },
      {
        h: "Vers où ? -e / -a (le datif)",
        p: "Pour aller quelque part ou donner à quelqu'un. Après une voyelle : -ye, -ya.",
        ex: [
          ["ev[e]", "à la maison (direction)", ""],
          ["İstanbul['a] gidiyorum.", "Je vais à Istanbul.", ""],
          ["Ankara['ya]", "à Ankara", "y après une voyelle"],
          ["Sana bir şey söyleyeceğim.", "Je vais te dire quelque chose.", "sen + a donne sana"],
        ],
      },
      {
        h: "D'où ? -den / -dan (l'ablatif)",
        p: "Pour l'origine et le point de départ. Même changement d → t après les consonnes sourdes.",
        ex: [
          ["ev[den]", "de la maison", ""],
          ["Fransa['dan] geliyorum.", "Je viens de France.", ""],
          ["iş[ten]", "du travail", "ş donne -ten"],
          ["Cezayir['denim].", "Je suis d'Algérie.", "ablatif + je suis"],
        ],
      },
    ],
  },
  {
    id: "simdi",
    t: "Le présent : je fais, je vais",
    lv: "A2",
    c: "#2f8ae0",
    intro:
      "Le présent en -iyor est le temps le plus utilisé à l'oral. Il sert pour ce qu'on fait maintenant et pour le futur proche.",
    parts: [
      {
        h: "La construction",
        p: "Radical du verbe + -ıyor/-iyor/-uyor/-üyor + personne (-um, -sun, rien, -uz, -sunuz, -lar). Le radical, c'est l'infinitif sans -mak/-mek : gelmek → gel.",
        ex: [
          ["gel[iyorum]", "je viens", ""],
          ["yap[ıyorsun]", "tu fais", ""],
          ["oku[yor]", "il lit", "radical en voyelle u"],
          ["konuş[uyoruz]", "nous parlons", ""],
          ["Ne yapıyorsun?", "Tu fais quoi ?", "à l'oral : napıyosun"],
        ],
      },
      {
        h: "Négation et question",
        p: "Négation : -m- juste après le radical (gel-m-iyorum). Question : mu + personne, séparé (geliyor musun?).",
        ex: [
          ["Anla[mıyorum].", "Je ne comprends pas.", "phrase de survie"],
          ["Bil[miyorum].", "Je ne sais pas.", "à l'oral : bilmiyom"],
          ["Geliyor [musun]?", "Tu viens ?", ""],
          ["Beni seviyor [musun]?", "Tu m'aimes ?", ""],
        ],
      },
    ],
  },
  {
    id: "gecmis",
    t: "Le passé : j'ai fait",
    lv: "A2",
    c: "#f08c1a",
    intro:
      'Le passé en -di raconte ce qui s\'est passé et ce dont on est sûr. Sa réponse "Hiçbir şey yapmadım" en est un parfait exemple.',
    parts: [
      {
        h: "La construction",
        p: "Radical + -dı/-di/-du/-dü + -m, -n, rien, -k, -nız, -lar. Après ç f h k p s ş t, le d devient t.",
        ex: [
          ["git[tim]", "je suis allé", "t après t"],
          ["gel[din]", "tu es venue", ""],
          ["ye[di]", "il a mangé", ""],
          ["konuş[tuk]", "nous avons parlé", "ş donne t"],
          ["Dün ne yaptın?", "Tu as fait quoi hier ?", ""],
        ],
      },
      {
        h: "Négation et question",
        p: "Négation : -ma/-me après le radical. Question : mi après le verbe conjugué.",
        ex: [
          ["Yap[madım].", "Je n'ai pas fait.", ""],
          ["Gör[medim].", "Je n'ai pas vu.", ""],
          ["Yemek yedin [mi]?", "Tu as mangé ?", "question préférée des mamans turques"],
          ["Uyudun [mu]?", "Tu as dormi ?", ""],
        ],
      },
    ],
  },
  {
    id: "gelecek",
    t: "Le futur : je ferai",
    lv: "A2",
    c: "#1f9d55",
    intro: "Le futur en -ecek/-acak sert pour les projets et les promesses.",
    parts: [
      {
        h: "La construction",
        p: "Radical + -(y)acak/-(y)ecek + personne. Devant une voyelle, le k devient ğ : yapacağım.",
        ex: [
          ["yap[acağım]", "je ferai", "k devient ğ"],
          ["gel[eceksin]", "tu viendras", ""],
          ["ara[yacak]", "il appellera", "y après une voyelle"],
          ["Seni arayacağım.", "Je t'appellerai.", ""],
          ["Yarın ne yapacaksın?", "Tu feras quoi demain ?", ""],
        ],
      },
      {
        h: "Négation et question",
        p: "Négation : -ma/-me + y + acak/ecek. Question : mi + personne.",
        ex: [
          ["Unut[mayacağım].", "Je n'oublierai pas.", ""],
          ["Gelecek [misin]?", "Tu viendras ?", ""],
          ["Türkiye'ye gideceğiz.", "Nous irons en Turquie.", ""],
        ],
      },
    ],
  },
  {
    id: "soru",
    t: "Poser des questions",
    lv: "A1",
    c: "#e3343a",
    intro: "Avec ces 8 mots, tu peux poser presque toutes les questions du quotidien.",
    parts: [
      {
        h: "Les mots interrogatifs",
        p: "ne (quoi), kim (qui), nerede (où), nereye (vers où), ne zaman (quand), neden ou niye (pourquoi), nasıl (comment), hangi (quel).",
        ex: [
          ["Adın ne?", "Comment tu t'appelles ?", "mot à mot : ton nom quoi ?"],
          ["Kim o?", "C'est qui ?", ""],
          ["Tuvalet nerede?", "Où sont les toilettes ?", ""],
          ["Ne zaman geliyorsun?", "Tu viens quand ?", ""],
          ["Neden gülüyorsun?", "Pourquoi tu ris ?", ""],
          ["Hangisi?", "Lequel ?", ""],
        ],
      },
      {
        h: "Quand on ne comprend pas",
        p: "Ces phrases vont te sauver dans toutes les conversations avec sa famille.",
        ex: [
          ["Tekrar eder misin?", "Tu peux répéter ?", ""],
          ["Biraz yavaş konuşur musun?", "Tu peux parler un peu plus lentement ?", ""],
          ["Bu ne demek?", "Ça veut dire quoi ?", ""],
          ["Türkçesi ne?", "Comment on dit en turc ?", ""],
        ],
      },
    ],
  },
  {
    id: "lokanta",
    t: "Au café et au restaurant",
    lv: "A2",
    c: "#7a5cf0",
    intro:
      'Commander en turc, c\'est la première victoire en Turquie. La clé : "-abilir miyim?" (est-ce que je peux...?), poli et facile.',
    parts: [
      {
        h: "Commander",
        p: "Verbe + -ebilir miyim? = est-ce que je peux... ? Alabilir miyim = est-ce que je peux prendre.",
        ex: [
          ["Bir çay lütfen.", "Un thé, s'il vous plaît.", ""],
          ["Menüyü alabilir miyim?", "Je peux avoir la carte ?", ""],
          ["Su alabilir miyim?", "Je peux avoir de l'eau ?", ""],
          ["Bu acı mı?", "C'est épicé ?", ""],
          ["Ne önerirsiniz?", "Qu'est-ce que vous conseillez ?", ""],
        ],
      },
      {
        h: "Payer et remercier",
        p: "Au moment de partir, on remercie le serveur et le cuisinier.",
        ex: [
          ["Hesap lütfen.", "L'addition, s'il vous plaît.", ""],
          ["Kartla ödeyebilir miyim?", "Je peux payer par carte ?", ""],
          ["Çok lezzetliydi.", "C'était délicieux.", ""],
          ["Ellerinize sağlık.", "Bravo au cuisinier", "variante de Elinize sağlık"],
        ],
      },
    ],
  },
  {
    id: "kalp",
    t: "Parler de ce qu'on ressent",
    lv: "A2",
    c: "#ff4f87",
    intro: "Les phrases à connaître pour les moments importants, les bons comme les moins bons.",
    parts: [
      {
        h: "Dire les choses gentilles",
        p: "En turc, on utilise beaucoup de petits mots tendres : canım (mon âme), hayatım (ma vie), aşkım (mon amour).",
        ex: [
          ["Seni seviyorum.", "Je t'aime.", ""],
          ["Seni çok özledim.", "Tu m'as beaucoup manqué.", ""],
          ["Benim için çok önemlisin.", "Tu es très importante pour moi.", ""],
          ["Seninle gurur duyuyorum.", "Je suis fier de toi.", ""],
          ["İyi ki varsın.", "Heureusement que tu existes.", "très utilisée, très touchante"],
        ],
      },
      {
        h: "Quand ça ne va pas",
        p: "Pour s'excuser et apaiser après une dispute.",
        ex: [
          ["Özür dilerim.", "Je suis désolé.", ""],
          ["Haklısın.", "Tu as raison.", ""],
          ["Bana kızgın mısın?", "Tu es fâchée contre moi ?", ""],
          ["Konuşalım mı?", "On en parle ?", ""],
          ["Bir daha olmayacak.", "Ça ne se reproduira plus.", ""],
        ],
      },
    ],
  },
];

// Expressions turques, avec leur traduction mot à mot (souvent drôle) et leur vrai sens
window.ATASOZU = [
  [
    "Damlaya damlaya göl olur.",
    "Goutte à goutte, ça fait un lac.",
    "Petit à petit, on avance. Comme toi en turc.",
  ],
  ["Armut piş, ağzıma düş.", "Poire, cuis-toi et tombe dans ma bouche.", "Vouloir tout sans faire d'effort."],
  ["Kafayı yemek", "Manger la tête", "Devenir fou."],
  ["Ağzı kulaklarında", "Sa bouche est à ses oreilles", "Il a un sourire jusqu'aux oreilles."],
  ["Etekleri zil çalıyor.", "Ses jupes sonnent comme des clochettes.", "Être fou de joie."],
  ["Pire için yorgan yakmak", "Brûler la couverture pour une puce", "Tout gâcher pour un petit problème."],
  [
    "Leb demeden leblebiyi anlamak",
    "Comprendre leblebi avant qu'on dise leb",
    "Comprendre au quart de tour.",
  ],
  ["Atı alan Üsküdar'ı geçti.", "Celui qui a pris le cheval a déjà passé Üsküdar.", "C'est trop tard."],
  [
    "Kaş yapayım derken göz çıkarmak",
    "Vouloir dessiner un sourcil et crever l'œil",
    "Empirer les choses en voulant aider.",
  ],
  [
    "Tavşan dağa küsmüş, dağın haberi olmamış.",
    "Le lapin a boudé la montagne, la montagne n'en a rien su.",
    "Bouder quelqu'un qui ne le remarque même pas.",
  ],
  [
    "Bir fincan kahvenin kırk yıl hatırı vardır.",
    "Une tasse de café a quarante ans de souvenir.",
    "On n'oublie jamais une gentillesse.",
  ],
  ["Ayağını yorganına göre uzat.", "Étends tes pieds selon ta couverture.", "Vis selon tes moyens."],
  ["Damdan düşer gibi", "Comme tombé du toit", "À l'improviste, sans prévenir."],
  ["Dost acı söyler.", "Un ami dit des choses amères.", "Un vrai ami te dit la vérité."],
];
