# Bilingual English Club Monthly Schedule

## Goal
Create a public, screenshot-friendly monthly schedule in English and Arabic, beginning with October 2026. Admins can add, edit, or remove one-off events, while active group classes appear automatically from the Groups section.

## What users will see
- A new **Schedule** page showing one month at a time, with previous/next month controls.
- A clean poster-style month view designed to fit clearly in screenshots on phones and desktops.
- Every entry displayed in English and Arabic, with date, weekday, start/end time, title, and short description.
- Group classes generated automatically from each group’s saved days and times, so group edits immediately update the schedule.
- October 2026 seeded with:
  - General Group Level 2 every Saturday and Tuesday, 6:00–7:30 PM.
  - Cinema Club — Tuesday 6 October, 7:30 PM.
  - Chess Open Tournament — Wednesday 7 October.
  - *Golda* Movie Night — Thursday 8 October, 6:00 PM.
  - Darts Open — Friday 9 October, 4:00 PM.
  - Music Day — Thursday 15 October, 8:00 PM.
  - Only English Day — Thursday 22 October, 6:00 PM.
  - Inktober — Thursday 29 October, 6:00 PM.
- A Schedule link in the site navigation.

## Admin controls
- Add a one-off event at any date and start/end time.
- Enter English and Arabic titles and descriptions.
- Edit or delete existing special events.
- Group classes remain managed from Groups, avoiding duplicate schedule maintenance.

## Technical details
- Add a protected event table in Lovable Cloud: public read access, admin/secretary write access, explicit grants, and row-level policies.
- Add a read-only schedule-groups function so the public calendar can safely receive group names, levels, days, and times.
- Build a public month schedule that combines saved events with recurring group dates in the browser.
- Use Cairo-friendly bilingual formatting, right-to-left Arabic sections, semantic design tokens, and print/screenshot CSS that removes surrounding navigation when printing.
- Add an admin Schedule section for event management while preserving the existing teacher timetable separately.
- Store dates/times as Alexandria local event values to prevent timezone shifts.
- Verify October event dates, recurring group rendering, admin event controls, bilingual layout, and phone/desktop screenshot views.
