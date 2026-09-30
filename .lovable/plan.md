# Make every "Movies" tap on the Movies page do something visible

## What's going wrong
On the Movies page, the word "Movies" shows up in three places, and none of them visibly does anything when you tap it:
1. **The Movies link in the menu.** You're already on this page, so tapping it only closes the menu. If no film is open, the screen doesn't change.
2. **"Movies" in the small path line at the top (Home > Movies).** It's plain text, not a button.
3. **The small red "MOVIES" label above "Free classic films".** It's also plain text.

Tests showed no errors. These taps just have nothing to do, so it looks broken.

## What I'll change
- **Menu Movies link (on the Movies page):** it closes any open film, scrolls to the top, and briefly highlights the film list with a short message, "You're on Movies — pick a film below". Every tap then shows a clear result.
- **Path line and red label:** "Movies" becomes a real button. Tapping it does the same as the menu link: closes any open film, goes to the top and highlights the list.
- **New switch at the top of the page:** two tabs, "Free films" and "Movies course (lessons)". If you tap Movies expecting the lessons course, you can reach it in one tap.
- **Testing:** I'll check each tap in the preview at your screen size, with and without a film open, and take screenshots.

## Technical details
- `Navbar.tsx`: keep dispatching `nav:same-page` for `/movies`. `FreeMovies.tsx` listens for it, calls `closeMovie()`, scrolls to top, sets a `flash` state (about 1.5s ring on the grid) and shows a sonner toast.
- `Breadcrumbs.tsx`: when the pathname is `/movies`, render the last crumb as a button that dispatches the same `nav:same-page` event.
- `FreeMovies.tsx`: the header eyebrow becomes a button dispatching the event. Add a segmented tab bar linking to `/movies` (active) and `/courses/movies`, using semantic tokens only.
- Verify with Playwright at 799x767 with touch taps.
