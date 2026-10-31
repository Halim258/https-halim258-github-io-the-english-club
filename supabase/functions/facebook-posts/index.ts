import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

// Public, read-only feed of the club's latest Facebook Page posts.
// Uses a long-lived Page access token stored as FACEBOOK_PAGE_TOKEN.
let cache: { at: number; body: string } | null = null;
const TTL = 10 * 60 * 1000;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  const json = (body: string, status = 200) =>
    new Response(body, { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  if (cache && Date.now() - cache.at < TTL) return json(cache.body);

  const token = Deno.env.get("FACEBOOK_PAGE_TOKEN");
  if (!token) return json(JSON.stringify({ posts: [], configured: false }));

  const url = new URL("https://graph.facebook.com/v21.0/me/posts");
  url.searchParams.set("fields", "id,message,full_picture,permalink_url,created_time");
  url.searchParams.set("limit", "10");
  url.searchParams.set("access_token", token);

  const res = await fetch(url);
  if (!res.ok) {
    const details = await res.text();
    console.error(`Facebook request failed [${res.status}]: ${details}`);
    return json(JSON.stringify({ posts: [], error: "Facebook request failed", status: res.status }), 200);
  }
  const data = await res.json();
  const posts = (data.data || []).map((p: Record<string, string>) => ({
    id: p.id,
    message: p.message || null,
    image: p.full_picture || null,
    url: p.permalink_url,
    created_at: p.created_time,
  }));
  const body = JSON.stringify({ posts, configured: true });
  cache = { at: Date.now(), body };
  return json(body);
});
