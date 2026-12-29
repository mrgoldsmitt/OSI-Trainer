// ============================================================================
// OSI-Trainer v2.0.0 – Kernlogik (Lernmodus, Themes, Dialog, Quiz)
// ============================================================================

const APP_VERSION = '2.0.0';

const LEVELS = {
    1: "Anfänger (8. Klasse)",
    2: "Fortgeschritten (10. Klasse)",
    3: "Profi (12. Klasse / Ausbildung)",
    4: "Experte (Studium Informatik)"
};

const SCENARIO_INTRO = {
    1: "Stell dir vor, du bestellst ein Paket online. Das OSI-Modell beschreibt, wie deine Bestellung (Daten) verpackt, transportiert und beim Empfänger wieder ausgepackt wird.",
    2: "Wir betrachten den Versand einer E-Mail. Die Daten müssen durch verschiedene Stationen, bis sie sicher beim Empfänger ankommen. Jede Schicht hat eine Aufgabe.",
    3: "Der Prozess der Datenkapselung (Encapsulation) am Beispiel einer HTTPS-Anfrage. Vom Klick im Browser bis zum Bit auf der Leitung.",
    4: "Detaillierte Analyse der Protokollstapel-Abarbeitung und Header-Manipulationen während einer Client-Server-Kommunikation."
};

const LAYER_PDUS = {
    7: "Daten",
    6: "Daten",
    5: "Daten",
    4: "Segment / Datagramm",
    3: "Paket",
    2: "Frame",
    1: "Bit"
};

const THEME_ORDER = [
    'light',
    'dark',
    'gray',
    'dark-gray',
    'webuntis',
    'mrgoldsmitt-light',
    'mrgoldsmitt-dark'
];

const THEME_LABELS = {
    'light': 'Hell (FLB)',
    'dark': 'Dunkel (FLB)',
    'gray': 'Graustufen',
    'dark-gray': 'Dunkelgrau',
    'webuntis': 'WebUntis-Stil',
    'mrgoldsmitt-light': 'MrGoldsmitt Hell',
    'mrgoldsmitt-dark': 'MrGoldsmitt Dunkel'
};

const THEME_META_COLORS = {
    'light': '#0086cb',
    'dark': '#00255e',
    'gray': '#f0f0f0',
    'dark-gray': '#333333',
    'webuntis': '#0086cb',
    'mrgoldsmitt-light': '#f8f9fa',
    'mrgoldsmitt-dark': '#000000'
};

const MODE_TITLES = {
    learn: 'Lernen',
    viz: 'Visualisierung',
    stations: 'Stationenlernen',
    quiz: 'Quiz',
    impressum: 'Impressum'
};

// --- State ---
let currentLevel = 1;
let previousLevel = 1;
let currentMode = 'learn';
let currentQuizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];

// --- DOM Elements ---
const slider = document.getElementById('level-slider');
const levelIndicator = document.getElementById('level-indicator');
const learnSection = document.getElementById('learn-section');
const quizSection = document.getElementById('quiz-section');
const scenarioContainer = document.getElementById('scenario-container');
const layersContainer = document.getElementById('layers-container');
const quizContainer = document.getElementById('quiz-container');

// --- Themes (identisch zur Lerntoolbox) ---
function initTheme() {
    let savedTheme = localStorage.getItem('osi_theme');
    if (!savedTheme || !THEME_ORDER.includes(savedTheme)) {
        savedTheme = 'dark';
        localStorage.setItem('osi_theme', savedTheme);
    }
    applyTheme(savedTheme);
}

function toggleTheme() {
    const currentTheme = localStorage.getItem('osi_theme') || 'dark';
    const currentIdx = THEME_ORDER.indexOf(currentTheme);
    const nextTheme = THEME_ORDER[(currentIdx + 1) % THEME_ORDER.length];
    selectTheme(nextTheme);
}

function selectTheme(theme) {
    if (!THEME_ORDER.includes(theme)) return;
    localStorage.setItem('osi_theme', theme);
    applyTheme(theme);
}

function applyTheme(theme) {
    document.body.classList.remove(
        'light-mode',
        'gray-mode',
        'dark-gray-mode',
        'webuntis-mode',
        'mrgoldsmitt-light-mode',
        'mrgoldsmitt-dark-mode'
    );

    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);

    if (theme === 'light') {
        document.body.classList.add('light-mode');
    } else if (theme === 'gray') {
        document.body.classList.add('gray-mode');
    } else if (theme === 'dark-gray') {
        document.body.classList.add('dark-gray-mode');
    } else if (theme === 'webuntis') {
        document.body.classList.add('webuntis-mode');
    } else if (theme === 'mrgoldsmitt-light') {
        document.body.classList.add('mrgoldsmitt-light-mode');
    } else if (theme === 'mrgoldsmitt-dark') {
        document.body.classList.add('mrgoldsmitt-dark-mode');
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
        themeMeta.setAttribute('content', THEME_META_COLORS[theme] || '#0086cb');
    }

    updateThemeIcons(theme);
}

function updateThemeIcons(theme) {
    const sidebarBtn = document.getElementById('sidebar-theme-btn');
    const sidebarIcon = document.getElementById('sidebar-theme-icon');
    const themeSelect = document.getElementById('theme-select');

    if (sidebarIcon && typeof THEME_ICON_SVGS !== 'undefined') {
        sidebarIcon.innerHTML = THEME_ICON_SVGS[theme] || THEME_ICON_SVGS['dark'];
    }
    if (themeSelect) {
        themeSelect.value = theme;
    }
    if (sidebarBtn) {
        const label = THEME_LABELS[theme] || theme;
        sidebarBtn.title = `Design wechseln (Aktuell: ${label})`;
        sidebarBtn.setAttribute('aria-label', `Design wechseln – aktuell ${label}`);
    }
}

initTheme();

// --- Changelog Dialog (Native <dialog> + Light-Dismiss Fallback) ---
function openChangelog() {
    const dialog = document.getElementById('changelog-dialog');
    if (dialog && typeof dialog.showModal === 'function') {
        if (!dialog.open) {
            dialog.showModal();
        }
    }
    closeSidebar();
}

function initDialogFallbacks() {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
        const outside = (e, dialog) => {
            const r = dialog.getBoundingClientRect();
            return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        document.querySelectorAll('dialog[closedby="any"]').forEach(dialog => {
            let pressedOutside = false;
            dialog.addEventListener('pointerdown', (e) => {
                pressedOutside = outside(e, dialog);
            });
            dialog.addEventListener('pointerup', (e) => {
                if (pressedOutside && outside(e, dialog)) dialog.close();
            });
        });
    }
}

// --- Sidebar ---
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (window.innerWidth <= 768) {
        const isOpen = sidebar.classList.toggle('open');
        if (overlay) overlay.classList.toggle('open', isOpen);
    } else {
        document.body.classList.toggle('sidebar-collapsed');
    }
}

function closeSidebar() {
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar')?.classList.remove('open');
        document.getElementById('sidebar-overlay')?.classList.remove('open');
    }
}

