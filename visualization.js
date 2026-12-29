/**
 * OSI Visualization Module (v2.0.0)
 * Interaktive Datenfluss- und Kapselungs-Animation zwischen Client und Server.
 */

const VIZ_LAYER_NAMES = {
    7: "Anwendung",
    6: "Darstellung",
    5: "Sitzung",
    4: "Transport",
    3: "Vermittlung",
    2: "Sicherung",
    1: "Bitübertragung"
};

const osiScenarios = {
    web: {
        name: "Webseite aufrufen (HTTPS/TCP)",
        layers: {
            7: {
                header: "L7: HTTPS-Req",
                task: "Benutzeroberfläche, Eingabe der URL und HTTP-Anfrage",
                proto: { name: "HTTPS", desc: "Hypertext Transfer Protocol Secure. Verschlüsselte Übertragung von Webseiten (Port 443)." },
                pdu: { name: "Daten", desc: "Die Nutzdaten der Anwendung (z. B. GET-Anfrage oder HTML-Code)." },
                device: { name: "PC / Browser", desc: "Das Endgerät und die Software, die die Anfrage startet." }
            },
            6: {
                header: "L6: TLS 1.3",
                task: "Verschlüsselung, Komprimierung und Zeichensatz-Kodierung",
                proto: { name: "TLS 1.3", desc: "Transport Layer Security. Schützt die Daten per Verschlüsselung und Integritätsprüfung." },
                pdu: { name: "Daten", desc: "Verschlüsselte Nutzdaten." },
                device: { name: "Betriebssystem / TLS", desc: "Kryptografie-Bibliothek des Systems oder Browsers." }
            },
            5: {
                header: "L5: Session",
                task: "Sitzungsaufbau und -verwaltung zum Webserver",
                proto: { name: "Session / Cookies", desc: "Steuert logische Dialoge und hält Sitzungen über mehrere Anfragen offen." },
                pdu: { name: "Daten", desc: "Datenstrom der aktiven Sitzung." },
                device: { name: "Betriebssystem", desc: "Verwaltet die Sitzung zwischen Client und Server." }
            },
            4: {
                header: "L4: TCP-Hdr",
                task: "Zerlegung in Segmente, Port 443 und zuverlässige Zustellung",
                proto: { name: "TCP", desc: "Transmission Control Protocol. Garantiert per Handshake und ACKs, dass alle Pakete ankommen." },
                pdu: { name: "Segment", desc: "Teilstück der Daten mit Quell-/Ziel-Port und Sequenznummer." },
                device: { name: "Betriebssystem", desc: "Netzwerk-Stack des Kernels." }
            },
            3: {
                header: "L3: IP-Hdr",
                task: "Logische Adressierung (IP) und Routing über das Internet",
                proto: { name: "IP (IPv4/IPv6)", desc: "Internet Protocol. Logische Adressierung und Wegfindung zwischen Netzwerken." },
                pdu: { name: "Paket", desc: "Datenpaket mit Quell- und Ziel-IP-Adresse." },
                device: { name: "Router", desc: "Vermittelt Pakete zwischen verschiedenen Subnetzen." }
            },
            2: {
                header: "L2: MAC-Hdr",
                trailer: "FCS",
                task: "Physische MAC-Adressierung und Fehlererkennung im LAN",
                proto: { name: "Ethernet / Wi-Fi", desc: "Zugriff auf das lokale Übertragungsmedium (Kabel oder Funk)." },
                pdu: { name: "Frame", desc: "Rahmen mit Quell-/Ziel-MAC-Adresse und CRC-Prüfsumme (FCS)." },
                device: { name: "Switch / AP", desc: "Leitet Frames im lokalen Netzwerk gezielt weiter." }
            },
            1: {
                header: "L1: Bits",
                task: "Umwandlung in elektrische, optische oder Funk-Signale",
                proto: { name: "Bitübertragung", desc: "Physikalische Signale (Stromimpulse, Licht oder Funkwellen)." },
                pdu: { name: "Bit", desc: "Nullen und Einsen auf dem Übertragungsmedium." },
                device: { name: "Kabel / Antenne", desc: "Das physikalische Übertragungsmedium." }
            }
        }
    },
    stream: {
        name: "Video-Stream (RTP/UDP)",
        layers: {
            7: {
                header: "L7: MPEG-DASH",
                task: "Video-Player steuert und zeigt den Live-Stream an",
                proto: { name: "MPEG-DASH", desc: "Adaptives Streaming-Verfahren für Video und Audio." },
                pdu: { name: "Daten", desc: "Video- und Audio-Nutzdaten." },
                device: { name: "Smart TV / App", desc: "Das Abspielgerät mit Streaming-Client." }
            },
            6: {
                header: "L6: H.265/HEVC",
                task: "Komprimierung und Dekodierung des Videostroms",
                proto: { name: "H.265 / AV1", desc: "Moderne Videocodecs zur effizienten Datenkompression." },
                pdu: { name: "Daten", desc: "Komprimierter Medien-Datenstrom." },
                device: { name: "Codec-Chip", desc: "Hardware oder Software zum Entpacken des Videos." }
            },
            5: {
                header: "L5: RTSP",
                task: "Sitzungssteuerung (Play, Pause, Stopp, Synchronisation)",
                proto: { name: "RTSP", desc: "Real Time Streaming Protocol zur Steuerung der Streaming-Session." },
                pdu: { name: "Daten", desc: "Kontrolldaten der Medien-Sitzung." },
                device: { name: "OS / Player", desc: "Verwaltet den Streaming-Dialog." }
            },
            4: {
                header: "L4: UDP/RTP",
                task: "Schneller Echtzeit-Transport ohne Neuversand verlorener Pakete",
                proto: { name: "UDP / RTP", desc: "User Datagram Protocol. Minimale Latenz, keine Empfangsbestätigung." },
                pdu: { name: "Datagramm", desc: "Schlankes Paket mit Ports und Zeitstempel (RTP)." },
                device: { name: "Betriebssystem", desc: "Netzwerk-Stack." }
            },
            3: {
                header: "L3: IP-Hdr",
                task: "Routing zum Streaming-Server oder per Multicast",
                proto: { name: "IP (IPv4/IPv6)", desc: "Internet Protocol für globale Adressierung." },
                pdu: { name: "Paket", desc: "IP-Paket mit Ziel- und Quell-IP." },
                device: { name: "Router", desc: "Leitet den Medien-Stream weiter." }
            },
            2: {
                header: "L2: MAC-Hdr",
                trailer: "FCS",
                task: "Priorisierung (QoS) und lokale Zustellung per MAC",
                proto: { name: "Ethernet / Wi-Fi", desc: "Lokales Netz mit optionaler Priorisierung für Echtzeitdaten." },
                pdu: { name: "Frame", desc: "Ethernet- oder WLAN-Rahmen." },
                device: { name: "Switch / AP", desc: "Leitet Frames lokal weiter." }
            },
            1: {
                header: "L1: Bits",
                task: "Schnelle physische Signalübertragung",
                proto: { name: "Glasfaser / 5G", desc: "Bandbreitenstarke Übertragungsmedien." },
                pdu: { name: "Bit", desc: "Lichtimpulse, elektrische Impulse oder Funkwellen." },
                device: { name: "Modem / ONT", desc: "Anschluss zum Internet-Provider." }
            }
        }
    },
    mail: {
        name: "E-Mail versenden (SMTP/TLS/TCP)",
        layers: {
            7: {
                header: "L7: SMTP",
                task: "E-Mail wird im Mail-Client erstellt und an den Mailserver übergeben",
                proto: { name: "SMTP", desc: "Simple Mail Transfer Protocol. Zuständig für den Versand von E-Mails (Port 587/465)." },
                pdu: { name: "Daten", desc: "Nachrichtenkopf (Von, An, Betreff) und E-Mail-Text." },
                device: { name: "Mail-Client", desc: "E-Mail-Programm wie Thunderbird, Outlook oder Webmailer." }
            },
            6: {
                header: "L6: MIME/TLS",
                task: "Anhänge per Base64/MIME kodieren und per TLS verschlüsseln",
                proto: { name: "MIME / TLS", desc: "MIME verpackt Bilder/PDFs in Textformat; TLS schützt den Transport." },
                pdu: { name: "Daten", desc: "Kodierte und verschlüsselte E-Mail-Nutzdaten." },
                device: { name: "OS / Crypto", desc: "Formatierungs- und Verschlüsselungsschicht." }
            },
            5: {
                header: "L5: AUTH/Session",
                task: "Dialogsteuerung zwischen Client und Mailserver (EHLO, AUTH, QUIT)",
                proto: { name: "SMTP-Dialog", desc: "Geordnete Sitzung mit Authentifizierung vor dem Versand." },
                pdu: { name: "Daten", desc: "Zustandsdaten der Mail-Sitzung." },
                device: { name: "Mail-Server", desc: "Verwaltet die aktive Client-Sitzung." }
            },
            4: {
                header: "L4: TCP-Hdr",
                task: "Zuverlässiger Transport an Port 587 (Submission)",
                proto: { name: "TCP", desc: "Stellt sicher, dass kein Teil der E-Mail oder des Anhangs verloren geht." },
                pdu: { name: "Segment", desc: "Nummeriertes TCP-Segment." },
                device: { name: "Betriebssystem", desc: "TCP/IP-Stack." }
            },
            3: {
                header: "L3: IP-Hdr",
                task: "Adressierung des Mailservers per IP-Adresse",
                proto: { name: "IP (IPv4/IPv6)", desc: "Transportiert die Mail-Pakete zum Server des Providers." },
                pdu: { name: "Paket", desc: "IP-Paket mit Quell- und Ziel-IP." },
                device: { name: "Router", desc: "Routet Pakete ins Internet." }
            },
            2: {
                header: "L2: MAC-Hdr",
                trailer: "FCS",
                task: "Verpackung in Ethernet- oder WLAN-Frames im lokalen Netz",
                proto: { name: "Ethernet / Wi-Fi", desc: "Lokale Fehlerprüfung und Medienzugriff." },
                pdu: { name: "Frame", desc: "Frame mit MAC-Adressen und FCS." },
                device: { name: "Switch / AP", desc: "Verbindung zum lokalen Gateway." }
            },
            1: {
                header: "L1: Bits",
                task: "Aussendung der Bitfolge über Kupfer, Glasfaser oder WLAN",
                proto: { name: "Bitübertragung", desc: "Physikalische Übertragung des Bitstroms." },
                pdu: { name: "Bit", desc: "Einzelne Bits (0 und 1)." },
                device: { name: "NIC / Kabel", desc: "Netzwerkkarte und Übertragungsmedium." }
            }
        }
    },
    dns: {
        name: "Namensauflösung (DNS/UDP)",
        layers: {
            7: {
                header: "L7: DNS-Query",
                task: "Anfrage: Welche IP-Adresse gehört zu 'mrgoldsmitt.work'?",
                proto: { name: "DNS", desc: "Domain Name System. Das 'Telefonbuch des Internets' (Port 53)." },
                pdu: { name: "Daten", desc: "DNS-Abfrage (z. B. A-Record für IPv4)." },
                device: { name: "Browser / Resolver", desc: "Startet die Namensauflösung vor dem eigentlichen Webseiten-Aufruf." }
            },
            6: {
                header: "L6: Binärkod.",
                task: "Kompakte binäre Kodierung des Domainnamens",
                proto: { name: "DNS-Wireformat", desc: "Wandelt den Textnamen in ein effizientes Label-Format um." },
                pdu: { name: "Daten", desc: "Kodierte DNS-Nachricht." },
                device: { name: "Betriebssystem", desc: "Stub-Resolver." }
            },
            5: {
                header: "L5: Query-ID",
                task: "Zuordnung von Anfrage und Antwort über eine Transaktions-ID",
                proto: { name: "Transaktions-ID", desc: "Verknüpft die eingehende Antwort eindeutig mit der gestellten Frage." },
                pdu: { name: "Daten", desc: "Anfrage inkl. ID." },
                device: { name: "Betriebssystem", desc: "Verwaltet offene DNS-Abfragen." }
            },
            4: {
                header: "L4: UDP-Hdr",
                task: "Extrem schneller Transport an Port 53 ohne Handshake",
                proto: { name: "UDP", desc: "Optimal für kleine, schnelle Anfrage-Antwort-Nachrichten (Port 53)." },
                pdu: { name: "Datagramm", desc: "Schlankes UDP-Datagramm (8 Byte Header)." },
                device: { name: "Betriebssystem", desc: "Netzwerk-Stack." }
            },
            3: {
                header: "L3: IP-Hdr",
                task: "Adressierung des konfigurierten DNS-Servers (z. B. 1.1.1.1 oder 9.9.9.9)",
                proto: { name: "IP (IPv4/IPv6)", desc: "Logische Zustellung zum DNS-Resolver." },
                pdu: { name: "Paket", desc: "IP-Paket mit Ziel-DNS-Server." },
                device: { name: "Router", desc: "Leitet die Abfrage ins Internet oder beantwortet sie aus dem Cache." }
            },
            2: {
                header: "L2: MAC-Hdr",
                trailer: "FCS",
                task: "Lokaler Transport zum Standard-Gateway (Router)",
                proto: { name: "Ethernet / Wi-Fi", desc: "MAC-Adressierung für den ersten Hop." },
                pdu: { name: "Frame", desc: "Rahmen mit Gateway-MAC-Adresse." },
                device: { name: "Switch / AP", desc: "Verteilt den Frame im LAN." }
            },
            1: {
                header: "L1: Bits",
                task: "Übertragung der kleinen Abfrage über das Medium",
                proto: { name: "Bitübertragung", desc: "Elektrische, optische oder Funksignale." },
                pdu: { name: "Bit", desc: "Nullen und Einsen." },
                device: { name: "Kabel / Antenne", desc: "Physikalische Verbindung." }
            }
        }
    }
};

