// Meldung am unteren Rand, in der Form, die die übernommenen Bausteine erwarten
const STEHT_MS = 5000;
/** @type {{ toast: { message: string, type: string } | null }} */
export const appState = $state({ toast: null });
let uhr = 0;

export const actions = {
  /** @param {string} message @param {string} [type] */
  showToast(message, type = "info") {
    appState.toast = { message, type };
    clearTimeout(uhr);
    uhr = window.setTimeout(() => (appState.toast = null), STEHT_MS);
  },
};
