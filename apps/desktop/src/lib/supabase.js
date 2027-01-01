import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const configured = Boolean(url && key);

// The publishable key is safe to ship: every write is checked by RLS against the editors allow-list.
export const supabase = configured
  ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true } })
  : null;

export const SITE_URL = (import.meta.env.VITE_SITE_URL || "").replace(/\/$/, "");
