// ============================================================================
// Stationenlernen v2.0.0 – 6 Stationen, Tap- & Drag-Support, LocalStorage
// ============================================================================

const STATIONS_DATA = [
    {
        id: 1,
        title: "Station 1: Anwendung & Protokolle",
        icon: "mail",
        description: "Hier geht es um die obersten Schichten, E-Mails und wie verschiedene Systeme miteinander sprechen.",
        tasks: [
            {
                id: "s1_p1",
                type: "mandatory",
                question: "Du richtest dein E-Mail-Programm auf dem Handy ein. Du möchtest, dass deine Mails auf dem Server bleiben, damit du sie auch am PC sehen kannst. Welches Protokoll wählst du?",
                options: [
                    { text: "POP3 (Post Office Protocol)", isCorrect: false },
                    { text: "IMAP (Internet Message Access Protocol)", isCorrect: true },
                    { text: "SMTP (Simple Mail Transfer Protocol)", isCorrect: false }
                ],
                explanation: "Richtig: IMAP synchronisiert die Mails über mehrere Geräte. POP3 lädt sie herunter und löscht sie oft vom Server. SMTP ist nur zum Senden da.",
                hint: "Wenn du eine Mail am Handy liest, soll sie auf dem Laptop nicht verschwinden. Welches Protokoll synchronisiert?"
            },
            {
                id: "s1_p2",
                type: "mandatory",
                question: "Ein Gateway verbindet zwei Netzwerke, die völlig unterschiedliche Protokolle nutzen. Auf welcher OSI-Schicht arbeitet es, wenn es Dateninhalte übersetzen muss?",
                options: [
                    { text: "Schicht 1 (Bitübertragung)", isCorrect: false },
                    { text: "Schicht 3 (Vermittlung)", isCorrect: false },
                    { text: "Schicht 7 (Anwendung)", isCorrect: true }
                ],
                explanation: "Richtig: Ein Application Layer Gateway muss den Inhalt verstehen und übersetzen – das passiert ganz oben auf Schicht 7.",
                hint: "Wenn das Gateway den Inhalt verstehen muss, arbeitet es auf der Schicht der Anwendungen."
            },
            {
                id: "s1_z1",
                type: "bonus",
                question: "Fehlersuche: Ein Nutzer kann E-Mails empfangen, aber nicht senden. Webseiten laden normal. Welches Protokoll ist wahrscheinlich falsch konfiguriert?",
                options: [
                    { text: "Der POP3/IMAP-Server ist falsch eingestellt.", isCorrect: false },
                    { text: "Der SMTP-Server oder Port ist blockiert/falsch.", isCorrect: true },
                    { text: "Die IP-Adresse des Rechners ist falsch.", isCorrect: false }
                ],
                explanation: "Korrekt! Da Empfang (POP3/IMAP) und Web (HTTP/HTTPS) funktionieren, liegt der Fehler beim Sende-Protokoll SMTP.",
                hint: "Nur das SENDEN von E-Mails funktioniert nicht. Welches Protokoll ist dafür zuständig?"
            },
            {
                id: "s1_c1",
                type: "cloze",
                question: "Vervollständige den Text über E-Mail-Dienste.",
                text: "Wenn ich eine E-Mail schreibe, nutzt mein Programm das Protokoll {1} zum Versenden. Wenn der Empfänger die Mail lesen will, nutzt er entweder POP3 oder {2}.",
                dropdowns: {
                    1: { options: ["FTP", "SMTP", "HTTP", "SNMP", "DHCP"], correct: "SMTP" },
                    2: { options: ["IMAP", "TCP", "UDP", "ARP", "DNS"], correct: "IMAP" }
                },
                explanation: "SMTP (Simple Mail Transfer Protocol) versendet Mails. IMAP (Internet Message Access Protocol) ruft sie synchronisiert ab.",
                hint: "Versenden = Simple Mail Transfer Protocol. Abrufen = Internet Message Access Protocol."
            }
        ]
    },
    {
        id: 2,
        title: "Station 2: Transport & Routing",
        icon: "route",
        description: "Wie kommen Daten sicher an und finden ihren Weg durch das Netz?",
        tasks: [
            {
                id: "s2_p1",
                type: "mandatory",
                question: "Du schaust einen Live-Stream im Internet. Es ruckelt kurz, einzelne Pixel fehlen, aber das Bild läuft weiter. Welches Protokoll wird hier verwendet?",
                options: [
                    { text: "TCP (Transmission Control Protocol)", isCorrect: false },
                    { text: "UDP (User Datagram Protocol)", isCorrect: true },
                    { text: "ICMP (Internet Control Message Protocol)", isCorrect: false }
                ],
                explanation: "Genau. UDP ist schnell und wartet nicht auf verlorene Pakete. Bei TCP würde der Stream pausieren.",
                hint: "Bei Echtzeit-Streams ist Geschwindigkeit wichtiger als jedes einzelne fehlende Paket."
            },
            {
                id: "s2_p2",
                type: "mandatory",
                question: "Ein Router verbindet dein Heimnetz mit dem Internet. Welche Adresse nutzt er hauptsächlich, um den Weg zum Zielserver zu finden?",
                options: [
                    { text: "MAC-Adresse", isCorrect: false },
                    { text: "IP-Adresse", isCorrect: true },
                    { text: "Port-Nummer", isCorrect: false }
                ],
                explanation: "Richtig. IP-Adressen dienen der logischen, weltweiten Adressierung und dem Routing.",
                hint: "MAC-Adressen gelten nur lokal. Welche Adresse funktioniert wie eine weltweite Anschrift?"
            },
            {
                id: "s2_z1",
                type: "matching",
                question: "Ordne die Begriffe der richtigen Schicht zu! (Ziehen oder anklicken & Ziel wählen)",
                items: [
                    { id: "i1", text: "IP-Adresse", group: "Schicht 3" },
                    { id: "i2", text: "Port", group: "Schicht 4" },
                    { id: "i3", text: "Router", group: "Schicht 3" },
                    { id: "i4", text: "TCP", group: "Schicht 4" }
                ],
                groups: ["Schicht 3", "Schicht 4"],
                explanation: "IP und Router gehören zur Vermittlungsschicht (L3). Ports und TCP gehören zur Transportschicht (L4).",
                hint: "Schicht 3 = Weg/Adressierung (IP, Router). Schicht 4 = Transport/Anwendung (TCP, Ports)."
            },
            {
                id: "s2_c1",
                type: "cloze",
                question: "Vervollständige den Text über Transportprotokolle.",
                text: "TCP ist ein {1} Protokoll, das garantiert, dass alle Pakete ankommen. UDP ist {2}, aber dafür schneller.",
                dropdowns: {
                    1: { options: ["sicheres", "verbindungsorientiertes", "schnelles", "unzuverlässiges", "drahtloses"], correct: "verbindungsorientiertes" },
                    2: { options: ["verbindungslos", "kompliziert", "langsam", "verschlüsselt", "fehlerfrei"], correct: "verbindungslos" }
                },
                explanation: "TCP baut vor dem Senden eine Verbindung auf (3-Way-Handshake). UDP sendet verbindungslos.",
                hint: "TCP ist wie ein Telefonanruf (Verbindungsaufbau), UDP wie eine Postkarte (ohne Verbindung)."
            }
        ]
    },
    {
        id: 3,
        title: "Station 3: Hardware & Verkabelung",
        icon: "plug",
        description: "Schicht 1 und 2: Wo die Daten das Kabel berühren.",
        tasks: [
            {
                id: "s3_p1",
                type: "mandatory",
                question: "Du hast 5 PCs. Wenn PC A an PC B sendet, sollen PC C, D und E NICHTS davon mitbekommen. Welches Gerät brauchst du?",
                options: [
                    { text: "Hub", isCorrect: false },
                    { text: "Switch", isCorrect: true },
                    { text: "Repeater", isCorrect: false }
                ],
                explanation: "Korrekt. Ein Switch leitet Daten gezielt anhand der MAC-Adresse weiter. Ein Hub sendet alles an alle Ports.",
                hint: "Welches Gerät lernt die MAC-Adressen und arbeitet gezielt statt wie ein Rundruf?"
            },
            {
                id: "s3_p2",
                type: "mandatory",
                question: "Welche Adresse ist fest in die Netzwerkkarte eingebrannt (physische Adresse)?",
                options: [
                    { text: "IP-Adresse (z. B. 192.168.0.1)", isCorrect: false },
                    { text: "MAC-Adresse (z. B. A1:B2:C3:...)", isCorrect: true },
                    { text: "DNS-Adresse", isCorrect: false }
                ],
                explanation: "Richtig. Die MAC-Adresse ist die Hardware-Adresse, während die IP-Adresse logisch zugewiesen wird.",
                hint: "Die IP ändert sich je nach Netzwerk. Die gesuchte Adresse gehört fest zur Netzwerkkarte."
            },
            {
                id: "s3_z1",
                type: "ordering",
                question: "Bringe die Geräte in die richtige Reihenfolge der OSI-Schichten (von unten Schicht 1 nach oben Schicht 3).",
                items: [
                    { id: "ord1", text: "Router (Vermittlungsschicht)" },
                    { id: "ord2", text: "Kabel/Hub (Bitübertragungsschicht)" },
                    { id: "ord3", text: "Switch (Sicherungsschicht)" }
                ],
                correctOrder: ["ord2", "ord3", "ord1"],
                explanation: "Unten liegt die Hardware (Kabel/Hub, L1), darüber der Switch (L2) und dann der Router (L3).",
                hint: "Starte ganz unten mit dem anfassbaren Kabel."
            },
            {
                id: "s3_c1",
                type: "cloze",
                question: "Vervollständige den Text über Hardware.",
                text: "Ein Hub arbeitet auf Schicht {1} und versteht keine Adressen. Ein Switch arbeitet auf Schicht {2} und nutzt MAC-Adressen.",
                dropdowns: {
                    1: { options: ["1 (Physical)", "2 (Data Link)", "3 (Network)", "4 (Transport)", "7 (Application)"], correct: "1 (Physical)" },
                    2: { options: ["1 (Physical)", "2 (Data Link)", "3 (Network)", "4 (Transport)", "5 (Session)"], correct: "2 (Data Link)" }
                },
                explanation: "Hub = Layer 1 (dummer Verteiler), Switch = Layer 2 (intelligenter Verteiler).",
                hint: "Bitübertragung ist Schicht 1, Sicherung ist Schicht 2."
            }
        ]
    },
    {
        id: 4,
        title: "Station 4: Praxis & Fehleranalyse",
        icon: "wrench",
        description: "Anwendung des Wissens in typischen IT-Support-Situationen.",
        tasks: [
            {
                id: "s4_p1",
                type: "mandatory",
                question: "Ein Nutzer meldet: 'Ich komme nicht ins Internet.' Die Link-LED am Netzwerkanschluss leuchtet NICHT. Auf welcher Schicht liegt das Problem vermutlich?",
                options: [
                    { text: "Schicht 1 (Physisch) – Kabel defekt oder nicht eingesteckt.", isCorrect: true },
                    { text: "Schicht 3 (Netzwerk) – Falsche IP-Adresse.", isCorrect: false },
                    { text: "Schicht 7 (Anwendung) – Browser abgestürzt.", isCorrect: false }
                ],
                explanation: "Richtig. Keine Link-LED deutet meist auf ein physisches Problem hin (Kabel, Dose, Port ohne Strom).",
                hint: "Ohne elektrische/optische Verbindung hilft keine Software. Das liegt ganz unten im OSI-Modell."
            },
            {
                id: "s4_p2",
                type: "mandatory",
                question: "Du sollst Dateien verschlüsselt von zu Hause auf den Firmenserver übertragen. Welches Protokoll ist die richtige Wahl?",
                options: [
                    { text: "FTP (File Transfer Protocol)", isCorrect: false },
                    { text: "SFTP (SSH File Transfer Protocol) oder FTPS", isCorrect: true },
                    { text: "TFTP (Trivial FTP)", isCorrect: false }
                ],
                explanation: "Korrekt. Klassisches FTP überträgt Zugangsdaten im Klartext. SFTP/FTPS verschlüsseln die Verbindung.",
                hint: "Achte auf das 'S' für 'Secure' im Protokollnamen."
            },
            {
                id: "s4_z1",
                type: "bonus",
                question: "Ein Webserver ist überlastet, weil extrem viele Anfragen gleichzeitig eintreffen. Welches Gerät verteilt die Anfragen auf mehrere Server?",
                options: [
                    { text: "Repeater", isCorrect: false },
                    { text: "Load Balancer", isCorrect: true },
                    { text: "Modem", isCorrect: false }
                ],
                explanation: "Richtig. Ein Load Balancer verteilt die Last auf mehrere Backend-Server.",
                hint: "Gesucht ist ein Gerät, das die Last (Load) ausgleicht (Balance)."
            },
            {
                id: "s4_c1",
                type: "cloze",
                question: "Vervollständige den Text zur Fehleranalyse.",
                text: "Wenn ich eine Webseite nicht erreichen kann, aber die IP-Adresse anpingen kann, liegt das Problem wahrscheinlich am {1}. Wenn ich schon meinen eigenen Router nicht anpingen kann, ist es ein Problem auf Schicht {2} oder 2.",
                dropdowns: {
                    1: { options: ["DNS (Domain Name System)", "DHCP", "ARP", "Stromkabel", "Monitor"], correct: "DNS (Domain Name System)" },
                    2: { options: ["1 (Physical)", "4 (Transport)", "5 (Session)", "6 (Presentation)", "7 (Application)"], correct: "1 (Physical)" }
                },
                explanation: "Ping auf IP geht, Name nicht → DNS-Problem. Router nicht erreichbar → lokales Problem auf Layer 1 oder 2.",
                hint: "Welcher Dienst übersetzt Domainnamen in IP-Adressen?"
            }
        ]
    },
    {
        id: 5,
        title: "Station 5: OSI-Experte (Tabelle)",
        icon: "graduation-cap",
        description: "Die Königsklasse: Ordne Namen, Aufgaben und Protokolle allen 7 OSI-Schichten korrekt zu.",
        tasks: [
            {
                id: "s5_t1",
                type: "matching_table",
                question: "Vervollständige die OSI-Tabelle! Ziehe oder tippe einen Begriff an und wähle die passende Zelle.",
                items: [
                    // Namen
                    { id: "i_l7_n", text: "Anwendung", type: "name", layer: 7 },
                    { id: "i_l6_n", text: "Darstellung", type: "name", layer: 6 },
                    { id: "i_l5_n", text: "Sitzung", type: "name", layer: 5 },
                    { id: "i_l4_n", text: "Transport", type: "name", layer: 4 },
                    { id: "i_l3_n", text: "Vermittlung", type: "name", layer: 3 },
                    { id: "i_l2_n", text: "Sicherung", type: "name", layer: 2 },
                    { id: "i_l1_n", text: "Bitübertragung", type: "name", layer: 1 },
                    // Aufgaben
                    { id: "i_l7_t", text: "Dateneingabe / Ausgabe für Benutzer", type: "task", layer: 7 },
                    { id: "i_l6_t", text: "Datenformatierung & Verschlüsselung", type: "task", layer: 6 },
                    { id: "i_l5_t", text: "Sitzungsmanagement & Dialogsteuerung", type: "task", layer: 5 },
                    { id: "i_l4_t", text: "Fehlerfreier Transport (TCP) / Speed (UDP)", type: "task", layer: 4 },
                    { id: "i_l3_t", text: "Routing & logische Adressierung (IP)", type: "task", layer: 3 },
                    { id: "i_l2_t", text: "Physische Adressierung (MAC) & Zugriff", type: "task", layer: 2 },
                    { id: "i_l1_t", text: "Übertragung von Bits über Medium", type: "task", layer: 1 },
                    // Protokolle (fachlich korrigiert)
                    { id: "i_p_l7", text: "HTTP/HTTPS, DNS, SMTP, IMAP", type: "proto", layer: [7] },
                    { id: "i_p_l6", text: "TLS/SSL, MIME, UTF-8, JPEG", type: "proto", layer: [6] },
                    { id: "i_p_l5", text: "NetBIOS, RPC, SIP, SOCKS", type: "proto", layer: [5] },
                    { id: "i_p_l4", text: "TCP, UDP, QUIC", type: "proto", layer: [4] },
                    { id: "i_p_l3", text: "IPv4/IPv6, ICMP, OSPF", type: "proto", layer: [3] },
                    { id: "i_p_l2", text: "Ethernet (802.3), Wi-Fi (802.11), ARP", type: "proto", layer: [2] },
                    { id: "i_p_l1", text: "Bitübertragung (Kupfer, Glasfaser, Funk)", type: "proto", layer: [1] }
                ],
                explanation: "Perfekt! Alle 7 OSI-Schichten, ihre Aufgaben und typischen Protokolle sitzen korrekt.",
                hint: "Merksatz (7→1): 'Alle Deutschen Schüler Trinken Verschiedene Sorten Bier.'"
            },
            {
                id: "s5_m1",
                type: "matching",
                question: "Analogie-Zuordnung: Was entspricht was im echten Leben?",
                items: [
                    { id: "an_1", text: "IP-Adresse", group: "Hausnummer / Anschrift" },
                    { id: "an_2", text: "Router", group: "Wegweiser / Verteilzentrum" },
                    { id: "an_3", text: "MAC-Adresse", group: "Fahrgestellnummer (fest)" },
                    { id: "an_4", text: "Kabel / WLAN", group: "Straße / Luftweg" }
                ],
                groups: ["Hausnummer / Anschrift", "Wegweiser / Verteilzentrum", "Fahrgestellnummer (fest)", "Straße / Luftweg"],
                explanation: "IP = logische Adresse, MAC = feste Hardware-Adresse, Router = Wegweiser, Kabel/WLAN = Transportweg.",
                hint: "Eine Hausnummer ändert sich beim Umzug, eine Fahrgestellnummer bleibt am Fahrzeug."
            }
        ]
    },
    {
        id: 6,
        title: "Station 6: Kapselung & Praxis-Check",
        icon: "layers",
        description: "Trainiere PDUs, Header-Reihenfolge und typische Netzwerk-Diagnose im Zusammenspiel.",
        tasks: [
            {
                id: "s6_p1",
                type: "mandatory",
                question: "In welcher Reihenfolge legt der Sender beim Versenden einer Webseite (Encapsulation) die Header um die Nutzdaten?",
                options: [
                    { text: "Von Schicht 1 (Bit) nach Schicht 7 (Anwendung)", isCorrect: false },
                    { text: "Von Schicht 7 (Anwendung) nach Schicht 1 (Bit)", isCorrect: true },
                    { text: "Alle Header werden gleichzeitig auf Schicht 4 hinzugefügt", isCorrect: false }
                ],
                explanation: "Richtig! Beim Sender wandern die Daten von oben (Schicht 7) nach unten (Schicht 1) – jede Schicht fügt ihren Header hinzu. Der Empfänger entpackt umgekehrt (1 → 7).",
                hint: "Stell dir vor, du startest im Browser (oben) und musst am Ende als Bit aufs Kabel (unten)."
            },
            {
                id: "s6_o1",
                type: "ordering",
                question: "Ordne die Protocol Data Units (PDUs) von OBEN (Schicht 7) nach UNTEN (Schicht 1).",
                items: [
                    { id: "pdu_bit", text: "Bit (Schicht 1)" },
                    { id: "pdu_pkt", text: "Paket (Schicht 3)" },
                    { id: "pdu_dat", text: "Daten (Schicht 7–5)" },
                    { id: "pdu_frm", text: "Frame (Schicht 2)" },
                    { id: "pdu_seg", text: "Segment / Datagramm (Schicht 4)" }
                ],
                correctOrder: ["pdu_dat", "pdu_seg", "pdu_pkt", "pdu_frm", "pdu_bit"],
                explanation: "Von oben nach unten: Daten (L7–5) → Segment/Datagramm (L4) → Paket (L3) → Frame (L2) → Bit (L1).",
                hint: "Oben liegen deine Anwendungs-Daten, ganz unten fließen einzelne Bits."
            },
            {
                id: "s6_c1",
                type: "cloze",
                question: "Vervollständige den Ablauf beim Verbinden eines Laptops mit dem Heim-WLAN.",
                text: "Zuerst weist der Router dem Laptop per {1} automatisch eine private IP-Adresse zu. Tippt der Nutzer eine Domain ein, übersetzt {2} den Namen in eine IP-Adresse. Beim Weg ins Internet ersetzt {3} die private durch die öffentliche IP.",
                dropdowns: {
                    1: { options: ["DHCP", "DNS", "HTTP", "SMTP"], correct: "DHCP" },
                    2: { options: ["ARP", "DNS", "ICMP", "FTP"], correct: "DNS" },
                    3: { options: ["NAT", "STP", "CRC", "IMAP"], correct: "NAT" }
                },
                explanation: "DHCP vergibt IPs, DNS löst Namen auf und NAT übersetzt private Heimnetz-IPs in eine öffentliche IPv4-Adresse.",
                hint: "D = dynamische IP-Vergabe, D = Domain-Telefonbuch, N = Übersetzung privat ↔ öffentlich."
            },
            {
                id: "s6_z1",
                type: "bonus",
                question: "Du willst herausfinden, an welchem Router (Hop) unterwegs Pakete zu einem Zielserver hängen bleiben. Welches Diagnose-Tool nutzt du?",
                options: [
                    { text: "ipconfig /all", isCorrect: false },
                    { text: "tracert / traceroute", isCorrect: true },
                    { text: "nslookup", isCorrect: false }
                ],
                explanation: "Korrekt! `tracert` (Windows) bzw. `traceroute` (macOS/Linux) erhöht die TTL schrittweise und listet jeden Router auf dem Pfad auf.",
                hint: "Gesucht ist das Tool, das die Route (Trace) verfolgt."
            }
        ]
    }
];

