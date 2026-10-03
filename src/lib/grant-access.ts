import { supabase } from "@/integrations/supabase/client";

export type BlockReason = "not_student" | "unpaid" | "revoked" | null;

export const BLOCK_LABEL: Record<string, string> = {
  not_student: "New — not a student yet",
  unpaid: "Not paid this month",
  revoked: "Access removed",
};

export const MANUAL_ACCESS_DAYS = 30;
export const ACCESS_LENGTHS = [7, 30, 90] as const;

/** Opens the site for a signed-up user: reuses their student record if one exists, otherwise creates it. */
export async function grantSiteAccess(s: { id: string; full_name: string | null; email: string | null }, days: number = MANUAL_ACCESS_DAYS) {
  const name = s.full_name || (s.email ? s.email.split("@")[0] : "New member");
  const until = new Date(Date.now() + days * 86400000).toISOString();
  const filter = s.email ? `user_id.eq.${s.id},email.ilike.${s.email}` : `user_id.eq.${s.id}`;
  const { data: existing } = await supabase.from("school_students").select("id").or(filter).limit(1);
  const res = existing && existing.length
    ? await supabase.from("school_students").update({ status: "active", user_id: s.id, access_expires_at: until }).eq("id", existing[0].id)
    : await supabase.from("school_students").insert({ name, email: s.email, user_id: s.id, status: "active", fees: 0, paid_fees: 0, remaining_fees: 0, access_expires_at: until });
  return { error: res.error, name };
}
