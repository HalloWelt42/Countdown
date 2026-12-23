import { fileURLToPath } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

export default defineConfig({
  // Adresse auf GitHub Pages
  base: "/Countdown/",
  plugins: [svelte()],
  resolve: { alias: { $ziel: fileURLToPath(new URL("./src/ziel", import.meta.url)) }, dedupe: ["svelte"] },
  optimizeDeps: { exclude: ["appkern-oberflaeche"] },      // liefert Quellen, keine fertigen Bausteine
  build: { target: "es2022" },
});