// --- State & Persistenz ---
const stationState = {
    currentStationIndex: null,
    completedTasks: [],
    wrongAttempts: {},
    tempState: {}
};

let currentDragData = null;
let selectedMatchItem = null; // { taskId, itemId } für Tap/Click-to-Assign

function loadStationState() {
    try {
        const raw = localStorage.getItem('osi_stations_state');
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.completedTasks)) {
            stationState.completedTasks = parsed.completedTasks;
        }
        if (parsed.wrongAttempts && typeof parsed.wrongAttempts === 'object') {
            stationState.wrongAttempts = parsed.wrongAttempts;
        }
    } catch {
        // Ignorieren bei defektem Speicher
    }
}

function saveStationState() {
    try {
        localStorage.setItem('osi_stations_state', JSON.stringify({
            completedTasks: stationState.completedTasks,
            wrongAttempts: stationState.wrongAttempts
        }));
    } catch {
        // Ignorieren
    }
}

function resetAllStations() {
    if (!confirm("Möchtest du den gesamten Fortschritt in allen Stationen zurücksetzen?")) return;
    stationState.completedTasks = [];
    stationState.wrongAttempts = {};
    stationState.tempState = {};
    selectedMatchItem = null;
    saveStationState();
    renderStationOverview();
}

function findTaskById(taskId) {
    for (const s of STATIONS_DATA) {
        const found = s.tasks.find(t => t.id === taskId);
        if (found) return found;
    }
    return null;
}

