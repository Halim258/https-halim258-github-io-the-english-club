import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

// Resolves stored tutor media references ("storage://bucket/path") into short-lived
// signed URLs. Media of hidden tutors is only resolved for the tutor or an admin.
const BUCKETS = new Set(["tutor-photos", "tutor-videos"]);
const TTL = 60 * 60; // 1 hour

function parseRef(v: string | null): { bucket: string; path: string } | null {
  if (!v) return null;
  let m = v.match(/^storage:\/\/([^/]+)\/(.+)$/);
  if (!m) m = v.match(/\/storage\/v1\/object\/sign\/([^/]+)\/([^?]+)/);
  if (!m || !BUCKETS.has(m[1])) return null;
  return { bucket: m[1], path: decodeURIComponent(m[2]) };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  const json = (b: unknown, status = 200) =>
    new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  try {
    const body = await req.json().catch(() => ({}));
    const ids: string[] = Array.isArray(body?.ids)
      ? body.ids.filter((x: unknown) => typeof x === "string" && /^[0-9a-f-]{36}$/i.test(x)).slice(0, 100)
      : [];
    if (!ids.length) return json({ media: {} });

    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

    let caller: string | null = null;
    let isAdmin = false;
    const auth = req.headers.get("Authorization");
    if (auth?.startsWith("Bearer ")) {
      const { data } = await admin.auth.getClaims(auth.slice(7));
      caller = (data?.claims?.sub as string) || null;
      if (caller) {
        const { data: r } = await admin.from("user_roles").select("role").eq("user_id", caller).eq("role", "admin").maybeSingle();
        isAdmin = !!r;
      }
    }

    const { data: rows, error } = await admin
      .from("tutor_profiles").select("teacher_id, photo_url, video_url, is_listed").in("teacher_id", ids);
    if (error) throw error;

    const media: Record<string, { photo: string | null; video: string | null }> = {};
    for (const r of rows || []) {
      if (r.is_listed === false && !isAdmin && caller !== r.teacher_id) continue;
      const sign = async (v: string | null) => {
        const ref = parseRef(v);
        if (!ref) return v && /^https?:\/\//.test(v) && !v.includes("/storage/v1/") ? v : null;
        const s = await admin.storage.from(ref.bucket).createSignedUrl(ref.path, TTL);
        return s.data?.signedUrl ?? null;
      };
      media[r.teacher_id] = { photo: await sign(r.photo_url), video: await sign(r.video_url) };
    }
    return json({ media });
  } catch (e) {
    console.error("tutor-media error", e);
    return json({ error: "Could not load tutor media" }, 500);
  }
});
