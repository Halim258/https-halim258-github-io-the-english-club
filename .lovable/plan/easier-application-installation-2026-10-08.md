# Easier application installation

## Goal
Make the home-page download action automatically recognize the visitor's device and reduce installation to the fewest possible taps.

## Changes
- Replace the platform-choice-first flow with one primary install action.
- On supported Android browsers, open the system installation prompt immediately.
- On iPhone and iPad, show a concise two-step Safari guide because iOS does not allow websites to trigger installation directly.
- Detect when the application is already installed and show a clear installed state.
- Keep optional iOS/Android alternatives available for people using another device or browser.
- Ensure the dialog remains clear and touch-friendly on small screens.

## Verification
- Check the closed home-page button and opened dialog on mobile and desktop sizes.
- Confirm Android prompt fallback, iOS guidance, installed-state detection, and no page errors.
- Keep installation manifest-only, without offline caching or a service worker.
