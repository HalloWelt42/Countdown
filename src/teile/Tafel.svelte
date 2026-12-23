<script lang="ts">
  // Einstellungen als Tafel am Rand: Feuerwerk, seine Dauer und die Sprache, darunter der QR-Code zum Weitergeben
  import { Auswahl } from "appkern-oberflaeche";
  import SilvesterTeil from "../components/einstellungen/SilvesterTeil.svelte";
  import Karte from "../components/einstellungen/Karte.svelte";
  import Weitergabe from "../components/weitergeben/Weitergabe.svelte";
  import Schalter from "../components/bausteine/Schalter.svelte";
  import { ereignisse } from "../lib/ereignisse/stand.svelte";
  import { currentLanguage, t } from "../lib/i18n.svelte.js";
  import { COUNTDOWN } from "../lib/weitergeben";
  import { geraetespracheSetzen, SPRACHANGEBOT } from "../lib/sprache";

  let { onzu }: { onzu: () => void } = $props();

  const sprachen = SPRACHANGEBOT.map((s: { code: string; label: string }) => ({ wert: s.code, titel: s.label }));
  const sprache = $derived.by(() => { t("schale.sprache"); return currentLanguage(); });
</script>

<div class="cd-tafel" role="dialog" aria-label={t("telefon.einstellungen")}>
  <div class="cd-tafel-kopf">
    <h1>{t("telefon.einstellungen")}</h1>
    <button class="rund" type="button" aria-label={t("schale.schliessen")} title={t("schale.schliessen")} onclick={onzu}><i class="fa-solid fa-xmark"></i></button>
  </div>
  <div class="rh-einst">
  <Karte titel={t("einstellungen.karte.aussehen")} symbol="fa-palette">
    <div class="cd-wahlen">
      <SilvesterTeil />
      <Schalter an={ereignisse.show} symbol="fa-wand-magic-sparkles" text={t("einstellungen.geraet.silvestershow")} onwechsel={(an) => ereignisse.showSetzen(an)} />
      <div class="rh-wahl"><h3>{t("schale.sprache")}</h3>
        <Auswahl wert={sprache} optionen={sprachen} symbol="fa-language" titel={t("schale.sprache")} onwahl={(c: string) => geraetespracheSetzen(c)} /></div>
    </div>
  </Karte>
  <Weitergabe seite={COUNTDOWN} />
  </div>
</div>