function initStations() {
    loadStationState();
    renderStationOverview();
}

function renderStationOverview() {
    const container = document.getElementById('stations-container');
    if (!container) return;
    stationState.currentStationIndex = null;
    selectedMatchItem = null;

    let html = `
        <div class="station-overview-header">
            <h2>${getIcon('map', 24)}<span>Stationenlernen</span></h2>
            <button type="button" class="btn-secondary" onclick="resetAllStations()">
                ${getIcon('trash-2', 16)}
                <span>Fortschritt zurücksetzen</span>
            </button>
        </div>
        <p class="station-intro">Wähle eine Station, um dein Wissen zu testen. Dein Fortschritt wird automatisch im Browser gespeichert.</p>
        <div class="station-grid">
    `;

    STATIONS_DATA.forEach((station, index) => {
        const stationTaskIds = station.tasks.map(t => t.id);
        const completedCount = stationTaskIds.filter(id => stationState.completedTasks.includes(id)).length;
        const totalTasks = stationTaskIds.length;
        const wrongTaskCount = stationTaskIds.filter(id => !stationState.completedTasks.includes(id) && (stationState.wrongAttempts[id] || 0) > 0).length;
        const isComplete = completedCount === totalTasks;

        html += `
            <div class="station-card ${isComplete ? 'completed' : ''}" onclick="openStation(${index})">
                <div class="station-card-header">
                    <h3>${getIcon(station.icon, 20)}<span>${station.title.replace(/Station \d+: /, '')}</span></h3>
                    ${isComplete ? `<span class="status-icon">${getIcon('check', 13)} Fertig</span>` : ''}
                </div>
                <p style="color: var(--text-muted); font-size: 0.93rem;">${station.description}</p>
                <div class="station-stats">
                    <span class="stat-correct">${getIcon('check-circle', 15)} ${completedCount} / ${totalTasks}</span>
                    <span class="stat-wrong">${getIcon('x-circle', 15)} ${wrongTaskCount} offen</span>
                </div>
                <div class="station-progress-bar">
                    <div class="progress-fill" style="width: ${(completedCount / totalTasks) * 100}%"></div>
                </div>
            </div>
        `;
    });

    html += `</div>`;
    container.innerHTML = html;
}

