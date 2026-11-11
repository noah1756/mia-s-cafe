import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database, TablesInsert } from "@/integrations/supabase/types";
import { passcodeMatches } from "./admin-auth";
import type { MenuItem } from "./site-data";

const VIDEO_BUCKET = "cafe-videos";
const HERO_VIDEO_KEY = "hero_video_path";

export type SiteContent = {
  menu: MenuItem[];
  heroVideoPath: string | null;
  error: string | null;
};

async function requireAdmin(passcode: string) {
  const expected = process.env["ADMIN_PASSCODE"];
  if (!expected) throw new Error("The admin passcode hasn't been set up yet.");
  if (!passcodeMatches(passcode, expected)) throw new Error("Incorrect passcode.");
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

export const getSiteContent = createServerFn({ method: "GET" }).handler(
  async (): Promise<SiteContent> => {
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const db = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
      auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
            h.delete("Authorization");
          }
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });

    const [menuRes, settingRes] = await Promise.all([
      db
        .from("menu_items")
        .select("id, category, name, price, description, sort_order")
        .order("sort_order", { ascending: true }),
      db.from("site_settings").select("value").eq("key", HERO_VIDEO_KEY).maybeSingle(),
    ]);

    if (menuRes.error) console.error("menu load failed", menuRes.error);

    let heroVideoPath: string | null = null;
    const storedPath = settingRes.data?.value;
    if (storedPath) {
      try {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.storage
          .from(VIDEO_BUCKET)
          .createSignedUrl(storedPath, 60 * 60 * 24 * 7);
        if (error) throw error;
        const idx = data.signedUrl.indexOf("/storage/v1/");
        heroVideoPath = idx >= 0 ? data.signedUrl.slice(idx) : data.signedUrl;
      } catch (err) {
        console.error("video link failed", err);
      }
    }

    return {
      menu: (menuRes.data ?? []) as MenuItem[],
      heroVideoPath,
      error: menuRes.error ? "The menu is temporarily unavailable." : null,
    };
  },
);

export const siteContentQuery = queryOptions({
  queryKey: ["site-content"],
  queryFn: () => getSiteContent(),
});

const passcodeSchema = z.string().trim().min(1).max(200);

export const verifyAdmin = createServerFn({ method: "POST" })
  .inputValidator((input) => z.object({ passcode: passcodeSchema }).parse(input))
  .handler(async ({ data }) => {
    await requireAdmin(data.passcode);
    return { ok: true };
  });

const menuItemInput = z.object({
  id: z.string().uuid().optional(),
  category: z.string().trim().min(1).max(60),
  name: z.string().trim().min(1, "Every item needs a name").max(120),
  price: z.string().trim().max(24),
  description: z.string().trim().max(300),
});

export const saveMenu = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z.object({ passcode: passcodeSchema, items: z.array(menuItemInput).max(300) }).parse(input),
  )
  .handler(async ({ data }) => {
    const admin = await requireAdmin(data.passcode);

    const { data: existing, error: loadError } = await admin.from("menu_items").select("id");
    if (loadError) throw new Error("Could not load the current menu.");

    const keep = new Set(data.items.flatMap((i) => (i.id ? [i.id] : [])));
    const toDelete = (existing ?? []).map((r) => r.id).filter((id) => !keep.has(id));
    if (toDelete.length) {
      const { error } = await admin.from("menu_items").delete().in("id", toDelete);
      if (error) throw new Error("Could not remove deleted items.");
    }

    const counters: Record<string, number> = {};
    const now = new Date().toISOString();
    const rows: TablesInsert<"menu_items">[] = data.items.map((i) => {
      const position = (counters[i.category] ?? 0) + 1;
      counters[i.category] = position;
      return {
        ...(i.id ? { id: i.id } : {}),
        category: i.category,
        name: i.name,
        price: i.price,
        description: i.description,
        sort_order: position,
        updated_at: now,
      };
    });

    const updates = rows.filter((r) => r.id);
    const inserts = rows.filter((r) => !r.id);
    if (updates.length) {
      const { error } = await admin.from("menu_items").upsert(updates);
      if (error) throw new Error("Could not save menu changes.");
    }
    if (inserts.length) {
      const { error } = await admin.from("menu_items").insert(inserts);
      if (error) throw new Error("Could not add new items.");
    }
    return { ok: true, count: rows.length };
  });

export const createVideoUpload = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z
      .object({ passcode: passcodeSchema, fileName: z.string().max(200) })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const admin = await requireAdmin(data.passcode);
    const ext = (data.fileName.split(".").pop() ?? "mp4").toLowerCase().replace(/[^a-z0-9]/g, "") || "mp4";
    const path = `hero/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
    const { data: signed, error } = await admin.storage
      .from(VIDEO_BUCKET)
      .createSignedUploadUrl(path);
    if (error || !signed) throw new Error("Could not prepare the upload.");
    return { path: signed.path, token: signed.token };
  });

export const setHeroVideo = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z
      .object({
        passcode: passcodeSchema,
        path: z.string().regex(/^hero\/[\w.-]+$/).nullable(),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const admin = await requireAdmin(data.passcode);
    const { data: current } = await admin
      .from("site_settings")
      .select("value")
      .eq("key", HERO_VIDEO_KEY)
      .maybeSingle();

    const { error } = await admin
      .from("site_settings")
      .upsert({ key: HERO_VIDEO_KEY, value: data.path ?? "", updated_at: new Date().toISOString() });
    if (error) throw new Error("Could not save the video.");

    const oldPath = current?.value;
    if (oldPath && oldPath !== data.path) {
      await admin.storage.from(VIDEO_BUCKET).remove([oldPath]);
    }
    return { ok: true };
  });
