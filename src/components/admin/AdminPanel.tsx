import { useEffect, useRef, useState } from "react";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Settings, Upload, Trash2, Plus, Loader2, Lock, Video } from "lucide-react";
import { toast } from "sonner";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import {
  createVideoUpload,
  saveMenu,
  setHeroVideo,
  siteContentQuery,
  verifyAdmin,
} from "@/lib/site.functions";
import { MENU_CATEGORIES, groupMenu, toBrowserMediaUrl, type MenuItem } from "@/lib/site-data";

const PASS_KEY = "mias-admin-passcode";

type DraftItem = {
  key: string;
  id?: string;
  category: string;
  name: string;
  price: string;
  description: string;
};

function toDrafts(items: MenuItem[]): DraftItem[] {
  return groupMenu(items).flatMap((g) =>
    g.items.map((i) => ({
      key: i.id,
      id: i.id,
      category: i.category,
      name: i.name,
      price: i.price,
      description: i.description,
    })),
  );
}

function errorText(err: unknown) {
  return err instanceof Error ? err.message : "Something went wrong.";
}

export function AdminGear() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open admin panel"
        className="fixed bottom-3 right-0.5 z-40 grid h-6 w-6 place-items-center rounded-full bg-card/80 text-muted-foreground opacity-40 sm:bottom-5 sm:right-4 sm:h-9 sm:w-9 backdrop-blur transition hover:rotate-45 hover:text-primary hover:opacity-100 focus-visible:opacity-100"
      >
        <Settings className="h-4 w-4" />
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92svh] w-[calc(100%-1.5rem)] max-w-xl gap-0 overflow-y-auto rounded-2xl border-border bg-card p-0">
          {open && <AdminBody />}
        </DialogContent>
      </Dialog>
    </>
  );
}

function AdminBody() {
  const [passcode, setPasscode] = useState<string | null>(null);

  useEffect(() => {
    const saved = window.sessionStorage.getItem(PASS_KEY);
    if (saved) setPasscode(saved);
  }, []);

  return (
    <div className="flex flex-col">
      <div className="border-b border-border px-6 pb-6 pr-12 pt-8">
        <p className="eyebrow">Owner only</p>
        <DialogTitle className="mt-3 font-display text-3xl font-medium">Admin Panel</DialogTitle>
        <DialogDescription className="mt-2 text-sm text-muted-foreground">
          Change the lobby video and menu anytime. Changes go live instantly.
        </DialogDescription>
      </div>
      {passcode ? (
        <>
          <VideoSection passcode={passcode} />
          <MenuEditor
            passcode={passcode}
            onLocked={() => {
              window.sessionStorage.removeItem(PASS_KEY);
              setPasscode(null);
            }}
          />
        </>
      ) : (
        <Unlock
          onUnlocked={(p) => {
            window.sessionStorage.setItem(PASS_KEY, p);
            setPasscode(p);
          }}
        />
      )}
    </div>
  );
}

function Unlock({ onUnlocked }: { onUnlocked: (p: string) => void }) {
  const verify = useServerFn(verifyAdmin);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="flex flex-col gap-5 px-6 py-10"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError(null);
        try {
          await verify({ data: { passcode: value } });
          onUnlocked(value.trim());
        } catch (err) {
          setError(errorText(err));
        } finally {
          setBusy(false);
        }
      }}
    >
      <label className="flex flex-col gap-3 text-sm">
        <span className="flex items-center gap-2 text-foreground">
          <Lock className="h-4 w-4 text-primary" /> Enter your admin passcode
        </span>
        <Input
          type="password"
          autoComplete="current-password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="h-12 bg-background text-base"
        />
      </label>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" variant="luxe" size="xl" disabled={busy || !value.trim()}>
        {busy ? <Loader2 className="animate-spin" /> : null} Unlock
      </Button>
    </form>
  );
}

