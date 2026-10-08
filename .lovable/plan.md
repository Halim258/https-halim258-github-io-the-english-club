# Application-wide responsive polish

## Goal
Refine the full application—public, student, tutor, teacher, secretary, and admin screens—using the selected **Academic Heritage Mobile** direction. Preserve the current British Heritage brand and all existing features while making every important workflow comfortable on iPhone and Android, including narrow 320–360px phones.

## What will change

### 1. Shared mobile foundation
- Standardize page widths, spacing, typography, section headers, action hierarchy, borders, and surfaces across the app.
- Strengthen phone safe-area handling, bottom-navigation clearance, keyboard-open behavior, and 44px minimum touch targets.
- Prevent page-level horizontal overflow and ensure long names, labels, bilingual text, and numbers wrap or truncate safely.
- Refine shared buttons, inputs, tabs, dialogs, sheets, cards, empty/loading/error states, and feedback states in the selected Academic Heritage style.

### 2. Navigation and install experience
- Polish the mobile header, menu, search, and bottom navigation for small phones and both native/web-installed modes.
- Keep the visible **Download Application** flow, with clear iOS and Android instructions.
- Ensure fixed navigation never covers page content, forms, dialogs, or the keyboard.

### 3. Public and student experiences
- Polish and verify home, authentication, placement test, course catalog/categories, lessons/slides, exams/results, student portal, progress, certificates, tutors/classes, messages, community, schedule, menu, library, radio, and application/contact pages.
- Make lesson and exam controls usable on short screens without nested scrolling traps.
- Rework crowded mobile tab groups into safe scrollable or compact navigation patterns.
- Keep the existing zero-scroll course experience where intended while making its content fit reliably.

### 4. Teacher and admin experiences
- Polish dashboards, groups, student records, progress, grading, tutor tools, applications, receipts, payments, attendance, finance, notifications, and settings.
- Replace wide mobile-only table experiences with scannable stacked records where practical; retain full tables on larger screens.
- Convert dense phone dialogs such as receipt entry and tutor management into full-height mobile sheets or equivalent layouts.
- Keep filters, totals, bulk actions, and primary actions visible and reachable without hiding important data.

### 5. Responsive verification
- Test representative public and authenticated workflows at 320×568, 390×844, 430×932, Android phone dimensions, tablet, and desktop.
- Check portrait and short-height behavior, keyboard opening, dialogs, menus, overflow, touch targets, safe areas, dark mode, and reduced motion.
- Exercise the central student, teacher, and admin flows in real signed-in states, fix regressions, and confirm clean build/runtime signals.

## Technical approach
- Start with shared layout and design-system primitives so improvements propagate broadly, then address page-specific exceptions.
- Use semantic design tokens and existing components; do not introduce hardcoded page colors or a second visual system.
- Preserve routing, permissions, data rules, Capacitor’s thin-wrapper architecture, and manifest-only browser installation.
- Track the large screen inventory in `roadmap.md` during implementation and complete it by workflow group.

## Acceptance criteria
- No unintended horizontal page scrolling at supported phone widths.
- Navigation and primary actions remain visible, readable, and at least 44px tall.
- Fixed elements do not cover content or inputs, including with the keyboard open.
- Dense staff data is understandable and actionable on mobile without requiring repeated sideways scrolling.
- Core student, teacher, and admin journeys work on both iPhone-sized and Android-sized viewports.
- The Academic Heritage styling is consistent across all roles without changing existing business behavior.
