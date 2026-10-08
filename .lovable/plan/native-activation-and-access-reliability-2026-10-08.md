# Native activation and access reliability

## Goal
Make the iPhone and Android versions follow the same account activation, staff approval, paid-access, role, and password-recovery rules as the website.

## What will change
- Add one mobile-safe return-link helper for account confirmation and password recovery, while keeping normal website links unchanged.
- Strengthen the native bridge so links opened from email return to the correct app screen, including secure handling of confirmation and recovery parameters.
- Recheck the signed-in session, role, and paid access whenever the app returns to the foreground or reconnects.
- Make the approval screen update automatically after staff grants access, with a clear manual retry button if connectivity is slow.
- Preserve the requested page through login, then enforce the same role and paid-access checks before opening it.
- Improve native offline/session-expired messages so users can recover instead of remaining on a loading screen.
- Update the iOS/Android setup guide with the required link configuration and sync steps.

## Verification
- Test student sign-in, pending approval, access after approval, expired access, staff routing, logout, and password recovery in the responsive app shell.
- Verify Android back behavior, app resume, email return links, and no protected-page bypass.
- Run compilation checks and browser-based mobile regression tests for iPhone and Android dimensions.

## Technical details
- Keep Capacitor as a thin wrapper around the shared React app and the same live backend.
- Use the public website callback as the canonical activation/recovery target and hand it safely into the native router.
- Never grant access locally: the database remains the source of truth for approval, role, and paid-access status.
