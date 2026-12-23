// Holt Show, Rechnung, Bausteine und Gestaltung aus RadioHub (dort entstehen sie, hier werden sie nie von Hand geändert).
//   node tools/uebernehmen.mjs [Ordner des RadioHub-Repos]
// Jede Datei behält ihren Weg unter src/; Schlüssel im Browser bekommen den Namen dieses Projekts, damit sich beide Seiten
// auf derselben Domain nichts teilen. Welcher Stand übernommen ist, steht in src/uebernommen.json.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ZIEL = fileURLToPath(new URL("../src", import.meta.url));
const REPO = resolve(process.argv[2] ?? join(ZIEL, "../../RapsberryPi/RadioApp"));
const QUELLE = join(REPO, "frontend/src");

const DATEIEN = [
  "lib/ereignisse/ablage.ts", "lib/ereignisse/rechnen.ts", "lib/ereignisse/sprache.ts", "lib/ereignisse/stand.svelte.ts",
  "lib/ereignisse/show", "lib/party/licht/kern.js", "lib/party/licht/klangbild.js", "lib/party/licht/bibliothek.wgsl.js",
  "lib/vollbild.svelte.ts", "lib/telefon/wachHalten.svelte.js",
  "lib/i18n.js", "lib/i18n.svelte.js", "lib/darstellung-vorab.ts", "lib/darstellung.svelte.ts", "lib/sprache.ts", "lib/radio/statisch/speicher.ts",
  "lib/locales/ereignisse",
  "components/ereignisse/Countdownbild.svelte", "components/ereignisse/Ladebild.svelte", "components/ereignisse/TonTaste.svelte", "components/ereignisse/VollbildTaste.svelte", "components/ereignisse/feuerwerk.ts",
  "components/einstellungen/EreignisseTeil.svelte", "components/einstellungen/SilvesterTeil.svelte", "components/einstellungen/Karte.svelte",
  "components/bausteine/HaltenTaste.svelte", "components/bausteine/Schalter.svelte",
  "stil/radio-marken.css", "stil/vorlagen/grund.css", "stil/vorlagen/hifi.css", "stil/bausteine.css", "stil/einstellungen.css",
  "stil/ereignisse.css", "stil/schrift.css",
];

// Texte, die außerhalb der Ereignisse gebraucht werden: je Sprache aus RadioHub gelesen
const TEXTE = ["common.halten", "schale.schliessen", "schale.sprache", "schale.thema", "schale.thema_hell", "schale.thema_dunkel",
  "schale.thema_system", "schale.schrift", "schale.kleiner", "schale.groesser", "schale.schrift_mittel", "schale.schrift_gross",
  "schale.schrift_sehr-gross", "einstellungen.an", "einstellungen.aus", "einstellungen.abbrechen", "einstellungen.leiste.speichern",
  "telefon.einstellungen", "neues.sterne", "einstellungen.karte.aussehen", "einstellungen.geraet.silvestershow"];

const alle = (pfad) => (statSync(join(QUELLE, pfad)).isDirectory() ? readdirSync(join(QUELLE, pfad)).flatMap((n) => alle(`${pfad}/${n}`)) : [pfad]);
const TEXTDATEI = /\.(ts|js|svelte|css|md)$/;
const pruefsumme = (pfad) => createHash("sha256").update(readFileSync(pfad)).digest("hex").slice(0, 16);

const summen = {};
for (const pfad of DATEIEN.flatMap(alle)) {
  const nach = join(ZIEL, pfad);
  mkdirSync(dirname(nach), { recursive: true });
  if (TEXTDATEI.test(pfad)) writeFileSync(nach, readFileSync(join(QUELLE, pfad), "utf-8").replace(/radiohub([_-])/g, "countdown$1"));
  else cpSync(join(QUELLE, pfad), nach);
  summen[pfad] = pruefsumme(nach);
}

const lesen = (o, weg) => weg.split(".").reduce((x, k) => x?.[k], o);
for (const datei of readdirSync(join(QUELLE, "lib/locales")).filter((n) => n.endsWith(".js"))) {
  const quelle = (await import(pathToFileURL(join(QUELLE, "lib/locales", datei)))).default, texte = {};
  for (const weg of TEXTE) {
    const wert = lesen(quelle, weg), teile = weg.split("."), name = teile.pop();
    if (typeof wert !== "string") throw new Error(`${datei}: ${weg} fehlt in RadioHub`);
    teile.reduce((x, k) => (x[k] ??= {}), texte)[name] = wert.replace(/ \([A-Z]\)$/, "");
  }
  const pfad = `lib/locales/${datei}`;
  writeFileSync(join(ZIEL, pfad), `// erzeugt von tools/uebernehmen.mjs\nimport ereignisse from "./ereignisse/${datei}";\n\nexport default { ...${JSON.stringify(texte, null, 2)}, ereignisse };\n`);
  summen[pfad] = pruefsumme(join(ZIEL, pfad));
}

const git = (...a) => execFileSync("git", ["-C", REPO, ...a], { encoding: "utf-8" }).trim();
writeFileSync(join(ZIEL, "uebernommen.json"), JSON.stringify({
  quelle: "https://github.com/HalloWelt42/RadioHub", stand: git("rev-parse", "HEAD"),
  version: JSON.parse(readFileSync(join(REPO, "version.json"), "utf-8")).version, dateien: summen,
}, null, 2) + "\n");
console.log(`${Object.keys(summen).length} Dateien aus RadioHub ${git("rev-parse", "--short", "HEAD")} übernommen`);
