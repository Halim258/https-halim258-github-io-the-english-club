import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { App } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import { Keyboard } from "@capacitor/keyboard";
import { StatusBar, Style } from "@capacitor/status-bar";
import { supabase } from "@/integrations/supabase/client";
import { requestAuthRefresh, sanitizeAppPath } from "@/lib/native-auth";

export default function NativeAppBridge() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    document.documentElement.classList.add("native-app");

    void StatusBar.setOverlaysWebView({ overlay: false });
    void StatusBar.setStyle({ style: Style.Dark });
    void StatusBar.setBackgroundColor({ color: "#F7F5EF" });

    const refreshSession = async () => {
      // getSession renews the token only when it is actually close to expiry.
      await supabase.auth.getSession();
      requestAuthRefresh();
    };

    const handleOnline = () => { void refreshSession(); };
    window.addEventListener("online", handleOnline);

    const listeners = [
      App.addListener("backButton", ({ canGoBack }) => {
        if (canGoBack && pathname !== "/") {
          navigate(-1);
          return;
        }
        void App.minimizeApp();
      }),
      App.addListener("appUrlOpen", ({ url }) => {
        const nextPath = sanitizeAppPath(url);
        if (nextPath) navigate(nextPath, { replace: true });
      }),
      App.addListener("appStateChange", ({ isActive }) => {
        if (isActive) void refreshSession();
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
      window.removeEventListener("online", handleOnline);
      void Promise.all(listeners.map(async (listener) => (await listener).remove()));
    };
  }, [navigate, pathname]);

  return null;
}