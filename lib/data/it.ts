import type { Day, ExamTask, Review, Lesson, CourseMeta } from "../types";

const LF = (x: string) => '<div class="lf">' + x + '</div>';
const LX = (x: string) => '<div class="lx"><b>Beispiel</b>' + x + '</div>';
const LK = (x: string) => '<div class="lk"><b>Merke</b>' + x + '</div>';
const CODE = (x: string) => '<pre class="code">' + x + '</pre>';
const TAB = (head: string[], rows: (string | number)[][]) => '<div class="lw"><table class="lta"><tr>' + head.map(h => "<th>" + h + "</th>").join("") + "</tr>" + rows.map(r => "<tr>" + r.map(c => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</table></div>";
const FS = (p: string) => " <span class='fsref'>Formelsammlung IT S. " + p + "</span>";
const LFS = (p: string) => " <span class='fsref'>Lokale Formelsammlung S. " + p + "</span>";

const OSI = TAB(["Schicht", "Name", "Aufgabe", "Beispiel"], [["7", "Anwendung", "Netzwerkdienste", "HTTP, MQTT, DNS"], ["6", "Darstellung", "Datenformate", "TLS, Zeichensatz"], ["5", "Sitzung", "Dialogsteuerung", ""], ["4", "Transport", "Ende-zu-Ende zum Programm (Port)", "TCP, UDP"], ["3", "Vermittlung", "IP-Adresse, Routing über Netze", "IP, Router"], ["2", "Sicherung", "Frames, MAC-Adresse", "Ethernet, Switch"], ["1", "Bitübertragung", "Signale auf dem Medium", "Kabel, Funk, Licht"]]);

export const IT_DAYS: Day[] = [
 { n: 1, date: "", wd: "", title: "OSI-Modell, Ethernet und Switch", short: "#6 lokales Netz",
   goal: "Du kannst den Weg eines Signals im lokalen Netz beschreiben, die OSI-Schichten zuordnen, einen Ethernet-Frame aufbauen und erklären, wie ein Switch seine MAC-Tabelle lernt.",
   blocks: [
    ["15", "skript", "<b>Kabel und Funk.</b> Ethernet über Switch, WLAN über Access Point."],
    ["20", "skript", "<b>ISO/OSI-Modell.</b> Sieben Schichten, Schicht 1 und 2 im Detail."],
    ["20", "skript", "<b>Ethernet-Frame und Switch.</b> Ziel-MAC, Quell-MAC, Nutzdaten, MAC-Tabelle lernen."],
    ["25", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Die vier Switch-Runden aus dem Kopf durchspielen."]
   ],
   notes: [["tip", "Formelsammlung", "OSI- und TCP/IP-Modell mit Protokollen und PDU-Begriffen stehen in der Formelsammlung IT auf S. 40, der Ethernet-II-Header auch auf S. 40."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Den Weg über Kabel und über WLAN beschreiben", "Die sieben OSI-Schichten mit Aufgabe nennen", "Schicht 1 und Schicht 2 unterscheiden", "Den Aufbau eines Ethernet-Frames angeben", "Erklären, wie ein Switch seine MAC-Tabelle lernt und Frames weiterleitet"],
   groups: ["Kabel und Funk", "OSI-Modell", "Frame und MAC", "Switch"],
   core: { b: [0, 1, 2, 3], c: [0, 1, 2, 3, 4] },
   ex: [
    { t: "mc", g: "Kabel und Funk", k: true, q: "Welcher Weg passt zu Ethernet über Kabel?", o: ["Ethernet-Interface → Kabel → Switch → Kabel → Ethernet-Interface des Ziels", "WLAN-Interface → Funk → Access Point → Ziel", "Ethernet-Interface → Router → Internet → Ziel", "Kabel → Access Point → Funk → Ziel"], a: 0, s: "Bei WLAN: WLAN-Interface → Funk → Access Point → (Kabel) Switch → Ziel mit Ethernet-Interface." },
    { t: "mc", g: "Kabel und Funk", k: true, q: "Was ist der wesentliche Unterschied zwischen Ethernet und WLAN?", o: ["Das Übertragungsmedium: Kabel gegenüber Funk", "WLAN braucht keine Adressen", "Ethernet kann keine IP-Adressen", "WLAN funktioniert nur im Internet"], a: 0, s: "Die Signale laufen anders, darüber (IP, TCP, Anwendung) bleibt alles gleich." },
    { t: "mc", g: "Kabel und Funk", q: "Kabel oder Funk übertragen nur Signale. Was muss ein Netz zusätzlich leisten?", o: ["Adressierung des Empfängers, Weiterleitung zum richtigen Gerät und Fehlererkennung", "Nur Strom liefern", "Die Daten verschlüsseln, sonst nichts", "Gar nichts mehr"], a: 0, s: "Dafür gibt es die höheren Schichten: MAC-Adresse und Switch (Schicht 2), IP und Router (Schicht 3), Port (Schicht 4)." },
    { t: "mc", g: "OSI-Modell", k: true, q: "Auf welcher OSI-Schicht arbeitet ein Switch?", o: ["Schicht 2, Sicherung (Frames, MAC-Adressen)", "Schicht 1, Bitübertragung", "Schicht 3, Vermittlung", "Schicht 7, Anwendung"], a: 0, s: "Der Switch wertet die Ziel-MAC-Adresse im Frame aus. Ein Router arbeitet auf Schicht 3 mit IP-Adressen." },
    { t: "mc", g: "OSI-Modell", k: true, q: "Was ist der Unterschied zwischen Schicht 1 und Schicht 2?", o: ["Schicht 1 überträgt Bits als Signale (Kabel, Funk). Schicht 2 bildet Frames mit MAC-Adressen und stellt sie im lokalen Netz zu (Switch)", "Schicht 1 ist IP, Schicht 2 ist TCP", "Schicht 1 ist für Programme, Schicht 2 für Kabel", "Es gibt keinen Unterschied"], a: 0, s: "Beispiele aus der Grafik: Schicht 1 Ethernetkabel, Funksignale. Schicht 2 Frames, MAC-Adresse, Switch." },
    { t: "mc", g: "OSI-Modell", k: true, q: "Ethernet wird durch WLAN ersetzt. Was ändert sich?", o: ["Schicht 1 (Funk statt Kabel) und das Verfahren auf Schicht 2. Die IP-Schicht bleibt nötig und unverändert", "Alle sieben Schichten", "Nur die IP-Adresse", "Nichts"], a: 0, s: "IP wird nicht überflüssig, denn MAC-Adressen gelten nur im lokalen Netz. Für andere Netze braucht man weiter IP." },
    { t: "mc", g: "OSI-Modell", q: "Auf welcher Schicht liegen TCP und UDP?", o: ["Schicht 4, Transport", "Schicht 3, Vermittlung", "Schicht 2, Sicherung", "Schicht 7, Anwendung"], a: 0, s: "Formelsammlung IT S. 40: Transport Layer, PDU Segment bzw. Datagram." },
    { t: "mc", g: "Frame und MAC", k: true, q: "In welcher Reihenfolge stehen die Teile im (vereinfachten) Ethernet-Frame?", o: ["Ziel-MAC-Adresse, Quell-MAC-Adresse, Nutzdaten", "Quell-MAC, Ziel-MAC, Nutzdaten", "Nutzdaten, Ziel-MAC, Quell-MAC", "IP-Adresse, MAC-Adresse, Port"], a: 0, s: "So auch im Ethernet-II-Header der Formelsammlung (S. 40): erst Ziel, dann Quelle, dann Typ und Daten, am Ende die Prüfsumme (FCS)." },
    { t: "mc", g: "Frame und MAC", k: true, q: "Was wird mit der Ziel-MAC-Adresse festgelegt?", o: ["Welches Gerät im lokalen Netz den Frame bekommen soll", "In welches Netz das Paket geht", "Welches Programm die Daten bekommt", "Wie schnell übertragen wird"], a: 0, s: "MAC-Adressen sind 48 Bit lang, geschrieben als 6 Hex-Bytes, z. B. 02:1A:2B:3C:4D:5E." },
    { t: "num", g: "Frame und MAC", q: "Wie viele Bit hat eine MAC-Adresse?", a: 48, s: "6 Bytes · 8 Bit = 48 Bit." },
    { t: "mc", g: "Switch", k: true, q: "Runde 1: A (Port 1) sendet einen Frame an C. Die MAC-Tabelle ist leer. Was passiert?", o: ["Der Switch lernt „A an Port 1“ und leitet an alle anderen Ports (2 und 3) weiter", "Der Switch lernt C und sendet nur an Port 3", "Der Switch verwirft den Frame", "Der Switch sendet zurück an Port 1"], a: 0, s: "Gelernt wird immer aus der <b>Quell</b>-MAC. Ist das Ziel unbekannt, wird geflutet." },
    { t: "mc", g: "Switch", k: true, q: "Runde 2: C antwortet A. Was passiert?", o: ["Der Switch lernt „C an Port 3“ und leitet gezielt nur an Port 1 weiter", "Er flutet an alle Ports", "Er lernt nichts", "Er sendet an Port 2"], a: 0, s: "A ist seit Runde 1 bekannt." },
    { t: "mc", g: "Switch", q: "Runde 3: A sendet an B (B war noch nie aktiv). Was passiert?", o: ["Nichts Neues gelernt (A schon bekannt), B unbekannt: Weiterleitung an Port 2 und 3", "Er lernt B an Port 2", "Nur an Port 2", "Der Frame wird verworfen"], a: 0, s: "Runde 4: B antwortet, der Switch lernt „B an Port 2“ und leitet nur an Port 1." },
    { t: "rev", g: "Switch", k: true, q: "Erkläre in drei Sätzen, wie ein Switch arbeitet.", s: "1. Er liest bei jedem Frame die Quell-MAC und merkt sich in der MAC-Tabelle, an welchem Port dieses Gerät hängt.<br>2. Er liest die Ziel-MAC und schaut in der Tabelle nach.<br>3. Ist das Ziel bekannt, leitet er nur an diesen Port, sonst an alle Ports außer dem Eingangsport." }
   ] },
 { n: 2, date: "", wd: "", title: "IP-Adressen, Subnetzmaske, Router", short: "#7 IP-Netze",
   goal: "Du kannst mit der UND-Verknüpfung die Netzadresse bestimmen, entscheiden ob zwei Geräte im selben Netz liegen und erklären, wann ein Gerät sein Gateway braucht und wie ARP und Router arbeiten.",
   blocks: [
    ["15", "skript", "<b>IP- und MAC-Adresse.</b> Wer wertet was aus?"],
    ["25", "skript", "<b>Netzadresse berechnen.</b> Subnetzmaske, Präfix /24 /25 /22, bitweises UND."],
    ["20", "skript", "<b>Gateway, ARP, Router.</b> Der Weg einer Nachricht in ein anderes Netz."],
    ["25", "ueben", "<b>Übungen</b> unten, Rechnungen auf Papier."],
    ["5", "test", "<b>Selbsttest.</b> 192.168.13.180/25 ohne Hilfe auf die Netzadresse bringen."]
   ],
   notes: [["tip", "Formelsammlung", "Aufbau der IPv4-Adresse mit Netz-ID, Host-ID, Netzadresse und Broadcast steht in der Formelsammlung IT auf S. 38."], ["warn", "Kleiner Fehler im Arbeitsblatt", "Beim zweiten Beispiel (192.168.13.180/25) steht unten „Die Adresse 192.168.13.70/25“. Gemeint ist 192.168.13.180/25, ihre Netzadresse ist 192.168.13.128."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["IP- und MAC-Adresse nach Aufgabe unterscheiden", "Eine Präfixlänge in eine Subnetzmaske umrechnen", "Die Netzadresse mit bitweisem UND berechnen", "Entscheiden, ob zwei Geräte im selben Netz liegen", "Gateway und ARP erklären", "Erklären, was ein Router am Paket ändert und was nicht"],
   groups: ["IP und MAC", "Subnetzmaske", "Netzadresse", "Gateway und ARP", "Router"],
   core: { b: [0, 1, 2, 3], c: [0, 1, 2, 3, 4, 5] },
   ex: [
    { t: "mc", g: "IP und MAC", k: true, q: "„Ein Router wertet sie aus, um das Zielnetz eines Pakets zu bestimmen.“ Welche Adresse?", o: ["IP-Adresse", "MAC-Adresse", "Port", "Domain"], a: 0, s: "Der Switch dagegen nutzt die MAC-Adresse, um im lokalen Netz zuzustellen." },
    { t: "mc", g: "IP und MAC", k: true, q: "„Ein Switch verwendet sie, um einen Ethernet-Frame im lokalen Netz weiterzuleiten.“ Welche Adresse?", o: ["MAC-Adresse", "IP-Adresse", "Subnetzmaske", "Port"], a: 0, s: "MAC = Schicht 2, IP = Schicht 3." },
    { t: "mc", g: "Subnetzmaske", k: true, q: "Welche Subnetzmaske gehört zu /25?", o: ["255.255.255.128", "255.255.255.0", "255.255.255.192", "255.255.254.0"], a: 0, s: "25 Einsen: drei volle Oktette (24) plus eine Eins im letzten Oktett, binär 10000000 = 128." },
    { t: "mc", g: "Subnetzmaske", k: true, q: "Welche Subnetzmaske gehört zu /22?", o: ["255.255.252.0", "255.255.255.252", "255.255.248.0", "255.255.254.0"], a: 0, s: "16 + 6 Einsen: drittes Oktett 11111100 = 252." },
    { t: "mc", g: "Subnetzmaske", q: "Welche Subnetzmaske gehört zu /27?", o: ["255.255.255.224", "255.255.255.240", "255.255.255.192", "255.255.255.128"], a: 0, s: "Drei Einsen im letzten Oktett: 11100000 = 224." },
    { t: "num", g: "Netzadresse", k: true, q: "192.168.13.180/25: Wie lautet das letzte Oktett der Netzadresse?", a: 128, s: "180 = 10110100, Maske 10000000. UND: 10000000 = 128. Netzadresse 192.168.13.128/25." },
    { t: "num", g: "Netzadresse", k: true, q: "192.168.13.70/25: Wie lautet das letzte Oktett der Netzadresse?", a: 0, s: "70 = 01000110, UND 10000000 = 0. Netzadresse 192.168.13.0/25. Also liegen .70 und .180 in <b>unterschiedlichen</b> Netzen." },
    { t: "num", g: "Netzadresse", k: true, q: "10.45.18.200/22: Wie lautet das dritte Oktett der Netzadresse?", a: 16, s: "Maske 255.255.252.0. 18 = 00010010, UND 11111100 = 00010000 = 16. Netzadresse 10.45.16.0/22." },
    { t: "num", g: "Netzadresse", k: true, q: "185.120.34.140/27: Wie lautet das letzte Oktett der Netzadresse?", a: 128, s: "Maske .224. 140 = 10001100, UND 11100000 = 10000000 = 128. Netzadresse 185.120.34.128/27." },
    { t: "num", g: "Netzadresse", q: "10.45.19.55/23: Wie lautet das dritte Oktett der Netzadresse?", a: 18, s: "Maske 255.255.254.0. 19 = 00010011, UND 11111110 = 00010010 = 18. Netzadresse 10.45.18.0/23." },
    { t: "mc", g: "Netzadresse", q: "Welche der Adressen A 10.45.18.200/22, B 192.168.1.100/24, C 185.120.34.140/27, D 10.45.19.55/23 liegen im selben Netz?", o: ["A und D: A liegt in D's Netz 10.45.18.0/23 und D in A's Netz 10.45.16.0/22", "A und B", "C und D", "Keine"], a: 0, s: "B und C haben ganz andere Netze. A und D erreichen sich direkt." },
    { t: "num", g: "Netzadresse", q: "Wie viele nutzbare Host-Adressen hat ein /24-Netz?", a: 254, s: "2⁸ = 256 Adressen, minus Netzadresse (alle Host-Bits 0) und Broadcast (alle Host-Bits 1) = 254. Die Formel 2^(32 − n) − 2 steht nicht in der Formelsammlung, Netz- und Broadcastadresse schon (S. 38)." },
    { t: "mc", g: "Netzadresse", q: "Wie lautet die Broadcast-Adresse von 192.168.1.0/24?", o: ["192.168.1.255", "192.168.1.0", "192.168.1.1", "255.255.255.0"], a: 0, s: "Alle Host-Bits auf 1 (Formelsammlung IT S. 38)." },
    { t: "mc", g: "Gateway und ARP", k: true, q: "Rechner A (192.168.13.11/24) will die MCU (192.168.14.11/24) erreichen. Warum braucht er ein Gateway?", o: ["Die MCU liegt in einem anderen Netz, also muss A das Paket an den Router (Gateway) im eigenen Netz schicken", "Weil die MCU keine MAC-Adresse hat", "Weil Switches keine Daten weiterleiten", "Er braucht keins"], a: 0, s: "Gateway von A: 192.168.13.1 (Router-Schnittstelle in Netz A). Das Gateway muss im eigenen Netz liegen." },
    { t: "mc", g: "Gateway und ARP", k: true, q: "Was macht ARP?", o: ["Es ermittelt zu einer IPv4-Adresse im lokalen Netz die passende MAC-Adresse", "Es löst Namen wie google.de in IP-Adressen auf", "Es vergibt IP-Adressen", "Es verschlüsselt Daten"], a: 0, s: "Frage ins lokale Netz: „Wer hat diese IP?“ Das Gerät antwortet mit seiner MAC. Namen in IP-Adressen übersetzt DNS." },
    { t: "mc", g: "Gateway und ARP", k: true, q: "A sendet an die MCU in einem anderen Netz. Welche IP-Adresse löst A per ARP auf?", o: ["Die des Gateways 192.168.13.1", "Die der MCU 192.168.14.11", "Die eigene", "Gar keine"], a: 0, s: "ARP funktioniert nur im lokalen Netz. Sendet A an C im eigenen Netz, löst A die IP von C auf." },
    { t: "mc", g: "Router", k: true, q: "Was bleibt auf dem Weg A → Router → MCU gleich, was ändert sich?", o: ["Die Ziel-IP bleibt 192.168.14.11, die MAC-Adressen ändern sich in jedem Netzabschnitt", "Die Ziel-IP ändert sich, die MAC bleibt gleich", "Beides bleibt gleich", "Beides ändert sich"], a: 0, s: "Abschnitt 1: Absender MAC A, Empfänger MAC der Router-Schnittstelle in Netz A. Abschnitt 2: Absender Router-Schnittstelle Netz B, Empfänger MAC der MCU." },
    { t: "mc", g: "Router", q: "Filius: A hat kein Gateway eingetragen und pingt 192.168.14.11. Ergebnis?", o: ["Keine Antwort (Ziel nicht erreichbar), weil A nicht weiß, wohin mit Paketen für fremde Netze", "Antwort, weil der Switch weiterleitet", "Antwort nur beim zweiten Mal", "Der Router antwortet stellvertretend"], a: 0, s: "Ping an 192.168.13.13 im eigenen Netz klappt dagegen auch ohne Gateway. Mit Gateway 192.168.13.1 klappt auch der Ping zur MCU." },
    { t: "rev", g: "Router", q: "Eine zweite MCU soll 192.168.14.20/24 bekommen und 192.168.13.12 anpingen können. Was musst du einstellen?", s: "IP-Adresse 192.168.14.20, Subnetzmaske 255.255.255.0 und als Gateway die Router-Schnittstelle im eigenen Netz: 192.168.14.1. Ohne Gateway erreicht sie das Netz 192.168.13.0/24 nicht." }
   ] },
 { n: 3, date: "", wd: "", title: "Private Adressen, TCP, UDP, Ports, DNS", short: "#8 zum Zielprogramm",
   goal: "Du kannst private Adressbereiche nennen, TCP und UDP unterscheiden, Ports und DNS erklären und den kompletten Weg einer Nachricht bis zum Zielprogramm durch alle Schichten beschreiben.",
   blocks: [
    ["15", "skript", "<b>Private IPv4-Adressen.</b> Drei Bereiche, Probleme bei doppelten Adressen."],
    ["20", "skript", "<b>TCP, UDP, Ports, DNS.</b> Wer bringt die Daten zum richtigen Programm?"],
    ["20", "skript", "<b>Verpacken nach OSI.</b> TEMP=21.7 von der MCU zum Rechner."],
    ["25", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Die Port-Tabelle aus dem Kopf aufschreiben."]
   ],
   notes: [["tip", "Formelsammlung", "Private Adressbereiche: Formelsammlung IT S. 39. TCP- und UDP-Header: S. 41 und 42. Ports für HTTP und MQTT: S. 43."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Die drei privaten IPv4-Bereiche nennen", "Erklären, warum doppelte Adressen beim Verbinden ein Problem sind", "TCP und UDP unterscheiden", "Die wichtigsten Ports nennen", "Erklären, was DNS macht", "Den Weg von TEMP=21.7 durch alle Schichten beschreiben"],
   groups: ["Private Adressen", "TCP und UDP", "Ports und DNS", "Verpacken"],
   core: { b: [0, 1, 2, 3], c: [0, 2, 3, 4, 5] },
   ex: [
    { t: "mc", g: "Private Adressen", k: true, q: "Welcher Bereich ist privat?", o: ["172.16.0.0 bis 172.31.255.255", "172.32.0.0 bis 172.40.255.255", "11.0.0.0 bis 11.255.255.255", "193.168.0.0 bis 193.168.255.255"], a: 0, s: "Privat: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 (Formelsammlung IT S. 39)." },
    { t: "mc", g: "Private Adressen", k: true, q: "Was gilt für private Adressen?", o: ["Sie werden nicht im öffentlichen Internet geroutet und können in vielen getrennten Netzen gleichzeitig verwendet werden", "Sie sind weltweit einmalig", "Sie gelten nur für Server", "Sie haben keine Subnetzmaske"], a: 0, s: "Innerhalb eines Netzes muss jede Adresse trotzdem eindeutig sein." },
    { t: "mc", g: "Private Adressen", q: "Zwei Heimnetze nutzen beide 192.168.0.0/16 und haben je einen Rechner 192.168.1.20. Sie sollen verbunden werden. Problem?", o: ["Die Adresse ist doppelt, Pakete an 192.168.1.20 sind nicht eindeutig zuzuordnen", "Kein Problem", "Private Adressen können nie verbunden werden", "Die Subnetzmaske ist zu kurz"], a: 0, s: "Lösungen: Ein Netz bekommt einen anderen Bereich (z. B. 10.0.0.0/8 oder 192.168.2.0/24) und beide werden über einen Router verbunden, oder ein Rechner bekommt eine andere, freie Adresse." },
    { t: "mc", g: "TCP und UDP", k: true, q: "Was ist der Unterschied zwischen TCP und UDP?", o: ["TCP: zuverlässige, geordnete Übertragung mit Verbindung. UDP: keine Garantie, dass alles oder in Reihenfolge ankommt, dafür schnell", "TCP ist für Funk, UDP für Kabel", "UDP ist verschlüsselt, TCP nicht", "Kein Unterschied"], a: 0, s: "UDP nutzt man z. B. für DNS-Anfragen oder Streaming, TCP für HTTP und MQTT." },
    { t: "mc", g: "Ports und DNS", k: true, q: "Was bestimmt der Port in 192.168.14.11:5555?", o: ["Den Dienst bzw. das Programm auf dem Zielrechner", "Den Anschluss am Switch", "Das Netz", "Die MAC-Adresse"], a: 0, s: "Nicht mit dem Port eines Switches verwechseln." },
    { t: "num", g: "Ports und DNS", k: true, q: "Welchen Port nutzt HTTPS?", a: 443, s: "HTTP 80, HTTPS 443, MQTT 1883 (unverschlüsselt), MQTT verschlüsselt 8883, SSH 22, DNS 53." },
    { t: "num", g: "Ports und DNS", k: true, q: "Welchen Port nutzt MQTT unverschlüsselt?", a: 1883, s: "Formelsammlung IT S. 43, dort auch 8883 (verschlüsselt), 8884 (mit Client-Zertifikat) und 8080 (über WebSockets)." },
    { t: "num", g: "Ports und DNS", q: "Welchen Port nutzt DNS?", a: 53, s: "SSH 22, Minecraft-Server 25565." },
    { t: "mc", g: "Ports und DNS", k: true, q: "Was macht DNS?", o: ["Es löst einen Namen wie google.de in eine IP-Adresse auf", "Es findet die MAC-Adresse zu einer IP", "Es vergibt Ports", "Es routet Pakete"], a: 0, s: "MAC zu IP macht ARP." },
    { t: "mc", g: "Ports und DNS", q: "Der Echo-Server auf der MCU läuft auf Port 55555. A verbindet sich zu Port 55556. Was passiert?", o: ["Keine Verbindung, weil auf Port 55556 kein Programm lauscht", "Es klappt trotzdem", "Der Router leitet auf 55555 um", "Die MCU startet neu"], a: 0, s: "Ist der Server angehalten, scheitert auch die Verbindung zu 55555." },
    { t: "rev", g: "Verpacken", k: true, q: "Die MCU (192.168.14.11/24, MAC EE:EE:EE:EE:EE:01) schickt TEMP=21.7 per TCP/IP an Rechner X (192.168.14.20/24, MAC DD:DD:DD:DD:DD:02) im selben Netz. Beschreibe das Verpacken nach OSI.", s: "Schicht 7: Anwendungsdaten TEMP=21.7.<br>Schicht 4: TCP-Segment mit Quellport (z. B. 49152) und Zielport des Programms (z. B. 55555).<br>Schicht 3: IP-Paket, Quell-IP 192.168.14.11, Ziel-IP 192.168.14.20.<br>Schicht 2: Ethernet-Frame, Quell-MAC EE:EE:EE:EE:EE:01, Ziel-MAC DD:DD:DD:DD:DD:02 (gleiches Netz, also direkt).<br>Schicht 1: als Bits über Kabel oder Funk." },
    { t: "rev", g: "Verpacken", k: true, q: "A (192.168.13.11) schickt TEMP=21.7 an den Echo-Server der MCU (192.168.14.11:55555) über den Router (192.168.13.1 / 192.168.14.1). Fülle die Tabelle aus.", s: "Rechner A erstellt Nachricht: Anwendungsdaten TEMP=21.7.<br>Transportprotokoll: TCP, Zielport 55555.<br>IP-Paket: Quell-IP 192.168.13.11, Ziel-IP 192.168.14.11.<br>Ziel des Ethernet-Frames von A: MAC der Router-Schnittstelle 192.168.13.1 (Gateway).<br>Switch im Netz von A: leitet den Frame anhand der Ziel-MAC weiter.<br>Router: entscheidet anhand der Ziel-IP bzw. Netzadresse, in welches Netz weitergeleitet wird.<br>MCU: Der Port 55555 führt zum Echo-Server-Programm." }
   ] },
 { n: 4, date: "", wd: "", title: "Internet of Things", short: "#9 IoT, HTTP, MQTT",
   goal: "Du kannst IoT und M2M erklären, Sensoren und Aktoren im Smart Home nennen, WiFi und Bluetooth vergleichen und HTTP und MQTT mit Vor- und Nachteilen gegenüberstellen.",
   blocks: [
    ["15", "skript", "<b>Internet der Dinge.</b> M2M, Fernüberwachung, Fernsteuerung, Fernwartung, Smart Home."],
    ["15", "skript", "<b>Protokolle.</b> HTTP, MQTT, CoAP auf Schicht 7, WiFi, Bluetooth, Zigbee darunter."],
    ["20", "skript", "<b>HTTP gegen MQTT.</b> Request/Response gegen Publish/Subscribe mit Broker."],
    ["20", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Je drei Vor- und Nachteile von HTTP und MQTT aufzählen."]
   ],
   notes: [["tip", "Formelsammlung", "MQTT mit Topicstruktur, Wildcards (# und +), Qualitätsstufen und Ports steht in der Formelsammlung IT auf S. 42 und 43."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Internet der Dinge und M2M erklären", "Je drei Sensoren und Aktoren im Smart Home nennen", "WiFi und Bluetooth vergleichen", "Das Prinzip von HTTP und MQTT beschreiben", "Vor- und Nachteile von HTTP und MQTT nennen", "MQTT-Wildcards und QoS erklären"],
   groups: ["IoT", "Funk", "HTTP und MQTT", "MQTT im Detail"],
   core: { b: [0, 1, 2, 3], c: [0, 1, 2, 3, 4] },
   ex: [
    { t: "mc", g: "IoT", k: true, q: "Was ist das Kennzeichen des Internet of Things?", o: ["Gegenstände vernetzen sich und tauschen Informationen und Steuerbefehle aus, ohne dass ein Mensch eingreift (M2M)", "Menschen surfen mit Computern im Internet", "Nur Smartphones sind online", "Alles läuft über Kabel"], a: 0, s: "Typisch: Fernüberwachung, Fernsteuerung, Fernwartung." },
    { t: "mc", g: "IoT", k: true, q: "Welches ist ein Aktor im Smart Home?", o: ["Rollladenmotor", "Temperatursensor", "Bewegungsmelder", "Fensterkontakt"], a: 0, s: "Aktoren tun etwas (Heizungsventil, Lampe, Türschloss, Steckdose). Sensoren messen (Temperatur, Bewegung, Helligkeit, Feuchte, Rauch)." },
    { t: "mc", g: "IoT", q: "Welches Beispiel ist eine M2M-Steuerung im Smart Home?", o: ["Das Heizungsventil schließt automatisch, wenn der Fensterkontakt „offen“ meldet", "Du schaltest das Licht am Schalter", "Du schreibst eine Nachricht", "Du öffnest die Tür mit dem Schlüssel"], a: 0, s: "Weitere: Rollläden fahren bei starkem Wind hoch, Licht geht bei Bewegung an." },
    { t: "mc", g: "IoT", q: "Warum wurde MQTT 1999 entwickelt?", o: ["Um tausende Messstationen einer Ölpipeline über unzuverlässige Satellitenverbindungen mit wenig Energie zu überwachen", "Für Webseiten", "Für Online-Spiele", "Für E-Mails"], a: 0, s: "Andy Stanford-Clark (IBM) und Arlen Nipper (Arcom)." },
    { t: "mc", g: "Funk", k: true, q: "Wofür eignet sich Bluetooth im Smart Home besonders?", o: ["Batteriebetriebene Sensoren und Geräte in der Nähe, z. B. Türschloss oder Thermostat", "Videoüberwachung mit Livestream", "Smart-TV-Streaming", "Geräte in 500 m Entfernung"], a: 0, s: "Bluetooth: wenig Strom, robust, sicher, aber bis ca. 150 m und begrenzte Datenrate. WiFi: einfache Bereitstellung, aber hoher Stromverbrauch, gut für Kameras, TV, Geräte mit Netzteil." },
    { t: "mc", g: "Funk", q: "Welcher Nachteil gehört zu WiFi?", o: ["Hoher Stromverbrauch", "Begrenzte Reichweite bis 150 m", "Begrenzte Datenrate", "Teure Infrastruktur"], a: 0, s: "Vorteile von WiFi: geringe Infrastrukturkosten, einfache Bereitstellung ohne Kabel." },
    { t: "mc", g: "HTTP und MQTT", k: true, q: "Wie funktioniert HTTP?", o: ["Client-Server: Der Client schickt einen Request (GET/POST), der Server antwortet mit einer Response", "Publish/Subscribe über einen Broker", "Der Server sendet ungefragt an alle", "Nur über UDP"], a: 0, s: "HTTP ist zustandslos und nutzt TCP (Port 80 bzw. 443)." },
    { t: "mc", g: "HTTP und MQTT", k: true, q: "Wie funktioniert MQTT?", o: ["Geräte veröffentlichen (publish) Werte unter einem Topic an einen zentralen Server (Broker). Wer das Topic abonniert (subscribe), bekommt die Werte", "Jeder Sensor fragt jeden anderen direkt ab", "Wie HTTP mit GET und POST", "Über Bluetooth ohne Server"], a: 0, s: "Der Broker verteilt die Nachrichten." },
    { t: "mc", g: "HTTP und MQTT", k: true, q: "Was ist der größte Nachteil von HTTP im IoT?", o: ["Der große Overhead: viel mehr Daten als die eigentliche Nutzlast, das kostet Energie und Bandbreite", "Es ist nicht verbreitet", "Man kann keine Daten senden", "Es braucht einen Broker"], a: 0, s: "Außerdem überträgt HTTP vor allem unidirektional (Client fragt, Server antwortet)." },
    { t: "mc", g: "HTTP und MQTT", q: "Welcher Nachteil gehört zu MQTT?", o: ["Man braucht einen zentralen Broker, fällt er aus, kommunizieren die Geräte nicht mehr", "Hoher Overhead", "Funktioniert nicht in unzuverlässigen Netzen", "Nur wenige Geräte möglich"], a: 0, s: "Vorteile von MQTT: wenig Overhead, ressourcenschonend, skalierbar für tausende Geräte, zuverlässig in schlechten Netzen, Open Source." },
    { t: "mc", g: "MQTT im Detail", k: true, q: "Was abonniert Wohnung/+/Temperatur?", o: ["Die Temperatur aller Räume eine Ebene unter Wohnung, z. B. Wohnung/Küche/Temperatur", "Alles unter Wohnung", "Nur Wohnung/Temperatur", "Nichts"], a: 0, s: "+ ist die Single-Level-Wildcard, # die Multi-Level-Wildcard (z. B. Wohnung/Wohnzimmer/# für alles im Wohnzimmer). Formelsammlung IT S. 42." },
    { t: "mc", g: "MQTT im Detail", q: "Was bedeutet QoS 1 bei MQTT?", o: ["Die Nachricht kommt mindestens einmal an, eventuell doppelt", "Höchstens einmal, ohne Bestätigung", "Genau einmal", "Gar nicht"], a: 0, s: "QoS 0: höchstens einmal. QoS 1: mindestens einmal. QoS 2: genau einmal (aufwendigster Handshake)." },
    { t: "rev", g: "MQTT im Detail", k: true, q: "Vergleiche HTTP und MQTT in einer Tabelle: Prinzip, je zwei Vor- und Nachteile.", s: "<b>HTTP</b>: Client-Server, Request und Response. + sehr verbreitet, einfach zu implementieren, viele kennen es. − großer Overhead, mehr Ressourcen, vor allem unidirektional.<br><b>MQTT</b>: Publish/Subscribe über einen Broker mit Topics. + wenig Overhead und Energie, skalierbar, zuverlässig auch in schlechten Netzen. − Broker nötig (Ausfallpunkt), für große Dateien wie Bilder weniger geeignet." }
   ] },
 { n: 5, date: "", wd: "", title: "HTTP im Detail und Webserver", short: "#10, #11 HTTP",
   goal: "Du kannst HTTP-Request und -Response mit Header und Statuscodes aufbauen, GET und POST unterscheiden, Argumente aus einer URL herauslesen, die Content-Length bestimmen und einen einfachen Webserver auf der MCU verstehen.",
   blocks: [
    ["15", "skript", "<b>Request und Response.</b> Aufbau, Header, Statuscodes, URL."],
    ["20", "skript", "<b>GET und POST.</b> Argumente in der URL oder im Body, URL-Kodierung, Content-Length."],
    ["20", "skript", "<b>Webserver auf der MCU.</b> snprintf_P mit Platzhaltern, Handler, LED steuern."],
    ["25", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Einen GET-Request für /index.php auf wms-hn.de aufschreiben."]
   ],
   notes: [["tip", "Formelsammlung", "HTTP mit URL-Aufbau, Ports, Request, Response, Header und Statuscodes steht in der Formelsammlung IT auf S. 43 und 44."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Einen HTTP-Request und eine Response aufbauen", "Die Statuscode-Bereiche nennen", "GET und POST mit Vor- und Nachteilen vergleichen", "Argumente aus einer GET-URL herauslesen", "Die Content-Length bestimmen", "Formatierungszeichen und Handler im MCU-Webserver erklären"],
   groups: ["Request und Response", "GET und POST", "Webserver"],
   core: { b: [0, 1, 2, 3], c: [0, 1, 2, 3, 4] },
   ex: [
    { t: "mc", g: "Request und Response", k: true, q: "Wie lautet die erste Zeile eines Requests für /index.php?", o: ["GET /index.php HTTP/1.1", "HTTP/1.1 200 OK", "Host: wms-hn.de", "POST wms-hn.de"], a: 0, s: "Request-Zeile: Methode, Pfad, Protokoll. Danach Header wie Host: wms-hn.de, User-Agent, Accept, Connection." },
    { t: "mc", g: "Request und Response", k: true, q: "Was bedeutet der Statuscode 404?", o: ["Not Found, das Dokument fehlt", "OK", "Moved Permanently", "Serverfehler"], a: 0, s: "1xx Information, 2xx erfolgreich (200 OK), 3xx umgeleitet (301, 302), 4xx Fehlen des Dokuments (403 Forbidden, 404 Not Found), 5xx Serverfehler. Formelsammlung IT S. 44." },
    { t: "mc", g: "Request und Response", q: "Welcher Header nennt den Domain-Namen des Servers?", o: ["Host", "User-Agent", "Accept", "Referrer"], a: 0, s: "User-Agent: Kennung des Clients. Accept: welche Inhaltstypen der Client verarbeiten kann. Referrer: von wo verlinkt wurde." },
    { t: "mc", g: "Request und Response", q: "Was bewirkt Connection: keep-alive?", o: ["Die Verbindung bleibt offen, weitere Requests an denselben Server laufen darüber", "Die Verbindung wird sofort geschlossen", "Der Server bleibt angeschaltet", "Die Seite wird zwischengespeichert"], a: 0, s: "Seit HTTP/1.1 Standard." },
    { t: "mc", g: "GET und POST", k: true, q: "GET /umrechnen.html?suche=aktueller+kurs&quellwaehrung=USD&zielwaehrung=EUR. Wie viele Argumente werden übergeben?", o: ["3", "4", "2", "1"], a: 0, s: "suche = aktueller kurs (das + steht für ein Leerzeichen), quellwaehrung = USD, zielwaehrung = EUR. Die Tabelle im Arbeitsblatt hat vier Zeilen, eine bleibt leer." },
    { t: "mc", g: "GET und POST", k: true, q: "Gleicher Request mit Host: www.waehrungsrechner.de. Welche Ressource wird angefordert?", o: ["/umrechnen.html, also eine HTML-Datei", "www.waehrungsrechner.de", "USD", "/suche"], a: 0, s: "Zielhost ist www.waehrungsrechner.de." },
    { t: "mc", g: "GET und POST", k: true, q: "Wo stehen bei POST die Argumente?", o: ["Im Rumpf (Body) der Nachricht, nicht in der URL", "In der URL nach dem ?", "Im Host-Header", "Gar nicht"], a: 0, s: "Dazu kommen die Header Content-Type: application/x-www-form-urlencoded und Content-Length." },
    { t: "mc", g: "GET und POST", k: true, q: "Welcher Nachteil gehört zu GET?", o: ["Passwörter und Daten stehen sichtbar in der URL und im Browserverlauf, auch bei HTTPS", "Man kann keine Argumente senden", "Kompliziert umzusetzen", "Funktioniert nur mit Bildern"], a: 0, s: "Vorteil GET: einfach, Links mit Argumenten lassen sich speichern und teilen. POST: große Datenmengen möglich, nicht in der URL, aber komplizierter." },
    { t: "num", g: "GET und POST", k: true, q: "Wie groß ist die Content-Length für den Body suche=aktueller+kurs&quellwaehrung=USD&zielwaehrung=EUR?", a: 55, s: "Zeichen zählen: suche=aktueller+kurs (20) + & (1) + quellwaehrung=USD (17) + & (1) + zielwaehrung=EUR (16) = 55 Bytes." },
    { t: "num", g: "GET und POST", q: "YouTube per POST: Body v=_ylSELcmugI&list=PL-rla4Mhgtx-hbMQlC2ubXeoXekYv4HMb. Content-Length?", a: 53, s: "v= (2) + Video-ID (11) + & (1) + list= (5) + Playlist-ID (34) = 53. Die Content-Length ist die Anzahl der Bytes im Body." },
    { t: "mc", g: "Webserver", k: true, q: "Welches Formatierungszeichen gibst du in der HTML-Vorlage für die Ganzzahl page_requests an?", o: ["%d", "%f", "%s", "%%"], a: 0, s: "%d Ganzzahl, %f Gleitkomma, %.2f zwei Nachkommastellen, %s C-String, %c Zeichen, %% Prozentzeichen." },
    { t: "mc", g: "Webserver", q: "Warum musst du in CSS innerhalb der Vorlage width:50%% statt 50% schreiben?", o: ["Weil snprintf_P das % als Beginn eines Platzhalters liest, %% ergibt ein echtes %", "Weil CSS das verlangt", "Weil sonst die Seite rot wird", "Gar nicht nötig"], a: 0, s: "Steht so als Hinweis im Arbeitsblatt." },
    { t: "mc", g: "Webserver", k: true, q: "Wo erhöhst du page_requests, und was passiert nach einem Reset?", o: ["In handleRoot() vor dem Senden der Seite. Nach einem Reset beginnt der Zähler wieder bei 0, weil er nur im RAM liegt", "In setup(), er zählt nach Reset weiter", "In loop(), er zählt nach Reset weiter", "Gar nicht"], a: 0, s: "Jeder Aufruf der Startseite ruft den Handler auf." },
    { t: "mc", g: "Webserver", k: true, q: "Du rufst /led_toggle direkt im Browser auf und lädst die Seite mehrmals neu. Was passiert?", o: ["Bei jedem Neuladen wird /led_toggle erneut angefordert, der Handler läuft wieder und die LED wechselt jedes Mal", "Die LED bleibt an", "Nichts", "Der Server stürzt ab"], a: 0, s: "Jede angeforderte Ressource ist einem registrierten Handler zugeordnet (z. B. server.on(\"/led_toggle\", handleLEDToggle) in setup()). Neu laden heißt: gleicher Request, gleicher Handler." },
    { t: "rev", g: "Webserver", q: "Was müssen handleLEDEin(), handleLEDAus() und handleLEDToggle() jeweils tun?", s: "1. led_status setzen (HIGH, LOW bzw. !led_status).<br>2. digitalWrite(PA5, led_status) ausgeben.<br>3. Die aktualisierte Seite getRootPage() mit Statuscode 200 an den Client senden.<br>Dazu in setup() jeden Handler mit seiner Ressource registrieren, die Namen müssen zu den Hyperlinks passen." }
   ] },
 { n: 6, date: "", wd: "", title: "SPI-Grundlagen", short: "#1, #2 SPI-Bus",
   goal: "Du kannst den SPI-Bus mit Master, Slave und Leitungen erklären, Standard und Daisy Chain unterscheiden, die vier SPI-Modi zuordnen, den Clock-Divider wählen und eine Übertragung programmieren.",
   blocks: [
    ["15", "skript", "<b>Aufbau.</b> Master-Slave, SCLK, MOSI, MISO, CS, Standard und Daisy Chain."],
    ["20", "skript", "<b>Eigenschaften und Modi.</b> Seriell, synchron, Vollduplex, CPOL, CPHA, MSB-first."],
    ["20", "skript", "<b>Programmieren.</b> SPI.begin, Bitorder, Clock Divider, Data Mode, transfer."],
    ["25", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Die Tabelle der vier SPI-Modi aufschreiben."]
   ],
   notes: [["tip", "Lokale Formelsammlung S. 17", "Dort stehen die Signale (MOSI, MISO, SS/CS, alte und neue Namen), die Tabelle der vier SPI-Modi und alle SPI-Befehle mit Beispielen zum Schreiben und Lesen. Die Datenblätter der Bausteine bekommt ihr dazu, die musst du nicht auswendig können."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Die vier SPI-Leitungen mit Richtung nennen", "Standard und Daisy Chain unterscheiden", "Die Eigenschaften des SPI-Busses nennen", "CPOL, CPHA und die vier Modi zuordnen", "Den Clock-Divider für eine maximale Frequenz bestimmen", "Eine SPI-Übertragung in setup() und loop() programmieren"],
   groups: ["Aufbau", "Eigenschaften", "Modi", "Programmieren"],
   core: { b: [0, 1, 2, 3], c: [0, 1, 2, 3, 4, 5] },
   ex: [
    { t: "mc", g: "Aufbau", k: true, q: "Wofür steht MOSI (neu COPI)?", o: ["Master Out Slave In: Daten vom Master zum Slave", "Master In Slave Out", "Takt vom Master", "Auswahl des Slaves"], a: 0, s: "MISO (CIPO): Daten vom Slave zum Master. SCLK: Takt vom Master. CS/SS: Chip Select, wählt den Slave aus." },
    { t: "mc", g: "Aufbau", k: true, q: "Wie wählt der Master beim Standard-Schema einen Slave aus?", o: ["Er zieht die Chip-Select-Leitung dieses Slaves auf LOW (aktiv-LOW)", "Er sendet eine Adresse wie bei I²C", "Er schaltet die anderen Slaves aus", "Über MOSI mit einem Namen"], a: 0, s: "SPI hat keine Adressen. Jeder Slave hat eine eigene CS-Leitung, darum begrenzt die Zahl der CS-Leitungen die Zahl der Slaves." },
    { t: "mc", g: "Aufbau", q: "Was kennzeichnet die Daisy Chain?", o: ["Alle Slaves teilen sich eine CS-Leitung, MISO eines Slaves ist mit MOSI des nächsten verbunden, die Daten werden durchgeschoben", "Jeder Slave hat eine eigene CS-Leitung", "Es gibt mehrere Master", "Die Slaves sind über Funk verbunden"], a: 0, s: "Beispiel: programmierbare Lichterkette. Standard: Sensoren, Displays, Speicher." },
    { t: "mc", g: "Eigenschaften", k: true, q: "Welche Busart ist SPI?", o: ["Seriell, synchron, bidirektional über zwei Leitungen, Vollduplex", "Parallel, asynchron, Simplex", "Seriell, asynchron, Halbduplex", "Parallel, synchron, unidirektional"], a: 0, s: "Synchron, weil der Master den Takt vorgibt. Vollduplex, weil MOSI und MISO gleichzeitig übertragen." },
    { t: "mc", g: "Eigenschaften", k: true, q: "Was ist in der Praxis meistens festgelegt?", o: ["CS ist aktiv-LOW und es wird MSB-first übertragen", "CS ist aktiv-HIGH und LSB-first", "Es gibt keinen Takt", "Nur ein Slave pro Bus"], a: 0, s: "MSB-first: bei 1000 0000 wird die 1 zuerst gesendet." },
    { t: "mc", g: "Modi", k: true, q: "Was bedeutet CPOL = 0?", o: ["SCLK ist im Ruhezustand LOW", "SCLK ist im Ruhezustand HIGH", "Daten bei der zweiten Flanke", "CS ist aktiv-HIGH"], a: 0, s: "CPHA = 0: Daten werden bei der ersten Taktflanke gelesen und bei der zweiten geschrieben." },
    { t: "mc", g: "Modi", k: true, q: "Welche Einstellung hat SPI_MODE0?", o: ["CPOL 0, CPHA 0, Daten lesen bei steigender Flanke, schreiben bei fallender", "CPOL 1, CPHA 1", "CPOL 0, CPHA 1, lesen bei fallender Flanke", "CPOL 1, CPHA 0"], a: 0, s: "Lokale Formelsammlung S. 17: MODE0 0/0 Output Falling, Capture Rising. MODE1 0/1 Output Rising, Capture Falling. MODE2 1/0 Output Rising, Capture Falling. MODE3 1/1 Output Falling, Capture Rising." },
    { t: "mc", g: "Modi", q: "Bei welchem Modus werden Daten bei fallender Flanke gelesen und der Takt ruht HIGH?", o: ["SPI_MODE2", "SPI_MODE0", "SPI_MODE1", "SPI_MODE3"], a: 0, s: "MODE2: CPOL 1, CPHA 0, Capture Falling." },
    { t: "num", g: "Programmieren", k: true, q: "Ein Slave darf höchstens 3 MHz. Der Controller läuft mit 32 MHz. Welcher Clock-Divider (Zweierpotenz) ist der kleinste erlaubte?", a: 16, s: "32/8 = 4 MHz ist zu viel, 32/16 = 2 MHz passt. Also SPI_CLOCK_DIV16." },
    { t: "num", g: "Programmieren", q: "Mit SPI_CLOCK_DIV4 bei 32 MHz: Welche SPI-Frequenz in MHz?", a: 8, s: "32 MHz / 4 = 8 MHz, so auch das Beispiel im Arbeitsblatt #3." },
    { t: "mc", g: "Programmieren", k: true, q: "Was gehört in setup(), um SPI wie in der Formelsammlung zu starten?", o: ["SPI.begin(); SPI.setBitOrder(MSBFIRST); SPI.setClockDivider(SPI_CLOCK_DIV32); SPI.setDataMode(SPI_MODE0); dazu pinMode(CS, OUTPUT) und digitalWrite(CS, HIGH)", "Nur SPI.transfer()", "Serial.begin(115200) reicht", "SPI.end()"], a: 0, s: "CS im Ruhezustand HIGH, weil aktiv-LOW." },
    { t: "mc", g: "Programmieren", k: true, q: "In welcher Reihenfolge schreibst du drei Bytes an einen Slave?", o: ["digitalWrite(CS, LOW); SPI.transfer(b1); SPI.transfer(b2); SPI.transfer(b3); digitalWrite(CS, HIGH);", "SPI.transfer zuerst, dann CS LOW", "CS HIGH, transfer, CS LOW", "Ohne CS"], a: 0, s: "Beispiel aus deiner Analyse: 0x40, 0x09, 0x02 an den IO-Expander (Opcode schreiben, Register GPIO, Wert)." },
    { t: "mc", g: "Programmieren", q: "Welcher Baustein ist der MCP4822 auf dem Demoboard?", o: ["12-bit DAC mit zwei Ausgängen", "12-bit ADC", "8-bit IO-Expander", "EEPROM"], a: 0, s: "25LC020: EEPROM (2 Kbit). MCP3201: 12-bit ADC. MCP23S08: 8-bit IO-Expander. Außerdem TC77 Temperatursensor, MCP41010 Digitalpoti, MCP6S92 Verstärker." }
   ] },
 { n: 7, date: "", wd: "", title: "IO-Expander, DAC und ADC", short: "#3 bis #5 Bausteine",
   goal: "Du kannst den IO-Expander konfigurieren, für den DAC die Ausgangsspannung und die beiden Datenbytes berechnen und beim ADC LSB, Wandelwert und das Zusammensetzen der Bytes erklären und programmieren.",
   blocks: [
    ["15", "skript", "<b>IO-Expander MCP23S08.</b> Richtung setzen, Bitmuster ausgeben."],
    ["25", "skript", "<b>DAC MCP4822.</b> Formel, Konfigurationsbits, 12-bit-Wert, setzeDAC()."],
    ["25", "skript", "<b>ADC MCP3201.</b> LSB, Wandelwert, Spannungsbereich, zwei Bytes zusammensetzen."],
    ["25", "ueben", "<b>Übungen</b> unten, Rechnungen auf Papier."],
    ["5", "test", "<b>Selbsttest.</b> 1,5 V am DAC: die beiden Bytes ohne Hilfe."]
   ],
   notes: [["tip", "Lokale Formelsammlung S. 15", "Anzahl der Stufen 2ⁿ, kleinste Spannungsstufe U_LSB = U_VCC / 2ⁿ, Wandelwert x = U_e / U_VCC · (2ⁿ − 1) und die map()-Funktion stehen dort. Die Bit-Belegung von DAC und ADC steht im Datenblatt, das ihr bekommt."], ["warn", "Deine Lösung zu #5", "Bei „Clock Divider“ hast du 1,6 MHz eingetragen. Das ist die maximale Taktfrequenz des MCP3201 bei 5 V, gefragt ist aber der Teiler. Bei 3,3 V liegt das Maximum niedriger (etwa 1 MHz). Mit 32 MHz Systemtakt ist SPI_CLOCK_DIV64 (500 kHz) sicher, DIV32 (1 MHz) liegt an der Grenze."]],
   vids: [], links: [["Zur Probeklausur", "#klausur"]],
   checks: ["Den IO-Expander als Ausgang konfigurieren und ein Bitmuster ausgeben", "Die Ausgangsspannung des DAC berechnen", "Die Bits A/B, GA und SHDN erklären", "Die beiden Datenbytes für einen DAC-Wert bilden", "LSB-Größe und Wandelwert beim ADC berechnen", "Die zwei ADC-Bytes zu einem 12-bit-Wert zusammensetzen"],
   groups: ["IO-Expander", "DAC", "ADC"],
   core: { b: [0, 1, 2, 3], c: [0, 1, 2, 3, 4, 5] },
   ex: [
    { t: "mc", g: "IO-Expander", k: true, q: "Was muss man allgemein tun, um einen Port als Ausgang zu nutzen?", o: ["Erst die Richtung auf Ausgang setzen, dann den Wert schreiben", "Nur den Wert schreiben", "Nur den Takt einschalten", "Den Port auf Eingang lassen"], a: 0, s: "Beim MCP23S08 heißt das Richtungsregister IODIR (Adresse 0x00, eine 0 bedeutet Ausgang)." },
    { t: "mc", g: "IO-Expander", k: true, q: "Welche drei Bytes konfigurieren alle 8 Pins des MCP23S08 als Ausgang?", o: ["0x40, 0x00, 0x00 (Opcode schreiben, Register IODIR, alle Bits 0)", "0x41, 0x00, 0xFF", "0x40, 0x09, 0xFF", "0x00, 0x00, 0x00"], a: 0, s: "Opcode 0100 0 A1 A0 R/W: mit A1 = A0 = 0 und Schreiben ist das 0100 0000 = 0x40, Lesen wäre 0x41." },
    { t: "mc", g: "IO-Expander", k: true, q: "Wie gibst du das Bitmuster 0000 0010 am GPIO aus?", o: ["0x40, 0x09, 0x02 (Opcode, Register GPIO, Wert)", "0x09, 0x40, 0x02", "0x40, 0x00, 0x02", "0x02"], a: 0, s: "Genau die drei Bytes, die du im Impulsdiagramm in #1 herausgelesen hast." },
    { t: "num", g: "DAC", k: true, q: "MCP4822, Gain 1, Wert 1011 0100 1010₂. Welche Spannung in V? (drei Nachkommastellen)", a: 1.445, s: "1011 0100 1010₂ = 0xB4A = 2890. V_out = 2,048 V · 2890 / 2¹² · 1 ≈ 1,445 V. (Deine Lösung stimmt.)" },
    { t: "num", g: "DAC", k: true, q: "Gleicher Wert mit Gain 2. Spannung in V? (zwei Nachkommastellen)", a: 2.89, s: "Doppelt so viel: ≈ 2,89 V." },
    { t: "mc", g: "DAC", k: true, q: "Was bedeuten A/B und SHDN?", o: ["A/B: 0 schreibt auf DAC A, 1 auf DAC B. SHDN: 1 Ausgang aktiv, 0 abgeschaltet", "A/B: Gain, SHDN: Takt", "A/B: 1 ist DAC A", "SHDN: 1 schaltet ab"], a: 0, s: "GA: 1 heißt Verstärkung 1, 0 heißt Verstärkung 2." },
    { t: "num", g: "DAC", k: true, q: "Welcher 12-bit-Wert (dezimal) ergibt 1,5 V bei Gain 1?", a: 3000, s: "D = 1,5 V / 2,048 V · 4096 = 3000 = 1011 1011 1000₂ = 0xBB8. (Deine Lösung stimmt.)" },
    { t: "mc", g: "DAC", k: true, q: "Welche beiden Bytes sendest du für 1,5 V an DAC A, Gain 1, aktiv?", o: ["0x3B und 0xB8", "0xBB und 0x80", "0x30 und 0xBB", "0xB8 und 0x3B"], a: 0, s: "Konfig-Nibble 0011 (A/B = 0, egal = 0, GA = 1, SHDN = 1). Erstes Byte 0011 1011 = 0x3B, zweites Byte 1011 1000 = 0xB8." },
    { t: "rev", g: "DAC", k: true, q: "Schreibe setzeDAC(uint16_t value) für DAC A mit Gain 1.", s: "<pre class=\"code\">void setzeDAC(uint16_t value) {\n  uint8_t config_nibble = 0b0011;\n  uint8_t first_byte = (config_nibble &lt;&lt; 4) | (value &gt;&gt; 8);\n  uint8_t second_byte = value &amp; 0xFF;\n  digitalWrite(CS, LOW);\n  SPI.transfer(first_byte);\n  SPI.transfer(second_byte);\n  digitalWrite(CS, HIGH);\n}</pre>So hast du es auch gelöst." },
    { t: "num", g: "ADC", k: true, q: "LSB-Größe des MCP3201 bei V_ref = 3,3 V in mV? (drei Nachkommastellen)", a: 0.806, s: "3,3 V / 4096 ≈ 0,806 mV. Das ist die kleinste Spannungsänderung, die der Wandler unterscheiden kann." },
    { t: "num", g: "ADC", k: true, q: "Welchen Wandelwert ergibt 0,5 V bei 3,3 V Referenz? (ganze Zahl)", a: 620, s: "0,5 V · 4096 / 3,3 V ≈ 620,6, also 620 = 0x26C. Mit der Formel der lokalen Formelsammlung x = 0,5/3,3 · 4095 ≈ 620,5 kommt auch 620 heraus. (Deine Lösung stimmt.)" },
    { t: "mc", g: "ADC", k: true, q: "Der Wandelwert ist 1000 1110 0101₂. In welchem Spannungsbereich lag die Eingangsspannung?", o: ["Etwa 1,8345 V bis 1,8353 V", "2,277 V bis 2,278 V", "0 bis 3,3 V", "1,5 V"], a: 0, s: "0x8E5 = 2277. 2277 · 0,806 mV ≈ 1,8345 V, 2278 · 0,806 mV ≈ 1,8353 V. (Deine Lösung stimmt.)" },
    { t: "mc", g: "ADC", k: true, q: "Wie setzt du den 12-bit-Wert aus den beiden gelesenen Bytes zusammen?", o: ["wert = ((upper_byte & 0x1F) << 7) | (lower_byte >> 1);", "wert = (upper_byte << 8) | lower_byte;", "wert = upper_byte + lower_byte;", "wert = (lower_byte << 7) | upper_byte;"], a: 0, s: "Erstes Byte: ? ? 0 B11 B10 B9 B8 B7, die ersten drei Bits sind zufällig bzw. Null-Bit, deshalb & 0x1F. Zweites Byte: B6 … B0 und ein Wiederholungsbit, deshalb >> 1." },
    { t: "mc", g: "ADC", q: "Was sendest du beim Lesen des ADC über MOSI?", o: ["Zwei Dummy-Bytes, z. B. SPI.transfer(0x00), der ADC braucht keine Befehle", "Einen Opcode 0x40", "Die Spannung", "Nichts, man liest ohne transfer"], a: 0, s: "uint8_t upper_byte = SPI.transfer(0x00); uint8_t lower_byte = SPI.transfer(0x00); dazwischen CS LOW und am Ende HIGH. Einstellung: MSB-first, SPI_MODE0." }
   ] }
];

export const IT_LESSONS: Record<number, Lesson[]> = {
 1: [
  { t: "Vom Signal zum lokalen Netz", g: "Kabel und Funk", k: true, h:
   TAB(["Weg", "Ablauf"], [["Ethernet", "Gerät mit Ethernet-Interface → Kabel → Switch → Kabel → Zielgerät"], ["WLAN", "Gerät mit WLAN-Interface → Funk → Access Point → Kabel → Switch → Zielgerät"]]) +
   LK("Kabel und Funk übertragen nur Signale. Damit eine Nachricht beim richtigen Gerät ankommt, braucht das Netz Adressen (MAC, IP), Weiterleitung (Switch, Router) und Fehlererkennung.") },
  { t: "Das ISO/OSI-Modell", g: "OSI-Modell", k: true, h: OSI + LF("Schicht 1: Bits als Signale. Schicht 2: Frames mit MAC-Adressen, Switch. Schicht 3: IP-Adressen, Router." + FS("40")) +
   "<p>Wird Ethernet durch WLAN ersetzt, ändern sich Schicht 1 (Funk statt Kabel) und das Verfahren auf Schicht 2. Die IP-Schicht bleibt und wird gebraucht, sobald man in andere Netze will.</p>" },
  { t: "Ethernet-Frame und Switch", g: "Switch", k: true, h:
   LF("[ Ziel-MAC-Adresse ] [ Quell-MAC-Adresse ] [ Nutzdaten ]" + FS("40")) +
   "<p>Eine MAC-Adresse hat 48 Bit, geschrieben als 6 Hex-Bytes: 02:1A:2B:3C:4D:5E. Die Ziel-MAC legt fest, welches Gerät im lokalen Netz den Frame bekommt.</p>" +
   TAB(["Runde", "gelernt", "weitergeleitet an"], [["1: A → C", "A an Port 1", "Port 2 und 3 (C unbekannt)"], ["2: C → A", "C an Port 3", "nur Port 1"], ["3: A → B", "nichts Neues", "Port 2 und 3 (B unbekannt)"], ["4: B → A", "B an Port 2", "nur Port 1"]]) +
   LK("Gelernt wird aus der Quell-MAC, weitergeleitet nach der Ziel-MAC. Unbekanntes Ziel: an alle Ports außer dem Eingangsport.") },
  { t: "Filius: Ping im lokalen Netz", g: "Switch", h:
   "<p>A 192.168.13.11, B .12, C .13, alle 255.255.255.0. <code>ping 192.168.13.13</code> auf A: Erfolg erkennst du an den Antworten mit Antwortzeit und daran, dass keine Fehlermeldung kommt. Während des Tests leuchten die Verbindungen A – Switch – C, die Daten nehmen also diesen Weg.</p><p>Filius zeigt nicht: elektrische Signale, Störungen, Kollisionen, echte Laufzeiten. Beim WLAN-Notebook ändert sich das Medium von Kabel zu Funk, die Sicherungsschicht arbeitet anders als bei Ethernet, die IP-Kommunikation läuft unverändert.</p>" }
 ],
 2: [
  { t: "IP-Adresse gegen MAC-Adresse", g: "IP und MAC", k: true, h:
   TAB(["", "IP-Adresse", "MAC-Adresse"], [["Schicht", "3 Vermittlung", "2 Sicherung"], ["wer nutzt sie", "Router, um das Zielnetz zu bestimmen", "Switch, um im lokalen Netz zuzustellen"], ["Länge", "32 Bit (IPv4), 4 Oktette", "48 Bit, 6 Bytes"], ["Beispiel", "192.168.13.11", "AA:AA:AA:AA:AA:01"]]) },
  { t: "Netzadresse mit bitweisem UND", g: "Netzadresse", k: true, h:
   "<p>Die Subnetzmaske hat vorne Einsen (Netzteil) und hinten Nullen (Hostteil). /25 heißt 25 Einsen: 255.255.255.128.</p>" +
   LF("Netzadresse = IP-Adresse UND Subnetzmaske &nbsp;&nbsp; alle Host-Bits 0: Netzadresse, alle Host-Bits 1: Broadcast" + FS("38")) +
   LX(TAB(["", "192", "168", "13", "11"], [["IP", "11000000", "10101000", "00001101", "00001011"], ["Maske /25", "11111111", "11111111", "11111111", "10000000"], ["UND", "11000000", "10101000", "00001101", "00000000"]]) + "<p>Netzadresse 192.168.13.0/25. Für .180: 10110100 UND 10000000 = 10000000 = 128, also 192.168.13.128/25. Darum liegen .70 und .180 in verschiedenen Netzen.</p>") +
   TAB(["Präfix", "Maske", "Tipp"], [["/24", "255.255.255.0", "letztes Oktett wird 0"], ["/25", "255.255.255.128", "letztes Oktett < 128 → 0, sonst 128"], ["/27", "255.255.255.224", "in 32er-Schritten: 0, 32, 64, 96, 128, 160 …"], ["/23", "255.255.254.0", "drittes Oktett auf gerade Zahl abrunden"], ["/22", "255.255.252.0", "drittes Oktett auf Vielfaches von 4 abrunden"]]) +
   LK("Nutzbare Hosts: 2^(32 − n) − 2, z. B. /24 → 254. Das steht nicht in der Formelsammlung, Netz- und Broadcastadresse schon.") },
  { t: "Gateway, ARP und Router", g: "Gateway und ARP", k: true, h:
   "<ol><li>A vergleicht Ziel-IP mit eigenem Netz. Gleiches Netz: Frame direkt an das Ziel. Anderes Netz: an das <b>Default Gateway</b> (Router-Schnittstelle im eigenen Netz).</li><li><b>ARP</b> fragt im lokalen Netz „Wer hat diese IP?“ und liefert die MAC. Bei fremden Netzen wird die IP des Gateways aufgelöst.</li><li>Der Switch leitet den Frame anhand der Ziel-MAC zum Router.</li><li>Der Router prüft die Ziel-IP, wählt die Schnittstelle in Netz B und baut einen <b>neuen Frame</b> an die MCU.</li></ol>" +
   TAB(["Abschnitt", "Ethernet-Absender", "Ethernet-Empfänger", "IP-Ziel"], [["A bis Router (Netz A)", "Rechner A", "Router-Schnittstelle Netz A", "192.168.14.11"], ["Router bis MCU (Netz B)", "Router-Schnittstelle Netz B", "MCU", "192.168.14.11"]]) +
   LK("Die Ziel-IP bleibt gleich, die MAC-Adressen ändern sich in jedem Abschnitt. Der Heimrouter vermittelt standardmäßig im /24-Netz und leitet alles nach außen weiter.") }
 ],
 3: [
  { t: "Private IPv4-Adressen", g: "Private Adressen", k: true, h:
   TAB(["Bereich", "Netz", "typisch"], [["10.0.0.0 bis 10.255.255.255", "10.0.0.0/8", "große Konzerne, Rechenzentren"], ["172.16.0.0 bis 172.31.255.255", "172.16.0.0/12", "mittlere Firmen, Unis, Schulen"], ["192.168.0.0 bis 192.168.255.255", "192.168.0.0/16", "Heimnetze, Home Office"]]) +
   LF("Private Bereiche: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16" + FS("39")) +
   "<p>Sie werden nicht ins öffentliche Internet geroutet und dürfen in vielen Netzen gleichzeitig vorkommen. Werden zwei Netze mit gleichen Adressen verbunden, sind Adressen doppelt. Lösung: einen Bereich umnummerieren und die Netze über einen Router verbinden.</p>" },
  { t: "TCP, UDP, Ports und DNS", g: "Ports und DNS", k: true, h:
   "<ul><li><b>TCP</b>: zuverlässig und geordnet (HTTP, MQTT).</li><li><b>UDP</b>: keine Garantie, dafür schnell (DNS, Streaming).</li><li><b>Port</b>: bestimmt den Dienst bzw. das Programm, z. B. 192.168.14.11:5555.</li><li><b>DNS</b>: löst Namen in IP-Adressen auf, google.de → 74.125.206.94.</li></ul>" +
   TAB(["Port", "Dienst"], [["80", "HTTP"], ["443", "HTTPS"], ["1883", "MQTT unverschlüsselt"], ["8883", "MQTT verschlüsselt"], ["22", "SSH"], ["53", "DNS"], ["25565", "Minecraft-Server"]]) +
   LF("TCP- und UDP-Header beginnen mit Source Port und Destination Port (je 2 Byte)" + FS("41, 42")) },
  { t: "Verpacken: TEMP=21.7 durch alle Schichten", g: "Verpacken", k: true, h:
   TAB(["Schicht", "Was passiert"], [["7 Anwendung", "Daten TEMP=21.7"], ["4 Transport", "TCP-Segment, Quellport (zufällig, z. B. 49152) und Zielport 55555"], ["3 Vermittlung", "IP-Paket, Quell-IP 192.168.14.11, Ziel-IP 192.168.14.20"], ["2 Sicherung", "Ethernet-Frame, Quell-MAC EE:…:01, Ziel-MAC DD:…:02"], ["1 Bitübertragung", "Bits über Kabel oder Funk"]]) +
   LK("In ein fremdes Netz: Ziel-MAC ist die des Gateways, die Ziel-IP bleibt die des echten Ziels. Am Ziel führt der Port zum Programm (Echo-Server auf 55555). Lauscht dort kein Programm, kommt keine Verbindung zustande.") }
 ],
 4: [
  { t: "Internet der Dinge", g: "IoT", k: true, h:
   "<p><b>Internet der Menschen</b>: Menschen nutzen vernetzte Computer. <b>Internet der Dinge</b>: Gegenstände vernetzen sich und tauschen Informationen und Steuerbefehle aus, ohne dass ein Mensch eingreift. Kennzeichen ist die Maschine-zu-Maschine-Kommunikation (M2M): Fernüberwachung, Fernsteuerung, Fernwartung.</p>" +
   TAB(["Aktoren", "Sensoren"], [["Heizungsventil, Rollladenmotor, Lampe, Türschloss, schaltbare Steckdose, Sirene", "Temperatur, Feuchte, Bewegung, Fensterkontakt, Helligkeit, Rauch"]]) +
   "<p>Beispiele in „freier Wildbahn“: Wetterstationen, Smart Meter, Bodenfeuchte in der Landwirtschaft, Parkplatzsensoren, Paket-Tracker. Ursprung: Überwachung einer Ölpipeline 1999, dafür entstand MQTT.</p>" },
  { t: "Protokolle und Funk", g: "Funk", k: true, h:
   TAB(["Schicht", "Beispiele"], [["Anwendung (7)", "HTTP, MQTT, CoAP"], ["Kommunikation (1, 2)", "WiFi, Bluetooth, Zigbee, RFID, 5G, NFC"]]) +
   TAB(["", "WiFi", "Bluetooth"], [["+", "geringe Infrastrukturkosten, einfache Bereitstellung ohne Kabel", "wenig Strom, robust, sicher, skalierbar"], ["−", "hoher Stromverbrauch, mäßige Reichweite", "Reichweite bis 150 m, begrenzte Datenrate"], ["im Smart Home", "Kameras, Smart-TV, Geräte mit Netzteil", "batteriebetriebene Sensoren, Türschloss, Thermostat"]]) },
  { t: "HTTP gegen MQTT", g: "HTTP und MQTT", k: true, h:
   TAB(["", "HTTP", "MQTT"], [["Prinzip", "Client-Server: Request (GET, POST), Response", "Publish/Subscribe über zentralen Broker, Topics"], ["Vorteile", "sehr verbreitet, schnell implementiert, leicht erlernbar", "wenig Overhead und Ressourcen, skalierbar, zuverlässig in schlechten Netzen, Open Source"], ["Nachteile", "großer Overhead, mehr Ressourcen, vor allem unidirektional", "Broker nötig (Ausfallpunkt), weniger für große Dateien"], ["Port", "80 / 443", "1883 / 8883"]]) +
   LF("MQTT-Topics: Wohnung/Wohnzimmer/Temperatur &nbsp; # = Multi-Level-Wildcard &nbsp; + = Single-Level-Wildcard &nbsp; QoS 0 höchstens einmal, 1 mindestens einmal, 2 genau einmal" + FS("42, 43")) }
 ],
 5: [
  { t: "Request und Response", g: "Request und Response", k: true, h:
   LF("URL: https:// + Domain (wms-hn.de) + Pfad (/index.php) &nbsp; Ports 80 HTTP, 443 HTTPS" + FS("43")) +
   LX(CODE("GET /index.php HTTP/1.1\nHost: wms-hn.de\nUser-Agent: Mozilla/5.0 …\nAccept: text/html\nConnection: keep-alive") + CODE("HTTP/1.1 200 OK\nDate: …\nServer: Apache\nContent-Type: text/html; charset=utf-8\nContent-Length: …\n\n&lt;html&gt; … &lt;/html&gt;")) +
   TAB(["Statuscode", "Bedeutung"], [["1xx", "Information"], ["2xx", "erfolgreich, 200 OK"], ["3xx", "umgeleitet, 301 Moved Permanently, 302 Moved Temporarily"], ["4xx", "Fehlen des Dokuments, 403 Forbidden, 404 Not Found"], ["5xx", "Serverfehler"]]) +
   LF("Request-Zeile: Methode Pfad Protokoll &nbsp; Response-Zeile: Protokoll Status-Code" + FS("44")) },
  { t: "GET und POST", g: "GET und POST", k: true, h:
   "<p><b>GET</b>: Argumente in der URL nach dem ?, getrennt durch &, Leerzeichen als +, reservierte Zeichen als %XX.</p>" +
   LX(CODE("GET /umrechnen.html?suche=aktueller+kurs&amp;quellwaehrung=USD&amp;zielwaehrung=EUR HTTP/1.1\nHost: www.waehrungsrechner.de") + "<p>3 Argumente: suche = aktueller kurs, quellwaehrung = USD, zielwaehrung = EUR. Host www.waehrungsrechner.de, Ressource /umrechnen.html (HTML-Datei).</p>") +
   "<p><b>POST</b>: Argumente im Body.</p>" +
   LX(CODE("POST /watch HTTP/1.1\nHost: www.youtube.com\nContent-Type: application/x-www-form-urlencoded\nContent-Length: 53\n\nv=_ylSELcmugI&amp;list=PL-rla4Mhgtx-hbMQlC2ubXeoXekYv4HMb")) +
   LK("Content-Length = Anzahl der Bytes (Zeichen) im Body. Beim Währungsrechner 55, bei YouTube 53.") +
   TAB(["", "GET", "POST"], [["+", "einfach, Link mit Argumenten speicherbar", "große Daten möglich, nicht in URL, bei HTTPS verschlüsselt"], ["−", "Daten sichtbar in URL und Verlauf, auch bei HTTPS", "komplizierter umzusetzen"]]) },
  { t: "Webserver auf der MCU", g: "Webserver", k: true, h:
   TAB(["Zeichen", "Bedeutung", "Beispiel"], [["%d", "Ganzzahl", "42"], ["%f", "Gleitkomma", "23.500000"], ["%.2f", "zwei Nachkommastellen", "23.50"], ["%s", "C-String", "Hallo"], ["%c", "einzelnes Zeichen", "A"], ["%%", "Prozentzeichen", "%"]]) +
   "<ul><li>Seitenzähler: in handleRoot() page_requests++ vor dem Senden, in der Vorlage %d. Nach einem Reset startet er bei 0.</li><li>LED: Links auf /led_ein, /led_aus, /led_toggle. Jeder Handler setzt led_status, schreibt ihn an PA5 und sendet getRootPage() mit Statuscode 200.</li><li>In setup() jeden Handler mit seiner Ressource registrieren.</li><li>/led_toggle direkt aufrufen und neu laden: Jedes Neuladen ist ein neuer Request, die LED wechselt jedes Mal.</li></ul>" }
 ],
 6: [
  { t: "Aufbau des SPI-Busses", g: "Aufbau", k: true, h:
   TAB(["Leitung", "neu", "Richtung"], [["SCLK", "SCLK", "Takt vom Master"], ["MOSI", "COPI", "Master → Slave"], ["MISO", "CIPO", "Slave → Master"], ["SS / CS", "CS", "Auswahl des Slaves, aktiv-LOW"]]) +
   LF("Signale MOSI/MISO/SS bzw. COPI/CIPO/CS" + LFS("17")) +
   TAB(["Standard", "Daisy Chain"], [["jeder Slave eigene CS-Leitung, CS2 LOW → nur Slave 2 aktiv", "alle Slaves eine gemeinsame CS-Leitung, MISO → MOSI des nächsten, Daten werden durchgeschoben"], ["Sensoren, Displays, Speicher", "programmierbare Lichterkette"]]) +
   LK("SPI hat keine Adressen wie I²C. Die Auswahl läuft nur über CS.") },
  { t: "Eigenschaften und SPI-Modi", g: "Modi", k: true, h:
   "<ul><li>Seriell, synchron (Master gibt Takt), Vollduplex über MOSI und MISO.</li><li>Nur ein Master, Zahl der Slaves durch CS-Leitungen begrenzt.</li><li>Praxis: CS aktiv-LOW, MSB-first.</li><li>Takt bis in den MHz-Bereich, schneller als I²C.</li></ul>" +
   TAB(["Modus", "CPOL", "CPHA", "Output Edge", "Data Capture"], [["SPI_MODE0", 0, 0, "Falling", "Rising"], ["SPI_MODE1", 0, 1, "Rising", "Falling"], ["SPI_MODE2", 1, 0, "Rising", "Falling"], ["SPI_MODE3", 1, 1, "Falling", "Rising"]]) +
   LF("CPOL: Ruhepegel des Takts (0 = LOW). CPHA: 0 = Daten bei der ersten Flanke lesen, 1 = bei der zweiten" + LFS("17")) },
  { t: "SPI programmieren", g: "Programmieren", k: true, h:
   CODE("#include &lt;SPI.h&gt;\nconst int CS = PA4;\n\nvoid setup() {\n  SPI.begin();\n  SPI.setBitOrder(MSBFIRST);\n  SPI.setClockDivider(SPI_CLOCK_DIV32);\n  SPI.setDataMode(SPI_MODE0);\n  pinMode(CS, OUTPUT);\n  digitalWrite(CS, HIGH);\n}\n\nvoid loop() {\n  digitalWrite(CS, LOW);\n  SPI.transfer(0x40);\n  SPI.transfer(0x09);\n  SPI.transfer(0x02);\n  digitalWrite(CS, HIGH);\n}") +
   LF("Clock Divider: f_SPI = 32 MHz / Teiler, z. B. 32 MHz / 4 = 8 MHz. Teiler so wählen, dass die Grenze des Slaves nicht überschritten wird" + LFS("17")) +
   LX("<p>Slave max. 3 MHz: 32/8 = 4 MHz zu viel, 32/16 = 2 MHz passt, also SPI_CLOCK_DIV16.</p>") },
  { t: "Das Demoboard", g: "Programmieren", h:
   TAB(["Baustein", "Funktion"], [["25LC020", "EEPROM, 2 Kbit Speicher"], ["TC77", "Temperatursensor"], ["MCP3201", "12-bit A/D-Wandler (SAR)"], ["MCP4822", "12-bit D/A-Wandler, zwei Kanäle, interne Referenz 2,048 V"], ["MCP41010", "digitales Potentiometer"], ["MCP6S92", "programmierbarer Verstärker"], ["MCP23S08", "8-bit IO-Expander"]]) +
   "<p>Jeder Baustein hat einen Jumper (JP) für seine CS-Leitung. Beim Verkabeln mit Jumper-Kabeln nicht verpolen, sonst können Board oder MCU kaputtgehen.</p>" }
 ],
 7: [
  { t: "IO-Expander MCP23S08", g: "IO-Expander", k: true, h:
   "<ol><li>Richtung setzen: Register IODIR (0x00), Bit 0 = Ausgang.</li><li>Wert ausgeben: Register GPIO (0x09) bzw. OLAT (0x0A).</li></ol>" +
   LF("Opcode: 0 1 0 0 0 A1 A0 R/W → schreiben 0x40, lesen 0x41 (A1 = A0 = 0)") +
   TAB(["Aktion", "Byte 1", "Byte 2", "Byte 3"], [["alle Pins Ausgang", "0x40", "0x00 (IODIR)", "0x00"], ["Bitmuster 0000 0010 ausgeben", "0x40", "0x09 (GPIO)", "0x02"]]) +
   LK("Register und Opcode stehen im Datenblatt, das ihr bekommt. Wichtig ist das Prinzip: erst Richtung, dann Wert.") },
  { t: "DAC MCP4822", g: "DAC", k: true, h:
   LF("V_out = 2,048 V · D_n / 2¹² · G &nbsp;&nbsp; D_n: 12-bit-Wert, G: Verstärkung 1 oder 2") +
   TAB(["Bit 15", "Bit 14", "Bit 13", "Bit 12", "Bit 11 … 0"], [["A/B: 0 = DAC A, 1 = DAC B", "egal", "GA: 1 = 1x, 0 = 2x", "SHDN: 1 = aktiv, 0 = aus", "D11 … D0"]]) +
   LX("<p>1011 0100 1010₂ = 2890: V_out = 2,048 · 2890 / 4096 ≈ 1,445 V (Gain 1), 2,89 V (Gain 2).</p><p>1,5 V: D = 1,5 / 2,048 · 4096 = 3000 = 1011 1011 1000₂. Konfig 0011, also Bytes 0011 1011 = <b>0x3B</b> und 1011 1000 = <b>0xB8</b>.</p>") +
   CODE("void setzeDAC(uint16_t value) {\n  uint8_t config_nibble = 0b0011;\n  uint8_t first_byte = (config_nibble &lt;&lt; 4) | (value &gt;&gt; 8);\n  uint8_t second_byte = value &amp; 0xFF;\n  digitalWrite(CS, LOW);\n  SPI.transfer(first_byte);\n  SPI.transfer(second_byte);\n  digitalWrite(CS, HIGH);\n}") },
  { t: "ADC MCP3201", g: "ADC", k: true, h:
   LF("Stufen 2ⁿ, Werte 0 … 2ⁿ − 1 &nbsp; U_LSB = U_VCC / 2ⁿ &nbsp; x = U_e / U_VCC · (2ⁿ − 1)" + LFS("15")) +
   LX("<p>V_ref = 3,3 V, n = 12: U_LSB = 3,3 V / 4096 ≈ 0,806 mV. 0,5 V → x ≈ 620 = 0x26C. Wert 1000 1110 0101₂ = 2277 → 1,8345 V bis 1,8353 V.</p>") +
   "<p>Kommunikation (Datenblatt Figure 6-1): MSB-first, SPI_MODE0, zwei Bytes lesen. Byte 1: ? ? 0 B11 B10 B9 B8 B7. Byte 2: B6 … B0 und ein Wiederholungsbit.</p>" +
   CODE("digitalWrite(CS, LOW);\nuint8_t upper_byte = SPI.transfer(0x00);\nuint8_t lower_byte = SPI.transfer(0x00);\ndigitalWrite(CS, HIGH);\nuint16_t wert = ((upper_byte &amp; 0x1F) &lt;&lt; 7) | (lower_byte &gt;&gt; 1);") +
   LF("map(x, vonMin, vonMax, nachMin, nachMax), z. B. map(x, 0, 4095, 0, 3300) für Millivolt" + LFS("15")) }
 ]
};

export const IT_REVIEW: Record<number, Review> = {
 1: { points: ["Schicht 1 Signale, Schicht 2 Frames und MAC (Switch), Schicht 3 IP (Router).", "Frame: Ziel-MAC, Quell-MAC, Nutzdaten.", "Switch lernt aus Quell-MAC, leitet nach Ziel-MAC, unbekannt → an alle."], q: [
  { t: "mc", q: "Switch arbeitet auf Schicht …", o: ["2", "3", "1"], a: 0, s: "Sicherung." },
  { t: "num", q: "Wie viele Bytes hat eine MAC-Adresse?", a: 6, s: "48 Bit." },
  { t: "mc", q: "Ziel unbekannt, der Switch …", o: ["leitet an alle anderen Ports", "verwirft", "fragt den Router"], a: 0, s: "Fluten." }
 ] },
 2: { points: ["Netzadresse = IP UND Maske.", "/25 = .128, /22 = 255.255.252.0.", "Anderes Netz → Gateway, ARP für Gateway-IP, Router baut neuen Frame."], q: [
  { t: "num", q: "192.168.13.200/25: letztes Oktett der Netzadresse?", a: 128, s: "200 ≥ 128." },
  { t: "mc", q: "ARP liefert zu einer IP die …", o: ["MAC-Adresse", "Domain", "Port"], a: 0, s: "Nur im lokalen Netz." },
  { t: "mc", q: "Was ändert sich am Router?", o: ["MAC-Adressen", "Ziel-IP", "Nutzdaten"], a: 0, s: "Neuer Frame pro Netz." }
 ] },
 3: { points: ["Privat: 10/8, 172.16/12, 192.168/16.", "TCP zuverlässig, UDP schnell ohne Garantie.", "Port → Programm, DNS → Name zu IP."], q: [
  { t: "num", q: "Port von MQTT unverschlüsselt?", a: 1883, s: "8883 verschlüsselt." },
  { t: "mc", q: "172.20.1.1 ist …", o: ["privat", "öffentlich", "Loopback"], a: 0, s: "172.16 bis 172.31." },
  { t: "mc", q: "DNS übersetzt …", o: ["Namen in IP-Adressen", "IP in MAC", "Ports in Programme"], a: 0, s: "ARP macht IP zu MAC." }
 ] },
 4: { points: ["IoT: Dinge kommunizieren M2M ohne Menschen.", "HTTP Request/Response, MQTT Publish/Subscribe mit Broker.", "+ Single-Level, # Multi-Level, QoS 0/1/2."], q: [
  { t: "mc", q: "Rollladenmotor ist ein …", o: ["Aktor", "Sensor", "Broker"], a: 0, s: "Er tut etwas." },
  { t: "mc", q: "MQTT braucht …", o: ["einen Broker", "einen Browser", "Bluetooth"], a: 0, s: "Zentraler Server." },
  { t: "mc", q: "Bluetooth: Vorteil?", o: ["wenig Strom", "große Reichweite", "hohe Datenrate"], a: 0, s: "Gut für Batteriegeräte." }
 ] },
 5: { points: ["Request: Methode Pfad Protokoll, dann Header. Response: Protokoll Statuscode.", "GET: Argumente in URL. POST: im Body mit Content-Length.", "%d Ganzzahl, %% Prozent, Handler pro Ressource."], q: [
  { t: "mc", q: "404 bedeutet …", o: ["Not Found", "OK", "Serverfehler"], a: 0, s: "4xx Dokument fehlt." },
  { t: "num", q: "Content-Length von a=12&b=3?", a: 8, s: "a=12 (4) + & (1) + b=3 (3) = 8." },
  { t: "mc", q: "Platzhalter für Gleitkomma mit zwei Stellen?", o: ["%.2f", "%d", "%s"], a: 0, s: "23.50." }
 ] },
 6: { points: ["SCLK, MOSI, MISO, CS (aktiv-LOW).", "Seriell, synchron, Vollduplex, MSB-first.", "MODE0: CPOL 0, CPHA 0, Capture Rising."], q: [
  { t: "mc", q: "MISO überträgt …", o: ["vom Slave zum Master", "vom Master zum Slave", "den Takt"], a: 0, s: "Master In Slave Out." },
  { t: "num", q: "32 MHz, Slave max 5 MHz. Kleinster Teiler?", a: 8, s: "32/8 = 4 MHz." },
  { t: "mc", q: "CPOL = 1 heißt …", o: ["Takt ruht HIGH", "Takt ruht LOW", "LSB-first"], a: 0, s: "Ruhepegel." }
 ] },
 7: { points: ["IO-Expander: 0x40, IODIR 0x00, GPIO 0x09.", "DAC: V = 2,048 · D / 4096 · G, Konfig 0011.", "ADC: U_LSB = 3,3/4096, wert = ((u & 0x1F) << 7) | (l >> 1)."], q: [
  { t: "num", q: "DAC-Wert für 1,024 V bei Gain 1?", a: 2048, s: "1,024/2,048 · 4096." },
  { t: "mc", q: "Opcode zum Schreiben an den MCP23S08?", o: ["0x40", "0x41", "0x09"], a: 0, s: "0100 0000." },
  { t: "num", q: "ADC-Wert für 1,65 V bei 3,3 V? (ganze Zahl, ×4096)", a: 2048, s: "Halbe Referenz." }
 ] }
};

export const IT_TIPS: Record<string, string> = {
 "1.0": "Switch ist mit Kabel.", "1.1": "Kabel oder Funk.", "1.2": "Wer ist Empfänger, wie kommt es hin?", "1.3": "MAC.", "1.4": "Signale gegen Frames.", "1.5": "MAC gilt nur lokal.", "1.6": "Transport.", "1.7": "Ziel zuerst.", "1.8": "Empfänger im LAN.", "1.9": "6 · 8.", "1.10": "Quell-MAC lernen, Ziel unbekannt.", "1.11": "A ist bekannt.", "1.12": "A schon bekannt, B noch nicht.", "1.13": "Lernen, nachschauen, weiterleiten.",
 "2.0": "Zielnetz.", "2.1": "Lokal.", "2.2": "25 Einsen.", "2.3": "16 + 6.", "2.4": "27 − 24 = 3 Einsen.", "2.5": "180 ≥ 128.", "2.6": "70 < 128.", "2.7": "18 UND 252.", "2.8": "140 UND 224.", "2.9": "19 UND 254.", "2.10": "A und D vergleichen.", "2.11": "256 − 2.", "2.12": "Host-Bits alle 1.", "2.13": "Anderes Netz.", "2.14": "IP → MAC.", "2.15": "Gateway.", "2.16": "IP bleibt.", "2.17": "Kein Gateway.", "2.18": "Gateway im eigenen Netz.",
 "3.0": "172.16 bis 172.31.", "3.1": "Mehrfach nutzbar.", "3.2": "Doppelt.", "3.3": "Zuverlässig gegen schnell.", "3.4": "Programm.", "3.5": "Mit S.", "3.6": "18…", "3.7": "Namensauflösung.", "3.8": "Name → IP.", "3.9": "Niemand lauscht.", "3.10": "Von oben nach unten.", "3.11": "Gateway-MAC.",
 "4.0": "M2M.", "4.1": "Tut etwas.", "4.2": "Ohne Mensch.", "4.3": "Pipeline.", "4.4": "Batterie.", "4.5": "Strom.", "4.6": "Request.", "4.7": "Broker.", "4.8": "Overhead.", "4.9": "Zentraler Server.", "4.10": "+ eine Ebene.", "4.11": "Mindestens.", "4.12": "Prinzip, Vorteile, Nachteile.",
 "5.0": "Methode Pfad Protokoll.", "5.1": "4xx.", "5.2": "Domain.", "5.3": "Offen lassen.", "5.4": "& zählen.", "5.5": "Nach Host.", "5.6": "Body.", "5.7": "Sichtbar.", "5.8": "20 + 1 + 17 + 1 + 16.", "5.9": "2 + 11 + 1 + 5 + 34.", "5.10": "Ganzzahl.", "5.11": "Platzhalter.", "5.12": "Im Handler, RAM.", "5.13": "Gleicher Request.", "5.14": "Setzen, ausgeben, senden.",
 "6.0": "Master Out.", "6.1": "aktiv-LOW.", "6.2": "Gemeinsames CS.", "6.3": "Takt vom Master.", "6.4": "MSB zuerst.", "6.5": "Ruhepegel.", "6.6": "0/0.", "6.7": "CPOL 1, CPHA 0.", "6.8": "32/16.", "6.9": "32/4.", "6.10": "begin, BitOrder, Divider, Mode.", "6.11": "CS LOW zuerst.", "6.12": "D/A.",
 "7.0": "Richtung.", "7.1": "IODIR = 0x00.", "7.2": "GPIO = 0x09.", "7.3": "0xB4A = 2890.", "7.4": "Mal 2.", "7.5": "0 = DAC A, 1 = aktiv.", "7.6": "1,5/2,048 · 4096.", "7.7": "0011 + 1011 | 1011 1000.", "7.8": "Nibble schieben, oberes Byte, unteres Byte.", "7.9": "3,3/4096.", "7.10": "0,5 · 4096 / 3,3.", "7.11": "2277 und 2278 mal LSB.", "7.12": "Maskieren und schieben.", "7.13": "Dummy."
};

export const IT_REVIEW_TIPS: Record<string, string> = {
 "1.0": "Sicherung", "1.1": "48/8", "1.2": "Fluten",
 "2.0": "200 ≥ 128", "2.1": "IP → ?", "2.2": "Neuer Frame",
 "3.0": "18…", "3.1": "16 bis 31", "3.2": "Namen",
 "4.0": "Tut etwas", "4.1": "Zentral", "4.2": "Energie",
 "5.0": "4xx", "5.1": "Zeichen zählen", "5.2": "Nachkommastellen",
 "6.0": "Master In", "6.1": "≤ 5 MHz", "6.2": "Ruhe",
 "7.0": "Hälfte", "7.1": "Schreiben", "7.2": "Hälfte von 4096"
};

export const IT_EXAM: ExamTask[] = [
 { n: 1, title: "Lokales Netz und Switch", p: 6, q: "Drei Rechner A (Port 1), B (Port 2), C (Port 3) hängen an einem Switch mit leerer MAC-Tabelle.<br>a) Ordnen Sie Switch und Router je einer OSI-Schicht zu und begründen Sie.<br>b) A sendet an B, danach antwortet B. Beschreiben Sie jeweils, was der Switch lernt und wohin er weiterleitet.", s: "a) Switch: Schicht 2, wertet MAC-Adressen in Frames aus. Router: Schicht 3, wertet IP-Adressen aus (2 P).<br>b) A → B: lernt A an Port 1, B unbekannt, Weiterleitung an Port 2 und 3 (2 P). B → A: lernt B an Port 2, leitet nur an Port 1 (2 P)." },
 { n: 2, title: "Subnetze", p: 8, q: "Gegeben: A 172.16.5.130/26, B 172.16.5.190/26, C 172.16.5.200/26, D 172.16.4.10/23.<br>a) Geben Sie die Subnetzmasken für /26 und /23 an.<br>b) Berechnen Sie die Netzadressen.<br>c) Welche Geräte liegen im selben Netz?<br>d) Ist 172.16.5.0 privat? Begründen Sie.", s: "a) /26 = 255.255.255.192, /23 = 255.255.254.0 (2 P).<br>b) A: 130 UND 192 = 128 → 172.16.5.128. B: 190 UND 192 = 128 → 172.16.5.128. C: 200 UND 192 = 192 → 172.16.5.192. D: 4 UND 254 = 4 → 172.16.4.0 (4 P).<br>c) A und B (gleiches /26-Netz). D's Netz 172.16.4.0/23 reicht bis 172.16.5.255, enthält also A, B und C, aber A, B, C haben D nicht in ihrem /26-Netz (1 P).<br>d) Ja, 172.16.0.0/12 ist ein privater Bereich (1 P)." },
 { n: 3, title: "Router, Gateway, ARP", p: 6, q: "Ein Sensor 192.168.20.15/24 sendet an einen Server 192.168.30.5/24. Der Router hat die Schnittstellen 192.168.20.1 und 192.168.30.1.<br>a) Warum braucht der Sensor ein Gateway, und welches?<br>b) Welche IP-Adresse löst der Sensor per ARP auf?<br>c) Was bleibt auf dem Weg gleich, was ändert sich?", s: "a) Der Server liegt in einem anderen Netz (192.168.30.0 statt 192.168.20.0), also muss das Paket zum Router. Gateway 192.168.20.1 (2 P).<br>b) Die des Gateways 192.168.20.1, nicht die des Servers (2 P).<br>c) Ziel-IP 192.168.30.5 bleibt gleich, die MAC-Adressen ändern sich in jedem Netzabschnitt (2 P)." },
 { n: 4, title: "Transport und Ports", p: 6, q: "Ein Sensor schickt per MQTT Messwerte an einen Broker, ein Browser ruft eine Webseite per HTTPS ab.<br>a) Nennen Sie die Ports.<br>b) Unterscheiden Sie TCP und UDP.<br>c) Erklären Sie, wozu DNS und wozu der Port dient.", s: "a) MQTT 1883 (verschlüsselt 8883), HTTPS 443 (2 P).<br>b) TCP zuverlässig und geordnet mit Verbindung, UDP ohne Garantie, schneller (2 P).<br>c) DNS löst den Namen in die IP-Adresse auf. Der Port bestimmt das Programm bzw. den Dienst auf dem Zielrechner (2 P)." },
 { n: 5, title: "Internet of Things", p: 6, q: "Ein Smart Home soll Heizung und Rollläden automatisch steuern.<br>a) Nennen Sie je zwei Sensoren und Aktoren.<br>b) Beschreiben Sie das Kommunikationsprinzip von MQTT und nennen Sie zwei Vorteile gegenüber HTTP.<br>c) Was abonniert das Topic Haus/+/Temperatur?", s: "a) Sensoren: Temperatur, Fensterkontakt (auch Helligkeit, Wind). Aktoren: Heizungsventil, Rollladenmotor (2 P).<br>b) Geräte publishen Werte unter Topics an einen Broker, Abonnenten (subscribe) bekommen sie. Vorteile: wenig Overhead/Energie, skalierbar, zuverlässig in schlechten Netzen (2 P).<br>c) Die Temperatur aller Räume eine Ebene unter Haus, + ist die Single-Level-Wildcard (2 P)." },
 { n: 6, title: "HTTP", p: 8, q: "Gegeben: GET /wetter.php?ort=Heilbronn&einheit=C&tage=3 HTTP/1.1, Host: www.wetterdienst.de<br>a) Nennen Sie Argumente und Werte.<br>b) Nennen Sie Zielhost und Ressource.<br>c) Schreiben Sie den Request als POST mit allen nötigen Headern.<br>d) Der Server antwortet mit 404. Was bedeutet das?", s: "a) ort = Heilbronn, einheit = C, tage = 3 (2 P).<br>b) www.wetterdienst.de, /wetter.php (1 P).<br>c) POST /wetter.php HTTP/1.1, Host: www.wetterdienst.de, Content-Type: application/x-www-form-urlencoded, Content-Length: 30, Leerzeile, ort=Heilbronn&einheit=C&tage=3. Länge: ort=Heilbronn (13) + & + einheit=C (9) + & + tage=3 (6) = 30 (4 P).<br>d) Not Found, die angeforderte Ressource gibt es nicht (1 P)." },
 { n: 7, title: "SPI", p: 6, q: "Ein Slave arbeitet in SPI_MODE3 und verträgt höchstens 6 MHz. Der Controller läuft mit 32 MHz.<br>a) Geben Sie CPOL und CPHA an und erklären Sie die Bedeutung.<br>b) Bestimmen Sie den kleinsten Clock-Divider.<br>c) Schreiben Sie setup() und eine Übertragung der Bytes 0x12 und 0x34.", s: "a) CPOL 1 (Takt ruht HIGH), CPHA 1 (Daten bei der zweiten Flanke lesen), laut Tabelle Capture Rising (2 P).<br>b) 32/4 = 8 MHz zu viel, 32/8 = 4 MHz passt: SPI_CLOCK_DIV8 (1 P).<br>c) SPI.begin(); SPI.setBitOrder(MSBFIRST); SPI.setClockDivider(SPI_CLOCK_DIV8); SPI.setDataMode(SPI_MODE3); pinMode(CS, OUTPUT); digitalWrite(CS, HIGH); Übertragung: digitalWrite(CS, LOW); SPI.transfer(0x12); SPI.transfer(0x34); digitalWrite(CS, HIGH); (3 P)" },
 { n: 8, title: "DAC und ADC", p: 10, q: "a) Am MCP4822 (DAC A, Gain 1, aktiv) sollen 0,512 V ausgegeben werden. Berechnen Sie den 12-bit-Wert und die beiden Bytes.<br>b) Welche Spannung liefert der Wert 0x800 bei Gain 2?<br>c) Der MCP3201 (V_ref = 3,3 V) liefert 0x4D9. Berechnen Sie die Spannung (zwei Nachkommastellen).<br>d) Geben Sie den Code an, der aus upper_byte und lower_byte den Wandelwert bildet, und begründen Sie die Maske.", s: "a) D = 0,512 / 2,048 · 4096 = 1024 = 0x400 = 0100 0000 0000. Konfig 0011: Bytes 0x34 und 0x00 (4 P).<br>b) 0x800 = 2048: 2,048 · 2048 / 4096 · 2 = 2,048 V (2 P).<br>c) 0x4D9 = 1241. 1241 · 3,3 / 4096 ≈ 1,00 V (2 P).<br>d) wert = ((upper_byte & 0x1F) << 7) | (lower_byte >> 1); Die oberen drei Bits des ersten Bytes sind undefiniert bzw. das Null-Bit, darum & 0x1F. Das letzte Bit des zweiten Bytes gehört schon zur LSB-first-Wiederholung, darum >> 1 (2 P)." }
];

export const IT_EXAM_TIPS: Record<string, string> = {
 1: "Quell-MAC lernen, Ziel-MAC weiterleiten.",
 2: "/26: Blöcke von 64 (0, 64, 128, 192).",
 3: "ARP nur im eigenen Netz.",
 4: "Formelsammlung IT S. 43.",
 5: "+ ist eine Ebene.",
 6: "Zeichen im Body zählen.",
 7: "Lokale Formelsammlung S. 17.",
 8: "V = 2,048 · D / 4096 · G und U = x · 3,3 / 4096."
};

export const IT_META: CourseMeta = {
 brand: "IoT und SPI",
 label: "IT",
 word: "Teil",
 unitsLabel: "Lernteile",
 eyebrow: "Informationstechnik · Internet of Things · Technische Informatik IV",
 topic: "in IT.",
 intro: "7 Lernteile aus eurem OneNote „26_IT_TG133_Lösch-Notizbuch“: Internet of Things (#6 bis #11: Netzwerk-Grundlagen, IoT, HTTP) und Technische Informatik IV (#1 bis #5: SPI, IO-Expander, DAC, ADC). Bei jeder Formel steht, wo sie in der Formelsammlung IT oder der lokalen Formelsammlung der WMS steht.",
 goal15: "Alles: jede Erklärung, alle Übungen, auch Broadcast, MQTT-QoS, Daisy Chain, Demoboard und Webserver-Details. Etwa 6 Stunden.",
 goalGut: "Nur was sicher drankommt: OSI, Switch, Netzadresse, Gateway, Ports, HTTP gegen MQTT, GET und POST, SPI-Modi, DAC- und ADC-Rechnungen. Etwa 3,5 Stunden.",
 goalSame: "Alles im Schnelldurchlauf: 8 kurze Blöcke mit Merkzettel und vielen kleinen Aufgaben, zusammen etwa 2 Stunden.",
 how: "Jeder Teil beginnt mit „Erst verstehen“: Erklärungen mit Tabellen, Code und dem Verweis auf die Formelsammlung. Danach Übungen direkt hier, eine Checkliste und drei Wiederholungsfragen. Rechnungen (Netzadresse, DAC, ADC) immer auf Papier. Zum Schluss die Probeklausur, ab 90 % bist du bereit.",
 navExam: "60 min, " + IT_EXAM.reduce((a, t) => a + t.p, 0) + " Punkte",
 examMins: 60,
 examEyebrow: "Wie in der Arbeit",
 examLede: "Mit Formelsammlung IT, lokaler Formelsammlung und Datenblättern, aber ohne eure Arbeitsblätter. Neue Zahlen zu allen Themen. Erst nach dem Timer die Lösungen aufklappen und Punkte eintragen.",
 beforeExam: "Vor der Arbeit",
 formulasEyebrow: "Wo steht was?",
 formulasTitle: "Formeln und Nachschlagen",
 formulasLede: "Zwei Bücher dürft ihr benutzen: die Formelsammlung IT (Abi ab 2027) und die lokale Formelsammlung der WMS (Arduino-Framework). Hier steht, was in welchem Buch auf welcher Seite ist. Die Datenblätter der SPI-Bausteine bekommt ihr extra.",
 formulasNav: "Wo steht was",
 symbols: [["MAC", "Hardware-Adresse, 48 Bit, Schicht 2"], ["IP", "logische Adresse, 32 Bit (IPv4), Schicht 3"], ["/n", "Präfixlänge, n Einsen in der Subnetzmaske"], ["ARP", "IP → MAC im lokalen Netz"], ["DNS", "Name → IP"], ["TCP / UDP", "Transport, Schicht 4"], ["MQTT", "Publish/Subscribe über Broker"], ["SCLK, MOSI, MISO, CS", "SPI-Leitungen (neu: COPI, CIPO)"], ["CPOL, CPHA", "Ruhepegel des Takts, Flanke zum Lesen"], ["U_LSB", "kleinste Spannungsstufe"], ["n", "Auflösung in Bit (hier 12)"], ["G", "Verstärkung des DAC (1 oder 2)"]],
 formulas: [
  ["Netzwerk · Formelsammlung IT", [["IPv4, Netz-ID, Host-ID, Netzadresse, Broadcast", "S. 38"], ["Private Adressen, Loopback, Link-Local", "S. 39"], ["OSI- und TCP/IP-Modell, PDU, Protokolle", "S. 40"], ["Ethernet-II-Header", "S. 40"], ["IPv4-, TCP-, UDP-Header", "S. 41, 42"], ["Routing-Tabelle", "S. 37"]]],
  ["IoT · Formelsammlung IT", [["MQTT Topics, # und +, QoS", "S. 42"], ["MQTT Ports 1883, 8883, 8884, 8080", "S. 43"], ["HTTP URL und Ports 80, 443", "S. 43"], ["HTTP Request, Response, Header, Statuscodes", "S. 44"]]],
  ["Rechnen im Netz", [["Netzadresse", "IP UND Subnetzmaske"], ["Broadcast", "alle Host-Bits 1"], ["nutzbare Hosts", "2^(32 − n) − 2 (nicht in der FS)"], ["Content-Length", "Anzahl Zeichen im Body"]]],
  ["SPI · Lokale Formelsammlung", [["Signale MOSI/MISO/SS bzw. COPI/CIPO/CS", "S. 17"], ["SPI-Modi CPOL, CPHA, Output, Capture", "S. 17"], ["SPI.begin, setBitOrder, setClockDivider, setDataMode, transfer", "S. 17"], ["Clock", "f_SPI = 32 MHz / Teiler"]]],
  ["AD/DA · Lokale Formelsammlung S. 15", [["Stufen", "2ⁿ, Werte 0 … 2ⁿ − 1"], ["kleinste Stufe", "U_LSB = U_VCC / 2ⁿ"], ["Wandelwert", "x = U_e / U_VCC · (2ⁿ − 1)"], ["Skalieren", "map(x, vonMin, vonMax, nachMin, nachMax)"], ["analogRead, analogWrite", "Befehle für den internen AD/DA-Wandler"]]],
  ["Bausteine (Datenblatt)", [["MCP4822", "V_out = 2,048 V · D / 4096 · G, Bits A/B, –, GA, SHDN"], ["MCP3201", "wert = ((u & 0x1F) << 7) | (l >> 1)"], ["MCP23S08", "Opcode 0x40/0x41, IODIR 0x00, GPIO 0x09"]]]
 ],
 killers: ["Switch auf Schicht 3 statt 2", "Switch lernt aus der Ziel- statt der Quell-MAC", "Netzadresse nur im letzten Oktett gerechnet, obwohl /22 oder /23 das dritte betrifft", "ARP für die Ziel-IP im fremden Netz statt für das Gateway", "Port des Programms mit Switch-Port verwechselt", "ARP und DNS verwechselt", "Bei GET das + nicht als Leerzeichen gelesen", "Content-Length mit Headern statt nur Body gezählt", "CS nicht auf LOW vor und HIGH nach der Übertragung", "Beim ADC ohne & 0x1F und >> 1 zusammengesetzt", "Clock-Divider so gewählt, dass die Grenze überschritten wird"],
 rulesHtml: '<div class="dayhead"><span class="eyebrow">Für euch zwei</span><h1>Spielregeln</h1></div>' +
  '<section class="card"><ul class="stack" style="padding-left:20px;margin:0">' +
  '<li><b>Formelsammlungen daneben:</b> Formelsammlung IT (S. 37 bis 44 für Netze und IoT) und lokale Formelsammlung (S. 15 AD/DA, S. 17 SPI). Datenblätter bekommt ihr, die SPI-Register musst du nicht auswendig können.</li>' +
  '<li><b>Auf Papier rechnen:</b> Netzadressen binär mit UND, DAC- und ADC-Werte mit Formel und Zwischenschritt.</li>' +
  '<li><b>Code:</b> Bei SPI immer CS LOW, transfer, CS HIGH.</li>' +
  '<li><b>Wenig Zeit?</b> Nimm bei der Zielwahl „2-Hour-Rush“.</li></ul></section>' +
  '<section class="card stack"><h2>Deine Lösungen in „Neuer Abschnitt 1“</h2><ul style="padding-left:20px;margin:0" class="stack"><li><b>#1 Analyse:</b> CS aktiv-LOW, Bytes 0x40, 0x09, 0x02, setup() und loop() stimmen.</li><li><b>#4 DAC:</b> 1,445 V, 2,89 V, 3000 = 1011 1011 1000, A/B, SHDN und setzeDAC() stimmen.</li><li><b>#5 ADC:</b> LSB, 620 = 0x26C und 1,8345 bis 1,8353 V stimmen. Beim Clock Divider steht 1,6 MHz, gefragt ist der Teiler (z. B. SPI_CLOCK_DIV64). 2c fehlte noch: wert = ((upper_byte & 0x1F) << 7) | (lower_byte >> 1).</li><li><b>#7 IP-Netze:</b> Netzadressen .0/25 und .128/25, Tabelle, Gateway und ARP stimmen.</li></ul></section>' +
  '<p style="color:var(--muted);font-size:14px">Grundlage: OneNote „26_IT_TG133_Lösch-Notizbuch“, Inhaltsbibliothek „Internet of Things“ (#6 bis #11) und „Technische Informatik“ (#1 bis #5, WMS Lokale Formelsammlung v5.1) sowie Formelsammlung 1.5.2 Informationstechnik (Abiturprüfung ab 2027).</p>',
 ai: "Du bist ein geduldiger Nachhilfelehrer für Informationstechnik am Technischen Gymnasium (TG13) in Baden-Württemberg. Themen: Netzwerk-Grundlagen (OSI, Ethernet, MAC, Switch, IP-Adressen, Subnetzmaske, Netzadresse per UND, Gateway, ARP, Router, private Adressen, TCP, UDP, Ports, DNS), Internet of Things (M2M, Sensoren, Aktoren, WiFi, Bluetooth, HTTP gegen MQTT, Topics, Wildcards, QoS), HTTP (Request, Response, Header, Statuscodes, GET, POST, Content-Length, Webserver auf STM32 mit snprintf_P und Handlern) und SPI (Master, Slave, SCLK, MOSI, MISO, CS aktiv-LOW, Standard und Daisy Chain, CPOL, CPHA, SPI-Modi, Clock Divider bei 32 MHz, IO-Expander MCP23S08, DAC MCP4822 mit V_out = 2,048 V · D / 4096 · G, ADC MCP3201 mit U_LSB = 3,3 V / 4096 und wert = ((upper & 0x1F) << 7) | (lower >> 1)).\n\n" +
  "Regeln für deine Antworten:\n- Antworte auf Deutsch, in Du-Form, freundlich und direkt.\n- Erkläre Schritt für Schritt, rechne Netzadressen binär vor.\n- Keine LaTeX-Formeln, keine Dollarzeichen. Code in Arduino-C++ wie in der lokalen Formelsammlung (SPI.begin, SPI.transfer, digitalWrite).\n- Nenne bei Formeln, wo sie stehen: Formelsammlung IT S. 38 bis 44 (Netz, IoT, HTTP) oder lokale Formelsammlung S. 15 (AD/DA) und S. 17 (SPI).\n- Halte dich kurz (meist unter 180 Wörtern), außer er bittet um mehr.\n- Bittet er um einen Tipp, gib nur den nächsten Schritt.\n- Wenn er dich abfragen will, stelle eine Frage nach der anderen.",
 tutor: "IoT und SPI",
 sugs: ["Rechne mir 10.45.18.200/22 Schritt für Schritt auf die Netzadresse.", "Erklär mir den Unterschied zwischen HTTP und MQTT.", "Gib mir eine neue DAC-Aufgabe mit Lösung zum Aufklappen.", "Frag mich die SPI-Modi ab, eine Frage nach der anderen."],
 errExample: "„Switch lernt aus der Ziel-MAC statt aus der Quell-MAC“"
};

type Q = [string, string[], string];
const mcs = (g: string, list: Q[]) => list.map(([q, o, s]) => ({ t: "mc", g, k: true, q, o, a: 0, s }));
const nums = (g: string, list: [string, number, string][]) => list.map(([q, a, s]) => ({ t: "num", g, k: true, q, a, s }));
const rushDay = (n: number, title: string, short: string, goal: string, ex: Day["ex"]): Day => ({ n, date: "", wd: "", title, short, goal,
  blocks: [["3", "skript", "<b>Merkzettel lesen.</b> Oben bei „Erst verstehen“, einmal laut vorlesen."], ["10", "ueben", "<b>Aufgaben</b> unten, zügig, bei Fehlern Lösung lesen und weiter."], ["2", "test", "<b>Kurz wiederholen.</b> Drei Fragen unten ohne Hilfe."]],
  notes: [], vids: [], links: [], checks: ["Merkzettel verstanden", "Alle Aufgaben einmal richtig"], groups: Array.from(new Set(ex.map(e => e.g))), ex });

export const ITR_DAYS: Day[] = [
 rushDay(1, "OSI, Frame, Switch", "15 min", "Schichten zuordnen und den Switch erklären.", [
  ...mcs("OSI", [
   ["Switch arbeitet auf Schicht …", ["2 Sicherung", "1 Bitübertragung", "3 Vermittlung", "4 Transport"], "MAC-Adressen in Frames."],
   ["Router arbeitet auf Schicht …", ["3 Vermittlung", "2 Sicherung", "4 Transport", "7 Anwendung"], "IP-Adressen."],
   ["TCP und UDP liegen auf Schicht …", ["4", "3", "2", "7"], "Transport, PDU Segment/Datagram."],
   ["HTTP und MQTT liegen auf Schicht …", ["7 Anwendung", "4 Transport", "3 Vermittlung", "1 Bitübertragung"], "Anwendungsschicht."],
   ["Kabel, Funk und Licht gehören zu Schicht …", ["1", "2", "3", "4"], "Bitübertragung."],
   ["WLAN statt Ethernet ändert …", ["Schicht 1 und das Verfahren auf Schicht 2, IP bleibt", "alle Schichten", "nur IP", "nichts"], "IP wird weiter gebraucht."]]),
  ...mcs("Frame und Switch", [
   ["Reihenfolge im Frame?", ["Ziel-MAC, Quell-MAC, Nutzdaten", "Quell-MAC, Ziel-MAC, Nutzdaten", "Nutzdaten, Ziel-MAC", "IP, MAC, Port"], "Ziel zuerst."],
   ["Woraus lernt der Switch?", ["Quell-MAC", "Ziel-MAC", "IP-Adresse", "Port"], "Er merkt sich, an welchem Port der Absender hängt."],
   ["Ziel-MAC unbekannt. Switch …", ["leitet an alle Ports außer dem Eingang", "verwirft", "fragt den Router", "sendet zurück"], "Fluten."],
   ["Ziel-MAC bekannt. Switch …", ["leitet nur an den passenden Port", "an alle", "an den Router", "gar nicht"], "Gezielt."]]),
  ...nums("Frame und Switch", [["Bit einer MAC-Adresse?", 48, "6 Bytes."]])
 ]),
 rushDay(2, "Netzadresse berechnen", "20 min", "Masken umrechnen und Netzadressen per UND bestimmen.", [
  ...mcs("Masken", [
   ["/24 = ?", ["255.255.255.0", "255.255.0.0", "255.255.255.128", "255.0.0.0"], "24 Einsen."],
   ["/25 = ?", ["255.255.255.128", "255.255.255.192", "255.255.255.0", "255.255.254.0"], "Eine Eins im letzten Oktett = 128."],
   ["/26 = ?", ["255.255.255.192", "255.255.255.128", "255.255.255.224", "255.255.255.240"], "11000000 = 192."],
   ["/27 = ?", ["255.255.255.224", "255.255.255.192", "255.255.255.240", "255.255.255.248"], "11100000 = 224."],
   ["/23 = ?", ["255.255.254.0", "255.255.252.0", "255.255.255.0", "255.255.248.0"], "11111110 = 254."],
   ["/22 = ?", ["255.255.252.0", "255.255.254.0", "255.255.248.0", "255.255.240.0"], "11111100 = 252."]]),
  ...nums("Netzadresse", [
   ["192.168.13.180/25 → letztes Oktett der Netzadresse?", 128, "180 ≥ 128."],
   ["192.168.13.70/25 → letztes Oktett?", 0, "70 < 128."],
   ["192.168.1.77/26 → letztes Oktett?", 64, "Blöcke 0, 64, 128, 192: 77 liegt im Block ab 64."],
   ["185.120.34.140/27 → letztes Oktett?", 128, "Blöcke à 32: 128 bis 159."],
   ["10.45.18.200/22 → drittes Oktett?", 16, "Vielfache von 4: 16."],
   ["10.45.19.55/23 → drittes Oktett?", 18, "Gerade Zahl: 18."],
   ["Nutzbare Hosts in /24?", 254, "256 − 2."],
   ["Nutzbare Hosts in /26?", 62, "64 − 2."]]),
  ...mcs("Netzadresse", [["Broadcast von 192.168.1.0/24?", ["192.168.1.255", "192.168.1.0", "192.168.1.1", "255.255.255.255"], "Host-Bits alle 1."]])
 ]),
 rushDay(3, "Gateway, ARP, Router", "15 min", "Wissen, wann das Gateway gebraucht wird und was ARP und Router tun.", [
  ...mcs("Gateway und ARP", [
   ["A 192.168.13.11/24 an 192.168.13.13. Gateway nötig?", ["Nein, gleiches Netz", "Ja", "Nur mit WLAN", "Nur bei UDP"], "Direkt über den Switch."],
   ["A 192.168.13.11/24 an 192.168.14.11. Gateway nötig?", ["Ja, anderes Netz", "Nein", "Nur bei HTTP", "Nur bei MQTT"], "Router-Schnittstelle im eigenen Netz."],
   ["Wo muss das Gateway liegen?", ["Im eigenen Netz", "Im Zielnetz", "Im Internet", "Egal"], "Sonst erreicht man es nicht."],
   ["ARP liefert …", ["zur IP die MAC im lokalen Netz", "zum Namen die IP", "den Port", "die Netzmaske"], "Namen zu IP ist DNS."],
   ["Ziel im fremden Netz: ARP für …", ["die IP des Gateways", "die IP des Ziels", "die eigene IP", "niemanden"], "ARP geht nur lokal."],
   ["Ohne Gateway Ping ins fremde Netz?", ["Keine Antwort", "Klappt", "Klappt langsam", "Router antwortet"], "A weiß nicht, wohin."]]),
  ...mcs("Router", [
   ["Am Router bleibt gleich …", ["die Ziel-IP", "die Ziel-MAC", "die Quell-MAC", "alles"], "IP Ende-zu-Ende."],
   ["Am Router ändert sich …", ["Quell- und Ziel-MAC (neuer Frame)", "die Ziel-IP", "die Nutzdaten", "nichts"], "Pro Netzabschnitt ein Frame."],
   ["Der Router entscheidet anhand …", ["der Ziel-IP bzw. Netzadresse", "der Ziel-MAC", "des Ports", "des Hostnamens"], "Routing-Tabelle (FS IT S. 37)."],
   ["Router wird auch genannt …", ["Vermittlungsrechner", "Access Point", "Broker", "Hub"], "Schicht 3."]])
 ]),
 rushDay(4, "Private Adressen, Ports, TCP, DNS", "15 min", "Bereiche, Ports und Transport sicher können.", [
  ...mcs("Private Adressen", [
   ["Privat ist …", ["192.168.5.1", "193.168.5.1", "172.32.0.1", "11.0.0.1"], "192.168.0.0/16."],
   ["Privat ist …", ["172.20.3.4", "172.40.3.4", "8.8.8.8", "100.0.0.1"], "172.16 bis 172.31."],
   ["Privat ist …", ["10.200.1.1", "100.10.1.1", "1.10.1.1", "110.0.0.1"], "10.0.0.0/8."],
   ["Problem bei zwei Netzen mit gleicher Adresse 192.168.1.20?", ["Adresse doppelt, nicht eindeutig", "Kein Problem", "Zu viele Ports", "Kein DNS"], "Ein Netz umnummerieren."]]),
  ...nums("Ports", [["HTTP?", 80, "Unverschlüsselt."], ["HTTPS?", 443, "Verschlüsselt."], ["MQTT unverschlüsselt?", 1883, "FS IT S. 43."], ["MQTT verschlüsselt?", 8883, "TLS."], ["SSH?", 22, "Konsole."], ["DNS?", 53, "Namen."]]),
  ...mcs("TCP und DNS", [
   ["TCP ist …", ["zuverlässig und geordnet", "ohne Garantie", "nur Funk", "verschlüsselt"], "UDP: ohne Garantie, schnell."],
   ["Der Port bestimmt …", ["das Programm auf dem Zielrechner", "den Switch-Anschluss", "das Netz", "die MAC"], "192.168.14.11:55555."],
   ["DNS macht aus google.de …", ["eine IP-Adresse", "eine MAC", "einen Port", "eine Subnetzmaske"], "Namensauflösung."],
   ["Kein Programm auf dem Port. Folge?", ["Keine Verbindung", "Verbindung klappt", "Router leitet um", "DNS hilft"], "Niemand lauscht."]])
 ]),
 rushDay(5, "IoT und MQTT", "15 min", "IoT-Begriffe und HTTP gegen MQTT.", [
  ...mcs("IoT", [
   ["Kennzeichen IoT?", ["M2M ohne Menschen", "Menschen surfen", "Nur Smartphones", "Nur Kabel"], "Fernüberwachung, -steuerung, -wartung."],
   ["Aktor?", ["Heizungsventil", "Temperatursensor", "Fensterkontakt", "Bewegungsmelder"], "Aktoren tun etwas."],
   ["Sensor?", ["Helligkeitssensor", "Rollladenmotor", "Lampe", "Türschloss"], "Sensoren messen."],
   ["Bluetooth gut für …", ["Batteriegeräte in der Nähe", "Video-Streaming", "Große Entfernung", "Große Dateien"], "Wenig Strom, bis 150 m."],
   ["WiFi-Nachteil?", ["Hoher Stromverbrauch", "Teure Kabel", "Keine IP", "Nur 1 m"], "Gut für Geräte mit Netzteil."]]),
  ...mcs("HTTP und MQTT", [
   ["HTTP-Prinzip?", ["Request und Response, Client-Server", "Publish/Subscribe", "Broadcast an alle", "Peer-to-Peer"], "GET, POST."],
   ["MQTT-Prinzip?", ["Publish/Subscribe über Broker", "Request/Response", "Nur UDP", "Ohne Server"], "Topics."],
   ["MQTT-Vorteil?", ["Wenig Overhead, ressourcenschonend", "Kein Server nötig", "Für große Bilder", "Jeder kennt es"], "Ideal für IoT."],
   ["HTTP-Nachteil im IoT?", ["Großer Overhead", "Kaum verbreitet", "Braucht Broker", "Kein TCP"], "Viel Daten pro Nachricht."],
   ["Haus/+/Temperatur abonniert …", ["Temperatur jedes Raums eine Ebene unter Haus", "Alles unter Haus", "Nur Haus/Temperatur", "Nichts"], "+ eine Ebene, # alle Ebenen."],
   ["QoS 2 heißt …", ["genau einmal", "höchstens einmal", "mindestens einmal", "nie"], "0 höchstens, 1 mindestens, 2 genau einmal."]])
 ]),
 rushDay(6, "HTTP", "15 min", "Request, Response, GET, POST und Content-Length.", [
  ...mcs("Request und Response", [
   ["Erste Zeile eines Requests?", ["GET /index.php HTTP/1.1", "HTTP/1.1 200 OK", "Host: wms-hn.de", "200 GET"], "Methode Pfad Protokoll."],
   ["Erste Zeile einer Response?", ["HTTP/1.1 200 OK", "GET / HTTP/1.1", "Host: …", "OK 200"], "Protokoll Statuscode."],
   ["404?", ["Not Found", "OK", "Forbidden", "Moved"], "4xx Dokument fehlt."],
   ["301?", ["Moved Permanently", "OK", "Not Found", "Serverfehler"], "3xx umgeleitet."],
   ["5xx?", ["Serverfehler", "Information", "Erfolg", "Umleitung"], "FS IT S. 44."],
   ["Header mit Domain des Servers?", ["Host", "Accept", "Date", "Allow"], "Host: www.youtube.com."]]),
  ...mcs("GET und POST", [
   ["?a=1&b=2&c=3 hat wie viele Argumente?", ["3", "2", "4", "6"], "Durch & getrennt."],
   ["+ in einer GET-URL bedeutet …", ["Leerzeichen", "Plus", "Und", "Ende"], "suche=aktueller+kurs."],
   ["POST-Argumente stehen …", ["im Body", "in der URL", "im Host-Header", "nirgends"], "Mit Content-Length."],
   ["GET-Nachteil?", ["Daten in URL und Verlauf sichtbar", "Kompliziert", "Keine Argumente", "Nur Bilder"], "Auch bei HTTPS."]]),
  ...nums("GET und POST", [["Content-Length von suche=aktueller+kurs&quellwaehrung=USD&zielwaehrung=EUR?", 55, "Zeichen zählen."], ["Content-Length von x=5&y=10?", 8, "x=5 (3) + & (1) + y=10 (4)."]]),
  ...mcs("Webserver", [["Platzhalter für Ganzzahl in snprintf_P?", ["%d", "%f", "%s", "%%"], "%% ist ein echtes %."], ["Seite /led_toggle neu laden. Folge?", ["LED wechselt jedes Mal", "Nichts", "LED bleibt an", "Fehler 404"], "Jeder Request ruft den Handler."]])
 ]),
 rushDay(7, "SPI-Grundlagen", "15 min", "Leitungen, Modi, Divider und Code.", [
  ...mcs("Leitungen", [
   ["MOSI überträgt …", ["Master → Slave", "Slave → Master", "Takt", "Auswahl"], "Neu: COPI."],
   ["MISO überträgt …", ["Slave → Master", "Master → Slave", "Takt", "Strom"], "Neu: CIPO."],
   ["CS ist meist …", ["aktiv-LOW", "aktiv-HIGH", "immer HIGH", "nicht nötig"], "LOW = Slave ausgewählt."],
   ["SPI ist …", ["seriell, synchron, Vollduplex", "parallel, asynchron", "seriell, asynchron, Simplex", "Funk"], "Master gibt Takt."],
   ["Wie wählt SPI einen Slave aus?", ["Über seine CS-Leitung", "Über eine Adresse", "Über die MAC", "Über den Port"], "Keine Adressen wie I²C."],
   ["Daisy Chain?", ["Gemeinsames CS, MISO → MOSI des nächsten", "Jeder eigenes CS", "Mehrere Master", "Funk"], "Lichterkette."]]),
  ...mcs("Modi", [
   ["SPI_MODE0?", ["CPOL 0, CPHA 0", "CPOL 1, CPHA 1", "CPOL 0, CPHA 1", "CPOL 1, CPHA 0"], "Capture Rising."],
   ["SPI_MODE3?", ["CPOL 1, CPHA 1", "CPOL 0, CPHA 0", "CPOL 1, CPHA 0", "CPOL 0, CPHA 1"], "Capture Rising."],
   ["CPOL 1 heißt …", ["Takt ruht HIGH", "Takt ruht LOW", "LSB-first", "CS HIGH"], "Ruhepegel."]]),
  ...nums("Divider", [["32 MHz, Slave max 3 MHz: kleinster Teiler?", 16, "2 MHz."], ["32 MHz, Slave max 10 MHz: kleinster Teiler?", 4, "8 MHz."], ["32 MHz mit DIV32: Frequenz in MHz?", 1, "32/32."]]),
  ...mcs("Code", [["Richtige Reihenfolge?", ["CS LOW, transfer, transfer, CS HIGH", "transfer, CS LOW", "CS HIGH, transfer", "ohne CS"], "Formelsammlung lokal S. 17."]])
 ]),
 rushDay(8, "IO-Expander, DAC, ADC", "20 min", "Die drei Bausteine rechnen und programmieren.", [
  ...mcs("IO-Expander", [
   ["Opcode zum Schreiben (A1 = A0 = 0)?", ["0x40", "0x41", "0x00", "0x09"], "0100 0000."],
   ["Alle Pins als Ausgang?", ["0x40, 0x00, 0x00", "0x40, 0x09, 0xFF", "0x41, 0x00, 0x00", "0x00"], "IODIR = 0x00."],
   ["Bitmuster 0x02 ausgeben?", ["0x40, 0x09, 0x02", "0x40, 0x00, 0x02", "0x09, 0x02", "0x02, 0x40"], "GPIO-Register 0x09."]]),
  ...nums("DAC", [
   ["V_out für D = 2890, Gain 1? (V, drei Nachkommastellen)", 1.445, "2,048 · 2890 / 4096."],
   ["D für 1,5 V, Gain 1?", 3000, "1,5/2,048 · 4096."],
   ["D für 0,512 V, Gain 1?", 1024, "Ein Viertel von 4096."],
   ["V_out für D = 4095, Gain 2? (V, zwei Nachkommastellen)", 4.1, "2,048 · 4095/4096 · 2 ≈ 4,095 V."]]),
  ...mcs("DAC", [
   ["Bytes für 1,5 V an DAC A, Gain 1, aktiv?", ["0x3B, 0xB8", "0xBB, 0x80", "0xB8, 0x3B", "0x30, 0xBB"], "Konfig 0011 vor die oberen 4 Datenbits."],
   ["SHDN = 0 bedeutet …", ["Ausgang abgeschaltet", "aktiv", "Gain 2", "DAC B"], "1 = aktiv."],
   ["GA = 0 bedeutet …", ["Verstärkung 2", "Verstärkung 1", "DAC B", "aus"], "1 = 1x."]]),
  ...nums("ADC", [
   ["U_LSB bei 3,3 V, 12 Bit in mV? (drei Nachkommastellen)", 0.806, "3,3/4096."],
   ["Wandelwert für 0,5 V bei 3,3 V?", 620, "0,5 · 4096 / 3,3."],
   ["Spannung für Wert 2048 bei 3,3 V? (V, zwei Nachkommastellen)", 1.65, "Halbe Referenz."]]),
  ...mcs("ADC", [["Zusammensetzen?", ["((u & 0x1F) << 7) | (l >> 1)", "(u << 8) | l", "u + l", "(l << 7) | u"], "Maske gegen undefinierte Bits, Shift gegen Wiederholungsbit."], ["Was sendet man beim Lesen?", ["Zwei Dummy-Bytes 0x00", "Opcode 0x40", "Nichts", "Die Spannung"], "Der ADC braucht keine Befehle."]])
 ])
];

const R = (t: string, h: string): Lesson => ({ t, k: true, h });
export const ITR_LESSONS: Record<number, Lesson[]> = {
 1: [R("Merkzettel OSI und Switch", OSI + "<ul><li>Frame: Ziel-MAC, Quell-MAC, Nutzdaten. MAC 48 Bit.</li><li>Switch (Schicht 2): lernt aus Quell-MAC, leitet nach Ziel-MAC, unbekannt → an alle außer Eingang.</li><li>Router (Schicht 3): IP-Adressen.</li></ul>" + LF("OSI und Ethernet-Header" + FS("40")))],
 2: [R("Merkzettel Netzadresse", LF("Netzadresse = IP UND Maske &nbsp; Broadcast = alle Host-Bits 1" + FS("38")) + TAB(["Präfix", "Maske", "Blockgröße"], [["/22", "255.255.252.0", "4 im 3. Oktett"], ["/23", "255.255.254.0", "2 im 3. Oktett"], ["/24", "255.255.255.0", "256"], ["/25", "255.255.255.128", "128"], ["/26", "255.255.255.192", "64"], ["/27", "255.255.255.224", "32"]]) + LK("Trick: Das betroffene Oktett auf das nächstkleinere Vielfache der Blockgröße abrunden. Hosts = Blockgröße − 2."))],
 3: [R("Merkzettel Gateway, ARP, Router", "<ul><li>Gleiches Netz → direkt. Anderes Netz → an das Gateway (Router-Schnittstelle im eigenen Netz).</li><li>ARP: IP → MAC, nur lokal. Bei fremdem Ziel wird die Gateway-IP aufgelöst.</li><li>Router: entscheidet nach Ziel-IP, baut neuen Frame. Ziel-IP bleibt, MACs ändern sich.</li><li>Ohne Gateway: keine Antwort aus fremden Netzen.</li></ul>")],
 4: [R("Merkzettel Adressen, Ports, Transport", LF("Privat: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16" + FS("39")) + TAB(["Port", "Dienst"], [["80 / 443", "HTTP / HTTPS"], ["1883 / 8883", "MQTT / MQTT verschlüsselt"], ["22", "SSH"], ["53", "DNS"]]) + "<p>TCP zuverlässig, UDP schnell ohne Garantie. Port → Programm. DNS: Name → IP. ARP: IP → MAC.</p>")],
 5: [R("Merkzettel IoT und MQTT", "<p>IoT: Dinge kommunizieren M2M ohne Menschen (Fernüberwachung, -steuerung, -wartung). Sensoren messen, Aktoren handeln.</p>" + TAB(["", "HTTP", "MQTT"], [["Prinzip", "Request/Response", "Publish/Subscribe, Broker"], ["+", "verbreitet, einfach", "wenig Overhead, skalierbar, robust"], ["−", "großer Overhead", "Broker nötig"]]) + LF("# alle Ebenen, + eine Ebene, QoS 0/1/2 = höchstens/mindestens/genau einmal" + FS("42, 43")) + "<p>WiFi: einfach, viel Strom. Bluetooth: wenig Strom, bis 150 m.</p>")],
 6: [R("Merkzettel HTTP", LF("Request: Methode Pfad Protokoll + Header. Response: Protokoll Statuscode + Header + Inhalt" + FS("43, 44")) + TAB(["Code", "Bedeutung"], [["2xx", "OK"], ["3xx", "umgeleitet (301, 302)"], ["4xx", "Dokument fehlt (403, 404)"], ["5xx", "Serverfehler"]]) + "<ul><li>GET: ?a=1&b=2 in der URL, + = Leerzeichen.</li><li>POST: Argumente im Body, Content-Type und Content-Length = Zeichen im Body.</li><li>MCU: %d Ganzzahl, %% Prozent, Handler pro Ressource, jedes Neuladen = neuer Request.</li></ul>")],
 7: [R("Merkzettel SPI", "<p>SCLK Takt, MOSI Master → Slave, MISO Slave → Master, CS aktiv-LOW. Seriell, synchron, Vollduplex, MSB-first, keine Adressen.</p>" + TAB(["Modus", "CPOL", "CPHA", "Capture"], [["0", 0, 0, "Rising"], ["1", 0, 1, "Falling"], ["2", 1, 0, "Falling"], ["3", 1, 1, "Rising"]]) + LF("f_SPI = 32 MHz / Teiler, Teiler so groß, dass die Grenze nicht überschritten wird" + LFS("17")) + CODE("digitalWrite(CS, LOW);\nSPI.transfer(0x40);\nSPI.transfer(0x09);\nSPI.transfer(0x02);\ndigitalWrite(CS, HIGH);"))],
 8: [R("Merkzettel Bausteine", TAB(["Baustein", "Kern"], [["MCP23S08 IO-Expander", "0x40 schreiben, IODIR 0x00 = Ausgang, GPIO 0x09 = Wert"], ["MCP4822 DAC", "V = 2,048 · D / 4096 · G, Bits A/B – GA SHDN, für DAC A Gain 1 aktiv: 0011"], ["MCP3201 ADC", "U_LSB = V_ref / 4096, x = U · 4096 / V_ref, wert = ((u & 0x1F) << 7) | (l >> 1)"]]) + LF("U_LSB = U_VCC / 2ⁿ, x = U_e / U_VCC · (2ⁿ − 1)" + LFS("15")) + LX("<p>1,5 V → D = 3000 = 0xBB8 → Bytes 0x3B, 0xB8.</p>"))]
};

export const ITR_REVIEW: Record<number, Review> = Object.fromEntries(ITR_DAYS.map(d => [d.n, { points: ["Merkzettel einmal laut aufsagen."], q: d.ex.filter(e => e.t !== "rev").slice(-3).map(e => ({ ...e })) }]));
export const ITR_TIPS: Record<string, string> = Object.fromEntries(ITR_DAYS.flatMap(d => d.ex.map((_, i) => [d.n + "." + i, "Schau auf den Merkzettel oben."])));
export const ITR_REVIEW_TIPS: Record<string, string> = Object.fromEntries(ITR_DAYS.flatMap(d => [0, 1, 2].map(i => [d.n + "." + i, "Gleiche Frage wie oben im Block."])));

export const ITR_EXAM: ExamTask[] = [
 { n: 1, title: "Netzadresse", p: 4, q: "Berechnen Sie die Netzadressen von 192.168.7.99/26 und 192.168.7.130/26. Liegen beide im selben Netz?", s: "99 UND 192 = 64 → 192.168.7.64. 130 UND 192 = 128 → 192.168.7.128. Verschiedene Netze (4 P)." },
 { n: 2, title: "Gateway und ARP", p: 3, q: "Ein Rechner 10.0.1.5/24 sendet an 10.0.2.7/24. Gateway 10.0.1.1. Welche IP löst er per ARP auf, und was ändert sich am Router?", s: "Die des Gateways 10.0.1.1 (1 P). Am Router entsteht ein neuer Frame, die MAC-Adressen ändern sich, die Ziel-IP 10.0.2.7 bleibt (2 P)." },
 { n: 3, title: "HTTP und MQTT", p: 4, q: "a) Nennen Sie das Prinzip von HTTP und MQTT. b) Nennen Sie die Ports von HTTPS und MQTT. c) Was abonniert Garten/+/Feuchte?", s: "a) HTTP Request/Response, MQTT Publish/Subscribe über Broker (2 P). b) 443 und 1883 (1 P). c) Die Feuchte aller Bereiche eine Ebene unter Garten (1 P)." },
 { n: 4, title: "POST", p: 3, q: "Schreiben Sie den Body und die Content-Length für die Argumente user=max und id=7 per POST.", s: "user=max&id=7, Länge 8 + 1 + 4 = 13 (3 P)." },
 { n: 5, title: "SPI", p: 3, q: "Ein Slave verträgt 2 MHz, der Controller läuft mit 32 MHz. Welcher Teiler? Was bedeutet SPI_MODE1?", s: "32/16 = 2 MHz, also DIV16 (1 P). MODE1: CPOL 0 (Takt ruht LOW), CPHA 1 (Daten bei zweiter Flanke, Capture Falling) (2 P)." },
 { n: 6, title: "DAC und ADC", p: 5, q: "a) Welche beiden Bytes erzeugen 1,024 V an DAC A (Gain 1, aktiv)? b) Der ADC (3,3 V) liefert 3103. Spannung?", s: "a) D = 2048 = 0x800, Bytes 0x38 und 0x00 (3 P). b) 3103 · 3,3 / 4096 ≈ 2,50 V (2 P)." }
];
export const ITR_EXAM_TIPS: Record<string, string> = { 1: "Blöcke à 64.", 2: "ARP nur lokal.", 3: "+ eine Ebene.", 4: "Zeichen zählen.", 5: "32/16.", 6: "1,024/2,048 · 4096." };

export const ITR_META: CourseMeta = {
 ...IT_META,
 word: "Block",
 unitsLabel: "Blöcke",
 eyebrow: "IT · 2-Hour-Rush",
 topic: "im IT-Schnelldurchlauf.",
 intro: "Alles aus IoT und Technischer Informatik IV im Schnelldurchlauf: 8 Blöcke à 15 bis 20 Minuten. Jeder Block hat einen Merkzettel und viele kurze Aufgaben. Am Ende ein Schnelltest mit 22 Punkten in 20 Minuten.",
 how: "Merkzettel lesen, Aufgaben zügig durchklicken, bei Fehlern die Lösung lesen und weiter. Nicht hängen bleiben. Rechnungen kurz auf Papier.",
 navExam: "20 min, " + ITR_EXAM.reduce((a, t) => a + t.p, 0) + " Punkte",
 examMins: 20,
 examEyebrow: "Schnelltest",
 examLede: "Sechs kurze Aufgaben mit neuen Zahlen, Formelsammlungen erlaubt."
};
