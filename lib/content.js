import "server-only";

import { achievements as localAchievements } from "@/data/achievements";
import { clubs as localClubs } from "@/data/clubs";
import { events as localEvents } from "@/data/events";
import { faculty as localFaculty } from "@/data/faculty";
import { projects as localProjects } from "@/data/projects";
import { stats as localStats } from "@/data/stats";
import { team as localTeam } from "@/data/team";

// Content comes from Supabase when it is configured, and from data/*.js otherwise
// (local development before setup, or if Supabase is unreachable at build time).
// Edits made in the desktop app call /api/revalidate, which refreshes the
// "content" tag so pages update without a redeploy.

export const CONTENT_TAG = "content";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

const linkKeys = ["email", "linkedin", "instagram", "github", "twitter", "facebook", "website"];
const pickLinks = (o) => Object.fromEntries(linkKeys.filter((k) => o[k]).map((k) => [k, o[k]]));

// Row → the shape the components already use.
const mappers = {
  team_members: (r) => ({
    id: r.id,
    name: r.name,
    role: r.role,
    year: r.year,
    image: r.image_url,
    ...r.links,
  }),
  faculty: (r) => ({
    id: r.id,
    name: r.name,
    position: r.position,
    doing: r.note || undefined,
    img: r.image_url,
    ...r.links,
  }),
  events: (r) => ({
    slug: r.slug,
    date: r.event_date,
    title: r.title,
    category: r.category,
    dateLabel: r.date_label,
    description: r.description,
    image: r.image_url,
    register: r.register_url,
  }),
  projects: (r) => ({
    id: r.slug,
    name: r.name,
    description: r.description,
    tags: r.tags,
    icon: r.icon,
    image: r.image_url,
    github: r.github_url,
    website: r.website_url,
    app: r.app_url,
  }),
  clubs: (r) => ({ name: r.name, icon: r.icon, description: r.description }),
  achievements: (r) => ({ title: r.title, detail: r.detail, icon: r.icon, year: r.year }),
  stats: (r) => ({ label: r.label, value: r.value, suffix: r.suffix }),
};

const fallbacks = {
  team_members: localTeam,
  faculty: localFaculty,
  events: localEvents,
  projects: localProjects,
  clubs: localClubs,
  achievements: localAchievements,
  stats: localStats,
};

async function getCollection(table) {
  if (!supabaseConfigured) return fallbacks[table];

  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/${table}?select=*&published=eq.true&order=sort_order.asc,created_at.asc`,
      {
        headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
        next: { tags: [CONTENT_TAG], revalidate: 3600 },
      },
    );
    if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
    const rows = await res.json();
    return rows.map(mappers[table]);
  } catch (err) {
    console.error(`[content] Falling back to local data for ${table}:`, err.message);
    return fallbacks[table];
  }
}

export const getTeam = () => getCollection("team_members");
export const getFaculty = () => getCollection("faculty");
export const getEvents = () => getCollection("events");
export const getProjects = () => getCollection("projects");
export const getClubs = () => getCollection("clubs");
export const getAchievements = () => getCollection("achievements");
export const getStats = () => getCollection("stats");
export { pickLinks };
