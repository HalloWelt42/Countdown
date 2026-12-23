<script lang="ts">
  // Die ganze Seite ist der Countdown: das Bild aus RadioHub füllt das Fenster, oben rechts liegen Ton, Vollbild,
  // Einstellungen und Teilen, unten steht leise, von wem es kommt. Ruht die Maus, treten Tasten und Fußzeile zurück.
  import Countdownbild from "./components/ereignisse/Countdownbild.svelte";
  import Ladebild from "./components/ereignisse/Ladebild.svelte";
  import TonTaste from "./components/ereignisse/TonTaste.svelte";
  import Kaffeetasse from "./teile/Kaffeetasse.svelte";
  import Tafel from "./teile/Tafel.svelte";
  import VollbildTaste from "./components/ereignisse/VollbildTaste.svelte";
  import { ENDSPURT_MS, stellen, uhr } from "./lib/ereignisse/rechnen";
  import { dauer } from "./lib/ereignisse/sprache";
  import { ereignisname, ereignisse } from "./lib/ereignisse/stand.svelte";
  import { github, PROFIL, QUELLCODE, sterneLaden } from "./lib/github.svelte";
  import { t } from "./lib/i18n.svelte.js";
  import { geraetespracheAnwenden } from "./lib/sprache";
  import { countdownOffen } from "./lib/telefon/wachHalten.svelte.js";
  import { COUNTDOWN, seiteTeilen } from "./lib/weitergeben";
  import { vollbild } from "./lib/vollbild.svelte";

  const RUHE_MS = 6000;
  const SPENDE = "https://ko-fi.com/HalloWelt42";
  geraetespracheAnwenden();
  void sterneLaden();
  // beim ersten Start alles holen, danach stockt nichts mehr
  void ereignisse.bereiten();

  const c = $derived(ereignisse.countdown);
  let mitShow = $state(false), tafel = $state(false), ruht = $state(false);
  const titel = $derived.by(() => {
    if (!c || c.rest <= 0) return "Countdown";
    const tage = stellen(c.rest).tage;
    return `${tage ? dauer(tage, "day") : uhr(c.rest)} - ${ereignisname(c.ereignis)}`;
  });

  $effect(() => ereignisse.starten());
  // im Vollbild, im Endspurt und während der Show bleibt der Bildschirm an
  const wach = $derived(vollbild.an || (!!c && c.rest <= ENDSPURT_MS));
  $effect(() => countdownOffen(wach));
  // die Vorschau gehört ganz ins Bild
  $effect(() => { if (ereignisse.inVorschau) tafel = false; });

  let frist = 0;
  function regung() {
    ruht = false;
    clearTimeout(frist);
    frist = window.setTimeout(() => (ruht = true), RUHE_MS);
  }
  $effect(() => { regung(); return () => clearTimeout(frist); });

  // ohne das Teilen des Geräts liegt der Link in der Zwischenablage: kurz ein Haken statt des Symbols
  const KOPIERT_MS = 2500;
  let kopiert = $state(false);
  async function teilen() {
    kopiert = (await seiteTeilen(COUNTDOWN)) === "kopiert";
    if (kopiert) setTimeout(() => (kopiert = false), KOPIERT_MS);
  }
  const teilenText = $derived(kopiert ? t("teilen.kopiert") : t("teilen.seite", { name: COUNTDOWN.name }));

  function taste(e: KeyboardEvent) {
    regung();
    if (e.key === "Escape") { if (ereignisse.inVorschau) ereignisse.schliessen(); else tafel = false; }
    else if (e.key === "f" && !e.metaKey && !e.ctrlKey && !e.altKey) void vollbild.umschalten();
  }
</script>

<svelte:head><title>{titel}</title></svelte:head>
<svelte:window onkeydown={taste} onpointermove={regung} onpointerdown={regung} />

<!-- immer dunkel: dahinter liegt der Nachthimmel -->
<main class="er-ebene cd-seite" data-theme="dunkel" class:feiern={!!c && c.rest <= 0} class:mit-show={mitShow && !!c} class:ruht={ruht && !tafel}>
  {#if ereignisse.laedt !== null}<Ladebild anteil={ereignisse.laedt} />{:else if c}<Countdownbild {c} tonAn={ereignisse.ton} bind:mitShow />{/if}

  <div class="cd-tasten">
    {#if ereignisse.inVorschau}
      <button class="rund" type="button" aria-label={t("schale.schliessen")} title={t("schale.schliessen")} onclick={() => ereignisse.schliessen()}><i class="fa-solid fa-xmark"></i></button>
    {/if}
    {#if ereignisse.show}<TonTaste />{/if}
    <VollbildTaste />
    <button class="rund" type="button" aria-expanded={tafel} aria-label={t("telefon.einstellungen")} title={t("telefon.einstellungen")} onclick={() => (tafel = !tafel)}><i class="fa-solid fa-sliders"></i></button>
    <button class="rund" type="button" aria-label={teilenText} title={teilenText} onclick={teilen}><i class="fa-solid {kopiert ? "fa-check" : "fa-share-nodes"}"></i></button>
  </div>

  <footer class="cd-fuss">
    <a href={PROFIL} target="_blank" rel="noopener"><i class="fa-brands fa-github"></i>HalloWelt42</a>
    <a href={QUELLCODE} target="_blank" rel="noopener" title={t("neues.sterne")} aria-label={t("neues.sterne")}><i class="fa-solid fa-star"></i>{github.sterne ?? ""}</a>
    <a href={SPENDE} target="_blank" rel="noopener" title="Ko-fi" aria-label="Ko-fi"><Kaffeetasse /></a>
  </footer>
</main>

{#if tafel}
  <button class="cd-daneben" type="button" tabindex="-1" aria-label={t("schale.schliessen")} onclick={() => (tafel = false)}></button>
  <Tafel onzu={() => (tafel = false)} />
{/if}
