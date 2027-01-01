import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ImageOff, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { collections } from "@aces/content";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { publish } from "@/lib/publish";
import { supabase } from "@/lib/supabase";
import { getIcon } from "@/lib/icons";
import { ItemEditor } from "@/views/ItemEditor";

const display = (v) => (Array.isArray(v) ? v.join(" · ") : (v ?? ""));

export function CollectionView({ collectionKey }) {
  const config = collections[collectionKey];
  const [rows, setRows] = useState(null);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null); // row, {} for new, or null
  const [deleting, setDeleting] = useState(null);
  const hasImages = config.fields.some((f) => f.type === "image");
  const hasIcon = config.fields.some((f) => f.type === "icon");

  const fetchRows = useCallback(
    () => supabase.from(config.table).select("*").order("sort_order").order("created_at"),
    [config.table],
  );

  const load = useCallback(async () => {
    const { data, error } = await fetchRows();
    if (error) return toast.error(error.message);
    setRows(data);
  }, [fetchRows]);

  // Ignore a response that arrives after the user has switched to another collection.
  useEffect(() => {
    let current = true;
    fetchRows().then(({ data, error }) => {
      if (!current) return;
      if (error) toast.error(error.message);
      else setRows(data);
    });
    return () => {
      current = false;
    };
  }, [fetchRows]);

  const filtered = useMemo(() => {
    if (!rows) return null;
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q));
  }, [rows, query]);

  async function update(id, patch, { silent } = {}) {
    const { error } = await supabase.from(config.table).update(patch).eq("id", id);
    if (error) {
      toast.error(error.message);
      return false;
    }
    if (!silent) await publish();
    return true;
  }

  async function move(index, dir) {
    const target = index + dir;
    if (target < 0 || target >= rows.length) return;
    const next = [...rows];
    [next[index], next[target]] = [next[target], next[index]];
    setRows(next);
    // Renumber so order is stable even if older rows shared a sort_order.
    const results = await Promise.all(
      next.map((r, i) => (r.sort_order === i ? true : update(r.id, { sort_order: i }, { silent: true }))),
    );
    if (results.every(Boolean)) await publish();
    load();
  }

  async function togglePublished(row, published) {
    setRows((rs) => rs.map((r) => (r.id === row.id ? { ...r, published } : r)));
    if (!(await update(row.id, { published }))) load();
  }

  async function confirmDelete() {
    const { error } = await supabase.from(config.table).delete().eq("id", deleting.id);
    setDeleting(null);
    if (error) return toast.error(error.message);
    await publish();
    load();
  }

  const sampleCount = rows?.filter((r) => r.is_sample).length ?? 0;

  return (
    <div className="mx-auto max-w-5xl p-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{config.label}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {rows ? `${rows.length} items` : "Loading…"}
            {sampleCount > 0 && ` · ${sampleCount} sample to replace`}
          </p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="w-56 pl-8"
            />
          </div>
          <Button onClick={() => setEditing({})}>
            <Plus data-icon="inline-start" /> New {config.singular.toLowerCase()}
          </Button>
        </div>
      </header>

      <div className="mt-6 overflow-hidden rounded-xl border bg-card">
        {!filtered ? (
          <div className="space-y-px">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="flex items-center gap-4 p-4">
                <Skeleton className="size-12 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-3 w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            {query ? "Nothing matches your search." : `No ${config.label.toLowerCase()} yet.`}
          </div>
        ) : (
          <ul className="divide-y">
            {filtered.map((row) => {
              const index = rows.indexOf(row);
              const Icon = hasIcon ? getIcon(row.icon) : null;
              return (
                <li key={row.id} className="group flex items-center gap-4 px-4 py-3 hover:bg-muted/40">
                  {hasImages ? (
                    <div className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg border bg-muted">
                      {row.image_url ? (
                        <img src={row.image_url} alt="" className="size-full object-cover" />
                      ) : Icon ? (
                        <Icon className="size-5 text-muted-foreground" />
                      ) : (
                        <ImageOff className="size-4 text-muted-foreground" />
                      )}
                    </div>
                  ) : Icon ? (
                    <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                  ) : null}

                  <button className="min-w-0 flex-1 text-left" onClick={() => setEditing(row)}>
                    <div className="flex items-center gap-2">
                      <p className="truncate font-medium">{display(row[config.titleField])}</p>
                      {row.is_sample && (
                        <Badge
                          variant="outline"
                          className="border-amber-500/50 text-amber-600 dark:text-amber-400"
                        >
                          Sample
                        </Badge>
                      )}
                      {!row.published && <Badge variant="secondary">Draft</Badge>}
                    </div>
                    <p className="truncate text-sm text-muted-foreground">
                      {display(row[config.subtitleField])}
                      {collectionKey === "stats" && row.suffix}
                    </p>
                  </button>

                  <div className="flex items-center gap-1">
                    <label className="mr-2 flex items-center gap-2 text-xs text-muted-foreground">
                      <Switch
                        checked={row.published}
                        onCheckedChange={(v) => togglePublished(row, v)}
                        aria-label="Published"
                      />
                      Live
                    </label>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Move up"
                      disabled={!!query || index === 0}
                      onClick={() => move(index, -1)}
                    >
                      <ArrowUp className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Move down"
                      disabled={!!query || index === rows.length - 1}
                      onClick={() => move(index, 1)}
                    >
                      <ArrowDown className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Edit" onClick={() => setEditing(row)}>
                      <Pencil className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Delete"
                      onClick={() => setDeleting(row)}
                      className="hover:text-destructive"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {editing && (
        <ItemEditor
          config={config}
          collectionKey={collectionKey}
          row={editing}
          nextSortOrder={rows?.length ?? 0}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            load();
          }}
        />
      )}

      <AlertDialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete “{deleting && display(deleting[config.titleField])}”?</AlertDialogTitle>
            <AlertDialogDescription>
              It will disappear from the website. To hide it temporarily instead, switch off “Live”.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={confirmDelete}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
