import { createClient } from "@supabase/supabase-js";

// Both values are safe to ship to the browser: the publishable key only
// allows what Row Level Security permits. They come from .env.local on
// your computer and from Vercel's Environment Variables when deployed.
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

function looksSecret(k) {
  if (k.startsWith("sb_secret_")) return true;
  // Older-style keys are JWTs; the service_role one bypasses all security.
  try {
    const payload = JSON.parse(atob(k.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return payload.role === "service_role";
  } catch {
    return false;
  }
}

if (key && looksSecret(key)) {
  throw new Error(
    "VITE_SUPABASE_PUBLISHABLE_KEY is set to a SECRET key. Never put secret keys in the app; " +
      "use the publishable key (starts with sb_publishable_) instead.",
  );
}

export const supabaseConfigured = Boolean(url && key);

export const supabase = supabaseConfigured ? createClient(url, key) : null;