function openStation(index) {
    stationState.currentStationIndex = index;
    selectedMatchItem = null;
    renderStationTasks(index);
}

function renderStationTasks(index) {
    const station = STATIONS_DATA[index];
    const container = document.getElementById('stations-container');

    station.tasks.forEach(task => {
        if (!stationState.completedTasks.includes(task.id)) {
            if (task.type === 'ordering') initOrderingTask(task);
            if (task.type === 'matching') initMatchingTask(task);
            if (task.type === 'matching_table') initTableTask(task);
        }
    });

    let html = `
        <div class="station-detail-view">
            <button type="button" class="btn-back" onclick="renderStationOverview()">
                ${getIcon('arrow-left', 16)}
                <span>Zurück zur Übersicht</span>
            </button>
            <h2 class="section-heading">${getIcon(station.icon, 24)}<span>${station.title}</span></h2>
            <p style="color: var(--text-muted);">${station.description}</p>

            <div class="tasks-list">
    `;

    station.tasks.forEach(task => {
        const isCompleted = stationState.completedTasks.includes(task.id);
        const attempts = stationState.wrongAttempts[task.id] || 0;

        let badgeClass = 'mandatory';
        let badgeIcon = 'check-circle';
        let badgeText = 'Pflichtaufgabe';

        if (task.type === 'bonus') {
            badgeClass = 'bonus';
            badgeIcon = 'star';
            badgeText = 'Zusatzaufgabe';
        } else if (task.type === 'ordering') {
            badgeClass = 'interactive';
            badgeIcon = 'list-ordered';
            badgeText = 'Reihenfolge';
        } else if (task.type === 'matching') {
            badgeClass = 'interactive';
            badgeIcon = 'puzzle';
            badgeText = 'Zuordnung';
        } else if (task.type === 'cloze') {
            badgeClass = 'interactive';
            badgeIcon = 'file-text';
            badgeText = 'Lückentext';
        } else if (task.type === 'matching_table') {
            badgeClass = 'interactive';
            badgeIcon = 'table-2';
            badgeText = 'OSI-Tabelle';
        }

        html += `
            <div class="task-card ${badgeClass} ${isCompleted ? 'correct' : (attempts > 0 ? 'wrong' : '')}" id="task-${task.id}">
                <div class="task-header">
                    <div class="header-left">
                        <span class="task-badge ${badgeClass}">${getIcon(badgeIcon, 13)} ${badgeText}</span>
                        ${!isCompleted ? `<button type="button" class="hint-btn" onclick="toggleHint('${task.id}')">${getIcon('lightbulb', 13)} Hinweis</button>` : ''}
                    </div>
                    <div class="header-right">
                        ${attempts > 0 ? `<span class="attempts-badge">${getIcon('x-circle', 13)} ${attempts} Fehlvers.</span>` : ''}
                        ${isCompleted ? `<span class="task-status">${getIcon('check-circle', 14)} Erledigt</span>` : ''}
                    </div>
                </div>
                <div class="task-question">${task.question}</div>

                <div class="hint-box hidden" id="hint-${task.id}">
                    ${getIcon('lightbulb', 16)}
                    <span>${task.hint || 'Lies dir die Erklärungen im Lernmodus noch einmal durch.'}</span>
                </div>

                <div class="task-content" id="content-${task.id}">
                    ${renderTaskContent(task, isCompleted)}
                </div>

                <div class="task-feedback hidden" id="feedback-${task.id}"></div>

                ${isCompleted || attempts > 0 ? `<button type="button" class="btn-reset" onclick="resetTask('${task.id}')">${getIcon('rotate-ccw', 14)}<span>Aufgabe zurücksetzen</span></button>` : ''}
            </div>
        `;
    });

    html += `
            </div>
            <button type="button" class="btn-back" onclick="renderStationOverview()" style="margin-top: 1.5rem;">
                ${getIcon('arrow-left', 16)}
                <span>Zurück zur Übersicht</span>
            </button>
        </div>
    `;

    container.innerHTML = html;

    station.tasks.forEach(task => {
        if (stationState.completedTasks.includes(task.id)) {
            const feedbackEl = document.getElementById(`feedback-${task.id}`);
            if (feedbackEl) {
                feedbackEl.innerHTML = `<div class="feedback-box success">${getIcon('check-circle', 16)} <strong>Richtig!</strong> ${task.explanation}</div>`;
                feedbackEl.classList.remove('hidden');
            }
        }
    });
}

