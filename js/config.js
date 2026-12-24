// Configuration Supabase.
// Supabase > Settings > API Keys > onglet "Legacy API Keys" : copie la clé "anon".
// L'URL du projet est dans Settings > Data API.
// Laisse vide pour utiliser l'app en solo (tout reste dans le navigateur).
window.SENINLE = {
  supabaseUrl: "",
  supabaseKey: "",
  // Clé publique VAPID pour les notifications push (voir docs/notifications.md).
  vapidPublicKey: "",
  // Voix HD (Google) : passe à true après avoir installé la fonction tts (voir docs/voix-hd.md).
  hdVoices: false,
};
