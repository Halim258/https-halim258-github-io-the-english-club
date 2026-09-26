import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const authorization = req.headers.get("Authorization");
    if (!authorization?.startsWith("Bearer ")) return json({ error: "Sign in to use the dictionary" }, 401);
    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!);
    const { data: { user }, error: authError } = await supabase.auth.getUser(authorization.slice(7));
    if (authError || !user) return json({ error: "Sign in to use the dictionary" }, 401);
    const { word, mode } = await req.json();
    if (typeof word !== "string" || !/^[\p{L}][\p{L}' -]{0,59}$/u.test(word.trim())) return json({ error: "Enter a valid word" }, 400);
    if (mode !== "mono" && mode !== "dual") return json({ error: "Invalid dictionary mode" }, 400);
    const term = word.trim();

    const bilingual = mode !== "mono";

    const systemPrompt = `You are a bilingual English–Arabic learner's dictionary. Reply with STRICT JSON only, no markdown fences.
Schema:
{
  "word": string,
  "ipa": string,
  "arabic": string,            // Arabic translation of the headword ("" if mode is mono)
  "senses": [
    {
      "partOfSpeech": string,
      "level": string,          // CEFR guess like "A2"
      "definition": string,      // simple English definition
      "definitionArabic": string,// Arabic definition ("" if mode is mono)
      "examples": [ { "en": string, "ar": string } ], // ar is "" if mode is mono
      "synonyms": string[],
      "antonyms": string[]
    }
  ],
  "forms": string[],            // plural / past / comparative etc.
  "collocations": string[],
  "notes": string               // short usage note in English
}
Give 1-4 senses. If the word is misspelled, correct it and set "word" to the correction.
Mode: ${bilingual ? "bilingual (fill Arabic fields)" : "mono (leave Arabic fields as empty strings)"}.`;

    const [aiRes, freeRes] = await Promise.all([
      fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `Define: ${term}` },
          ],
        }),
      }),
      fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(term)}`).catch(
        () => null,
      ),
    ]);

    if (!aiRes.ok) {
      const status = aiRes.status === 429 || aiRes.status === 402 ? aiRes.status : 500;
      return json({ error: "lookup_failed" }, status);
    }

    const aiData = await aiRes.json();
    let content: string = aiData?.choices?.[0]?.message?.content ?? "";
    content = content.replace(/```json|```/g, "").trim();

    let entry: Record<string, unknown>;
    try {
      entry = JSON.parse(content);
    } catch {
      const start = content.indexOf("{");
      const end = content.lastIndexOf("}");
      if (start === -1 || end === -1) return json({ error: "bad_response" }, 500);
      entry = JSON.parse(content.slice(start, end + 1));
    }

    let audio = "";
    if (freeRes && freeRes.ok) {
      try {
        const free = await freeRes.json();
        audio = free?.[0]?.phonetics?.find((p: { audio?: string }) => p.audio)?.audio ?? "";
        if (!entry.ipa) entry.ipa = free?.[0]?.phonetic ?? "";
      } catch {
        /* ignore */
      }
    }

    return json({ ...entry, audio });
  } catch (error) {
    console.error("Dictionary lookup failed:", error);
    return json({ error: "lookup_failed" }, 500);
  }
});
