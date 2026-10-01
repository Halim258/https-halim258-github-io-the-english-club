export interface ClubEvent {
  id: string;
  title_en: string;
  title_ar: string;
  description_en: string | null;
  description_ar: string | null;
  event_date: string;
  start_time: string | null;
  end_time: string | null;
  published: boolean;
}

export interface ScheduleGroup {
  group_id: string;
  name: string | null;
  level: string | null;
  days: string;
  start_time: string;
  end_time: string | null;
}

export interface ScheduleEntry {
  id: string;
  date: string;
  titleEn: string;
  titleAr: string;
  descriptionEn?: string | null;
  descriptionAr?: string | null;
  startTime: string | null;
  endTime: string | null;
  kind: "event" | "group";
}

const DAY_INDEX: Record<string, number> = {
  sun: 0, sunday: 0,
  mon: 1, monday: 1,
  tue: 2, tues: 2, tuesday: 2,
  wed: 3, wednesday: 3,
  thu: 4, thur: 4, thurs: 4, thursday: 4,
  fri: 5, friday: 5,
  sat: 6, saturday: 6,
};

export const monthKey = (year: number, month: number) =>
  `${year}-${String(month + 1).padStart(2, "0")}`;

export const buildGroupEntries = (groups: ScheduleGroup[], year: number, month: number): ScheduleEntry[] => {
  const lastDay = new Date(year, month + 1, 0).getDate();
  const entries: ScheduleEntry[] = [];

  groups.forEach((group) => {
    const weekdays = group.days
      .split(",")
      .map((day) => DAY_INDEX[day.trim().toLowerCase()])
      .filter((day): day is number => day !== undefined);
    const displayName = group.name?.trim() || group.level?.trim() || "Group";
    const level = group.level?.trim();
    const titleEn = group.name?.trim() && level && group.name.trim() !== level
      ? `${displayName} · ${level}`
      : displayName;
    const arabicName = displayName.toLowerCase() === "general group" ? "المجموعة العامة" : displayName;
    const arabicLevel = level?.toLowerCase() === "level 2" ? "المستوى الثاني" : level;
    const titleAr = group.name?.trim() && arabicLevel && group.name.trim() !== level
      ? `${arabicName} — ${arabicLevel}`
      : `مجموعة ${arabicName}`;

    for (let day = 1; day <= lastDay; day += 1) {
      const date = new Date(year, month, day);
      if (!weekdays.includes(date.getDay())) continue;
      const dateString = `${monthKey(year, month)}-${String(day).padStart(2, "0")}`;
      entries.push({
        id: `group-${group.group_id}-${dateString}`,
        date: dateString,
        titleEn,
        titleAr,
        descriptionEn: "Regular English group session",
        descriptionAr: "موعد المجموعة الأسبوعي لتعلّم اللغة الإنجليزية",
        startTime: group.start_time,
        endTime: group.end_time,
        kind: "group",
      });
    }
  });

  return entries;
};

export const formatScheduleTime = (start: string | null, end: string | null) => {
  if (!start) return "Time to be announced";
  const format = (value: string) => {
    const [hourText, minuteText = "00"] = value.split(":");
    const hour = Number(hourText);
    const minute = minuteText.slice(0, 2);
    const suffix = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minute} ${suffix}`;
  };
  return end ? `${format(start)} – ${format(end)}` : format(start);
};