const viz = {
    isPlaying: false,
    currentScenario: 'web',
    currentStep: 0,
    timer: null,
    stepDuration: 1800,

    // Request (Client 7->1, Server 1->7) & Response (Server 7->1, Client 1->7)
    sequence: [
        { loc: 'client', layer: 7, phase: 'request-encap' },
        { loc: 'client', layer: 6, phase: 'request-encap' },
        { loc: 'client', layer: 5, phase: 'request-encap' },
        { loc: 'client', layer: 4, phase: 'request-encap' },
        { loc: 'client', layer: 3, phase: 'request-encap' },
        { loc: 'client', layer: 2, phase: 'request-encap' },
        { loc: 'client', layer: 1, phase: 'request-encap' },
        { loc: 'server', layer: 1, phase: 'request-decap' },
        { loc: 'server', layer: 2, phase: 'request-decap' },
        { loc: 'server', layer: 3, phase: 'request-decap' },
        { loc: 'server', layer: 4, phase: 'request-decap' },
        { loc: 'server', layer: 5, phase: 'request-decap' },
        { loc: 'server', layer: 6, phase: 'request-decap' },
        { loc: 'server', layer: 7, phase: 'request-decap' },
        { loc: 'server', layer: 7, phase: 'response-encap' },
        { loc: 'server', layer: 6, phase: 'response-encap' },
        { loc: 'server', layer: 5, phase: 'response-encap' },
        { loc: 'server', layer: 4, phase: 'response-encap' },
        { loc: 'server', layer: 3, phase: 'response-encap' },
        { loc: 'server', layer: 2, phase: 'response-encap' },
        { loc: 'server', layer: 1, phase: 'response-encap' },
        { loc: 'client', layer: 1, phase: 'response-decap' },
        { loc: 'client', layer: 2, phase: 'response-decap' },
        { loc: 'client', layer: 3, phase: 'response-decap' },
        { loc: 'client', layer: 4, phase: 'response-decap' },
        { loc: 'client', layer: 5, phase: 'response-decap' },
        { loc: 'client', layer: 6, phase: 'response-decap' },
        { loc: 'client', layer: 7, phase: 'response-decap' }
    ],

    init: function () {
        this.renderStacks();
        this.updateStatus("Bereit – Starte die Animation oder klicke eine Schicht an.");
        this.updateEncapBar(this.sequence[0]);
        this.positionPacket(0);
    },

    renderStacks: function () {
        const clientStack = document.getElementById('client-stack');
        const serverStack = document.getElementById('server-stack');
        if (!clientStack || !serverStack) return;

        clientStack.innerHTML = '';
        serverStack.innerHTML = '';

        for (let i = 7; i >= 1; i--) {
            const label = `${i} · ${VIZ_LAYER_NAMES[i]}`;
            clientStack.innerHTML += `<div class="viz-layer" id="c-layer-${i}" onclick="viz.manualShowInfo('client', ${i})">${label}</div>`;
            serverStack.innerHTML += `<div class="viz-layer" id="s-layer-${i}" onclick="viz.manualShowInfo('server', ${i})">${label}</div>`;
        }
    },

    setScenario: function (val) {
        if (!osiScenarios[val]) return;
        this.currentScenario = val;
        this.reset();
    },

    setSpeed: function (ms) {
        const parsed = parseInt(ms, 10);
        if (!isNaN(parsed) && parsed > 0) {
            this.stepDuration = parsed;
        }
    },

    setPlayBtnState: function (iconName, label) {
        const btn = document.getElementById('viz-play-btn');
        if (!btn) return;
        btn.innerHTML = `${typeof getIcon === 'function' ? getIcon(iconName, 16) : ''}<span>${label}</span>`;
    },

    togglePlay: function () {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    },

    play: function () {
        this.isPlaying = true;
        this.setPlayBtnState('pause', 'Pause');
        this.updateStatus("Animation läuft...");
        this.runLoop();
    },

    pause: function () {
        this.isPlaying = false;
        clearTimeout(this.timer);
        this.setPlayBtnState('play', 'Weiter');
        this.updateStatus("Pausiert. Nutze die Schritt-Buttons oder klicke eine Schicht an.");
    },

    reset: function () {
        this.isPlaying = false;
        clearTimeout(this.timer);
        this.currentStep = 0;
        this.setPlayBtnState('play', 'Start');
        this.closeInfo();
        document.querySelectorAll('.viz-layer').forEach(el => el.classList.remove('active'));
        this.updateEncapBar(this.sequence[0]);
        this.positionPacket(0);
        this.updateStatus("Bereit");
    },

    stepForward: function () {
        if (this.isPlaying) this.pause();
        this.currentStep = (this.currentStep + 1) % this.sequence.length;
        this.renderStep(this.currentStep);
    },

    stepBack: function () {
        if (this.isPlaying) this.pause();
        this.currentStep = (this.currentStep - 1 + this.sequence.length) % this.sequence.length;
        this.renderStep(this.currentStep);
    },

    renderStep: function (index) {
        const step = this.sequence[index];
        this.highlightLayer(step.loc, step.layer);
        this.positionPacket(index);
        this.updateEncapBar(step);
        this.showInfo(step.layer);

        const role = step.loc === 'client' ? 'Client' : 'Server';
        const direction = step.phase.startsWith('request') ? 'Anfrage' : 'Antwort';
        const action = step.phase.endsWith('encap') ? 'Kapselung' : 'Entkapselung';
        this.updateStatus(`${direction} · ${role} · Schicht ${step.layer} (${action})`);
    },

    runLoop: function () {
        if (!this.isPlaying) return;
        this.renderStep(this.currentStep);

        this.timer = setTimeout(() => {
            this.currentStep = (this.currentStep + 1) % this.sequence.length;
            if (this.isPlaying) {
                this.runLoop();
            }
        }, this.stepDuration);
    },

    updateEncapBar: function (step) {
        const phaseEl = document.getElementById('viz-encap-phase');
        const blocksEl = document.getElementById('viz-encap-blocks');
        if (!phaseEl || !blocksEl) return;

        const scenario = osiScenarios[this.currentScenario];
        const isEncap = step.phase.endsWith('encap');
        const isRequest = step.phase.startsWith('request');
        phaseEl.textContent = `${isRequest ? 'Anfrage' : 'Antwort'} · ${isEncap ? 'Kapselung (Header-Aufbau)' : 'Entkapselung (Header-Abbau)'}`;

        const chips = [];
        const currentLayer = step.layer;

        if (currentLayer === 1) {
            chips.push(`<span class="encap-chip">01011010 ... (${scenario.layers[1].pdu.name}-Strom)</span>`);
        } else {
            for (let l = currentLayer; l <= 6; l++) {
                const lData = scenario.layers[l];
                if (lData && lData.header) {
                    chips.push(`<span class="encap-chip">${lData.header}</span>`);
                }
            }
            chips.push(`<span class="encap-chip payload">${scenario.layers[7].header}</span>`);
            if (currentLayer <= 2 && scenario.layers[2].trailer) {
                chips.push(`<span class="encap-chip trailer">L2: ${scenario.layers[2].trailer}</span>`);
            }
        }

        blocksEl.innerHTML = chips.join('');
    },

    highlightLayer: function (loc, layer) {
        document.querySelectorAll('.viz-layer').forEach(el => el.classList.remove('active'));
        const id = (loc === 'client' ? 'c' : 's') + `-layer-${layer}`;
        const el = document.getElementById(id);
        if (el) el.classList.add('active');
    },

    positionPacket: function (stepIndex) {
        const step = this.sequence[stepIndex];
        const packet = document.getElementById('viz-packet');
        const stage = document.querySelector('.viz-stage');
        if (!packet || !stage || !step) return;

        const id = (step.loc === 'client' ? 'c' : 's') + `-layer-${step.layer}`;
        const targetEl = document.getElementById(id);
        if (!targetEl) return;

        const stageRect = stage.getBoundingClientRect();
        if (stageRect.width === 0) return;

        const targetRect = targetEl.getBoundingClientRect();
        const top = targetRect.top - stageRect.top + (targetRect.height / 2);
        const left = targetRect.left - stageRect.left + (targetRect.width / 2);

        packet.style.top = `${top}px`;
        packet.style.left = `${left}px`;
        packet.classList.add('visible');
    },

    showInfo: function (layer) {
        const data = osiScenarios[this.currentScenario].layers[layer];
        if (!data) return;

        document.getElementById('viz-layer-title').textContent = `Schicht ${layer} · ${VIZ_LAYER_NAMES[layer]}`;
        document.getElementById('viz-task').textContent = data.task;

        const protoEl = document.getElementById('viz-proto');
        protoEl.textContent = data.proto.name;
        protoEl.setAttribute('data-tooltip', data.proto.desc);

        const pduEl = document.getElementById('viz-pdu');
        pduEl.textContent = data.pdu.name;
        pduEl.className = "interactive-item protocol";
        pduEl.setAttribute('data-tooltip', data.pdu.desc);

        const deviceEl = document.getElementById('viz-device');
        deviceEl.textContent = data.device.name;
        deviceEl.className = "interactive-item protocol";
        deviceEl.setAttribute('data-tooltip', data.device.desc);

        document.getElementById('viz-info-box').classList.remove('hidden');
    },

    closeInfo: function () {
        const box = document.getElementById('viz-info-box');
        if (box) box.classList.add('hidden');
    },

    manualShowInfo: function (loc, layer) {
        if (this.isPlaying) this.pause();
        const idx = this.findStepIndex(loc, layer);
        this.currentStep = idx;
        this.renderStep(idx);
    },

    findStepIndex: function (loc, layer) {
        for (let i = 0; i < this.sequence.length; i++) {
            if (this.sequence[i].loc === loc && this.sequence[i].layer === layer) return i;
        }
        return 0;
    },

    updateStatus: function (text) {
        const statusEl = document.getElementById('viz-status-text');
        if (statusEl) statusEl.textContent = text;
    }
};

document.addEventListener('DOMContentLoaded', () => {
    viz.init();
});

window.addEventListener('resize', () => {
    if (document.getElementById('viz-section')?.classList.contains('active')) {
        viz.positionPacket(viz.currentStep);
    }
});
