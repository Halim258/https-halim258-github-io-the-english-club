import { useEffect, useState } from "react";
import { CheckCircle2, Download, MoreVertical, Share2, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type Device = "ios" | "android" | "other";

function detectDevice(): Device {
  const agent = window.navigator.userAgent.toLowerCase();
  const isIPad = window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1;
  if (/iphone|ipad|ipod/.test(agent) || isIPad) return "ios";
  if (agent.includes("android")) return "android";
  return "other";
}

function isInstalled() {
  const navigatorWithStandalone = window.navigator as Navigator & { standalone?: boolean };
  return window.matchMedia("(display-mode: standalone)").matches || navigatorWithStandalone.standalone === true;
}

export default function AppDownloadDialog() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [open, setOpen] = useState(false);
  const [device, setDevice] = useState<Device>("other");
  const [installed, setInstalled] = useState(false);
  const [instructions, setInstructions] = useState<"ios" | "android" | null>(null);

  useEffect(() => {
    setDevice(detectDevice());
    setInstalled(isInstalled());

    const capturePrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", capturePrompt);
    return () => window.removeEventListener("beforeinstallprompt", capturePrompt);
  }, []);

  const requestInstall = async () => {
    if (!installPrompt) {
      setInstructions(device === "ios" ? "ios" : "android");
      setOpen(true);
      return;
    }

    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setInstallPrompt(null);
      setInstalled(true);
      setOpen(true);
    }
  };

  const handleDownload = () => {
    if (installed) {
      setOpen(true);
      return;
    }
    if (installPrompt) {
      void requestInstall();
      return;
    }
    setInstructions(device === "ios" ? "ios" : device === "android" ? "android" : null);
    setOpen(true);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <button
        type="button"
        onClick={handleDownload}
        className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {installed ? <CheckCircle2 className="h-4 w-4 text-primary" /> : <Download className="h-4 w-4" />}
        <span>{installed ? "App installed" : "Get the phone app"}</span>
      </button>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            {installed ? "The English Club is installed" : "Get The English Club Application"}
          </DialogTitle>
          <DialogDescription>
            {installed
              ? "Open it from your phone's home screen."
              : device === "ios"
                ? "Add it to your iPhone or iPad home screen."
                : device === "android"
                  ? "Install it on your Android home screen."
                  : "Add it to your phone's home screen for quick access."}
          </DialogDescription>
        </DialogHeader>

        {installed && (
          <div className="flex items-center gap-3 rounded-lg bg-muted/60 p-4 text-sm">
            <CheckCircle2 className="h-6 w-6 shrink-0 text-primary" />
            <p>The application is ready on this device.</p>
          </div>
        )}

        {!installed && instructions === "ios" && (
          <div className="space-y-3 rounded-lg bg-muted/60 p-4 text-sm leading-6">
            <p className="font-semibold">Two quick steps in Safari</p>
            <p className="flex items-center gap-3"><span className="font-semibold">1</span><Share2 className="h-5 w-5 shrink-0" /> Tap the Share button.</p>
            <p className="flex items-center gap-3"><span className="font-semibold">2</span><Smartphone className="h-5 w-5 shrink-0" /> Tap “Add to Home Screen”, then “Add”.</p>
          </div>
        )}

        {!installed && instructions === "android" && (
          <div className="space-y-3 rounded-lg bg-muted/60 p-4 text-sm leading-6">
            <p className="font-semibold">Install from Chrome</p>
            <p className="flex items-center gap-3"><MoreVertical className="h-5 w-5 shrink-0" /> Tap the menu, then “Install app”.</p>
          </div>
        )}

        {!installed && device === "other" && instructions === null && (
          <div className="grid gap-3 pt-1 sm:grid-cols-2">
            <Button variant="outline" className="h-14" onClick={() => setInstructions("ios")}>
              <Smartphone className="h-5 w-5" /> iPhone or iPad
            </Button>
            <Button variant="editorial" className="h-14" onClick={requestInstall}>
              <Download className="h-5 w-5" /> Android
            </Button>
          </div>
        )}

        {!installed && device === "android" && installPrompt && (
          <Button variant="editorial" className="h-12 w-full" onClick={requestInstall}>
            <Download className="h-5 w-5" /> Install now
          </Button>
        )}

        {!installed && instructions !== null && device === "other" && (
          <Button variant="ghost" className="w-full" onClick={() => setInstructions(null)}>
            Choose another device
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}