// Ereignisse dieser Seite: nur Silvester, ohne Vorlauf. Der Countdown ist hier die ganze Seite, also steht er immer da, auch
// wenn es noch lange hin ist. Eigene Ereignisse gibt es nur in RadioHub, deshalb wird hier nichts gelesen oder gemerkt.
import { BrowserEreignisablage, type Ereignisablage } from "../lib/ereignisse/ablage";
import { browserSpeicher } from "../lib/radio/statisch/speicher";

const IMMER_TAGE = 36_600;
const abWerk = new BrowserEreignisablage(browserSpeicher({ getItem: () => null, setItem: () => {} }));

export const ereignisablage: Ereignisablage = {
  liste: async () => (await abWerk.liste()).map((e) => ({ ...e, vorlauf_tage: IMMER_TAGE })),
  speichern: (e, id) => abWerk.speichern(e, id),
  loeschen: (id) => abWerk.loeschen(id),
};