function toggleHint(taskId) {
    const hintBox = document.getElementById(`hint-${taskId}`);
    if (hintBox) {
        hintBox.classList.toggle('hidden');
    }
}

function resetTask(taskId) {
    stationState.completedTasks = stationState.completedTasks.filter(id => id !== taskId);
    delete stationState.tempState[taskId];
    if (selectedMatchItem && selectedMatchItem.taskId === taskId) {
        selectedMatchItem = null;
    }
    saveStationState();
    renderStationTasks(stationState.currentStationIndex);
}

// --- Task Renderer ---
function renderTaskContent(task, isAnswered) {
    if (task.type === 'mandatory' || task.type === 'bonus') {
        return `
            <div class="task-options">
                ${task.options.map((opt, optIndex) => `
                    <button type="button" class="option-btn"
                        onclick="checkTaskAnswer('${task.id}', ${optIndex})"
                        ${isAnswered ? 'disabled' : ''}>
                        ${opt.text}
                    </button>
                `).join('')}
            </div>
        `;
    }

    if (task.type === 'ordering') {
        const items = stationState.tempState[task.id] || task.items;
        return `
            <div class="ordering-container" id="ordering-${task.id}">
                ${items.map((item, idx) => `
                    <div class="ordering-item" data-id="${item.id}">
                        <span class="item-text">${item.text}</span>
                        ${!isAnswered ? `
                        <div class="order-controls">
                            <button type="button" onclick="moveItem('${task.id}', ${idx}, -1)" ${idx === 0 ? 'disabled' : ''} aria-label="Nach oben">${getIcon('arrow-up', 15)}</button>
                            <button type="button" onclick="moveItem('${task.id}', ${idx}, 1)" ${idx === items.length - 1 ? 'disabled' : ''} aria-label="Nach unten">${getIcon('arrow-down', 15)}</button>
                        </div>
                        ` : ''}
                    </div>
                `).join('')}
            </div>
            ${!isAnswered ? `<button type="button" class="btn-primary" onclick="checkOrderingAnswer('${task.id}')">${getIcon('check', 16)}<span>Überprüfen</span></button>` : ''}
        `;
    }

    if (task.type === 'matching') {
        if (!stationState.tempState[task.id]) {
            stationState.tempState[task.id] = { assignments: {} };
        }
        const assignments = stationState.tempState[task.id].assignments;
        const dropReadyClass = (selectedMatchItem && selectedMatchItem.taskId === task.id) ? 'drop-ready' : '';

        return `
            <div class="matching-container" id="matching-${task.id}">
                <div class="matching-groups">
                    ${task.groups.map(group => {
                        const safeGroup = group.replace(/'/g, "\\'");
                        return `
                        <div class="match-group ${dropReadyClass}"
                             ondragover="allowDrop(event)"
                             ondrop="drop(event, '${task.id}', '${safeGroup}')"
                             onclick="handleGroupClick('${task.id}', '${safeGroup}')">
                            <div class="group-title">${group}</div>
                            <div class="group-area" data-group="${group}">
                                ${task.items.filter(i => assignments[i.id] === group).map(i => renderMatchItem(i, task.id, isAnswered)).join('')}
                            </div>
                        </div>`;
                    }).join('')}
                </div>

                <div class="matching-pool-label">Verfügbare Begriffe (ziehen oder antippen &amp; Zielbox wählen):</div>
                <div class="matching-pool ${dropReadyClass}"
                     ondragover="allowDrop(event)"
                     ondrop="drop(event, '${task.id}', null)"
                     onclick="handleGroupClick('${task.id}', null)">
                    ${task.items.filter(i => !assignments[i.id]).map(i => renderMatchItem(i, task.id, isAnswered)).join('')}
                </div>
            </div>
            ${!isAnswered ? `<button type="button" class="btn-primary" onclick="checkMatchingAnswer('${task.id}')">${getIcon('check', 16)}<span>Überprüfen</span></button>` : ''}
        `;
    }

    if (task.type === 'cloze') {
        let text = task.text;
        Object.keys(task.dropdowns).forEach(key => {
            const dd = task.dropdowns[key];
            const prevVal = stationState.tempState[task.id]?.[key];
            const selectHtml = `
                <select id="cloze-${task.id}-${key}" class="cloze-select" ${isAnswered ? 'disabled' : ''}>
                    <option value="">Auswählen...</option>
                    ${dd.options.map(opt => `<option value="${opt}" ${prevVal === opt ? 'selected' : ''}>${opt}</option>`).join('')}
                </select>
            `;
            text = text.replace(`{${key}}`, selectHtml);
        });
        return `
            <div class="cloze-text">${text}</div>
            ${!isAnswered ? `<button type="button" class="btn-primary" onclick="checkClozeAnswer('${task.id}')">${getIcon('check', 16)}<span>Überprüfen</span></button>` : ''}
        `;
    }

    if (task.type === 'matching_table') {
        if (!stationState.tempState[task.id]) {
            stationState.tempState[task.id] = { assignments: {} };
        }
        const assignments = stationState.tempState[task.id].assignments;
        const dropReadyClass = (selectedMatchItem && selectedMatchItem.taskId === task.id) ? 'drop-ready' : '';

        let tableHtml = `<div class="osi-table-container"><table class="osi-table">`;
        tableHtml += `<tr><th>#</th><th>Name</th><th>Aufgabe</th><th>Protokolle</th></tr>`;

        for (let i = 7; i >= 1; i--) {
            tableHtml += `<tr>
                <td class="layer-num">${i}</td>
                <td class="drop-cell ${dropReadyClass}" ondragover="allowDrop(event)" ondrop="dropTable(event, '${task.id}', ${i}, 'name')" onclick="handleTableCellClick('${task.id}', ${i}, 'name')">
                    ${getAssignedItemHtml(task, assignments, i, 'name', isAnswered)}
                </td>
                <td class="drop-cell ${dropReadyClass}" ondragover="allowDrop(event)" ondrop="dropTable(event, '${task.id}', ${i}, 'task')" onclick="handleTableCellClick('${task.id}', ${i}, 'task')">
                    ${getAssignedItemHtml(task, assignments, i, 'task', isAnswered)}
                </td>
                <td class="drop-cell ${dropReadyClass}" ondragover="allowDrop(event)" ondrop="dropTable(event, '${task.id}', ${i}, 'proto')" onclick="handleTableCellClick('${task.id}', ${i}, 'proto')">
                    ${getAssignedItemHtml(task, assignments, i, 'proto', isAnswered)}
                </td>
            </tr>`;
        }
        tableHtml += `</table></div>`;

        const usedItemIds = Object.keys(assignments);
        const poolItems = (stationState.tempState[task.id].shuffledItems || task.items).filter(i => !usedItemIds.includes(i.id));

        tableHtml += `<div class="matching-pool-label">Verfügbare Begriffe (ziehen oder antippen &amp; Zelle wählen):</div>`;
        tableHtml += `<div class="matching-pool ${dropReadyClass}" ondragover="allowDrop(event)" ondrop="dropTable(event, '${task.id}', null, null)" onclick="handleTableCellClick('${task.id}', null, null)">
            ${poolItems.map(i => renderMatchItem(i, task.id, isAnswered)).join('')}
        </div>`;

        if (!isAnswered) {
            tableHtml += `<button type="button" class="btn-primary" onclick="checkTableAnswer('${task.id}')">${getIcon('check', 16)}<span>Überprüfen</span></button>`;
        }
        return tableHtml;
    }

    return '';
}

