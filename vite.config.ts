import { fileURLToPath } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig, type Plugin } from "vite";
import { DARSTELLUNG, darstellungVorab } from "./src/lib/darstellung-vorab";

/** Modus und Schriftgröße gelten schon vor dem ersten Bild: dieselbe Funktion wie zur Laufzeit, vorn im Kopf der Seite */
const darstellungImKopf = (): Plugin => ({
  name: "darstellung-im-kopf",
  transformIndexHtml: (html) => html.replace("<head>", `<head>\n    <script>(${darstellungVorab.toString()})(${JSON.stringify(DARSTELLUNG)});</script>`),
});

export default defineConfig({
  // Adresse auf GitHub Pages
  base: "/Countdown/",
  plugins: [svelte(), darstellungImKopf()],
  resolve: { alias: { $ziel: fileURLToPath(new URL("./src/ziel", import.meta.url)) }, dedupe: ["svelte"] },
  optimizeDeps: { exclude: ["appkern-oberflaeche"] },      // liefert Quellen, keine fertigen Bausteine
  build: { target: "es2022" },
});