function VideoSection({ passcode }: { passcode: string }) {
  const queryClient = useQueryClient();
  const { data } = useSuspenseQuery(siteContentQuery);
  const prepareUpload = useServerFn(createVideoUpload);
  const saveVideo = useServerFn(setHeroVideo);
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const current = toBrowserMediaUrl(data.heroVideoPath);

  async function handleFile(file: File) {
    if (!file.type.startsWith("video/") && !/\.(mov|mp4|m4v|webm)$/i.test(file.name)) {
      toast.error("Please choose a video file.");
      return;
    }
    setBusy(true);
    try {
      setStatus("Preparing upload…");
      const { path, token } = await prepareUpload({ data: { passcode, fileName: file.name } });
      setStatus(`Uploading ${(file.size / 1024 / 1024).toFixed(1)} MB — keep this window open…`);
      const { error } = await supabase.storage
        .from("cafe-videos")
        .uploadToSignedUrl(path, token, file, { contentType: file.type || "video/mp4" });
      if (error) throw new Error("Upload failed. Please try again.");
      setStatus("Saving…");
      await saveVideo({ data: { passcode, path } });
      await queryClient.invalidateQueries({ queryKey: siteContentQuery.queryKey });
      setStatus(null);
      toast.success("Your video is now playing in the lobby.");
    } catch (err) {
      setStatus(null);
      toast.error(errorText(err));
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function removeVideo() {
    setBusy(true);
    try {
      await saveVideo({ data: { passcode, path: null } });
      await queryClient.invalidateQueries({ queryKey: siteContentQuery.queryKey });
      toast.success("Video removed.");
    } catch (err) {
      toast.error(errorText(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="flex flex-col gap-5 border-b border-border px-6 py-10">
      <h3 className="flex items-center gap-2 font-display text-2xl">
        <Video className="h-5 w-5 text-primary" /> Lobby Video
      </h3>
      <input
        ref={inputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFile(file);
        }}
      />
      <Button
        type="button"
        variant="luxe"
        size="xl"
        disabled={busy}
        onClick={() => inputRef.current?.click()}
      >
        {busy ? <Loader2 className="animate-spin" /> : <Upload />} Upload Video from Gallery
      </Button>
      {status && <p className="text-sm text-primary">{status}</p>}
      <p className="text-xs leading-relaxed text-muted-foreground">
        Plays silently on a loop at the top of the Lobby. Short clips (under 30 seconds) load fastest.
      </p>
      {current && (
        <div className="flex flex-col gap-4">
          <video
            key={current}
            src={current}
            muted
            loop
            autoPlay
            playsInline
            className="aspect-video w-full rounded-xl border border-border object-cover"
          />
          <Button type="button" variant="ghost" size="sm" disabled={busy} onClick={removeVideo} className="self-start text-muted-foreground">
            <Trash2 /> Remove video
          </Button>
        </div>
      )}
    </section>
  );
}

function MenuEditor({ passcode, onLocked }: { passcode: string; onLocked: () => void }) {
  const queryClient = useQueryClient();
  const { data } = useSuspenseQuery(siteContentQuery);
  const save = useServerFn(saveMenu);
  const [items, setItems] = useState<DraftItem[]>(() => toDrafts(data.menu));
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);

  const categories = [
    ...MENU_CATEGORIES,
    ...Array.from(new Set(items.map((i) => i.category))).filter(
      (c) => !(MENU_CATEGORIES as readonly string[]).includes(c),
    ),
  ];

  function update(key: string, patch: Partial<DraftItem>) {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, ...patch } : i)));
    setDirty(true);
  }

  function add(category: string) {
    setItems((prev) => [
      ...prev,
      { key: `new-${prev.length}-${Date.now()}`, category, name: "", price: "", description: "" },
    ]);
    setDirty(true);
  }

  function remove(key: string) {
    setItems((prev) => prev.filter((i) => i.key !== key));
    setDirty(true);
  }

  async function handleSave() {
    if (items.some((i) => !i.name.trim())) {
      toast.error("Every item needs a name (or delete the empty one).");
      return;
    }
    setBusy(true);
    try {
      await save({
        data: {
          passcode,
          items: items.map(({ id, category, name, price, description }) => ({
            id,
            category,
            name,
            price,
            description,
          })),
        },
      });
      const fresh = await queryClient.fetchQuery({ ...siteContentQuery, staleTime: 0 });
      setItems(toDrafts(fresh.menu));
      setDirty(false);
      toast.success("Menu saved — it's live now.");
    } catch (err) {
      const msg = errorText(err);
      toast.error(msg);
      if (msg === "Incorrect passcode.") onLocked();
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="flex flex-col gap-10 px-6 pt-10">
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-2xl">Menu Items</h3>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Edit any name, price or description, then tap Save Menu.
        </p>
      </div>

      {categories.map((category) => {
        const rows = items.filter((i) => i.category === category);
        return (
          <div key={category} className="flex flex-col gap-5">
            <p className="eyebrow">{category}</p>
            {rows.map((item) => (
              <div key={item.key} className="flex flex-col gap-3 rounded-xl border border-border bg-background/50 p-4">
                <div className="grid grid-cols-[minmax(0,1fr)_5.5rem] gap-3">
                  <label className="flex min-w-0 flex-col gap-1.5">
                    <span className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Name</span>
                    <Input
                      value={item.name}
                      maxLength={120}
                      onChange={(e) => update(item.key, { name: e.target.value })}
                      className="h-11 bg-background text-base"
                    />
                  </label>
                  <label className="flex min-w-0 flex-col gap-1.5">
                    <span className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Price</span>
                    <Input
                      value={item.price}
                      maxLength={24}
                      placeholder="$12"
                      inputMode="decimal"
                      onChange={(e) => update(item.key, { price: e.target.value })}
                      className="h-11 bg-background text-base"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Description</span>
                  <Input
                    value={item.description}
                    maxLength={300}
                    onChange={(e) => update(item.key, { description: e.target.value })}
                    className="h-11 bg-background text-base"
                  />
                </label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => remove(item.key)}
                  className="self-end text-muted-foreground hover:text-destructive"
                >
                  <Trash2 /> Delete
                </Button>
              </div>
            ))}
            <Button type="button" variant="luxeOutline" size="sm" onClick={() => add(category)} className="h-11 self-start rounded-full px-5">
              <Plus /> Add to {category}
            </Button>
          </div>
        );
      })}

      <div className="sticky bottom-0 -mx-6 border-t border-border bg-card/95 px-6 py-5 backdrop-blur">
        <Button type="button" variant="luxe" size="xl" disabled={busy || !dirty} onClick={handleSave} className="sm:w-full">
          {busy ? <Loader2 className="animate-spin" /> : null} {dirty ? "Save Menu" : "All changes saved"}
        </Button>
      </div>
    </section>
  );
}
