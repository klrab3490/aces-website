import { useCallback, useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase";

const fetchEditors = () => supabase.from("editors").select("*").order("added_at");

export function EditorsView({ currentEmail }) {
  const [editors, setEditors] = useState([]);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("editor");

  const load = useCallback(async () => {
    const { data, error } = await fetchEditors();
    if (error) toast.error(error.message);
    else setEditors(data);
  }, []);

  useEffect(() => {
    let current = true;
    fetchEditors().then(({ data, error }) => {
      if (!current) return;
      if (error) toast.error(error.message);
      else setEditors(data);
    });
    return () => {
      current = false;
    };
  }, []);

  async function add(e) {
    e.preventDefault();
    const { error } = await supabase.from("editors").insert({ email: email.trim().toLowerCase(), role });
    if (error)
      return toast.error(error.code === "23505" ? "That email is already an editor." : error.message);
    toast.success(`${email} can now sign in to ACES Manager.`);
    setEmail("");
    load();
  }

  async function changeRole(target, newRole) {
    const { error } = await supabase.from("editors").update({ role: newRole }).eq("email", target);
    if (error) toast.error(error.message);
    load();
  }

  async function remove(target) {
    const { error } = await supabase.from("editors").delete().eq("email", target);
    if (error) return toast.error(error.message);
    toast.success(`${target} removed.`);
    load();
  }

  return (
    <div className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-bold">Editors</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Only these emails can sign in. Editors manage content; admins can also manage this list.
      </p>

      <form onSubmit={add} className="mt-6 flex gap-2">
        <Input
          type="email"
          required
          placeholder="name@sahrdaya.ac.in"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm dark:bg-input/30"
        >
          <option value="editor">Editor</option>
          <option value="admin">Admin</option>
        </select>
        <Button type="submit">
          <Plus data-icon="inline-start" /> Add
        </Button>
      </form>

      <ul className="mt-6 divide-y overflow-hidden rounded-xl border bg-card">
        {editors.map((ed) => {
          const self = ed.email === currentEmail.toLowerCase();
          return (
            <li key={ed.email} className="flex items-center gap-3 px-4 py-3">
              <div className="grid size-9 place-items-center rounded-full bg-primary/10 font-heading text-sm font-bold text-primary uppercase">
                {ed.email[0]}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {ed.email} {self && <Badge variant="secondary">You</Badge>}
                </p>
                <p className="text-xs text-muted-foreground">
                  Added {new Date(ed.added_at).toLocaleDateString()}
                </p>
              </div>
              <select
                value={ed.role}
                disabled={self}
                onChange={(e) => changeRole(ed.email, e.target.value)}
                className="h-8 rounded-lg border border-input bg-transparent px-2 text-sm disabled:opacity-50 dark:bg-input/30"
              >
                <option value="editor">Editor</option>
                <option value="admin">Admin</option>
              </select>
              <Button
                variant="ghost"
                size="icon"
                disabled={self}
                aria-label={`Remove ${ed.email}`}
                onClick={() => remove(ed.email)}
              >
                <Trash2 className="size-4" />
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
