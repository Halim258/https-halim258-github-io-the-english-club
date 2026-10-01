export interface GroupLike {
  id: string;
  name?: string | null;
  legacy_id?: number | null;
  level?: string | null;
  days?: string | null;
  start_time?: string | null;
  end_time?: string | null;
}

const fallbackName = (g: GroupLike) =>
  g.name?.trim() || g.level || (g.legacy_id ? `Group ${g.legacy_id}` : `Group ${g.id.slice(0, 4)}`);

/** Group name first, then schedule details. */
export function groupLabel(g?: GroupLike | null): string {
  if (!g) return "—";
  const parts: string[] = [];
  if (g.name?.trim() && g.level) parts.push(g.level);
  if (g.days) parts.push(g.days);
  if (g.start_time) parts.push(g.start_time);
  return parts.length ? `${fallbackName(g)} — ${parts.join(" · ")}` : fallbackName(g);
}

export function groupShortLabel(g?: GroupLike | null): string {
  if (!g) return "—";
  return fallbackName(g);
}

export function groupName(g?: GroupLike | null): string {
  return g ? fallbackName(g) : "—";
}