function renderMatchItem(item, taskId, isAnswered, isAssigned, validationStatus) {
    const statusClass = validationStatus ? `status-${validationStatus}` : '';
    if (isAnswered) {
        return `<div class="match-item locked ${statusClass}">${item.text}</div>`;
    }
    const isSelected = selectedMatchItem && selectedMatchItem.taskId === taskId && selectedMatchItem.itemId === item.id;
    const selectedClass = isSelected ? 'selected-item' : '';
    return `<div class="match-item interactive ${statusClass} ${selectedClass}" draggable="true" ondragstart="drag(event, '${taskId}', '${item.id}')" onclick="selectItemClick(event, '${taskId}', '${item.id}')">${item.text}</div>`;
}

function selectItemClick(ev, taskId, itemId) {
    ev.stopPropagation();
    if (selectedMatchItem && selectedMatchItem.taskId === taskId && selectedMatchItem.itemId === itemId) {
        selectedMatchItem = null;
    } else {
        selectedMatchItem = { taskId, itemId };
    }
    rerenderTaskContent(taskId);
}

function handleGroupClick(taskId, groupTarget) {
    if (!selectedMatchItem || selectedMatchItem.taskId !== taskId) return;
    executeDrop(selectedMatchItem.taskId, selectedMatchItem.itemId, taskId, groupTarget);
    selectedMatchItem = null;
    rerenderTaskContent(taskId);
}

