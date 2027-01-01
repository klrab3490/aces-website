import coding from "@/components/eventcard/img/coding.jpeg";
import football from "@/components/eventcard/img/football.jpeg";
import project from "@/components/eventcard/img/project.jpeg";
import webdev from "@/components/eventcard/img/webdev.jpeg";
import padiyirakkam from "@/components/eventcard/img/padiyirakkam-2026.jpg";

// Entries with a poster use details printed on that poster.
// Entries marked sample: true are placeholders.
export const events = [
  {
    slug: "padiyirakkam-2026",
    title: "പടിയിറക്കം · Farewell 2026",
    category: "Celebration",
    date: "2026-03-30",
    dateLabel: "30 Mar 2026 · 2–4 PM",
    image: padiyirakkam,
    description:
      "ACES's farewell for the CSE batch of 2022–2026, held at the Multipurpose Indoor Stadium: one last afternoon to relive the moments and celebrate the journey together.",
    register: "https://www.instagram.com/p/DWYHIWdEzKE/",
  },
  {
    slug: "mega-coding-challenge",
    title: "Mega Coding Challenge",
    category: "Competition",
    date: "2023-10-27",
    dateLabel: "From 27 Oct 2023",
    image: coding,
    description:
      "A month-long challenge from the ACES Coders Club: solve two problems a day, with monthly coding tests and weekly classes.",
    register: "https://www.rahulab.live/",
  },
  {
    slug: "football-tournament",
    title: "Football Tournament · Season 1",
    category: "Sports",
    date: "2023-10-21",
    dateLabel: "21–23 Oct 2023",
    image: football,
    description: "An inter-batch football tournament with a ₹500 cash pool. ₹20 per team to enter.",
    register: "https://www.rahulab.live/",
  },
  {
    slug: "computational-science-talk",
    title: "Synergizing Computational Science for Sustainable Energy",
    category: "Talk",
    date: "2023-10-18",
    dateLabel: "18 Oct 2023",
    image: project,
    description: "A talk with the IEEE Computer Society, in partnership with St. Joseph CGHSS.",
    register: "https://www.rahulab.live/",
  },
  {
    slug: "front-end-workshop",
    title: "Front-End Web Development Workshop",
    category: "Workshop",
    date: "2023-10-26",
    dateLabel: "26–27 Oct 2023",
    image: webdev,
    description: "A two-day workshop series with speaker Elwin Jose. Registration fee ₹50.",
    register: "https://www.rahulab.live/",
  },
  {
    slug: "upwarp",
    title: "Upwarp",
    category: "Fest",
    dateLabel: "Annual",
    description: "The department's technical fest, with coding contests, project expos and gaming.",
    sample: true,
  },
  {
    slug: "git-github-bootcamp",
    title: "Git & GitHub Bootcamp",
    category: "Workshop",
    dateLabel: "Every semester",
    description: "A hands-on introduction to version control, pull requests and open-source contribution.",
    sample: true,
  },
  {
    slug: "ctf-night",
    title: "Capture the Flag Night",
    category: "Competition",
    dateLabel: "Sample event",
    description: "An overnight jeopardy-style CTF run by the Cyber Security Club, open to all years.",
    sample: true,
  },
  {
    slug: "industrial-visit",
    title: "Industrial Visit",
    category: "Visit",
    dateLabel: "Sample event",
    description: "A visit to a technopark campus to see how software teams work day to day.",
    sample: true,
  },
];
