import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { publish } from "@/lib/publish";
import { supabase } from "@/lib/supabase";
import { Field } from "@/views/fields";

const slugify = (s) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");

export function ItemEditor({ config, collectionKey, row, nextSortOrder, onClose, onSaved }) {
  const isNew = !row.id;
  const [values, setValues] = useState(() => ({ published: true, is_sample: false, ...row }));
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const hasSlug = config.fields.some((f) => f.name === "slug");

  function set(name, value) {
    setValues((v) => {
      const next = { ...v, [name]: value };
      // Keep the slug in step with the title until someone edits it by hand.
      if (hasSlug && !slugTouched && name === config.titleField) next.slug = slugify(value);
      return next;
    });
    if (name === "slug") setSlugTouched(true);
  }

  async function save(e) {
    e.preventDefault();
    const missing = config.fields.find(
      (f) => f.required && (values[f.name] === undefined || values[f.name] === ""),
    );
    if (missing) return toast.error(`${missing.label} is required.`);

    setSaving(true);
    const payload = Object.fromEntries(
      [...config.fields.map((f) => f.name), "published", "is_sample"].map((k) => [k, values[k] ?? null]),
    );
    for (const f of config.fields) {
      if (payload[f.name] === null && ["text", "textarea", "select"].includes(f.type) && !f.required)
        payload[f.name] = "";
      if (f.type === "tags" && !payload[f.name]) payload[f.name] = [];
      if (f.type === "links" && !payload[f.name]) payload[f.name] = {};
    }

    const query = isNew
      ? supabase.from(config.table).insert({ ...payload, sort_order: nextSortOrder })
      : supabase.from(config.table).update(payload).eq("id", row.id);
    const { error } = await query;
    setSaving(false);
    if (error) {
      return toast.error(
        error.code === "23505" ? "That slug is already used by another item." : error.message,
      );
    }
    await publish();
    onSaved();
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="flex max-h-[85vh] flex-col gap-0 p-0 sm:max-w-2xl">
        <form onSubmit={save} className="flex min-h-0 flex-1 flex-col">
          <DialogHeader className="border-b p-6">
            <DialogTitle className="text-lg">
              {isNew ? `New ${config.singular.toLowerCase()}` : `Edit ${config.singular.toLowerCase()}`}
            </DialogTitle>
            <DialogDescription>Changes go live on the website when you save.</DialogDescription>
          </DialogHeader>

          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-6">
            {config.fields.map((field) => (
              <div key={field.name} className="space-y-2">
                <Label htmlFor={`f-${field.name}`}>
                  {field.label}
                  {field.required && <span className="text-destructive">*</span>}
                </Label>
                <Field
                  field={field}
                  value={values[field.name]}
                  onChange={(v) => set(field.name, v)}
                  folder={collectionKey}
                />
                {field.help && <p className="text-xs text-muted-foreground">{field.help}</p>}
              </div>
            ))}

            <div className="grid gap-3 rounded-xl border bg-muted/30 p-4 sm:grid-cols-2">
              <label className="flex items-center justify-between gap-3 text-sm">
                <span>
                  <span className="font-medium">Live on website</span>
                  <span className="block text-xs text-muted-foreground">Off keeps it as a draft.</span>
                </span>
                <Switch checked={!!values.published} onCheckedChange={(v) => set("published", v)} />
              </label>
              <label className="flex items-center justify-between gap-3 text-sm">
                <span>
                  <span className="font-medium">Sample content</span>
                  <span className="block text-xs text-muted-foreground">Placeholder to replace later.</span>
                </span>
                <Switch checked={!!values.is_sample} onCheckedChange={(v) => set("is_sample", v)} />
              </label>
            </div>
          </div>

          <DialogFooter className="m-0 border-t p-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="animate-spin" />} {isNew ? "Create" : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
