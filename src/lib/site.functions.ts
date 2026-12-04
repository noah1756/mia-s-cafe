import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { MenuItem } from "./site-data";

const VIDEO_BUCKET = "cafe-videos";
const HERO_VIDEO_KEY = "hero_video_path";

export type SiteContent = {
  menu: MenuItem[];
  heroVideoPath: string | null;
  error: string | null;
};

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
