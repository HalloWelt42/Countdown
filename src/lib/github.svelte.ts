// Verweise auf GitHub und die Sterne dieses Projekts; die Zahl schreibt der Ablauf für GitHub Pages in daten/sterne.json,
// die Seite selbst fragt nirgends an.
export const PROFIL = "https://github.com/HalloWelt42";
export const QUELLCODE = `${PROFIL}/Countdown`;

export const github = $state<{ sterne: number | null }>({ sterne: null });

export async function sterneLaden(): Promise<void> {
  try {
    const antwort = await fetch(`${import.meta.env.BASE_URL}daten/sterne.json`);
    if (antwort.ok) github.sterne = Number((await antwort.json()).sterne) || 0;
  } catch { /* ohne Datei fehlt nur die Zahl */ }
}