function handleTableCellClick(taskId, layer, colType) {
    if (!selectedMatchItem || selectedMatchItem.taskId !== taskId) return;
    executeDropTable(selectedMatchItem.taskId, selectedMatchItem.itemId, taskId, layer, colType);
    selectedMatchItem = null;
    rerenderTaskContent(taskId);
}

function rerenderTaskContent(taskId) {
    const contentDiv = document.getElementById(`content-${taskId}`);
    const task = findTaskById(taskId);
    if (!contentDiv || !task) return;
    const isCompleted = stationState.completedTasks.includes(taskId);
    contentDiv.innerHTML = renderTaskContent(task, isCompleted);
}

function allowDrop(ev) {
    ev.preventDefault();
}

function drag(ev, taskId, itemId) {
    ev.dataTransfer.setData("taskId", taskId);
    ev.dataTransfer.setData("itemId", itemId);
    selectedMatchItem = { taskId, itemId };
}

function drop(ev, taskIdTarget, groupTarget) {
    ev.preventDefault();
    const taskIdSource = ev.dataTransfer.getData("taskId");
    const itemId = ev.dataTransfer.getData("itemId");
    selectedMatchItem = null;
    executeDrop(taskIdSource, itemId, taskIdTarget, groupTarget);
}

function executeDrop(taskIdSource, itemId, taskIdTarget, groupTarget) {
    if (taskIdSource !== taskIdTarget) return;
    const state = stationState.tempState[taskIdTarget];
    if (groupTarget && groupTarget !== 'null') {
        state.assignments[itemId] = groupTarget;
    } else {
        delete state.assignments[itemId];
    }
    rerenderTaskContent(taskIdTarget);
}

function getAssignedItemHtml(task, assignments, layer, colType, isAnswered) {
    const cellId = `${layer}_${colType}`;
    const itemId = Object.keys(assignments).find(key => assignments[key] === cellId);
    if (!itemId) return "";
    const item = task.items.find(i => i.id === itemId);
    const validationStatus = stationState.tempState[task.id]?.validation?.[itemId] || null;
    return renderMatchItem(item, task.id, isAnswered, true, validationStatus);
}

function dropTable(ev, taskIdTarget, layer, colType) {
    ev.preventDefault();
    const taskIdSource = ev.dataTransfer.getData("taskId");
    const itemId = ev.dataTransfer.getData("itemId");
    selectedMatchItem = null;
    executeDropTable(taskIdSource, itemId, taskIdTarget, layer, colType);
}

function executeDropTable(taskIdSource, itemId, taskIdTarget, layer, colType) {
    if (taskIdSource !== taskIdTarget) return;
    const state = stationState.tempState[taskIdTarget];

    if (state.validation && state.validation[itemId]) {
        delete state.validation[itemId];
    }

    if (layer && colType) {
        const cellId = `${layer}_${colType}`;
        const existingItem = Object.keys(state.assignments).find(key => state.assignments[key] === cellId);
        if (existingItem) {
            delete state.assignments[existingItem];
            if (state.validation && state.validation[existingItem]) {
                delete state.validation[existingItem];
            }
        }
        state.assignments[itemId] = cellId;
    } else {
        delete state.assignments[itemId];
    }
    rerenderTaskContent(taskIdTarget);
}

function initTableTask(task) {
    if (!stationState.tempState[task.id]) {
        stationState.tempState[task.id] = { assignments: {} };
    }
    if (!stationState.tempState[task.id].shuffledItems) {
        const items = [...task.items];
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [items[i], items[j]] = [items[j], items[i]];
        }
        stationState.tempState[task.id].shuffledItems = items;
    }
}