// --- Navigation / Modes ---
function setMode(mode) {
    currentMode = mode;

    if (typeof viz !== 'undefined') {
        viz.pause();
    }

    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.nav-btn[onclick="setMode('${mode}')"]`);
    if (activeBtn) activeBtn.classList.add('active');

    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));

    const subtitleEl = document.getElementById('header-subtitle');
    if (subtitleEl) {
        subtitleEl.textContent = MODE_TITLES[mode] || 'OSI-Trainer';
    }

    const sliderContainer = document.getElementById('slider-container');
    if (mode === 'learn') {
        learnSection.classList.add('active');
        slider.disabled = false;
        sliderContainer.style.opacity = '1';
        renderContent();
    } else if (mode === 'quiz') {
        quizSection.classList.add('active');
        slider.disabled = false;
        sliderContainer.style.opacity = '1';
        startQuiz();
    } else if (mode === 'viz') {
        document.getElementById('viz-section').classList.add('active');
        sliderContainer.style.opacity = '0.35';
        slider.disabled = true;
        if (typeof viz !== 'undefined') {
            setTimeout(() => viz.positionPacket(viz.currentStep), 50);
        }
    } else if (mode === 'stations') {
        document.getElementById('stations-section').classList.add('active');
        sliderContainer.style.opacity = '0.35';
        slider.disabled = true;
        if (typeof initStations === 'function') {
            initStations();
        }
    } else if (mode === 'impressum') {
        document.getElementById('impressum-section').classList.add('active');
        sliderContainer.style.opacity = '0.35';
        slider.disabled = true;
    }

    closeSidebar();
}

// --- Level Slider ---
slider.addEventListener('input', (e) => {
    levelIndicator.textContent = LEVELS[parseInt(e.target.value, 10)];
});

slider.addEventListener('change', (e) => {
    const newLevel = parseInt(e.target.value, 10);

    if (currentMode === 'quiz' && currentQuestionIndex > 0) {
        setTimeout(() => {
            const confirmChange = confirm("Wenn du das Level änderst, wird das aktuelle Quiz beendet und neu gestartet. Dein aktueller Stand geht verloren. Fortfahren?");
            if (confirmChange) {
                commitLevelChange(newLevel);
                startQuiz();
            } else {
                slider.value = previousLevel;
                levelIndicator.textContent = LEVELS[previousLevel];
            }
        }, 50);
    } else {
        commitLevelChange(newLevel);
        if (currentMode === 'quiz') {
            startQuiz();
        } else {
            renderContent();
        }
    }
});

function commitLevelChange(lvl) {
    currentLevel = lvl;
    previousLevel = lvl;
    levelIndicator.textContent = LEVELS[lvl];
    localStorage.setItem('osi_level', String(lvl));
    updateBestScoreDisplay();
}

// --- Lern-Toolbar ---
function toggleAllLayers(expand) {
    document.querySelectorAll('.layer-card').forEach(card => {
        card.classList.toggle('collapsed', !expand);
    });
}

function toggleMnemonic() {
    const box = document.getElementById('mnemonic-box');
    const btn = document.getElementById('mnemonic-toggle-btn');
    if (!box || !btn) return;
    const isHidden = box.classList.toggle('hidden');
    btn.setAttribute('aria-expanded', String(!isHidden));
}

// --- Fachdaten ---
const DETAILS_DATA = {
    1: {
        hardware: {
            "Netzwerk-Hub": {
                1: "Ein Hub ist wie eine **Mehrfachsteckdose** für Daten. Er hat kein Gehirn: Was auf einem Anschluss (Port) reinkommt, schreit er an ALLE anderen Anschlüsse raus. Das führt oft zu Datensalat (Kollisionen), wenn zwei gleichzeitig sprechen.",
                2: "Ein Hub ist ein **dummer Verteiler**. Er arbeitet rein physikalisch (Layer 1) und versteht keine Adressen. Er sendet eingehende Signale einfach verstärkt an alle Ports weiter (**Broadcasting**). Nachteil: Alle angeschlossenen Geräte müssen sich die Bandbreite teilen.",
                3: "Ein Hub fungiert als **Multiport-Repeater**. Er teilt die sogenannte **Kollisionsdomäne** nicht auf. Das bedeutet, wenn Gerät A sendet, ist die Leitung für alle anderen blockiert (CSMA/CD-Verfahren). Heute kaum noch im Einsatz, da ineffizient.",
                4: "Ein Legacy-Gerät, das im **Half-Duplex-Betrieb** arbeitet (Senden ODER Empfangen). Da er Pakete nicht puffern oder inspizieren kann, leitet er auch fehlerhafte Fragmente ('Runt Frames') weiter. Erhöht die **Latenz** im Netz durch häufige Kollisionserkennung."
            },
            "Repeater": {
                1: "Ein Repeater ist wie ein **Verstärker**. Wenn ein Kabel zu lang ist, wird das Signal leise und undeutlich. Der Repeater macht es wieder laut und klar, damit es weiter reisen kann.",
                2: "Signale in Kabeln schwächen über Entfernung ab (**Dämpfung**). Der Repeater frischt das elektrische oder optische Signal auf, um die maximale Reichweite des Mediums (z. B. Ethernet-Kabel) zu vergrößern.",
                3: "Arbeitet auf der Bitübertragungsschicht durch **Signalaufbereitung** (Re-Timing, Re-Amplify). Er kann Rauschen von Nutzsignalen nicht unterscheiden und verstärkt eventuell auch Störungen.",
                4: "Führt eine **Bit-Regeneration** durch. Im Gegensatz zu einer bloßen analogen Verstärkung tastet er das eingehende Analogsignal ab und erzeugt digital ein komplett neues, sauberes Signal."
            }
        },
        protocols: {
            "Ethernet": {
                1: "Die **Sprache des Kabels**. Sie bestimmt, wie die Stecker aussehen und wie Strom oder Licht durch das Kabel fließt.",
                2: "Standard für kabelgebundene lokale Netze (**LAN**). Definiert Verkabelung (z. B. **Twisted-Pair**-Kupferkabel) und Signalisierung.",
                3: "Auf Layer 1 spezifiziert Ethernet die physikalischen Eigenschaften: **Spannungspegel**, Frequenzen und Steckertypen (RJ45). Standards sind z. B. 1000BASE-T (Kupfer) oder 1000BASE-SX (Glasfaser).",
                4: "IEEE 802.3 Standard. Unterschiede in Medien: **Twisted-Pair** (Cat.6/7) nutzt elektrische Felder, **Glasfaser** nutzt Lichtimpulse (immun gegen EM-Störungen). Kodierungsverfahren wie **PAM-5** bei Gigabit-Ethernet."
            },
            "WiFi": {
                1: "Internet ohne Kabel (**Funk**). Die Daten fliegen als unsichtbare Wellen durch die Luft.",
                2: "Drahtlose Datenübertragung (**WLAN**) über elektromagnetische Funkwellen. Ersetzt das Ethernet-Kabel.",
                3: "Nutzt Frequenzbänder (**2.4 GHz** – hohe Reichweite; **5 GHz** – schnell; **6 GHz** bei Wi-Fi 6E/7 – sehr hohe Bandbreite). Kanäle vermeiden Überlappungen.",
                4: "IEEE 802.11 Familie (ax/be). Layer 1 definiert **Modulation** (z. B. **OFDM**/OFDMA) und MIMO (Multiple Input Multiple Output) für parallele Antennenströme."
            }
        }
    },
    2: {
        hardware: {
            "Switch": {
                1: "Ein **intelligenter Verteiler**. Im Gegensatz zum Hub merkt er sich, wo welcher Computer (MAC-Adresse) angeschlossen ist – wie ein Postbote, der Briefe gezielt einwirft.",
                2: "Ein Switch sendet Datenpakete gezielt nur an den Empfänger. Er lernt die hardware-gebundenen **MAC-Adressen** der Geräte und speichert sie in einer Tabelle.",
                3: "Führt eine **Source Address Table (SAT)**. Er trennt **Kollisionsdomänen** an jedem Port auf – an jedem Anschluss kann störungsfrei im Vollduplex-Betrieb gesendet werden.",
                4: "Arbeitet hardware-beschleunigt mit **ASICs** für Wire-Speed und nutzt **CAM-Tables** für extrem schnelle MAC-Lookups. Unterstützt **VLANs (802.1Q)** und verhindert Loops per **STP (Spanning Tree Protocol)**."
            },
            "Wireless Access Point": {
                1: "Die **Antenne** für das WLAN. Er fängt die Funkwellen von deinem Handy auf und leitet sie in das Kabel-Netzwerk weiter.",
                2: "Verbindet kabellose Geräte (Clients) mit dem kabelgebundenen Netz (**LAN**) und sendet den Netzwerknamen (**SSID**) aus.",
                3: "Managed den drahtlosen Zugriff (**BSS** – Basic Service Set). Arbeitet meist als **Bridge** zwischen 802.11-Frames (WLAN) und 802.3-Frames (Ethernet).",
                4: "Nutzt **CSMA/CA** (Collision Avoidance) für den Medienzugriff im geteilten Funkmedium und Sicherheitsstandards wie **WPA3 Enterprise**."
            }
        },
        protocols: {
            "Ethernet": {
                1: "Regelt, **wer wann sprechen darf**. Jedes Gerät hat eine einzigartige **MAC-Adresse**.",
                2: "Verpackt die Daten in Container, sogenannte **Frames**, und versieht sie mit Absender- und Ziel-**MAC-Adresse**.",
                3: "Besteht aus **LLC** (Logical Link Control) und **MAC** (Media Access Control). Fehlererkennung erfolgt über eine Prüfsumme (**CRC** / **FCS**).",
                4: "Der Ethernet-Frame enthält: Preamble, SFD, Destination MAC, Source MAC, **EtherType** (z. B. IPv4), Payload (46–1500 Bytes) und **FCS** (CRC-32)."
            },
            "WiFi": {
                1: "Die Verkehrsregeln für den Funk: erst hören, ob die Luft rein ist, dann senden.",
                2: "Ähnlich wie Ethernet, aber für Funk optimiert. Regelt den Zugriff auf die gemeinsame Funkfrequenz.",
                3: "Verwaltet Verbindungen über **Beacons**, **Probes** und Authentication-Frames. Die WLAN-Verschlüsselung (WPA2/WPA3) schützt den Funkweg.",
                4: "Unterscheidet Management-, Control- und Data-Frames und nutzt optional **RTS/CTS** gegen das Hidden-Station-Problem."
            },
            "ARP": {
                1: "Ein **Übersetzer** für das lokale Netz: Er fragt laut 'Wer hat diese IP-Adresse?' und bekommt die passende MAC-Adresse zurück.",
                2: "Address Resolution Protocol: Verknüpft eine bekannte **IP-Adresse** (Layer 3) mit der dazugehörigen **MAC-Adresse** (Layer 2) im lokalen Netz.",
                3: "Sendet einen Broadcast ('Who has 192.168.1.1?') und speichert die Antwort temporär im **ARP-Cache**, um nicht jedes Mal neu fragen zu müssen.",
                4: "Wird bei IPv4 als Layer-2.5-Protokoll eingeordnet (EtherType 0x0806). Bei IPv6 ersetzt ICMPv6 Neighbor Discovery (NDP) den klassischen ARP-Broadcast."
            }
        }
    },
    3: {
        hardware: {
            "Internet-Router": {
                1: "Der **Wegweiser**. Er verbindet dein Zuhause mit dem großen Internet und schaut auf die **IP-Adresse**, um den Weg zu zeigen.",
                2: "Ein Router verbindet unterschiedliche Netzwerke (z. B. LAN und WAN) mithilfe von **IP-Adressen**.",
                3: "Trennt **Broadcast-Domänen** und entscheidet anhand einer **Routing-Tabelle** und Metriken über den besten Pfad.",
                4: "Trennt **Control Plane** (OSPF/BGP) von **Data Plane** (Weiterleitung) und führt häufig **NAT** (Network Address Translation) durch."
            }
        },
        protocols: {
            "Internet Protocol": {
                1: "Das System der **Hausnummern** im Internet. Jedes Gerät braucht eine **IP-Adresse**, um gefunden zu werden.",
                2: "Logische Adressierung (z. B. 192.168.178.1 bei IPv4). Sie ändert sich beim Wechsel des Netzwerks.",
                3: "Verbindungsloses Protokoll (**Best Effort**). Aufgaben: **Adressierung**, **Routing** und ggf. Fragmentierung bei kleinerer MTU.",
                4: "**IPv4 Header** enthält u. a. TTL (Time to Live), Protocol-Feld und Checksum. **IPv6** nutzt 128-Bit-Adressen und verzichtet auf Broadcasts."
            },
            "ICMP": {
                1: "Das **Diagnose-Werkzeug** des Netzes. Damit fragt ein Computer: 'Bist du da?' (Ping).",
                2: "Internet Control Message Protocol: Meldet Fehler (z. B. Ziel nicht erreichbar) und prüft mit `ping` die Erreichbarkeit.",
                3: "Nutzt Echo Request / Echo Reply für `ping` und TTL-Überschreitungen für `tracert` / `traceroute`.",
                4: "Arbeitet direkt über IP (Protokollnummer 1 bzw. 58 bei IPv6). In IPv6 übernimmt ICMPv6 auch zentrale Aufgaben wie Neighbor Discovery."
            }
        }
    },
    4: {
        hardware: {
            "Load Balancer": {
                1: "Ein **Türsteher**, der Besucher auf mehrere Kassen verteilt, damit es nirgendwo zu voll wird.",
                2: "Verteilt eingehende Anfragen auf mehrere Server und erhöht so die **Ausfallsicherheit**.",
                3: "Arbeitet oft als **Reverse Proxy** auf Layer 4 (IP + Port) oder Layer 7 (HTTP-Inhalt) für hohe **Skalierbarkeit**.",
                4: "Nutzt **Health-Checks**, Algorithmen wie **Round Robin** oder Least Connections sowie optional Sticky Sessions."
            },
            "Firewall": {
                1: "Ein **Sicherheitswächter**, der kontrolliert, welche Datenpakete ins Netz rein oder raus dürfen.",
                2: "Blockiert unerwünschten Netzwerkverkehr anhand von Regeln (z. B. IP-Adressen und Ports).",
                3: "Eine **Firewall (Stateful)** merkt sich aufgebaute Verbindungen und lässt nur passende Antwortpakete zurück.",
                4: "Stateful Inspection (L4) kombiniert mit Deep Packet Inspection / Next-Gen-Funktionen (L7) schützt vor Port-Scans und unerlaubten Zugriffen."
            }
        },
        protocols: {
            "TCP": {
                1: "**Der Zuverlässige**. Wie ein **Einschreiben mit Rückschein** – verlorene Pakete werden erneut geschickt.",
                2: "Verbindungsorientiertes Protokoll: Daten kommen garantiert und in richtiger Reihenfolge an.",
                3: "Bietet **Flusssteuerung**, Fehlerkorrektur und **Sequencing** über Sequenznummern. Header: mind. 20 Bytes.",
                4: "Aufbau via **3-Way-Handshake** (SYN, SYN-ACK, ACK), Abbau via FIN. **Congestion Control** (z. B. Cubic/BBR) verhindert Netzüberlastung."
            },
            "UDP": {
                1: "**Der Schnelle**. Wie eine **Postkarte** – schnell abgeschickt, ohne Empfangsgarantie.",
                2: "Verbindungsloses Protokoll mit extrem geringem Overhead – ideal für Live-Video, Gaming und DNS.",
                3: "Kein Handshake, keine ACKs, keine Sortierung (**Fire-and-Forget**). Header: nur 8 Bytes.",
                4: "Minimaler Header (Source Port, Dest Port, Length, Checksum). Ideal für **Echtzeit-Anwendungen** (VoIP, RTP) und Grundlage für QUIC (HTTP/3)."
            },
            "QUIC / HTTP/3": {
                1: "Ein **moderner Turbo** für Webseiten: verbindet die Sicherheit von HTTPS mit der Geschwindigkeit von UDP.",
                2: "Nachfolger von TCP+TLS für HTTP/3. Baut sichere Verbindungen schneller auf als klassisches TCP.",
                3: "Basiert auf **UDP**, integriert **TLS 1.3** fest und vermeidet Head-of-Line-Blocking zwischen parallelen Datenströmen.",
                4: "RFC 9000: Verschlüsselte Transport-Header, 0-RTT/1-RTT-Handshake sowie Connection Migration (z. B. beim Wechsel von WLAN zu 5G)."
            }
        }
    },
    5: {
        hardware: {
            "Proxy-Server": {
                1: "Ein **Mittelsmann**, der Anfragen stellvertretend für dich an das Internet weitergibt.",
                2: "Stellvertreter im Netzwerk, der Antworten zwischenspeichern (Cachen) und Webinhalte filtern kann.",
                3: "Im Gegensatz zum verschlüsselten **VPN**-**Tunnel** (L3/4) fungiert ein Proxy oft als **Filter/Gateway** auf Anwendungsebene.",
                4: "Forward Proxy schützt Clients; **Reverse Proxy** schützt Server und übernimmt TLS-Terminierung sowie Load Balancing."
            }
        },
        protocols: {
            "HTTP": {
                1: "Der **Start einer Webseite**. Legt fest, wie Browser und Server miteinander sprechen.",
                2: "Hypertext Transfer Protocol: Da HTTP **stateless** (zustandslos) ist, helfen **Cookies**, Sitzungen zu merken.",
                3: "Session-Management nutzt Cookies oder Tokens; Keep-Alive hält die TCP-Verbindung für weitere Dateien offen.",
                4: "HTTP/1.1 (textbasiert) vs. HTTP/2 (binär, Multiplexing) vs. HTTP/3 (über QUIC/UDP)."
            },
            "HTTPS": {
                1: "Sicherer Webseiten-Besuch (das **Schloss-Symbol**). Niemand kann mitlesen.",
                2: "HTTP in einem **verschlüsselten** Kanal (Port 443). Schützt Passwörter und Zahlungsdaten.",
                3: "Kombiniert HTTP mit **TLS**. X.509-Zertifikate bestätigen die Identität des Servers.",
                4: "TLS-Handshake handelt Cipher Suite aus und erstellt per Schlüsselaustausch einen schnellen symmetrischen Session-Key."
            },
            "TLS 1.3": {
                1: "Der **digitale Tresor** für moderne Webseiten und E-Mails.",
                2: "Aktueller Standard für **Verschlüsselung** im Internet – schneller und sicherer als ältere SSL-/TLS-Versionen.",
                3: "Entfernt unsichere Alt-Verfahren und verschlüsselt bereits nach einem einzigen Hin-und-Her (1 RTT).",
                4: "RFC 8446: Erzwingt Perfect Forward Secrecy (ECDHE), reduziert Handshake-Latenz auf 1 RTT (0-RTT Resumption möglich)."
            }
        }
    },
    6: {
        hardware: {
            "Terminalserver": {
                1: "Ein **Fernsteuerungs-PC**: Das Programm läuft im Rechenzentrum, du siehst nur das Bild.",
                2: "Zentraler Server, der Rechenarbeit übernimmt und Bildschirminhalte an einen **Thin Client** überträgt.",
                3: "Komprimiert Grafik und Ton für **Remote Desktop** und leitet Eingaben zurück.",
                4: "Host für Protokolle wie RDP oder ICA inkl. H.264-Encoding, Verschlüsselung und Device-Mapping."
            }
        },
        protocols: {
            "SMTP": {
                1: "**E-Mail Versand**. Sorgt dafür, dass Text und Bilder richtig verpackt werden.",
                2: "Simple Mail Transfer Protocol: Nutzt Kodierungen, um Anhänge versandfähig zu machen.",
                3: "Nutzt **MIME** und **Base64 Encoding**, um Bilder oder PDFs in ASCII-Text umzuwandeln.",
                4: "Layer-6-Aspekt: Zeichensatz-**Konvertierung** (z. B. UTF-8) und `Content-Transfer-Encoding`."
            },
            "FTP": {
                1: "**Datei-Transport** zum Hoch- oder Herunterladen von Dateien.",
                2: "File Transfer Protocol: Überträgt Dateien als Text (ASCII) oder binär (z. B. Bilder/Programme). Für Sicherheit sollte SFTP genutzt werden.",
                3: "Unterscheidet ASCII-Mode (Zeilenumbrüche CRLF/LF) und Binary-Mode (bitgenau).",
                4: "TYPE-Befehl (A/I/E) steuert die plattformunabhängige Darstellung der Datei."
            }
        }
    },
    7: {
        hardware: {
            "Mail-Server-Gateway": {
                1: "Die **Poststelle**: Nimmt E-Mails an und sortiert Spam oder Viren aus.",
                2: "Mail Transfer Agent (**MTA**), der E-Mails prüft und weiterleitet.",
                3: "Application Layer Gateway: Scannt Inhalte auf Schadcode und blockiert verdächtige Nachrichten.",
                4: "Prüft **SPF**, **DKIM** und **DMARC**, um E-Mail-Spoofing zu verhindern."
            },
            "Internet-Browser": {
                1: "Dein **Fenster zum Web** (Chrome, Firefox, Safari, Edge).",
                2: "Die Client-Software, die HTTP/HTTPS spricht und Webseiten darstellt.",
                3: "Fungiert als **User Agent**, rendert HTML/CSS, führt JavaScript aus und prüft Zertifikate.",
                4: "Stellt Web-**APIs** (Fetch, WebSocket) bereit und isoliert Tabs in Sandboxes."
            }
        },
        protocols: {
            "DNS": {
                1: "Das **Telefonbuch des Internets**: Übersetzt Webseiten-Namen (z. B. `mrgoldsmitt.work`) in IP-Adressen.",
                2: "Domain Name System: Ohne DNS müsstest du dir für jede Webseite komplizierte Zahlen merken.",
                3: "Nutzt typischerweise UDP Port 53. Wichtige Einträge sind **A-Record** (IPv4), **AAAA-Record** (IPv6) und **MX-Record** (Mailserver).",
                4: "Hierarchisches System (Root → TLD → Authoritative) mit Caching, TTL und optionaler Verschlüsselung über DoT/DoH."
            },
            "DHCP": {
                1: "Der **automatische Adressen-Verteiler**: Gibt neuen Geräten im WLAN sofort eine gültige IP-Adresse.",
                2: "Dynamic Host Configuration Protocol: Verteilt IP-Adresse, Subnetzmaske, Gateway und DNS-Server automatisch.",
                3: "Funktioniert nach dem **DORA**-Prinzip (Discover, Offer, Request, Acknowledge) mit begrenzter Gültigkeitsdauer (**Lease**).",
                4: "UDP Ports 67/68. Ohne erreichbaren DHCP-Server weist sich Windows/macOS eine APIPA-Adresse (`169.254.x.x`) zu."
            },
            "POP3": {
                1: "**Briefkasten leeren**: Holt Mails ab und löscht sie meist auf dem Server.",
                2: "Älteres Abrufprotokoll ohne Ordner-Synchronisation zwischen mehreren Geräten.",
                3: "Modell **Download-and-Delete** mit einfachen Textbefehlen (USER, PASS, RETR, DELE).",
                4: "Port 110 (Klartext) bzw. 995 (TLS). Keine serverseitige Ordnerverwaltung."
            },
            "IMAP": {
                1: "**Synchronisation**: Die Mails bleiben auf dem Server und sehen auf Handy und PC gleich aus.",
                2: "Standard-Protokoll für den E-Mail-Abruf auf mehreren Geräten gleichzeitig.",
                3: "Verwaltet Zustände (Gelesen, Beantwortet) und Ordner direkt auf dem Server.",
                4: "Port 143 / 993 (TLS). **IDLE-Extension** ermöglicht Push-Benachrichtigungen bei neuen E-Mails."
            }
        }
    }
};

const OSI_LAYERS = {
    7: {
        name: "Anwendungsschicht (Application Layer)",
        icon: "monitor",
        1: {
            aufgabe: "Hier startest du deine Arbeit. Dies ist die einzige Schicht, die du direkt siehst: Das Programm, wie dein **Webbrowser** oder dein E-Mail-Programm.",
            beispiel: "Du schreibst einen Brief am Computer und steckst ihn symbolisch in einen Umschlag.",
            hardware: "PC, Smartphone",
            protokolle: "HTTP/HTTPS, DNS, SMTP"
        },
        2: {
            aufgabe: "Diese Schicht stellt die Schnittstelle zur Anwendung dar. Hier werden Daten eingegeben und für das Netzwerk aufbereitet.",
            beispiel: "Der Browser formatiert deine Anfrage als **HTTP-Request**, damit der Server sie verstehen kann.",
            hardware: "Gateway-Funktionen",
            protokolle: "HTTPS, DNS, DHCP, SMTP, IMAP"
        },
        3: {
            aufgabe: "Stellt spezifische Funktionen für Anwendungen bereit und identifiziert Kommunikationspartner.",
            beispiel: "Der Server prüft, ob der gewünschte Dienst verfügbar ist und authentifiziert den Benutzer.",
            hardware: "Layer-7-Switch, Proxy",
            protokolle: "HTTP/S, FTP, SMTP, IMAP, POP3, DNS, DHCP"
        },
        4: {
            aufgabe: "Sorgt für Dienstbereitstellung für Anwendungen und bildet die Semantik der Kommunikation ab.",
            beispiel: "Programme nutzen **APIs**, um mit dem Netzwerkstack des Betriebssystems zu kommunizieren.",
            hardware: "Application Gateway, Content Switch",
            protokolle: "DNS, DHCP, HTTP/3, SMTP, IMAP, SSH"
        }
    },
    6: {
        name: "Darstellungsschicht (Presentation Layer)",
        icon: "lock",
        1: {
            aufgabe: "Diese Schicht arbeitet als Übersetzer. Sie sorgt dafür, dass beide Computer die gleiche Sprache sprechen.",
            beispiel: "Der Computer prüft: Ist der Brief auf Deutsch oder Englisch? Muss er übersetzt werden?",
            hardware: "–",
            protokolle: "JPG, MP3, UTF-8"
        },
        2: {
            aufgabe: "Umwandlung der Daten in ein unabhängiges Format sowie **Verschlüsselung** und Komprimierung.",
            beispiel: "Daten werden in ein Standardformat wie **ASCII** oder **UTF-8** konvertiert.",
            hardware: "–",
            protokolle: "ASCII, UTF-8, JPEG, H.265, TLS"
        },
        3: {
            aufgabe: "Datenkompression, **Verschlüsselung** zur Sicherheit und einheitliche Datenformatierung.",
            beispiel: "Die **SSL/TLS**-Verschlüsselung wird hier initiiert, um den Inhalt vor fremden Blicken zu schützen.",
            hardware: "Gateway, Terminalserver",
            protokolle: "TLS 1.3, MIME, Base64, UTF-8, MPEG"
        },
        4: {
            aufgabe: "Syntaktische Anpassung der Daten mithilfe abstrakter Syntaxnotationen wie **ASN.1**.",
            beispiel: "Objekte werden serialisiert und Zeichensätze konvertiert, um Systemunterschiede auszugleichen.",
            hardware: "Presentation Gateway",
            protokolle: "ASN.1, XDR, TLS, AV1, MIME"
        }
    },
    5: {
        name: "Sitzungsschicht (Session Layer)",
        icon: "handshake",
        1: {
            aufgabe: "Der 'Anrufmanager': Er startet das Gespräch, kontrolliert es und legt am Ende wieder auf.",
            beispiel: "Jemand hebt das Telefon ab und sagt 'Hallo'. Am Ende sagt man 'Tschüss'.",
            hardware: "–",
            protokolle: "RPC"
        },
        2: {
            aufgabe: "Übernimmt die Steuerung logischer Verbindungen und des Datenaustauschs zwischen zwei Anwendungen.",
            beispiel: "Verhindert, dass Daten verschiedener Browser-Tabs oder Anwendungen vermischt werden.",
            hardware: "–",
            protokolle: "NetBIOS, RPC, SIP"
        },
        3: {
            aufgabe: "Verbindungsauf- und -abbau sowie Synchronisation mittels **Checkpoints**.",
            beispiel: "Wenn ein Download abbricht, kann er dank Checkpoints an der letzten Stelle fortgesetzt werden.",
            hardware: "Proxy-Server, Gateway",
            protokolle: "NetBIOS, RPC, SOCKS, SIP"
        },
        4: {
            aufgabe: "Verwaltung logischer Verbindungen, **Dialogkontrolle** und **Token-Management**.",
            beispiel: "Koordination komplexer Sessions und Authentifizierungstokens in verteilten Systemen.",
            hardware: "Session Border Controller",
            protokolle: "RPC, SIP, H.245, L2TP, SOCKS"
        }
    },
    4: {
        name: "Transportschicht (Transport Layer)",
        icon: "package",
        1: {
            aufgabe: "Der Verpackungsprofi: Zerlegt große Datenmengen in kleine Pakete und nummeriert sie durch.",
            beispiel: "Ein langes Buch wird in einzelne Seiten zerlegt, damit es in kleine Umschläge passt.",
            hardware: "–",
            protokolle: "TCP, UDP"
        },
        2: {
            aufgabe: "Segmentierung des Datenstroms sowie Staukontrolle, um das Netzwerk nicht zu überlasten.",
            beispiel: "**TCP** garantiert, dass alles ankommt, während **UDP** schneller ist, aber ohne Garantie.",
            hardware: "Firewall",
            protokolle: "TCP, UDP, QUIC"
        },
        3: {
            aufgabe: "End-zu-End-Kontrolle, Fehlerkorrektur und **Flusssteuerung** zwischen Sender und Empfänger.",
            beispiel: "**Multiplexing** über Ports ermöglicht gleichzeitiges Surfen und E-Mail-Abrufen.",
            hardware: "Layer-4-Switch, Load Balancer, Firewall",
            protokolle: "TCP, UDP, QUIC, SCTP"
        },
        4: {
            aufgabe: "Zuverlässige oder verbindungslose Übertragung mit Techniken wie dem **Sliding Window**.",
            beispiel: "Der **Three-Way-Handshake** baut TCP-Verbindungen auf, Sequenznummern ordnen Segmente.",
            hardware: "Firewall (Stateful), Load Balancer",
            protokolle: "TCP, UDP, QUIC, SCTP"
        }
    },
    3: {
        name: "Vermittlungsschicht (Network Layer)",
        icon: "globe",
        1: {
            aufgabe: "Postbote und Routenplaner: Findet den besten Weg für die Daten zum Zielcomputer.",
            beispiel: "Die Zieladresse wird auf den Umschlag geschrieben (das ist die **IP-Adresse**).",
            hardware: "Router",
            protokolle: "IP"
        },
        2: {
            aufgabe: "Logische **Adressierung** mittels IP-Adressen und **Routing** durch das Netzwerk.",
            beispiel: "Der Router entscheidet, welchen Weg ein Paket durch das Internet nimmt.",
            hardware: "Router, Layer-3-Switch",
            protokolle: "IPv4, IPv6, ICMP"
        },
        3: {
            aufgabe: "Pfadwahl und logische Kopplung verschiedener Subnetze.",
            beispiel: "Zu große Pakete werden bei Bedarf fragmentiert (zerteilt).",
            hardware: "Router, Layer-3-Switch",
            protokolle: "IPv4/IPv6, ICMP, OSPF, BGP"
        },
        4: {
            aufgabe: "Definiert logische **Topologie** und nutzt Routing-Algorithmen (Dijkstra, Bellman-Ford).",
            beispiel: "Auch **QoS** (Quality of Service) priorisiert zeitkritische Datenströme.",
            hardware: "Router",
            protokolle: "OSPF, BGP, IPsec, IPv4/IPv6, ICMPv6"
        }
    },
    2: {
        name: "Sicherungsschicht (Data Link Layer)",
        icon: "git-branch",
        1: {
            aufgabe: "Verkehrspolizei im lokalen Netz: Passt auf, dass Daten nicht zusammenstoßen.",
            beispiel: "Sorgt dafür, dass der Brief im Briefkasten des direkten Nachbarn landet.",
            hardware: "Switch",
            protokolle: "MAC-Adresse, Ethernet"
        },
        2: {
            aufgabe: "Physische Adressierung über **MAC-Adresse** und Medienzugriffskontrolle.",
            beispiel: "Der Switch lernt, an welchem Anschluss welcher PC hängt und sendet gezielt dorthin.",
            hardware: "Switch, Bridge, Access Point",
            protokolle: "Ethernet, WLAN (802.11), ARP"
        },
        3: {
            aufgabe: "Fehlererkennung mittels **CRC** und **Flow Control** im lokalen Netzwerk.",
            beispiel: "Daten werden in **Frames** verpackt. Unterteilung in LLC- und MAC-Sublayer.",
            hardware: "Switch, Bridge, NIC",
            protokolle: "Ethernet, Wi-Fi, ARP, PPP"
        },
        4: {
            aufgabe: "Medienzugriffssteuerung (**CSMA/CD** / **CSMA/CA**), Framing und Loop-Schutz.",
            beispiel: "Nutzung von **VLAN Tagging** (802.1Q) und **STP** gegen Broadcast-Stürme.",
            hardware: "Layer-2-Switch, WAP",
            protokolle: "IEEE 802.3, 802.11, 802.1Q, STP, ARP"
        }
    },
    1: {
        name: "Bitübertragungsschicht (Physical Layer)",
        icon: "cable",
        1: {
            aufgabe: "Die Hardware: Kabel, Stecker oder Funk. Hier fließen nur Nullen und Einsen.",
            beispiel: "Der LKW, der die Briefe transportiert, oder die Straße selbst.",
            hardware: "Kabel, Stecker, Hub",
            protokolle: "Strom, Licht, Funkwellen"
        },
        2: {
            aufgabe: "Übertragung der unstrukturierten Bitfolge über ein physisches **Medium**.",
            beispiel: "Daten rasen durch Kupferkabel (LAN), Glasfaser oder per WLAN durch die Luft.",
            hardware: "Hub, Repeater, Modem",
            protokolle: "Ethernet PHY, WLAN, Glasfaser, Bluetooth"
        },
        3: {
            aufgabe: "Definiert physikalische Eigenschaften: **Spannungspegel**, Frequenzen und Pin-Belegung.",
            beispiel: "Unterschiede zwischen Cat.6-, Cat.7-Kupferkabeln und Lichtwellenleitern.",
            hardware: "Transceiver, Repeater",
            protokolle: "1000BASE-T, 10GBASE-SR, Wi-Fi PHY"
        },
        4: {
            aufgabe: "**Modulation**, Leitungscodes (z. B. Manchester, PAM-5) und Duplex-Modi.",
            beispiel: "Unterscheidung zwischen Vollduplex- und Halbduplex-Übertragung.",
            hardware: "NIC, Multiplexer",
            protokolle: "IEEE 802.3 PHY, 802.11 PHY, 5G NR, USB"
        }
    }
};

const GLOSSARY = {
    "Mehrfachsteckdose": "Verteilt Strom an alle Geräte gleichzeitig – genau so verteilt ein Hub Daten an alle Ports.",
    "Broadcasting": "Rundruf an alle Teilnehmer im Netzwerk ('Einer spricht, alle hören').",
    "Kollisionsdomäne": "Netzwerkbereich, in dem Datenpakete zusammenstoßen können, wenn zwei Geräte gleichzeitig senden.",
    "Half-Duplex-Betrieb": "Kommunikation nur in eine Richtung zur Zeit (wie beim Walkie-Talkie).",
    "Latenz": "Verzögerungszeit, die ein Datenpaket vom Sender zum Empfänger benötigt.",
    "Verstärker": "Gerät, das ein schwaches Signal wieder stark macht.",
    "Dämpfung": "Abschwächung des Signals durch Kabellänge oder Hindernisse.",
    "Signalaufbereitung": "Elektronisches Säubern (Re-Timing) und Neutakten eines Signals.",
    "Bit-Regeneration": "Komplett neue digitale Erzeugung sauberer 0- und 1-Pegel.",
    "Medium": "Physikalisches Mittel zur Übertragung (Kupferkabel, Glasfaser, Funk).",
    "Modulation": "Aufprägen digitaler Daten auf eine Trägerwelle.",
    "Sprache des Kabels": "Festlegung, wie Nullen und Einsen elektrisch oder optisch dargestellt werden.",
    "LAN": "Local Area Network – lokales Netzwerk (z. B. Zuhause oder Schule).",
    "Twisted-Pair": "Kupferkabel mit verdrillten Adernpaaren; die Verdrillung schützt vor Störungen.",
    "Spannungspegel": "Festlegung, welche Spannung einer '0' oder '1' entspricht.",
    "Glasfaser": "Übertragung durch Lichtimpulse – extrem schnell und immun gegen EM-Störungen.",
    "OFDM": "Orthogonal Frequency-Division Multiplexing: verteilt Daten auf viele Unterträger.",
    "intelligenter Verteiler": "Switch: leitet Frames gezielt nur an den Port des Empfängers weiter.",
    "MAC-Adressen": "Media Access Control: weltweit eindeutige Hardware-Adresse jeder Netzwerkkarte.",
    "MAC-Adresse": "Media Access Control: weltweit eindeutige Hardware-Adresse jeder Netzwerkkarte.",
    "Source Address Table (SAT)": "Tabelle im Switch, die MAC-Adressen den jeweiligen Ports zuordnet.",
    "ASICs": "Application-Specific Integrated Circuits: Spezialchips für Switching in Hardware-Geschwindigkeit.",
    "CAM-Tables": "Content Addressable Memory: extrem schneller Speicher für MAC-Lookups.",
    "VLANs (802.1Q)": "Virtual LANs: logische Trennung eines Switches in mehrere getrennte Netze.",
    "VLAN Tagging": "Markierung von Ethernet-Frames zur Zuordnung zu einem VLAN.",
    "STP": "Spanning Tree Protocol: verhindert Netzwerkschleifen (Loops).",
    "STP (Spanning Tree Protocol)": "Verhindert Endlosschleifen (Loops) bei redundanter Verkabelung.",
    "Antenne": "Sende- und Empfangseinheit für WLAN-Funkwellen.",
    "BSS": "Basic Service Set: ein Access Point und seine verbundenen WLAN-Clients.",
    "Bridge": "Verbindet zwei Netzwerksegmente (z. B. WLAN und Ethernet).",
    "CSMA/CA": "Collision Avoidance: Medienzugriffsverfahren im WLAN ('Erst hören, dann senden').",
    "CSMA/CD": "Collision Detection: altes Verfahren im kabelgebundenen Halbduplex-LAN.",
    "WPA3 Enterprise": "Moderner WLAN-Sicherheitsstandard mit individuellen Benutzer-Logins.",
    "CRC": "Cyclic Redundancy Check: Prüfsumme zur Erkennung von Übertragungsfehlern.",
    "Frames": "Datenstruktur auf Schicht 2 mit Quell-/Ziel-MAC und Prüfsumme (FCS).",
    "LLC": "Logical Link Control: obere Teilschicht von Layer 2.",
    "MAC": "Media Access Control: untere Teilschicht von Layer 2.",
    "EtherType": "Feld im Ethernet-Frame, das den Inhalt kennzeichnet (z. B. IPv4).",
    "FCS": "Frame Check Sequence: CRC-Prüfsumme am Ende des Frames.",
    "Beacons": "Regelmäßige Funksignale eines Access Points ('Hier bin ich!').",
    "Probes": "Suchanfragen von Geräten nach bekannten WLANs.",
    "RTS/CTS": "Request to Send / Clear to Send: schützt vor Kollisionen im WLAN.",
    "ARP-Cache": "Zwischenspeicher für IP-zu-MAC-Zuordnungen.",
    "Wegweiser": "Router: entscheidet anhand der Ziel-IP über den besten Weg.",
    "Routing-Tabelle": "Übersicht des Routers, welches Zielnetz über welchen Hop erreichbar ist.",
    "Control Plane": "Berechnung der Wege (z. B. OSPF, BGP).",
    "Data Plane": "Schnelle Weiterleitung der Pakete anhand der Routing-Tabelle.",
    "NAT": "Network Address Translation: übersetzt private in öffentliche IP-Adressen.",
    "Topologie": "Logischer oder physischer Aufbau eines Netzwerks.",
    "QoS": "Quality of Service: Priorisierung wichtiger Daten (z. B. Sprache/Video).",
    "Hausnummern": "Analogie für IP-Adressen.",
    "IP-Adresse": "Logische Adresse im Netzwerk (z. B. 192.168.1.1).",
    "Adressierung": "Zuweisung eindeutiger Quell- und Ziel-Adressen.",
    "Routing": "Wegfindung zwischen verschiedenen Netzwerken.",
    "Best Effort": "Transport ohne Empfangsgarantie auf Layer 3.",
    "IPv4 Header": "Kopfbereich eines IPv4-Pakets (mind. 20 Bytes).",
    "Türsteher": "Load Balancer: verteilt Anfragen gleichmäßig auf mehrere Server.",
    "Ausfallsicherheit": "Weiterbetrieb auch bei Ausfall einzelner Komponenten.",
    "Reverse Proxy": "Nimmt externe Anfragen an und verteilt sie an interne Server.",
    "Skalierbarkeit": "Fähigkeit, durch mehr Ressourcen höhere Last zu bewältigen.",
    "Health-Checks": "Regelmäßige Erreichbarkeitsprüfungen von Servern.",
    "Round Robin": "Verteilungsverfahren reihum (1, 2, 3, 1, ...).",
    "Firewall (Stateful)": "Prüft aktive Verbindungen und blockiert unerwünschte Pakete.",
    "Der Zuverlässige": "TCP: garantiert vollständige, geordnete Zustellung.",
    "Einschreiben mit Rückschein": "Analogie für TCP mit Empfangsbestätigung.",
    "Sequencing": "Nummerierung der Segmente zur korrekten Zusammensetzung.",
    "3-Way-Handshake": "SYN → SYN-ACK → ACK zum Aufbau einer TCP-Verbindung.",
    "Three-Way-Handshake": "SYN → SYN-ACK → ACK zum Aufbau einer TCP-Verbindung.",
    "Congestion Control": "Stauvermeidung durch Anpassung der Senderate.",
    "Flusssteuerung": "Verhindert die Überlastung eines langsamen Empfängers.",
    "Der Schnelle": "UDP: minimaler Overhead ohne Empfangsbestätigung.",
    "Postkarte": "Analogie für UDP ('abschicken ohne Rückschein').",
    "Fire-and-Forget": "Senden ohne Warten auf Bestätigung.",
    "Echtzeit-Anwendungen": "VoIP, Live-Streaming oder Gaming mit strengen Latenzvorgaben.",
    "Sliding Window": "Sendet mehrere Pakete ohne auf jede einzelne Bestätigung zu warten.",
    "Multiplexing": "Parallele Nutzung einer Verbindung durch mehrere Dienste/Ports.",
    "TCP": "Transmission Control Protocol (verbindungsorientiert, zuverlässig).",
    "UDP": "User Datagram Protocol (verbindungslos, sehr schnell).",
    "TLS 1.3": "Aktueller Verschlüsselungsstandard für HTTPS und andere Dienste.",
    "Mittelsmann": "Proxy-Server zwischen Client und Zielserver.",
    "Webbrowser": "Programm zum Aufrufen und Darstellen von Webseiten.",
    "HTTP-Request": "Anfrage eines Browsers an einen Webserver.",
    "Checkpoints": "Sicherungspunkte zur Wiederaufnahme unterbrochener Übertragungen.",
    "Dialogkontrolle": "Steuerung, wer wann senden darf.",
    "Token-Management": "Steuerung kritischer Zugriffe über ein Token.",
    "Tunnel": "Gekapselte, meist verschlüsselte Verbindung durch ein fremdes Netz.",
    "Filter/Gateway": "Kontrollpunkt, der Inhalte prüft und filtert.",
    "stateless": "Zustandslos: jede Anfrage wird unabhängig behandelt.",
    "Cookies": "Kleine Browser-Daten zur Wiedererkennung einer Sitzung.",
    "Schloss-Symbol": "Kennzeichen für eine verschlüsselte HTTPS-Verbindung.",
    "Verschlüsselt": "Daten sind für Unbefugte unlesbar kodiert.",
    "Verschlüsselung": "Schutz von Daten durch kryptografische Verfahren.",
    "APIs": "Application Programming Interfaces: Schnittstellen zwischen Programmen.",
    "TLS": "Transport Layer Security: Standard zur Transportverschlüsselung.",
    "SSL/TLS": "Verschlüsselungsprotokolle für sichere Datenübertragung.",
    "ASCII": "Klassischer 7-Bit-Zeichensatz für Text.",
    "UTF-8": "Moderner Unicode-Zeichensatz für fast alle Schriften der Welt.",
    "ASN.1": "Abstract Syntax Notation One: plattformunabhängige Datenbeschreibung.",
    "Fernsteuerungs-PC": "Terminalserver für zentrale Anwendungsausführung.",
    "Thin Client": "Endgerät mit geringer eigener Rechenleistung.",
    "Remote Desktop": "Zugriff auf die grafische Oberfläche eines entfernten Computers.",
    "MIME": "Erweiterung, um Anhänge (Bilder, PDFs) in E-Mails zu übertragen.",
    "Base64 Encoding": "Kodierung binärer Daten als ASCII-Text.",
    "Konvertierung": "Umwandlung zwischen verschiedenen Datenformaten.",
    "Poststelle": "Mail-Server-Gateway zur Weiterleitung und Filterung von E-Mails.",
    "MTA": "Mail Transfer Agent: Server-Software für den Mailversand.",
    "SPF": "Sender Policy Framework: prüft berechtigte Absende-Server.",
    "DKIM": "DomainKeys Identified Mail: digitale Signatur für E-Mails.",
    "DMARC": "Legt den Umgang mit fehlgeschlagenen SPF-/DKIM-Prüfungen fest.",
    "Fenster zum Web": "Analogie für den Browser.",
    "User Agent": "Kennung des Browsers gegenüber dem Webserver.",
    "Download-and-Delete": "Typisches POP3-Verhalten: abholen und vom Server löschen.",
    "IDLE-Extension": "IMAP-Erweiterung für sofortige Push-Benachrichtigungen.",
    "A-Record": "DNS-Eintrag, der einen Domainnamen einer IPv4-Adresse zuordnet.",
    "AAAA-Record": "DNS-Eintrag, der einen Domainnamen einer IPv6-Adresse zuordnet.",
    "MX-Record": "DNS-Eintrag, der den zuständigen Mailserver einer Domain nennt.",
    "DORA": "Discover, Offer, Request, Acknowledge – die 4 Schritte bei DHCP.",
    "Lease": "Zeitraum, für den eine per DHCP vergebene IP-Adresse gültig ist."
};

function escapeHtmlAttr(str) {
    return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function formatText(text) {
    if (!text) return "";
    return text.replace(/\*\*(.*?)\*\*/g, (match, term) => {
        const explanation = GLOSSARY[term] || "Fachbegriff im OSI-Kontext.";
        return `<span class="glossary-term" tabindex="0" data-tooltip="${escapeHtmlAttr(explanation)}">${term}</span>`;
    });
}

// Touch support for glossary terms
document.addEventListener('click', (e) => {
    const term = e.target.closest('.glossary-term');
    document.querySelectorAll('.glossary-term.tooltip-open').forEach(el => {
        if (el !== term) el.classList.remove('tooltip-open');
    });
    if (term) {
        term.classList.toggle('tooltip-open');
        e.stopPropagation();
    }
});

function getAiPrompt(level, layerId, type, key) {
    const roles = {
        1: "Erkläre es einem Schüler der 8. Klasse einfach und mit einer Alltags-Analogie.",
        2: "Erkläre es einem Schüler der 10. Klasse. Nutze Fachbegriffe, aber erkläre sie.",
        3: "Erkläre es einem Auszubildenden (Fachinformatiker). Gehe auf praxisnahe Details ein.",
        4: "Erkläre es auf Universitäts-Niveau (Informatik). Gehe auf Header-Strukturen, RFCs und Sicherheitsimplikationen ein."
    };
    const role = roles[level];
    return `Erkläre mir ${type === 'hardware' ? 'das Gerät' : 'das Protokoll'} "${key}" im Kontext des OSI-Modells (Schicht ${layerId}). ${role} Gib konkrete Beispiele.`;
}

function copyPrompt(btn) {
    const box = btn.closest('.ai-prompt-box');
    const textEl = box ? box.querySelector('.prompt-text') : null;
    if (!textEl) return;
    const text = textEl.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            btn.innerHTML = `${getIcon('check', 14)}<span>Kopiert</span>`;
            setTimeout(() => {
                btn.innerHTML = `${getIcon('copy', 14)}<span>Kopieren</span>`;
            }, 1800);
        }).catch(() => {});
    }
}

function showDetail(layerId, type, key) {
    document.querySelectorAll('.detail-container').forEach(el => {
        el.innerHTML = '';
        el.classList.add('hidden');
    });

    const layerDetails = DETAILS_DATA[layerId];
    if (!layerDetails || !layerDetails[type] || !layerDetails[type][key]) return;

    const rawText = layerDetails[type][key][currentLevel] || "Keine Information für dieses Niveau verfügbar.";
    const formattedText = formatText(rawText);
    const container = document.getElementById(`detail-container-${layerId}`);
    const prompt = getAiPrompt(currentLevel, layerId, type, key);
    const iconName = type === 'hardware' ? 'hard-drive' : 'file-code';

    container.innerHTML = `
        <div class="detail-box ${type}">
            <div class="detail-header">
                <strong>${getIcon(iconName, 18)}<span>${key}</span></strong>
                <button type="button" class="close-btn" onclick="closeDetails()" aria-label="Details schließen">${getIcon('x', 18)}</button>
            </div>
            <p>${formattedText}</p>

            <div class="ai-prompt-box">
                <div class="ai-prompt-header">
                    <div class="ai-label">${getIcon('bot', 15)}<span>KI-Prompt (z. B. ChatGPT, Claude, Gemini)</span></div>
                    <button type="button" class="btn-copy-prompt" onclick="copyPrompt(this)">${getIcon('copy', 14)}<span>Kopieren</span></button>
                </div>
                <div class="prompt-text">${prompt}</div>
            </div>
        </div>
    `;

    container.classList.remove('hidden');
}

function closeDetails() {
    document.querySelectorAll('.detail-container').forEach(el => {
        el.innerHTML = '';
        el.classList.add('hidden');
    });
}

function toggleLayer(layerId) {
    const card = document.getElementById(`layer-card-${layerId}`);
    if (card) {
        card.classList.toggle('collapsed');
    }
}

// --- Logic: Learn Mode ---
function renderContent() {
    const expandedLayers = new Set();
    document.querySelectorAll('.layer-card').forEach(card => {
        if (!card.classList.contains('collapsed')) {
            const idNum = parseInt(card.id.replace('layer-card-', ''), 10);
            if (!isNaN(idNum)) expandedLayers.add(idNum);
        }
    });

    scenarioContainer.innerHTML = `
        <h3>${getIcon('pin', 18)}<span>Übergreifendes Szenario</span></h3>
        <p>${formatText(SCENARIO_INTRO[currentLevel])}</p>
    `;

    layersContainer.innerHTML = '';
    for (let i = 7; i >= 1; i--) {
        const layer = OSI_LAYERS[i];
        const content = layer[currentLevel];
        const details = DETAILS_DATA[i];

        let hardwareHtml = content.hardware;
        if (details && details.hardware) {
            hardwareHtml = Object.keys(details.hardware).map(hw => {
                const safeKey = hw.replace(/'/g, "\\'");
                return `<span class="interactive-item hardware" onclick="showDetail(${i}, 'hardware', '${safeKey}')">${hw}</span>`;
            }).join(' ');
        }

        let protoHtml = content.protokolle;
        if (details && details.protocols) {
            protoHtml = Object.keys(details.protocols).map(proto => {
                const safeKey = proto.replace(/'/g, "\\'");
                return `<span class="interactive-item protocol" onclick="showDetail(${i}, 'protocols', '${safeKey}')">${proto}</span>`;
            }).join(' ');
        }

        const card = document.createElement('div');
        card.className = expandedLayers.has(i) ? 'layer-card' : 'layer-card collapsed';
        card.id = `layer-card-${i}`;
        card.innerHTML = `
            <div class="layer-header" onclick="toggleLayer(${i})">
                <div class="layer-header-left">
                    <span class="layer-header-icon">${getIcon(layer.icon, 20)}</span>
                    <div>
                        <span class="layer-num">Schicht ${i}</span>
                        <span>– ${layer.name}</span>
                    </div>
                </div>
                <div class="layer-header-right">
                    <span class="pdu-badge">PDU: ${LAYER_PDUS[i]}</span>
                    ${getIcon('chevron-down', 18, 'layer-chevron')}
                </div>
            </div>
            <div class="layer-content">
                <div class="layer-info">
                    <h3>Aufgabe</h3>
                    <p>${formatText(content.aufgabe)}</p>

                    <h3>Hardware (klickbar)</h3>
                    <p>${hardwareHtml}</p>

                    <h3>Protokolle (klickbar)</h3>
                    <div>${protoHtml}</div>
                </div>
                <div class="example-column">
                    <div class="example-box">
                        <strong>${getIcon('lightbulb', 16)}<span>Beispiel:</span></strong><br>
                        ${formatText(content.beispiel)}
                    </div>
                </div>
            </div>
            <div id="detail-container-${i}" class="detail-container hidden"></div>
        `;
        layersContainer.appendChild(card);
    }
}

// --- Logic: Quiz Mode ---
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function getRandom(arr, n) {
    return shuffleArray([...arr]).slice(0, n);
}

function getMotivation(isCorrect) {
    const good = [
        "Super gemacht!", "Stark – weiter so.", "Exzellent!", "Genau richtig!", "Netzwerk-Profi!"
    ];
    const bad = [
        "Knapp daneben.", "Nicht ganz – beim nächsten Mal klappt es!", "Aus Fehlern lernt man.", "Das war knifflig."
    ];
    const pool = isCorrect ? good : bad;
    return pool[Math.floor(Math.random() * pool.length)];
}

function getBestScores() {
    try {
        return JSON.parse(localStorage.getItem('osi_quiz_best') || '{}');
    } catch {
        return {};
    }
}

function saveBestScore(level, newScore, total) {
    const bests = getBestScores();
    const prev = bests[level];
    if (!prev || newScore > prev.score) {
        bests[level] = { score: newScore, total };
        localStorage.setItem('osi_quiz_best', JSON.stringify(bests));
    }
    updateBestScoreDisplay();
}

function updateBestScoreDisplay() {
    const el = document.getElementById('best-score-display');
    if (!el) return;
    const bests = getBestScores();
    const entry = bests[currentLevel];
    el.textContent = entry ? `${entry.score} / ${entry.total}` : '–';
}

function updateQuizProgress() {
    const fill = document.getElementById('quiz-progress-fill');
    if (!fill) return;
    const total = currentQuizQuestions.length || 1;
    fill.style.width = `${Math.round((currentQuestionIndex / total) * 100)}%`;
}

function startQuiz() {
    const relevantQuestions = QUESTIONS_DATA.filter(q => q.level === currentLevel);
    const easy = relevantQuestions.filter(q => q.difficulty === 'easy');
    const medium = relevantQuestions.filter(q => q.difficulty === 'medium');
    const hard = relevantQuestions.filter(q => q.difficulty === 'hard');

    let selectedQ = [];
    selectedQ = selectedQ.concat(getRandom(easy, 3));
    selectedQ = selectedQ.concat(getRandom(medium, 3));
    selectedQ = selectedQ.concat(getRandom(hard, 4));

    if (selectedQ.length < 10) {
        const usedIds = new Set(selectedQ.map(q => q.id));
        const remaining = relevantQuestions.filter(q => !usedIds.has(q.id));
        selectedQ = selectedQ.concat(getRandom(remaining, 10 - selectedQ.length));
    }

    currentQuizQuestions = selectedQ;
    userAnswers = [];
    currentQuestionIndex = 0;
    score = 0;

    document.getElementById('score-display').textContent = '0';
    document.getElementById('quiz-end-screen').classList.add('hidden');
    document.getElementById('quiz-container').classList.remove('hidden');
    updateBestScoreDisplay();
    updateQuizProgress();

    if (currentQuizQuestions.length === 0) {
        quizContainer.innerHTML = "<p>Keine Fragen für dieses Level vorhanden.</p>";
        return;
    }

    renderQuestion();
}

function renderQuestion() {
    const q = currentQuizQuestions[currentQuestionIndex];
    quizContainer.innerHTML = '';

    const card = document.createElement('div');
    card.className = 'question-card';

    const shuffledOptions = shuffleArray([...q.options]);
    const diffLabel = { easy: 'Leicht', medium: 'Mittel', hard: 'Schwer' }[q.difficulty] || '';

    const optionsHtml = shuffledOptions.map((opt, idx) =>
        `<button type="button" class="option-btn" data-index="${idx}"></button>`
    ).join('');

    card.innerHTML = `
        <div class="quiz-progress">
            <span>Frage ${currentQuestionIndex + 1} von ${currentQuizQuestions.length}</span>
            <span class="badge badge-${q.difficulty}">${diffLabel}</span>
        </div>
        <div class="question-text">${q.question}</div>
        <div class="option-group" id="options-area">${optionsHtml}</div>
        <div id="feedback-area" class="feedback-area hidden"></div>
        <button type="button" id="next-btn" class="btn-primary hidden" onclick="nextQuestion()">
            <span>${currentQuestionIndex + 1 === currentQuizQuestions.length ? 'Ergebnis anzeigen' : 'Nächste Frage'}</span>
            ${getIcon('chevron-right', 18)}
        </button>
    `;

    quizContainer.appendChild(card);

    card.querySelectorAll('.option-btn').forEach((btn, idx) => {
        btn.textContent = shuffledOptions[idx];
        btn.addEventListener('click', () => checkAnswer(btn, shuffledOptions[idx]));
    });

    updateQuizProgress();
}

function checkAnswer(btnElement, selectedOption) {
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn.classList.contains('active-check')) return;

    const allBtns = document.getElementById('options-area').querySelectorAll('.option-btn');
    allBtns.forEach(b => { b.disabled = true; });

    const q = currentQuizQuestions[currentQuestionIndex];
    const feedback = document.getElementById('feedback-area');

    feedback.classList.remove('hidden');
    nextBtn.classList.remove('hidden');
    nextBtn.classList.add('active-check');

    const isCorrect = selectedOption === q.solution;
    userAnswers.push({ question: q, given: selectedOption, correct: isCorrect });

    const explanationHtml = q.explanation ? `<div style="margin-top: 0.45rem; font-size: 0.9rem;">${q.explanation}</div>` : '';

    if (isCorrect) {
        btnElement.classList.add('correct');
        score++;
        document.getElementById('score-display').textContent = String(score);
        feedback.className = "feedback-area feedback-correct";
        feedback.innerHTML = `<strong>${getIcon('check-circle', 16)} ${getMotivation(true)}</strong>${explanationHtml}`;
    } else {
        btnElement.classList.add('wrong');
        allBtns.forEach(b => {
            if (b.textContent === q.solution) b.classList.add('correct');
        });
        feedback.className = "feedback-area feedback-wrong";
        feedback.innerHTML = `<strong>${getIcon('x-circle', 16)} ${getMotivation(false)}</strong><div style="margin-top: 0.25rem;">Richtige Antwort: <strong>${q.solution}</strong></div>${explanationHtml}`;
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuizQuestions.length) {
        renderQuestion();
    } else {
        showEndScreen();
    }
}

function showEndScreen() {
    slider.disabled = false;
    document.getElementById('slider-container').style.opacity = '1';

    const fill = document.getElementById('quiz-progress-fill');
    if (fill) fill.style.width = '100%';

    saveBestScore(currentLevel, score, currentQuizQuestions.length);

    document.getElementById('quiz-container').classList.add('hidden');
    const endScreen = document.getElementById('quiz-end-screen');
    endScreen.classList.remove('hidden');

    document.getElementById('final-score').textContent = `${score} / ${currentQuizQuestions.length}`;

    let summaryHtml = '<div class="summary-list">';
    userAnswers.forEach((item, idx) => {
        const q = item.question;
        const statusClass = item.correct ? 'summary-correct' : 'summary-wrong';
        const iconHtml = item.correct
            ? `<span class="text-green">${getIcon('check-circle', 18)}</span>`
            : `<span class="text-red">${getIcon('x-circle', 18)}</span>`;

        summaryHtml += `
            <div class="summary-item ${statusClass}">
                <div class="summary-header">
                    <strong>${idx + 1}. ${q.question}</strong>
                    ${iconHtml}
                </div>
                <div class="summary-details">
                    <div>Deine Antwort: <span class="${item.correct ? 'text-green' : 'text-red'}">${item.given}</span></div>
                    ${!item.correct ? `<div>Richtig: <span class="text-green">${q.solution}</span></div>` : ''}
                    <div class="summary-explanation">${getIcon('lightbulb', 15)}<span><em>${q.explanation || 'Keine Erklärung verfügbar.'}</em></span></div>
                </div>
            </div>
        `;
    });
    summaryHtml += '</div>';

    document.getElementById('quiz-summary-container').innerHTML = summaryHtml;
}

function restartQuiz() {
    startQuiz();
}

// --- Init ---
function init() {
    const savedLevel = parseInt(localStorage.getItem('osi_level'), 10);
    currentLevel = (savedLevel >= 1 && savedLevel <= 4) ? savedLevel : 1;

    slider.disabled = false;
    document.getElementById('slider-container').style.opacity = '1';
    slider.value = String(currentLevel);
    levelIndicator.textContent = LEVELS[currentLevel];
    previousLevel = currentLevel;

    initDialogFallbacks();
    updateBestScoreDisplay();
    renderContent();
}

window.addEventListener('load', init);
