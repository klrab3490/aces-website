// Single source of truth for the CMS content model.
// The desktop app builds its forms from this, and the seed script uses it to
// map data/*.js entries onto Supabase rows. Keep it in step with
// supabase/migrations/*_cms_schema.sql.
//
// Field types: text, textarea, number, date, url, image, tags, icon, links, select

export const ICONS = [
  "Award",
  "Bot",
  "Briefcase",
  "Brush",
  "Camera",
  "Code2",
  "FileText",
  "GitMerge",
  "GraduationCap",
  "ScanFace",
  "ShieldCheck",
  "Smartphone",
  "Trophy",
];

export const LINK_KEYS = ["email", "linkedin", "instagram", "github", "twitter", "facebook", "website"];

export const collections = {
  events: {
    label: "Events",
    singular: "Event",
    table: "events",
    titleField: "title",
    subtitleField: "date_label",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true, help: "Lowercase, dashes, unique." },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: ["Competition", "Sports", "Talk", "Workshop", "Fest", "Visit", "Event"],
      },
      { name: "date_label", label: "Date shown on site", type: "text", help: 'e.g. "21–23 Oct 2023"' },
      { name: "event_date", label: "Date (for sorting)", type: "date" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "image_url", label: "Poster", type: "image" },
      { name: "register_url", label: "Registration link", type: "url" },
    ],
  },
  projects: {
    label: "Projects",
    singular: "Project",
    table: "projects",
    titleField: "name",
    subtitleField: "tags",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "tags", label: "Tech tags", type: "tags" },
      { name: "image_url", label: "Cover image", type: "image", help: "Leave empty for a generated cover." },
      { name: "icon", label: "Cover icon", type: "icon" },
      { name: "github_url", label: "GitHub", type: "url" },
      { name: "website_url", label: "Live site", type: "url" },
      { name: "app_url", label: "App download", type: "url" },
    ],
  },
  team_members: {
    label: "Team",
    singular: "Team member",
    table: "team_members",
    titleField: "name",
    subtitleField: "role",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "role", label: "Role", type: "text" },
      { name: "year", label: "Semester", type: "text", help: 'e.g. "S5"' },
      { name: "image_url", label: "Photo", type: "image" },
      { name: "links", label: "Links", type: "links" },
    ],
  },
  faculty: {
    label: "Faculty",
    singular: "Faculty member",
    table: "faculty",
    titleField: "name",
    subtitleField: "position",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "position", label: "Position", type: "text" },
      { name: "note", label: "Note", type: "text", help: 'Small badge, e.g. "Ph.D doing"' },
      { name: "image_url", label: "Photo", type: "image" },
      { name: "links", label: "Links", type: "links" },
    ],
  },
  clubs: {
    label: "Clubs",
    singular: "Club",
    table: "clubs",
    titleField: "name",
    subtitleField: "description",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "icon", label: "Icon", type: "icon" },
      { name: "description", label: "Description", type: "textarea" },
    ],
  },
  achievements: {
    label: "Achievements",
    singular: "Achievement",
    table: "achievements",
    titleField: "title",
    subtitleField: "year",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "detail", label: "Detail", type: "textarea" },
      { name: "icon", label: "Icon", type: "icon" },
      { name: "year", label: "Year", type: "text" },
    ],
  },
  stats: {
    label: "Stats",
    singular: "Stat",
    table: "stats",
    titleField: "label",
    subtitleField: "value",
    fields: [
      { name: "label", label: "Label", type: "text", required: true },
      { name: "value", label: "Number", type: "number", required: true },
      { name: "suffix", label: "Suffix", type: "text", help: 'e.g. "+"' },
    ],
  },
};

export const collectionOrder = [
  "events",
  "projects",
  "team_members",
  "faculty",
  "clubs",
  "achievements",
  "stats",
];
