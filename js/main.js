// Démarrage
qday();
applyFreeze();
checkBadges();
render();
if (SUPABASE_URL && SUPABASE_KEY) bootSupa();
startReminderClock();

if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
