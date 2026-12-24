// Fonction "notify" : envoie les notifications push de Seninle.
// Appelée par la base (déclencheurs) à chaque nouveauté, et toutes les 15 minutes pour les rappels.
import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const SECRET = Deno.env.get("NOTIFY_SECRET") ?? "";
// Sans clés VAPID, seules les notifications ntfy partent.
try {
  webpush.setVapidDetails(
    Deno.env.get("VAPID_SUBJECT") ?? "mailto:contact@example.com",
    Deno.env.get("VAPID_PUBLIC_KEY") ?? "",
    Deno.env.get("VAPID_PRIVATE_KEY") ?? "",
  );
} catch {
  // pas de push navigateur
}
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

type Sub = {
  endpoint: string;
  user_id: string;
  space_id: string;
  role: string;
  sub: webpush.PushSubscription;
  rem_on: boolean;
  rem_h: number;
  rem_m: number;
  tz: string;
  last_sent: string | null;
};
type Msg = { title: string; body: string; tag: string; url?: string };

async function send(s: Sub, m: Msg) {
  try {
    await webpush.sendNotification(s.sub, JSON.stringify(m), { TTL: 3600 });
  } catch (e) {
    const code = (e as { statusCode?: number }).statusCode;
    if (code === 404 || code === 410) await db.from("push_subs").delete().eq("endpoint", s.endpoint);
  }
}

const NUDGE: Record<string, [string, string]> = {
  coucou: ["Rayan te fait coucou 👋", "Işınsu te fait coucou 👋"],
  kalp: ["Rayan sana sevgi gönderdi ❤️", "Işınsu t'envoie plein d'amour ❤️"],
  haydi: ["Rayan: hadi!", "Işınsu dit : au travail ! 💪"],
  cay: ["Rayan sana sanal bir çay ısmarladı 🍵", "Işınsu t'offre un çay 🍵"],
};

// Le texte dépend de qui reçoit : Işınsu (partner) lit en turc, Rayan (learner) en français.
function message(
  table: string,
  op: string,
  r: Record<string, unknown>,
  old: Record<string, unknown> | null,
  toPartner: boolean,
): Msg | null {
  const pick = (tr: string, fr: string) => (toPartner ? tr : fr);
  if (table === "nudges") {
    const n = NUDGE[String(r.kind)] ?? NUDGE.coucou;
    return { title: "Seninle", body: toPartner ? n[0] : n[1], tag: "nudge" };
  }
  if (table === "notes")
    return {
      title: pick("Rayan'dan not", "Un mot d'Işınsu"),
      body: String(r.body ?? "").slice(0, 120),
      tag: "note",
    };
  if (table === "words")
    return {
      title: pick("Yeni kelime", "Nouveau mot d'Işınsu"),
      body: `${r.tr ?? ""} : ${r.fr ?? ""}`,
      tag: "word",
    };
  if (table === "asks") {
    if (op === "INSERT")
      return {
        title: pick("Rayan bir soru sordu", "Nouvelle question"),
        body: String(r.q ?? "").slice(0, 120),
        tag: "ask",
      };
    if (!old?.a && r.a)
      return {
        title: pick("Cevap geldi", "Işınsu t'a répondu"),
        body: String(r.a).slice(0, 120),
        tag: "ask",
      };
    return null;
  }
  if (table === "voices") {
    if (op === "INSERT" && r.kind === "voice")
      return { title: "Sa voix", body: `Işınsu a enregistré : ${r.tr}`, tag: "voice" };
    if (op === "INSERT" && r.kind === "check")
      return { title: "Telaffuz kontrolü", body: `Rayan "${r.tr}" dedi. Dinle ve puan ver!`, tag: "check" };
    if (op === "UPDATE" && !old?.rating && r.rating)
      return {
        title: "Ta prononciation est notée",
        body: `${"★".repeat(Number(r.rating))} ${r.tr}`,
        tag: "check",
      };
    return null;
  }
  if (table === "games") {
    const s = (r.state ?? {}) as Record<string, unknown>;
    const o = (old?.state ?? {}) as Record<string, unknown>;
    if (s.turn && s.turn !== o.turn)
      return {
        title: pick("Sıra sende", "À toi de jouer"),
        body: pick("Rayan oynadı.", "Işınsu a joué."),
        tag: "game",
      };
    return null;
  }
  return null;
}

