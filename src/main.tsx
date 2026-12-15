import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";

// Type system: Readex Pro (text, Latin + Arabic), Bricolage Grotesque (headings),
// Libre Baskerville (long reading passages only).
import "./styles/fonts.css";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/400-italic.css";
import "@fontsource/libre-baskerville/700.css";

const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(<HelmetProvider><App /></HelmetProvider>);
}
