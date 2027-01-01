import { toast } from "sonner";
import { supabase, SITE_URL } from "@/lib/supabase";

// Ask the website to refresh its cached content. Pages also refresh on their own
// within an hour, so a failure here only delays the update.
export async function publish() {
  if (!SITE_URL) return;
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  try {
    const res = await fetch(`${SITE_URL}/api/revalidate`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || res.statusText);
    toast.success("Saved. The website updates within a minute.");
  } catch (err) {
    toast.warning("Saved, but the website couldn't be refreshed right away.", {
      description: `${err.message}. It will update within the hour.`,
    });
  }
}
