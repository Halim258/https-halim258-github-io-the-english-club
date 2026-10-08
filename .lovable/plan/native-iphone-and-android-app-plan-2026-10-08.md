# Native iPhone and Android app plan

## Goal
Turn The English Club website into a native mobile app for iPhone and Android while keeping the existing website and all student, teacher, and admin data working from the same account.

## What will be built

1. **Create the native app shell**
   - Add Capacitor, the mobile wrapper recommended for this React app.
   - Configure the app as **The English Club** with the required app identifier `app.lovable.f5e26bd0bb064389b12a029b2738b94e`.
   - Add iPhone and Android support packages without changing the current website routes.

2. **Connect the app to the current platform**
   - Use the existing hosted app during mobile development so sign-in, courses, lessons, exams, messages, tutor booking, certificates, and dashboards use the same live data.
   - Preserve the dedicated public menu page and existing website search metadata; these remain website-only concerns and will not be disturbed by the mobile shell.
   - Check sign-in, password reset, external links, videos, PDFs, downloads, microphone/speech, and browser-back behavior inside the mobile wrapper.

3. **Apply mobile identity and device behavior**
   - Reuse the current English Club logo for the app icon and launch screen where its resolution is suitable.
   - Set the status bar, safe areas, keyboard behavior, and Android back button so pages and forms remain usable on notched phones.
   - Keep the existing bottom navigation and 44px touch targets as the app’s main mobile navigation.

4. **Verify the important journeys**
   - Test launch, sign-in, student portal, lessons, exams, tutor booking, My Classes, messages, notifications, certificate/report download, and role-based dashboards.
   - Verify representative iPhone and Android viewport sizes and confirm the normal website still works after the mobile setup.

5. **Prepare handoff for store builds**
   - Add short setup instructions for exporting the project, installing dependencies, adding iOS/Android native folders, syncing updates, and running it on a phone or emulator.
   - Document that iPhone builds require a Mac with Xcode, while Android builds require Android Studio.
   - App Store and Google Play submission, signing certificates, store screenshots, privacy forms, and developer-account fees are separate publishing steps.

## Technical details

- Add `@capacitor/core`, `@capacitor/ios`, and `@capacitor/android`, with `@capacitor/cli` as a development dependency.
- Add a root Capacitor configuration using `webDir: "dist"` and the provided Lovable preview URL with cleartext development support.
- Keep the React/Vite application as the single source of truth instead of creating a second mobile codebase.
- Record the native-wrapper architecture in the project guidance so later changes continue supporting both web and mobile.
- Do not add offline caching in this phase; the app requires an internet connection, matching the current live platform.

## Completion criteria

- The project has a valid Capacitor configuration and mobile dependencies.
- The web application still builds successfully.
- Core student and staff flows remain functional in a mobile-sized app view.
- Clear commands are provided for generating and running the iOS and Android projects locally.
