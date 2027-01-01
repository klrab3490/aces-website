import { useRef, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { ICONS, LINK_KEYS } from "@aces/content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getIcon } from "@/lib/icons";
import { uploadImage } from "@/lib/media";
import { cn } from "@/lib/utils";

const selectClass =
  "h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30";

const linkLabels = {
  email: "Email (mailto:…)",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  github: "GitHub",
  twitter: "X / Twitter",
  facebook: "Facebook",
  website: "Website",
};

export function Field({ field, value, onChange, folder }) {
  const id = `f-${field.name}`;
  switch (field.type) {
    case "textarea":
      return <Textarea id={id} rows={4} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />;
    case "number":
      return (
        <Input id={id} type="number" value={value ?? 0} onChange={(e) => onChange(Number(e.target.value))} />
      );
    case "date":
      return (
        <Input id={id} type="date" value={value ?? ""} onChange={(e) => onChange(e.target.value || null)} />
      );
    case "url":
      return (
        <Input
          id={id}
          type="url"
          placeholder="https://"
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value || null)}
        />
      );
    case "select":
      return (
        <select
          id={id}
          className={selectClass}
          value={value ?? field.options[0]}
          onChange={(e) => onChange(e.target.value)}
        >
          {field.options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      );
    case "icon":
      return <IconPicker value={value} onChange={onChange} />;
    case "tags":
      return <TagsInput value={value ?? []} onChange={onChange} />;
    case "links":
      return <LinksInput value={value ?? {}} onChange={onChange} />;
    case "image":
      return <ImageInput value={value} onChange={onChange} folder={folder} />;
    default:
      return <Input id={id} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />;
  }
}

function IconPicker({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <button
        type="button"
        onClick={() => onChange(null)}
        className={cn(
          "h-9 rounded-lg border px-3 text-xs",
          !value && "border-primary bg-primary/10 text-primary",
        )}
      >
        None
      </button>
      {ICONS.map((name) => {
        const Icon = getIcon(name);
        return (
          <button
            key={name}
            type="button"
            title={name}
            onClick={() => onChange(name)}
            className={cn(
              "grid size-9 place-items-center rounded-lg border transition-colors hover:bg-muted",
              value === name && "border-primary bg-primary/10 text-primary",
            )}
          >
            <Icon className="size-4" />
          </button>
        );
      })}
    </div>
  );
}

function TagsInput({ value, onChange }) {
  const [draft, setDraft] = useState("");
  const add = () => {
    const t = draft.trim();
    if (t && !value.includes(t)) onChange([...value, t]);
    setDraft("");
  };
  return (
    <div className="flex min-h-8 flex-wrap items-center gap-1.5 rounded-lg border border-input px-2 py-1 dark:bg-input/30">
      {value.map((t) => (
        <span key={t} className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-xs">
          {t}
          <button
            type="button"
            aria-label={`Remove ${t}`}
            onClick={() => onChange(value.filter((x) => x !== t))}
          >
            <X className="size-3" />
          </button>
        </span>
      ))}
      <input
        className="min-w-24 flex-1 bg-transparent text-sm outline-none"
        placeholder={value.length ? "" : "Type and press Enter"}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            add();
          } else if (e.key === "Backspace" && !draft && value.length) {
            onChange(value.slice(0, -1));
          }
        }}
        onBlur={add}
      />
    </div>
  );
}

function LinksInput({ value, onChange }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {LINK_KEYS.map((k) => (
        <Input
          key={k}
          placeholder={linkLabels[k]}
          value={value[k] ?? ""}
          onChange={(e) => {
            const next = { ...value, [k]: e.target.value };
            if (!e.target.value) delete next[k];
            onChange(next);
          }}
        />
      ))}
    </div>
  );
}

function ImageInput({ value, onChange, folder }) {
  const input = useRef(null);
  const [busy, setBusy] = useState(false);

  async function pick(file) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return toast.error("Images must be under 5 MB.");
    setBusy(true);
    try {
      onChange(await uploadImage(file, folder));
    } catch (err) {
      toast.error(`Upload failed: ${err.message}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="flex items-center gap-4"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        pick(e.dataTransfer.files?.[0]);
      }}
    >
      <div className="grid size-24 shrink-0 place-items-center overflow-hidden rounded-xl border bg-muted">
        {busy ? (
          <Loader2 className="size-5 animate-spin text-muted-foreground" />
        ) : value ? (
          <img src={value} alt="" className="size-full object-cover" />
        ) : (
          <ImagePlus className="size-5 text-muted-foreground" />
        )}
      </div>
      <div className="space-y-2">
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={busy}
            onClick={() => input.current?.click()}
          >
            {value ? "Replace" : "Upload"}
          </Button>
          {value && (
            <Button type="button" variant="ghost" size="sm" onClick={() => onChange(null)}>
              Remove
            </Button>
          )}
        </div>
        <p className="text-xs text-muted-foreground">
          PNG, JPG or WebP up to 5 MB. You can also drop a file here.
        </p>
        <input
          ref={input}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/avif,image/gif"
          hidden
          onChange={(e) => pick(e.target.files?.[0])}
        />
      </div>
    </div>
  );
}
