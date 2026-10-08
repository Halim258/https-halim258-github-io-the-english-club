import { useEffect, useState } from "react";
import { Download, MoreVertical, Share2, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function AppDownloadDialog() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [instructions, setInstructions] = useState<"ios" | "android" | null>(null);

  useEffect(() => {
    const capturePrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", capturePrompt);
    return () => window.removeEventListener("beforeinstallprompt", capturePrompt);
  }, []);

  const installOnAndroid = async () => {
    if (!installPrompt) {
      setInstructions("android");
      return;
    }

    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === "accepted") setInstallPrompt(null);
  };

  return (
    <Dialog onOpenChange={(open) => !open && setInstructions(null)}>
      <DialogTrigger asChild>
        <Button size="lg" variant="outline" className="h-12 w-full justify-center px-6 sm:w-auto sm:px-8">
          <Download className="h-4 w-4" /> Download Application
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Download The English Club</DialogTitle>
          <DialogDescription>Choose your phone to add the application to your home screen.</DialogDescription>
        </DialogHeader>

        <div className="grid gap-3 pt-2 sm:grid-cols-2">
          <Button
            variant="outline"
            className="h-auto min-h-24 flex-col gap-2 border-foreground/15 py-4"
            onClick={() => setInstructions("ios")}
          >
            <Smartphone className="h-7 w-7" />
            <span>iOS</span>
            <span className="text-xs font-normal text-muted-foreground">iPhone &amp; iPad</span>
          </Button>
          <Button
            variant="editorial"
            className="h-auto min-h-24 flex-col gap-2 py-4"
            onClick={installOnAndroid}
          >
            <Download className="h-7 w-7" />
            <span>Android</span>
            <span className="text-xs font-normal opacity-80">Install application</span>
          </Button>
        </div>

        {instructions === "ios" && (
          <div className="border-l-4 border-primary bg-muted/60 p-4 text-sm leading-6">
            <p className="font-semibold">On Safari:</p>
            <p className="mt-1 flex items-center gap-2"><Share2 className="h-4 w-4 shrink-0" /> Tap Share, then choose “Add to Home Screen”.</p>
          </div>
        )}

        {instructions === "android" && (
          <div className="border-l-4 border-primary bg-muted/60 p-4 text-sm leading-6">
            <p className="font-semibold">On Chrome:</p>
            <p className="mt-1 flex items-center gap-2"><MoreVertical className="h-4 w-4 shrink-0" /> Open the browser menu, then choose “Install app” or “Add to Home screen”.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}