async function onEvent(p: {
  table: string;
  op: string;
  record: Record<string, unknown>;
  old: Record<string, unknown> | null;
}) {
  const r = p.record;
  const space = String(r.space_id ?? "");
  if (!space) return;
  const author = String(r.author ?? r.answered_by ?? "");
  const { data } = await db.from("push_subs").select("*").eq("space_id", space);
  for (const s of (data ?? []) as Sub[]) {
    // On ne prévient pas l'auteur. Pour une réponse ou une note de prononciation, on prévient l'autre.
    if (p.table === "games" ? false : s.user_id === author && p.op === "INSERT") continue;
    if (p.op === "UPDATE" && p.table !== "games" && s.user_id !== author) continue;
    if (p.table === "games") {
      const st = (r.state ?? {}) as Record<string, unknown>;
      const myTurn = (st.turn === "I") === (s.role === "partner");
      if (!myTurn) continue;
    }
    const m = message(p.table, p.op, r, p.old, s.role === "partner");
    if (m) await send(s, m);
  }
}

function localNow(tz: string) {
  const f = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const o = Object.fromEntries(f.formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { day: `${o.year}-${o.month}-${o.day}`, min: (Number(o.hour) % 24) * 60 + Number(o.minute) };
}

async function onCron() {
  const { data } = await db.from("push_subs").select("*").eq("rem_on", true);
  for (const s of (data ?? []) as Sub[]) {
    const n = localNow(s.tz || "Europe/Paris");
    if (s.last_sent === n.day || n.min < s.rem_h * 60 + s.rem_m) continue;
    // Déjà travaillé aujourd'hui ? Les stats de l'espace le disent.
    const { data: st } = await db.from("stats").select("data").eq("space_id", s.space_id).maybeSingle();
    const d = (st?.data ?? {}) as { day?: string; today?: number; streak?: number };
    const done = d.day === n.day && (d.today ?? 0) > 0;
    let m: Msg | null = null;
    if (s.role === "learner" && !done)
      m = {
        title: "Ta leçon t'attend",
        body: d.streak
          ? `Ne casse pas ta série de ${d.streak} jours. 6 minutes suffisent.`
          : "6 minutes de turc, c'est parti ?",
        tag: "rem",
      };
    if (s.role === "partner" && !done)
      m = {
        title: "Rayan bugün çalışmadı",
        body: 'Ona küçük bir "Hadi!" göndermek ister misin?',
        tag: "rem",
      };
    if (m) await send(s, m);
    await db.from("push_subs").update({ last_sent: n.day }).eq("endpoint", s.endpoint);
  }
}

// Rappels pour ceux qui utilisent l'app ntfy (les autres événements partent directement de l'app)
async function onCronNtfy() {
  const { data } = await db.from("ntfy").select("*").eq("rem_on", true);
  for (const s of data ?? []) {
    const n = localNow(s.tz || "Europe/Paris");
    if (s.last_sent === n.day || n.min < s.rem_h * 60 + s.rem_m) continue;
    const { data: st } = await db.from("stats").select("data").eq("space_id", s.space_id).maybeSingle();
    const d = (st?.data ?? {}) as { day?: string; today?: number; streak?: number };
    if (!(d.day === n.day && (d.today ?? 0) > 0)) {
      const learner = s.role === "learner";
      await fetch("https://ntfy.sh", {
        method: "POST",
        body: JSON.stringify({
          topic: s.topic,
          title: learner ? "Ta leçon t'attend" : "Rayan bugün çalışmadı",
          message: learner
            ? d.streak
              ? `Ne casse pas ta série de ${d.streak} jours. 6 minutes suffisent.`
              : "6 minutes de turc, c'est parti ?"
            : 'Ona küçük bir "Hadi!" göndermek ister misin?',
          tags: ["alarm_clock"],
        }),
      });
    }
    await db.from("ntfy").update({ last_sent: n.day }).eq("space_id", s.space_id).eq("user_id", s.user_id);
  }
}

Deno.serve(async (req) => {
  if (!SECRET || req.headers.get("x-seninle-secret") !== SECRET) return new Response("non", { status: 401 });
  const p = await req.json().catch(() => ({}));
  if (p.type === "cron") {
    await onCron();
    await onCronNtfy();
  } else if (p.type === "event") await onEvent(p);
  return new Response("ok");
});