function checkTableAnswer(taskId) {
    const task = findTaskById(taskId);
    if (!task) return;
    const assignments = stationState.tempState[taskId].assignments;
    const validationState = {};
    let wrongCount = 0;
    let missingCount = 0;

    task.items.forEach(item => {
        const assignedCell = assignments[item.id];
        if (!assignedCell) {
            missingCount++;
            return;
        }
        const [layerStr, colType] = assignedCell.split('_');
        const layer = parseInt(layerStr, 10);
        let ok = colType === item.type;
        if (Array.isArray(item.layer)) {
            if (!item.layer.includes(layer)) ok = false;
        } else if (item.layer !== layer) {
            ok = false;
        }
        validationState[item.id] = ok ? 'correct' : 'wrong';
        if (!ok) wrongCount++;
    });

    stationState.tempState[taskId].validation = validationState;
    const feedbackEl = document.getElementById(`feedback-${taskId}`);

    if (wrongCount > 0) {
        stationState.wrongAttempts[taskId] = (stationState.wrongAttempts[taskId] || 0) + 1;
        saveStationState();
        rerenderTaskContent(taskId);
        feedbackEl.classList.remove('hidden');
        feedbackEl.innerHTML = `<div class="feedback-box error">${getIcon('alert-triangle', 16)} <strong>Nicht ganz!</strong> ${wrongCount} Einträge sind falsch platziert.${missingCount > 0 ? ` (${missingCount} fehlen noch.)` : ''} Korrigiere die rot markierten Felder.</div>`;
        updateTaskHeaderBadges(taskId);
    } else if (missingCount > 0) {
        rerenderTaskContent(taskId);
        feedbackEl.classList.remove('hidden');
        feedbackEl.innerHTML = `<div class="feedback-box warning">${getIcon('info', 16)} Bisher ist alles richtig! Es fehlen noch <strong>${missingCount}</strong> Elemente.</div>`;
    } else {
        finishTask(task, true);
    }
}

// --- Ordering ---
function initOrderingTask(task) {
    if (!stationState.tempState[task.id]) {
        stationState.tempState[task.id] = [...task.items].sort(() => Math.random() - 0.5);
    }
}

function moveItem(taskId, index, direction) {
    const items = stationState.tempState[taskId];
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= items.length) return;
    [items[index], items[newIndex]] = [items[newIndex], items[index]];
    rerenderTaskContent(taskId);
}

function checkOrderingAnswer(taskId) {
    const task = findTaskById(taskId);
    if (!task) return;
    const currentIds = stationState.tempState[taskId].map(i => i.id);
    finishTask(task, JSON.stringify(currentIds) === JSON.stringify(task.correctOrder));
}

// --- Matching ---
function initMatchingTask(task) {
    if (!stationState.tempState[task.id]) {
        stationState.tempState[task.id] = { assignments: {} };
    }
}

function checkMatchingAnswer(taskId) {
    const task = findTaskById(taskId);
    if (!task) return;
    const assignments = stationState.tempState[taskId].assignments;
    if (Object.keys(assignments).length < task.items.length) {
        const feedbackEl = document.getElementById(`feedback-${taskId}`);
        feedbackEl.classList.remove('hidden');
        feedbackEl.innerHTML = `<div class="feedback-box warning">${getIcon('info', 16)} Bitte ordne erst alle Begriffe einer Box zu.</div>`;
        return;
    }
    const allCorrect = task.items.every(item => assignments[item.id] === item.group);
    finishTask(task, allCorrect);
}

// --- Cloze ---
function checkClozeAnswer(taskId) {
    const task = findTaskById(taskId);
    if (!task) return;
    const userSelections = {};
    let allCorrect = true;
    Object.keys(task.dropdowns).forEach(key => {
        const select = document.getElementById(`cloze-${taskId}-${key}`);
        const val = select ? select.value : '';
        userSelections[key] = val;
        if (val !== task.dropdowns[key].correct) allCorrect = false;
    });
    stationState.tempState[task.id] = userSelections;
    finishTask(task, allCorrect);
}

// --- Multiple Choice ---
function checkTaskAnswer(taskId, optionIndex) {
    if (stationState.completedTasks.includes(taskId)) return;
    const task = findTaskById(taskId);
    if (!task) return;
    const selectedOption = task.options[optionIndex];
    finishTask(task, selectedOption.isCorrect);
    const taskCard = document.getElementById(`task-${taskId}`);
    const buttons = taskCard.querySelectorAll('.option-btn');
    if (buttons[optionIndex]) buttons[optionIndex].classList.add('selected');
}

function updateTaskHeaderBadges(taskId) {
    const taskCard = document.getElementById(`task-${taskId}`);
    if (!taskCard) return;
    const headerRight = taskCard.querySelector('.header-right');
    if (!headerRight) return;

    const attempts = stationState.wrongAttempts[taskId] || 0;
    const isCompleted = stationState.completedTasks.includes(taskId);

    if (attempts > 0) {
        let badge = headerRight.querySelector('.attempts-badge');
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'attempts-badge';
            headerRight.prepend(badge);
        }
        badge.innerHTML = `${getIcon('x-circle', 13)} ${attempts} Fehlvers.`;
    }

    if (isCompleted && !headerRight.querySelector('.task-status')) {
        const status = document.createElement('span');
        status.className = 'task-status';
        status.innerHTML = `${getIcon('check-circle', 14)} Erledigt`;
        headerRight.appendChild(status);
    }
}

function finishTask(task, isCorrect) {
    if (isCorrect) {
        if (!stationState.completedTasks.includes(task.id)) {
            stationState.completedTasks.push(task.id);
        }
    } else {
        stationState.wrongAttempts[task.id] = (stationState.wrongAttempts[task.id] || 0) + 1;
    }
    saveStationState();

    const feedbackEl = document.getElementById(`feedback-${task.id}`);
    const taskCard = document.getElementById(`task-${task.id}`);
    const contentDiv = document.getElementById(`content-${task.id}`);

    contentDiv.innerHTML = renderTaskContent(task, true);

    if (isCorrect) {
        feedbackEl.innerHTML = `<div class="feedback-box success">${getIcon('check-circle', 16)} <strong>Richtig!</strong> ${task.explanation}</div>`;
        taskCard.classList.add('correct');
        taskCard.classList.remove('wrong');
        taskCard.querySelector('.hint-btn')?.remove();
    } else {
        feedbackEl.innerHTML = `<div class="feedback-box error">${getIcon('x-circle', 16)} <strong>Leider nicht richtig.</strong> ${task.explanation}</div>`;
        taskCard.classList.add('wrong');
    }

    updateTaskHeaderBadges(task.id);

    if (!taskCard.querySelector('.btn-reset')) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-reset';
        btn.innerHTML = `${getIcon('rotate-ccw', 14)}<span>Aufgabe zurücksetzen</span>`;
        btn.onclick = () => resetTask(task.id);
        taskCard.appendChild(btn);
    }

    feedbackEl.classList.remove('hidden');
}
