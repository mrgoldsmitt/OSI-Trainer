# OSI-Trainer

[![Version](https://img.shields.io/badge/Version-2.0.0-0086cb.svg)](https://github.com/mrgoldsmitt/OSI-Trainer)
[![License: CC BY-NC 4.0](https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc/4.0/deed.de)

Interaktive, webbasierte Lernplattform für das **ISO/OSI-Referenzmodell** (Schichten 1–7) – entwickelt für Schülerinnen und Schüler, Auszubildende sowie Studierende.

**Live-Demo:** https://osi-trainer.mrgoldsmitt.work/

---

## Funktionen

- **Lernmodus (4 Wissensniveaus):** Von der 8. Klasse bis zum Informatik-Studium – mit aufklappbaren Schichten, PDU-Badges, Merksätzen (DE/EN), Touch-kompatiblem Glossar und kopierbaren KI-Prompts.
- **Datenfluss-Visualisierung:** Interaktive Client-Server-Animation mit 4 Szenarien (`HTTPS/TCP`, `RTP/UDP`, `SMTP/TLS/TCP`, `DNS/UDP`), Live-Kapselungsleiste (Header-Auf- und Abbau), Schritt-für-Schritt-Steuerung und Geschwindigkeitswahl.
- **Stationenlernen (6 Stationen):** Multiple-Choice, Reihenfolge, Lückentext, Zuordnung (Drag & Drop **und** Tap-/Klick-Auswahl), 7×3-OSI-Tabelle sowie Station 6 (*Kapselung & Praxis-Check*) mit automatischer Fortschrittsspeicherung im Browser.
- **Quiz-Modus:** 10 Fragen pro Durchgang (3 leicht, 3 mittel, 4 schwer) je Wissensniveau mit Fortschrittsbalken, Bestwert-Speicherung und sofortigen Erklärungen.
- **7 Design-Themes (Lerntoolbox-Stil):** Dunkel (FLB), Hell (FLB), Graustufen, Dunkelgrau, WebUntis-Stil, MrGoldsmitt Hell und MrGoldsmitt Dunkel.
- **Durchgängige SVG-Icons & Changelog:** Vollständig emoji-freie Vektor-Icons (`icons.js`), Versions-Badge und natives Changelog-Modal in der Seitenleiste.

## Schnellstart (Lokal)

Da es sich um eine reine Client-Side-WebApp ohne Build-Schritt handelt, kann sie direkt im Browser geöffnet oder über einen lokalen HTTP-Server gestartet werden:

```bash
git clone https://github.com/mrgoldsmitt/OSI-Trainer.git
cd OSI-Trainer
python3 -m http.server 8080
```

Anschließend im Browser unter `http://localhost:8080` öffnen.

## Deployment (Cloudflare Workers Static Assets)

```bash
npx wrangler deploy
```

## Lizenz (CC BY-NC 4.0)

Dieses Projekt steht unter der **Creative Commons Namensnennung – Nicht-kommerziell 4.0 International (CC BY-NC 4.0)** Lizenz.

Du darfst:
- **Teilen** — das Material in jedwedem Format oder Medium vervielfältigen und weiterverbreiten.
- **Bearbeiten / Verändern** — das Material remixen, verändern und darauf aufbauen.

Unter folgenden Bedingungen:
- **Namensnennung** — Du musst angemessene Urheber- und Rechteangaben machen (`mrgoldsmitt`).
- **Nicht-kommerziell** — Du darfst das Material **nicht für kommerzielle Zwecke** nutzen.

Den vollständigen Lizenztext findest du in der Datei [`LICENSE`](LICENSE) sowie online unter:
https://creativecommons.org/licenses/by-nc/4.0/deed.de
