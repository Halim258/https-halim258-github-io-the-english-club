import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.f5e26bd0bb064389b12a029b2738b94e',
  appName: 'the-english-club',
  webDir: 'dist',
  server: {
    url: 'https://f5e26bd0-bb06-4389-b12a-029b2738b94e.lovableproject.com?forceHideBadge=true',
    cleartext: true,
  },
  backgroundColor: '#F7F5EF',
  ios: {
    contentInset: 'automatic',
    preferredContentMode: 'mobile',
  },
  android: {
    backgroundColor: '#F7F5EF',
  },
  plugins: {
    Keyboard: {
      resize: 'body',
      resizeOnFullScreen: true,
    },
    StatusBar: {
      overlaysWebView: false,
      style: 'DARK',
      backgroundColor: '#F7F5EF',
    },
  },
};

export default config;
