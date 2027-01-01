#!/usr/bin/env node
// Copy data/*.js into Supabase and upload their images to the "media" bucket.
//
//   SUPABASE_URL=... SUPABASE_SECRET_KEY=... node packages/content/scripts/seed.mjs [--reset] [--admin you@example.com]
//
// --reset   delete existing rows first (otherwise tables that already have rows are skipped)
// --admin   add this email to the editors allow-list as an admin
//
// Uses the secret (service role) key: run it from your own machine only, never ship it.

import { registerHooks } from "node:module";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const IMAGE = /\.(png|jpe?g|webp|avif|gif)$/i;

// Let Node import the Next.js data files: resolve "@/..." and turn image imports into file paths.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("@/")) {
      let file = path.join(root, specifier.slice(2));
      if (!IMAGE.test(file) && !existsSync(file)) file += ".js";
      return { url: pathToFileURL(file).href, shortCircuit: true };
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (IMAGE.test(url)) {
      return {
        format: "module",
        source: `export default ${JSON.stringify(fileURLToPath(url))};`,
        shortCircuit: true,
      };
    }
    return next(url, context);
  },
});

const args = process.argv.slice(2);
const reset = args.includes("--reset");
const adminEmail = args.includes("--admin") ? args[args.indexOf("--admin") + 1]?.toLowerCase() : null;

const { SUPABASE_URL, SUPABASE_SECRET_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
  console.error("Set SUPABASE_URL and SUPABASE_SECRET_KEY.");
  process.exit(1);
}
const db = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, { auth: { persistSession: false } });

const load = (name) => import(pathToFileURL(path.join(root, "data", `${name}.js`)).href);

const uploaded = new Map();
async function upload(filePath) {
  if (!filePath) return null;
  if (typeof filePath !== "string" || !path.isAbsolute(filePath)) return filePath; // already a URL
  if (uploaded.has(filePath)) return uploaded.get(filePath);
  const key = `seed/${path.basename(filePath)}`;
  const ext = path.extname(filePath).slice(1).toLowerCase().replace("jpg", "jpeg");
  const { error } = await db.storage
    .from("media")
    .upload(key, await readFile(filePath), { upsert: true, contentType: `image/${ext}` });
  if (error) throw new Error(`upload ${key}: ${error.message}`);
  const url = db.storage.from("media").getPublicUrl(key).data.publicUrl;
  uploaded.set(filePath, url);
  return url;
}

const LINKS = ["email", "linkedin", "instagram", "github", "twitter", "facebook", "website"];
const links = (o) =>
  Object.fromEntries(
    LINKS.filter((k) => typeof o[k] === "string" && o[k].trim()).map((k) => [k, o[k].trim()]),
  );
const base = (o, i) => ({ sort_order: i, published: true, is_sample: Boolean(o.sample) });

const plan = [
  [
    "events",
    "events",
    async (e, i) => ({
      ...base(e, i),
      slug: e.slug,
      title: e.title,
      category: e.category ?? "Event",
      date_label: e.dateLabel ?? "",
      event_date: e.date ?? null,
      description: e.description ?? "",
      image_url: await upload(e.image),
      register_url: e.register ?? null,
    }),
  ],
  [
    "projects",
    "projects",
    async (p, i) => ({
      ...base(p, i),
      slug: p.id,
      name: p.name,
      description: p.description ?? "",
      tags: p.tags ?? [],
      icon: p.icon ?? null,
      image_url: await upload(p.image),
      github_url: p.github ?? null,
      website_url: p.website ?? null,
      app_url: p.app ?? null,
    }),
  ],
  [
    "team",
    "team_members",
    async (m, i) => ({
      ...base(m, i),
      name: m.name.trim(),
      role: m.role ?? "",
      year: m.year ?? "",
      image_url: await upload(m.image),
      links: links(m),
    }),
  ],
  [
    "faculty",
    "faculty",
    async (f, i) => ({
      ...base(f, i),
      name: f.name.trim(),
      position: f.position ?? "",
      note: f.doing ?? "",
      image_url: await upload(f.img || null),
      links: links(f),
    }),
  ],
  [
    "clubs",
    "clubs",
    async (c, i) => ({ ...base(c, i), name: c.name, icon: c.icon ?? null, description: c.description ?? "" }),
  ],
  [
    "achievements",
    "achievements",
    async (a, i) => ({
      ...base(a, i),
      title: a.title,
      detail: a.detail ?? "",
      icon: a.icon ?? null,
      year: a.year ?? "",
    }),
  ],
  [
    "stats",
    "stats",
    async (s, i) => ({ ...base(s, i), label: s.label, value: s.value, suffix: s.suffix ?? "" }),
  ],
];

for (const [file, table, toRow] of plan) {
  const mod = await load(file);
  const items = Object.values(mod).find(Array.isArray);

  if (reset) {
    const { error } = await db.from(table).delete().not("id", "is", null);
    if (error) throw new Error(`${table} reset: ${error.message}`);
  } else {
    const { count } = await db.from(table).select("id", { count: "exact", head: true });
    if (count) {
      console.log(`- ${table}: has ${count} rows, skipped (use --reset to replace)`);
      continue;
    }
  }

  const rows = [];
  for (const [i, item] of items.entries()) rows.push(await toRow(item, i));
  const { error } = await db.from(table).insert(rows);
  if (error) throw new Error(`${table} insert: ${error.message}`);
  console.log(`✓ ${table}: ${rows.length} rows (${rows.filter((r) => r.is_sample).length} sample)`);
}

if (adminEmail) {
  const { error } = await db.from("editors").upsert({ email: adminEmail, role: "admin" });
  if (error) throw new Error(`editors: ${error.message}`);
  console.log(`✓ editors: ${adminEmail} is an admin`);
}

console.log(`Uploaded ${uploaded.size} images.`);
