import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import stand from "../src/uebernommen.json";

const inhalt = (pfad: string) => readFileSync(new URL(`../src/${pfad}`, import.meta.url));

describe("Aus RadioHub übernommene Dateien", () => {
  it("sind unverändert: Änderungen gehören nach RadioHub, danach npm run uebernehmen", () => {
    const anders = Object.entries(stand.dateien).filter(([pfad, summe]) => createHash("sha256").update(inhalt(pfad)).digest("hex").slice(0, 16) !== summe);
    expect(anders.map(([pfad]) => pfad)).toEqual([]);
  });
  it("teilen sich im Browser keine Schlüssel mit RadioHub auf derselben Domain", () => {
    const fremd = Object.keys(stand.dateien).filter((pfad) => /\.(ts|js|svelte)$/.test(pfad) && /["'`]radiohub[_-]/.test(inhalt(pfad).toString()));
    expect(fremd).toEqual([]);
  });
});

describe("Sprachen", () => {
  const schluessel = (o: object, weg = ""): string[] => Object.entries(o).flatMap(([k, v]) => (typeof v === "object" ? schluessel(v, `${weg}${k}.`) : [weg + k]));
  const dateien = readdirSync(new URL("../src/lib/locales", import.meta.url)).filter((n) => n.endsWith(".js"));

  it("alle zwanzig haben dieselben Texte", async () => {
    expect(dateien.length).toBe(20);
    const deutsch = schluessel((await import("../src/lib/locales/de.js")).default).sort();
    for (const n of dateien) expect(schluessel((await import(`../src/lib/locales/${n.slice(0, -3)}.js`)).default).sort(), n).toEqual(deutsch);
  });
  it("jeder verwendete Text ist da", async () => {
    const da = new Set(schluessel((await import("../src/lib/locales/de.js")).default)), quellen = [...Object.keys(stand.dateien), "Seite.svelte", "teile/Tafel.svelte"].filter((p) => p.endsWith(".svelte"));
    const fehlen = quellen.flatMap((p) => [...inhalt(p).toString().matchAll(/\bt\("([a-z][\w.-]*)"/gi)].map((m) => m[1])).filter((k) => !da.has(k));
    expect([...new Set(fehlen)]).toEqual([]);
  });
});
