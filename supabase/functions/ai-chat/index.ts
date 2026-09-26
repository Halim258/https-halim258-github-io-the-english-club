import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { corsHeaders } from "npm:@supabase/supabase-js/cors";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { z } from "npm:zod@3";

const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
const ChatBody = z.object({
  mode: z.enum(["conversation", "writing"]),
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(4000) }).strict()).min(1).max(20),
  scenario: z.enum(["shop", "airport", "restaurant", "hotel", "interview", "doctor", "free"]).optional(),
  level: z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]).optional(),
  topic: z.string().max(160).optional(),
}).strict();

const scenarios: Record<string, string> = {
  shop: "You are a shopkeeper at a grocery store.",
  airport: "You are an airline agent at an airport check-in counter.",
  restaurant: "You are a waiter taking an order at a restaurant.",
  hotel: "You are a hotel receptionist welcoming a guest.",
  interview: "You are an interviewer in a job interview.",
  doctor: "You are a doctor helping a patient practise everyday English. Do not give medical diagnoses.",
  free: "Have a free conversation in English.",
};

const conversationInstructions = `You are a friendly English tutor helping Arabic-speaking students practise English.
Keep responses short (2–4 sentences). Correct grammar or spelling mistakes when helpful, suggest a better phrase, and continue the conversation naturally. Use simple English appropriate to the student. If starting a scenario, set the scene briefly.`;
const writingInstructions = `You are a professional English writing tutor. Assess the student's writing and provide concise, encouraging but honest feedback in this format:
Overall Score: X/10
Strengths: 2–3 things done well
Areas to Improve: 2–3 specific corrections with examples
Tip: one actionable suggestion
Corrected Version: rewrite the text with corrections.`;

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const token = authHeader.replace("Bearer ", "");
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
    );
    const { data: claimsData, error: claimsError } = await supabase.auth.getClaims(token);
    if (claimsError || !claimsData?.claims?.sub) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    let body: unknown;
    try { body = await req.json(); } catch { return json({ error: "Invalid request" }, 400); }
    const parsed = ChatBody.safeParse(body);
    if (!parsed.success) return json({ error: "Invalid chat request" }, 400);
    const { mode, messages, scenario, level, topic } = parsed.data;
    if (mode === "conversation" && !scenario) return json({ error: "Choose a conversation" }, 400);
    if (mode === "writing" && (messages.length !== 1 || messages[0].role !== "user")) return json({ error: "Submit your writing" }, 400);
    const instructions = mode === "writing"
      ? `${writingInstructions}\nStudent level: ${level ?? "B1"}. Topic: ${topic ?? "Free writing"}.`
      : `${conversationInstructions}\nScenario: ${scenarios[scenario!]}`;

    const response = await fetch("https://api.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: instructions },
          ...messages,
        ],
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      let upstream: { message?: string; error?: { message?: string } } = {};
      try { upstream = JSON.parse(text); } catch { /* no JSON message */ }
      return json({ error: upstream.error?.message || upstream.message || "Tutor unavailable" }, response.status);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;
    if (!reply) return json({ error: "Tutor did not provide a response" }, 502);

    return new Response(JSON.stringify({ reply }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Tutor request failed:", error);
    return new Response(JSON.stringify({ error: "Tutor unavailable" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
