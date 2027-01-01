import { openUrl } from "@tauri-apps/plugin-opener";

// In the Tauri app, open links in the default browser; in a plain browser (dev), use a new tab.
export async function openExternal(url) {
  if (window.__TAURI_INTERNALS__) return openUrl(url);
  window.open(url, "_blank", "noopener");
}
