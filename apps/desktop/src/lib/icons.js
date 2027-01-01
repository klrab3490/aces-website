import {
  Award,
  Bot,
  Briefcase,
  Brush,
  Camera,
  Code2,
  FileText,
  GitMerge,
  GraduationCap,
  ScanFace,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trophy,
} from "lucide-react";

// Data files refer to icons by name; add new ones here.
const icons = {
  Award,
  Bot,
  Briefcase,
  Brush,
  Camera,
  Code2,
  FileText,
  GitMerge,
  GraduationCap,
  ScanFace,
  ShieldCheck,
  Smartphone,
  Trophy,
};

export const getIcon = (name) => icons[name] ?? Sparkles;
