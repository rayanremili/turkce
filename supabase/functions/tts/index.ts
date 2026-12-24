// Fonction "tts" : transforme une phrase turque en audio avec les voix Google (Chirp 3 HD).
// Chaque phrase n'est générée qu'une fois : le fichier est gardé dans le stockage "tts".
import { createClient } from "npm:@supabase/supabase-js@2";

const KEY = Deno.env.get("GOOGLE_TTS_KEY") ?? "";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const out = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const VOICE = /^tr-TR-(Chirp3-HD-[A-Za-z]+|Wavenet-[A-E]|Standard-[A-E])$/;

async function sha(s: string) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function google(text: string, name: string, rate: number | null) {
  const audioConfig: Record<string, unknown> = { audioEncoding: "MP3" };
  if (rate !== null) audioConfig.speakingRate = rate;
  return fetch(`https://texttospeech.googleapis.com/v1/text:synthesize?key=${KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ input: { text }, voice: { languageCode: "tr-TR", name }, audioConfig }),
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (!KEY) return out({ error: "GOOGLE_TTS_KEY manquante" }, 500);
  // seuls les membres connectés de l'app peuvent générer des voix
  const jwt = (req.headers.get("Authorization") ?? "").replace("Bearer ", "");
  const { data: u } = await db.auth.getUser(jwt);
  if (!u?.user) return out({ error: "non connecté" }, 401);

  const b = await req.json().catch(() => ({}));
  const text = String(b.text ?? "")
    .trim()
    .slice(0, 300);
  const voice = String(b.voice ?? "");
  const rate = Math.min(1.5, Math.max(0.5, Number(b.rate) || 1));
  if (!text || !VOICE.test(voice)) return out({ error: "requête invalide" }, 400);

  const path = (await sha(`${voice}|${rate}|${text}`)) + ".mp3";
  const url = db.storage.from("tts").getPublicUrl(path).data.publicUrl;
  const head = await fetch(url, { method: "HEAD" });
  if (head.ok) return out({ url });

  let g = await google(text, voice, rate);
  if (!g.ok) g = await google(text, voice, null); // certaines voix refusent le réglage de vitesse
  if (!g.ok && voice.includes("Chirp3"))
    g = await google(
      text,
      "tr-TR-Wavenet-" + (/Kore|Leda|Aoede|Gacrux|Zephyr/.test(voice) ? "A" : "B"),
      rate,
    );
  if (!g.ok) return out({ error: "google " + g.status, detail: (await g.text()).slice(0, 300) }, 502);
  const { audioContent } = await g.json();
  const bytes = Uint8Array.from(atob(audioContent), (c) => c.charCodeAt(0));
  const up = await db.storage.from("tts").upload(path, bytes, { contentType: "audio/mpeg", upsert: true });
  if (up.error) return out({ error: up.error.message }, 500);
  return out({ url });
});
