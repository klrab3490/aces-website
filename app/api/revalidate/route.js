import { revalidateTag } from "next/cache";
import { CONTENT_TAG } from "@/lib/content";

// Called by the desktop app after every save. The caller sends its Supabase
// access token; we confirm with Supabase that it belongs to someone on the
// editors allow-list, then refresh every page that reads content.

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// The Tauri webview's origin differs by platform.
const allowedOrigins = new Set([
  "tauri://localhost",
  "http://tauri.localhost",
  "http://localhost:1420",
  "http://127.0.0.1:1420",
]);

function cors(req) {
  const origin = req.headers.get("origin");
  return {
    "Access-Control-Allow-Origin": allowedOrigins.has(origin) ? origin : "tauri://localhost",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    Vary: "Origin",
  };
}

export function OPTIONS(req) {
  return new Response(null, { status: 204, headers: cors(req) });
}

export async function POST(req) {
  const headers = cors(req);
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    return Response.json({ error: "Supabase is not configured" }, { status: 503, headers });
  }

  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return Response.json({ error: "Missing token" }, { status: 401, headers });

  // RLS only lets editors read the editors table, so a non-empty result proves editor access.
  const res = await fetch(`${SUPABASE_URL}/rest/v1/editors?select=email&limit=1`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  const rows = res.ok ? await res.json() : [];
  if (!rows.length) return Response.json({ error: "Not an editor" }, { status: 403, headers });

  revalidateTag(CONTENT_TAG, "max");
  return Response.json({ revalidated: true, at: new Date().toISOString() }, { headers });
}
