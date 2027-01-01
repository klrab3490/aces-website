import { useEffect, useState } from "react";
import {
  Award,
  BarChart3,
  CalendarDays,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  LogOut,
  Shapes,
  ShieldCheck,
  Users,
} from "lucide-react";
import { collectionOrder, collections } from "@aces/content";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { SITE_URL, supabase } from "@/lib/supabase";
import { openExternal } from "@/lib/open";
import { cn } from "@/lib/utils";
import { CollectionView } from "@/views/CollectionView";
import { EditorsView } from "@/views/EditorsView";
import logo from "@/assets/aces.png";
import logoWhite from "@/assets/aces-white.png";

const navIcons = {
  events: CalendarDays,
  projects: FolderGit2,
  team_members: Users,
  faculty: GraduationCap,
  clubs: Shapes,
  achievements: Award,
  stats: BarChart3,
};

export function Shell({ session }) {
  const [active, setActive] = useState("events");
  const [role, setRole] = useState(null);
  const email = session.user.email;

  useEffect(() => {
    supabase
      .from("editors")
      .select("role")
      .eq("email", email.toLowerCase())
      .maybeSingle()
      .then(({ data }) => setRole(data?.role ?? "none"));
  }, [email]);

  if (role === "none") {
    return (
      <div className="grid h-full place-items-center p-8 text-center">
        <div className="space-y-3">
          <p className="font-semibold">{email} is no longer an editor.</p>
          <Button variant="outline" onClick={() => supabase.auth.signOut()}>
            Sign out
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full">
      <aside className="flex w-60 shrink-0 flex-col border-r bg-muted/30">
        <div className="flex items-center gap-2 px-5 pt-6 pb-4">
          <img src={logo} alt="" className="h-7 dark:hidden" />
          <img src={logoWhite} alt="" className="hidden h-7 dark:block" />
          <div className="leading-tight">
            <p className="font-heading text-sm font-bold tracking-[0.15em]">ACES</p>
            <p className="text-xs text-muted-foreground">Manager</p>
          </div>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3">
          <p className="px-2 pt-3 pb-1.5 text-xs font-medium text-muted-foreground">Content</p>
          {collectionOrder.map((key) => {
            const Icon = navIcons[key];
            return (
              <NavButton key={key} active={active === key} onClick={() => setActive(key)} icon={Icon}>
                {collections[key].label}
              </NavButton>
            );
          })}
          {role === "admin" && (
            <>
              <p className="px-2 pt-5 pb-1.5 text-xs font-medium text-muted-foreground">Access</p>
              <NavButton
                active={active === "editors"}
                onClick={() => setActive("editors")}
                icon={ShieldCheck}
              >
                Editors
              </NavButton>
            </>
          )}
        </nav>

        <div className="space-y-2 border-t p-3">
          {SITE_URL && (
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start"
              onClick={() => openExternal(SITE_URL)}
            >
              <ExternalLink data-icon="inline-start" /> Open website
            </Button>
          )}
          <div className="flex items-center gap-2 rounded-lg px-2 py-1.5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">{email}</p>
              <p className="text-xs text-muted-foreground capitalize">{role ?? "…"}</p>
            </div>
            <ThemeToggle />
            <Button variant="ghost" size="icon" aria-label="Sign out" onClick={() => supabase.auth.signOut()}>
              <LogOut className="size-4" />
            </Button>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 overflow-y-auto">
        {active === "editors" ? (
          <EditorsView currentEmail={email} />
        ) : (
          <CollectionView key={active} collectionKey={active} />
        )}
      </main>
    </div>
  );
}

function NavButton({ active, onClick, icon: Icon, children }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <Icon className="size-4" />
      {children}
    </button>
  );
}
