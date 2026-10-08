import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { App } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import { Keyboard } from "@capacitor/keyboard";
import { StatusBar, Style } from "@capacitor/status-bar";

export default function NativeAppBridge() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    document.documentElement.classList.add("native-app");

    void StatusBar.setOverlaysWebView({ overlay: false });
    void StatusBar.setStyle({ style: Style.Dark });
    void StatusBar.setBackgroundColor({ color: "#F7F5EF" });

    const listeners = [
      App.addListener("backButton", ({ canGoBack }) => {
        if (canGoBack && pathname !== "/") {
          navigate(-1);
          return;
        }
        void App.minimizeApp();
      }),
      App.addListener("appUrlOpen", ({ url }) => {
        try {
          const openedUrl = new URL(url);
          const nextPath = `${openedUrl.pathname}${openedUrl.search}${openedUrl.hash}`;
          navigate(nextPath || "/", { replace: true });
        } catch {
          // Ignore malformed links instead of interrupting the active screen.
        }
      }),
      Keyboard.addListener("keyboardWillShow", () => {
        document.documentElement.classList.add("native-keyboard-open");
      }),
      Keyboard.addListener("keyboardWillHide", () => {
        document.documentElement.classList.remove("native-keyboard-open");
      }),
    ];

    return () => {
      document.documentElement.classList.remove("native-app", "native-keyboard-open");
      void Promise.all(listeners.map(async (listener) => (await listener).remove()));
    };
  }, [navigate, pathname]);

  return null;
}