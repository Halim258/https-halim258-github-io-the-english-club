# The English Club mobile app

The project is prepared as a Capacitor app for iPhone and Android. It loads the live `englishclubwebsite.com` application and uses the same backend as the website, so users keep the same accounts, approvals, paid access, roles, courses, progress, bookings, and messages.

## First-time setup

1. Export the project to your GitHub repository and pull it to your computer.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Add the native project you need:

   ```bash
   npx cap add ios
   npx cap add android
   ```

4. Update native dependencies:

   ```bash
   npx cap update ios
   npx cap update android
   ```

5. Generate the English Club app icons and launch screens:

   ```bash
   npm run mobile:assets
   ```

6. Build and sync the shared app:

   ```bash
   npm run build
   npx cap sync
   ```

If the iOS or Android project already exists, start every update by pulling the latest project, then run:

```bash
npm install
npm run build
npx cap sync
```

## Run on a device or emulator

For Android, install Android Studio and run:

```bash
npx cap run android
```

For iPhone, use a Mac with Xcode installed and run:

```bash
npx cap run ios
```

After every future `git pull`, run `npm install` when dependencies changed, then run `npm run build` and `npx cap sync` before opening the native project.

## Activation and access

- Confirmation and password-reset emails return to `https://englishclubwebsite.com`, never the Lovable sandbox.
- The app refreshes the signed-in session and access decision whenever it returns to the foreground or reconnects.
- Students waiting for staff approval can leave the waiting screen open; it checks automatically and also includes a **Check access** button.
- Course access is never granted by the phone itself. The live account role, approval, and paid-access status remain authoritative.
- Add `https://englishclubwebsite.com` as an Associated Domain / App Link in the final signed iOS and Android projects if email links should open the installed app directly. Without that optional store configuration, the link safely opens the website and the student can return to the app and sign in.

## Store publishing

Apple App Store and Google Play publishing require developer accounts, store listings, screenshots, privacy declarations, and signed release builds. Those are completed from Xcode and Android Studio after testing the app on real devices.

Capacitor guide: https://lovable.dev/blog/capacitor-mobile-apps