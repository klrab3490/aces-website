import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { site } from "@/lib/site";

const APP_DIR = join(process.cwd(), "app");

// Every page.js under app/, except API routes, dynamic segments and study pages
// still marked `stub: true` (those are noindex until they have content).
function findPages(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "api" || entry.name.startsWith("[") || entry.name.startsWith("_")) return [];
      return findPages(full);
    }
    return entry.name === "page.js" ? [full] : [];
  });
}

const priorityFor = (route) => {
  if (route === "/") return 1;
  if (route.split("/").length === 2) return 0.8; // top-level sections
  return route.includes("/Notes/") || route.includes("/PreYearQuestion/") ? 0.5 : 0.6;
};

export default function sitemap() {
  const lastModified = new Date();
  return findPages(APP_DIR)
    .filter((file) => !/stub:\s*true/.test(readFileSync(file, "utf8")))
    .map((file) => {
      const dir = relative(APP_DIR, join(file, ".."));
      const route = dir ? `/${dir.split(sep).join("/")}` : "/";
      return {
        url: `${site.url}${route === "/" ? "" : route}`,
        lastModified,
        changeFrequency: route === "/" || route === "/event" ? "weekly" : "monthly",
        priority: priorityFor(route),
      };
    })
    .sort((a, b) => b.priority - a.priority || a.url.localeCompare(b.url));
}
