<script lang="ts">
  // Einstellungen als Tafel am Rand: Ereignisse anlegen, ändern, ansehen und löschen, dazu Feuerwerk, Sprache, Modus und Schrift
  import { Auswahl } from "appkern-oberflaeche";
  import EreignisseTeil from "../components/einstellungen/EreignisseTeil.svelte";
  import SilvesterTeil from "../components/einstellungen/SilvesterTeil.svelte";
  import Karte from "../components/einstellungen/Karte.svelte";
  import Schalter from "../components/bausteine/Schalter.svelte";
  import { darstellung, darstellungSetzen, schriftAmRand, schriftSchritt } from "../lib/darstellung.svelte";
  import { ereignisse } from "../lib/ereignisse/stand.svelte";
  import { currentLanguage, t } from "../lib/i18n.svelte.js";
  import { geraetespracheSetzen, SPRACHANGEBOT } from "../lib/sprache";

  let { onzu }: { onzu: () => void } = $props();

  const THEMEN = [["hell", "fa-sun"], ["dunkel", "fa-moon"], ["system", "fa-display"]] as const;
  const sprachen = SPRACHANGEBOT.map((s: { code: string; label: string }) => ({ wert: s.code, titel: s.label }));
  const sprache = $derived.by(() => { t("schale.sprache"); return currentLanguage(); });
</script>

<div class="cd-tafel" role="dialog" aria-label={t("telefon.einstellungen")}>
  <div class="cd-tafel-kopf">
    <h1>{t("telefon.einstellungen")}</h1>
    <button class="rund" type="button" aria-label={t("schale.schliessen")} title={t("schale.schliessen")} onclick={onzu}><i class="fa-solid fa-xmark"></i></button>
  </div>
  <div class="rh-einst">
  <EreignisseTeil vorlauf={false} />
  <Karte titel={t("einstellungen.karte.aussehen")} symbol="fa-palette">
    <div class="cd-wahlen">
      <SilvesterTeil />
      <Schalter an={ereignisse.show} symbol="fa-wand-magic-sparkles" text={t("einstellungen.geraet.silvestershow")} onwechsel={(an) => ereignisse.showSetzen(an)} />
      <div class="rh-wahl"><h3>{t("schale.sprache")}</h3>
        <Auswahl wert={sprache} optionen={sprachen} symbol="fa-language" titel={t("schale.sprache")} onwahl={(c: string) => geraetespracheSetzen(c)} /></div>
      <div class="rh-wahl"><h3>{t("schale.thema")}</h3>
        <div class="segment" role="group" aria-label={t("schale.thema")}>
          {#each THEMEN as [thema, zeichen] (thema)}
            <button type="button" class:aktiv={darstellung.thema === thema} aria-pressed={darstellung.thema === thema}
                    onclick={() => darstellungSetzen({ thema })}><i class="fa-solid {zeichen}"></i>{t(`schale.thema_${thema}`)}</button>
          {/each}
        </div></div>
      <div class="rh-wahl"><h3>{t("schale.schrift")}</h3>
        <div class="rh-schrift-wahl">
          <button class="knopf" type="button" aria-label={t("schale.kleiner")} title={t("schale.kleiner")} disabled={schriftAmRand(-1)} onclick={() => schriftSchritt(-1)}><i class="fa-solid fa-minus"></i></button>
          <output aria-live="polite">{t(`schale.schrift_${darstellung.schrift}`)}</output>
          <button class="knopf" type="button" aria-label={t("schale.groesser")} title={t("schale.groesser")} disabled={schriftAmRand(1)} onclick={() => schriftSchritt(1)}><i class="fa-solid fa-plus"></i></button>
        </div></div>
    </div>
  </Karte>
  </div>
</div>
