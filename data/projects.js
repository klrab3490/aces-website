import cs_alert from "@/components/project/img/cs-alert-system.jpg";
import mobilEASE from "@/components/project/img/mobilEASE.jpg";
import ktulabwork from "@/components/project/img/ktulabwork.jpg";

// The first three projects are real; the rest are SAMPLE placeholders.
// Projects without an image get a generated cover.
export const projects = [
  {
    id: "cs-library-alert-system",
    image: cs_alert,
    name: "CS Library Alert System",
    description:
      "Search the CS department library, see how many copies are in right now, and borrow a book or save it to your wishlist for later. It also reminds you of your return dates.",
    tags: ["Next.js", "Firebase"],
    github: "https://github.com/klrab3490/cs-library-alert-system",
    website: "https://cs-library-alert-system.vercel.app/",
  },
  {
    id: "mobilease",
    image: mobilEASE,
    name: "mobilEASE",
    description:
      "A web-based traffic complaint system that citizens can use to report various traffic and civic issues.",
    tags: ["React", "Node.js"],
    github: "https://github.com/vivekkj123/mobilEASE",
    website: "https://mobilease.vercel.app/",
  },
  {
    id: "ktulabwork",
    image: ktulabwork,
    name: "KTU Lab Work",
    description:
      "KTU CSE lab programs sorted by semester: 207 programs for 119 experiments across 8 labs, from data structures in S3 to the compiler lab in S7. Find one, read it, run it.",
    tags: ["Next.js", "TypeScript", "shadcn/ui"],
    github: "https://github.com/klrab3490/ktulabwork",
    website: "https://ktulabwork.vercel.app",
  },
  {
    id: "attendance-face-recognition",
    name: "Smart Attendance",
    description:
      "Marks classroom attendance from a single photo using face recognition, with a dashboard for faculty.",
    tags: ["Python", "OpenCV", "Flask"],
    icon: "ScanFace",
    sample: true,
  },
  {
    id: "campus-connect",
    name: "Campus Connect",
    description:
      "A mobile app for circulars, timetables and event updates, with push notifications for each class.",
    tags: ["Flutter", "Supabase"],
    icon: "Smartphone",
    sample: true,
  },
  {
    id: "ktu-notes-bot",
    name: "KTU Notes Bot",
    description:
      "A chat assistant that answers syllabus questions and links to the right module notes on this site.",
    tags: ["Python", "LLM", "Telegram"],
    icon: "Bot",
    sample: true,
  },
  {
    id: "phish-guard",
    name: "PhishGuard",
    description:
      "A browser extension that flags likely phishing pages using URL features and a lightweight classifier.",
    tags: ["JavaScript", "ML"],
    icon: "ShieldCheck",
    sample: true,
  },
  {
    id: "lab-queue",
    name: "LabQueue",
    description:
      "A live queue for lab evaluations, so students know when it's their turn and faculty see who's waiting.",
    tags: ["Next.js", "Supabase"],
    icon: "Code2",
    sample: true,
  },
  {
    id: "placement-tracker",
    name: "Placement Tracker",
    description:
      "Tracks drives, eligibility and interview rounds for the placement cell, with reminders for students.",
    tags: ["React", "Express", "MongoDB"],
    icon: "Briefcase",
    sample: true,
  },
];
