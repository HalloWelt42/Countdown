# Countdown

Countdown für Silvester und eigene Ereignisse, mit Feuerwerk im Browser. Nichts installieren, einfach öffnen:

**https://hallowelt42.github.io/Countdown/**

![Der große Moment der Silvestershow](docs/finale.jpg)

## Was es kann

- **Countdown** zu Silvester oder zum nächsten eigenen Ereignis: Geburtstag, Hochzeit, Urlaub, Anpfiff
- **Feuerwerk** auf der Grafikkarte: Kugeln, Ringe, Herzen, Spiralen, Weiden, Goldregen, Kometenfächer, einfache Raketen, Heuler und Serienknaller über einer Stadt am Wasser
- **Letzte zehn Sekunden** und das neue Jahr (oder der Name des Ereignisses) als Schrift aus Funken
- **Dauer** der Show von 5 bis 90 Minuten, ab Werk 10, oder kurz mit einer Minute
- **Knalle, Heuler und Raketenstarts** aus echten Aufnahmen, mit Hall und Entfernung; der Ton lässt sich abschalten
- **Vorschau** jederzeit, für jedes Ereignis
- **Vollbild**, 20 Sprachen, Hell, Dunkel und System, drei Schriftgrößen, auch am Telefon

Ereignisse und Einstellungen bleiben im Browser des Geräts. Die Seite lädt nichts von anderen Servern.

## Browser

Die Show braucht WebGPU, das aktuelle Browser mitbringen. Ohne passende Grafikkarte erscheint ein einfaches Feuerwerk, bei gewünschter reduzierter Bewegung keines. Ton gibt der Browser erst nach dem ersten Klick frei.

## Selbst bauen

```bash
npm ci
npm run dev
```

`npm test` prüft, `npm run build` legt die fertige Seite nach `dist/`.

Show, Rechnung und Gestaltung entstehen in [RadioHub](https://github.com/HalloWelt42/RadioHub), meinem Radio für zu Hause, und werden mit `npm run uebernehmen` hierher geholt. Der übernommene Stand steht in `src/uebernommen.json`; eigene Dateien sind `src/Seite.svelte`, `src/teile`, `src/ziel`, `src/seite.css` und die Verweise in `src/lib`.

## Lizenz

**Nicht-kommerzielle Nutzung** - Siehe [LICENSE](LICENSE)

Erlaubt: Private Nutzung, Installation, persönliche Anpassungen, Teilen mit Quellenangabe

Verboten: Kommerzielle Nutzung, Verkauf, Einbindung in kommerzielle Produkte

---

## Unterstützen

Countdown ist ein privates Hobby-Projekt. Kein Tracking, keine Werbung, keine Kompromisse.

Wenn dir das Projekt gefällt, kannst du ihm auf GitHub einen Stern geben - oder direkt hier:

[![Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/HalloWelt42)

**Crypto:**

| Coin | Adresse |
|------|---------|
| BTC | `bc1qnd599khdkv3v3npmj9ufxzf6h4fzanny2acwqr` |
| DOGE | `DL7tuiYCqm3xQjMDXChdxeQxqUGMACn1ZV` |
| ETH | `0x8A28fc47bFFFA03C8f685fa0836E2dBe1CA14F27` |

Copyright (c) 2026 HalloWelt42
