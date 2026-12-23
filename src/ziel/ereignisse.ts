// Ereignisse dieser Seite: im Speicher des Browsers, ohne Vorlauf. Der Countdown ist hier die ganze Seite, also steht immer
// das nächste eingeschaltete Ereignis da, auch wenn es noch lange hin ist.
import { BrowserEreignisablage, type Ereignisablage } from "../lib/ereignisse/ablage";
import type { Ereignis } from "../lib/ereignisse/rechnen";
import { browserSpeicher } from "../lib/radio/statisch/speicher";

const IMMER_TAGE = 36_600;
const speicher = { getItem: (k: string) => localStorage.getItem(k), setItem: (k: string, w: string) => localStorage.setItem(k, w) };
const browser = new BrowserEreignisablage(browserSpeicher(speicher));
const immer = (e: Ereignis): Ereignis => ({ ...e, vorlauf_tage: IMMER_TAGE });

export const ereignisablage: Ereignisablage = {
  liste: async () => (await browser.liste()).map(immer),
  speichern: async (e, id) => immer(await browser.speichern(e, id)),
  loeschen: (id) => browser.loeschen(id),
};
