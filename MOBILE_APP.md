# The English Club mobile app

The project is prepared as a Capacitor app for iPhone and Android. It uses the same hosted English Club experience and backend as the website, so users keep the same accounts, courses, progress, bookings, and messages.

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

## Store publishing

Apple App Store and Google Play publishing require developer accounts, store listings, screenshots, privacy declarations, and signed release builds. Those are completed from Xcode and Android Studio after testing the app on real devices.

Capacitor guide: https://lovable.dev/blog/capacitor-mobile-apps