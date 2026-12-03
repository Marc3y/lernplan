import type { Day, ExamTask, Review, Lesson, CourseMeta } from "../types";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const C = (x: string) => '<pre class="code">' + esc(x) + '</pre>';
const K = (x: string) => "<code>" + esc(x) + "</code>";
const LF = (x: string) => '<div class="lf">' + x + '</div>';
const LX = (x: string) => '<div class="lx"><b>Beispiel</b>' + x + '</div>';
const LK = (x: string) => '<div class="lk"><b>Merke</b>' + x + '</div>';
const TAB = (head: string[], rows: (string | number)[][]) => '<div class="lw"><table class="lta"><tr>' + head.map(h => "<th>" + h + "</th>").join("") + "</tr>" + rows.map(r => "<tr>" + r.map(c => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</table></div>";
const LFS = (p: string) => " <span class='fsref'>Lokale Formelsammlung S. " + p + "</span>";

const GERUEST = `#include <SPI.h>
const int CS = PA4;

void setup() {
  SPI.setMOSI(PA7);
  SPI.setMISO(PA6);
  SPI.setSCK(PA5);
  SPI.begin();
  SPI.setBitOrder(MSBFIRST);
  SPI.setClockDivider(SPI_CLOCK_DIV16);
  SPI.setDataMode(SPI_MODE0);
  pinMode(CS, OUTPUT);
  digitalWrite(CS, HIGH);
}

void loop() {
  digitalWrite(CS, LOW);
  SPI.transfer(0x40);
  SPI.transfer(0x09);
  SPI.transfer(0x02);
  digitalWrite(CS, HIGH);
}`;

const IO_FUNK = `void schreibeRegister(uint8_t reg, uint8_t wert) {
  digitalWrite(CS, LOW);
  SPI.transfer(0x40);
  SPI.transfer(reg);
  SPI.transfer(wert);
  digitalWrite(CS, HIGH);
}

uint8_t leseRegister(uint8_t reg) {
  digitalWrite(CS, LOW);
  SPI.transfer(0x41);
  SPI.transfer(reg);
  uint8_t wert = SPI.transfer(0x00);
  digitalWrite(CS, HIGH);
  return wert;
}`;

const DAC_FUNK = `void setzeDAC(uint16_t value) {
  uint8_t config_nibble = 0b0011;
  uint8_t first_byte = (config_nibble << 4) | (value >> 8);
  uint8_t second_byte = value & 0xFF;
  digitalWrite(CS, LOW);
  SPI.transfer(first_byte);
  SPI.transfer(second_byte);
  digitalWrite(CS, HIGH);
}

uint16_t spannungZuWert(float u) {
  uint16_t wert = u / 2.048 * 4096;
  if (wert > 4095) wert = 4095;
  return wert;
}`;

const DAC_LOOP = `void loop() {
  if (Serial.available() > 0) {
    float u = Serial.parseFloat();
    setzeDAC(spannungZuWert(u));
    Serial.print("Ausgabe: ");
    Serial.println(u);
  }
}`;

const ADC_FUNK = `uint16_t leseADC() {
  digitalWrite(CS, LOW);
  uint8_t upper_byte = SPI.transfer(0x00);
  uint8_t lower_byte = SPI.transfer(0x00);
  digitalWrite(CS, HIGH);
  uint16_t wert = ((upper_byte & 0x1F) << 7) | (lower_byte >> 1);
  return wert;
}

void loop() {
  uint16_t wert = leseADC();
  float u = wert * 3.3 / 4096;
  Serial.print(wert);
  Serial.print(" -> ");
  Serial.println(u);
  delay(500);
}`;

const BALKEN = `void loop() {
  uint16_t wert = leseADC();
  uint8_t n = map(wert, 0, 4095, 0, 8);
  uint8_t muster = (1 << n) - 1;
  schreibeRegister(0x09, muster);
  delay(100);
}`;

const EEPROM = `void eepromSchreiben(uint8_t adresse, uint8_t daten) {
  digitalWrite(CS, LOW);
  SPI.transfer(0x06);
  digitalWrite(CS, HIGH);
  digitalWrite(CS, LOW);
  SPI.transfer(0x02);
  SPI.transfer(adresse);
  SPI.transfer(daten);
  digitalWrite(CS, HIGH);
  delay(5);
}

uint8_t eepromLesen(uint8_t adresse) {
  digitalWrite(CS, LOW);
  SPI.transfer(0x03);
  SPI.transfer(adresse);
  uint8_t daten = SPI.transfer(0x00);
  digitalWrite(CS, HIGH);
  return daten;
}`;

export const SPI_DAYS: Day[] = [
 { n: 1, date: "", wd: "", title: "Das SPI-Grundgerüst", short: "setup, CS, transfer",
   goal: "Du kannst ein SPI-Programm von Grund auf schreiben: Bibliothek, Pins, setup() mit Bitorder, Clock Divider und Modus, CS-Pin und den Übertragungsrahmen mit SPI.transfer().",
   blocks: [
    ["10", "skript", "<b>Was SPI fürs Programmieren bedeutet.</b> Master, Slave, vier Leitungen, CS aktiv-LOW."],
    ["20", "skript", "<b>Das Grundgerüst.</b> Jede Zeile von setup() und der Übertragungsrahmen."],
    ["15", "skript", "<b>Werte aus dem Datenblatt.</b> Modus und Clock Divider richtig wählen."],
    ["25", "ueben", "<b>Übungen</b> unten, Code auf Papier mitschreiben."],
    ["5", "test", "<b>Selbsttest.</b> Das Grundgerüst ohne Vorlage komplett aufschreiben."]
   ],
   notes: [["tip", "Lokale Formelsammlung S. 17", "Alle SPI-Befehle stehen dort mit Beispiel: #include, setMOSI/MISO/SCK, begin, setBitOrder, setClockDivider, setDataMode, transfer, dazu die Tabelle der vier Modi. Du musst die Befehle also nicht auswendig können, aber wissen, in welcher Reihenfolge sie kommen."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Die vier SPI-Leitungen mit Richtung nennen", "setup() für SPI vollständig schreiben", "Den CS-Pin richtig konfigurieren (Ausgang, Ruhe HIGH)", "Eine Übertragung mit CS LOW, transfer, CS HIGH schreiben", "Den Clock Divider aus der Grenzfrequenz bestimmen", "Den SPI-Modus aus CPOL und CPHA wählen"],
   groups: ["Grundlagen", "setup()", "Übertragung", "Divider und Modus"],
   core: { b: [0, 1, 2, 3], c: [0, 1, 2, 3, 4, 5] },
   ex: [
    { t: "mc", g: "Grundlagen", k: true, q: "Welche Leitung sendet Daten vom Mikrocontroller zum Baustein?", o: ["MOSI (COPI)", "MISO (CIPO)", "SCLK", "CS"], a: 0, s: "Master Out Slave In. MISO ist die Gegenrichtung, SCLK der Takt, CS die Auswahl." },
    { t: "mc", g: "Grundlagen", k: true, q: "Wie wählt der Mikrocontroller einen bestimmten Baustein aus?", o: ["Er setzt dessen CS-Pin auf LOW", "Er sendet eine Adresse", "Er setzt CS auf HIGH", "Er schaltet die anderen Bausteine aus"], a: 0, s: "CS ist aktiv-LOW. SPI hat keine Adressen wie I²C, jeder Baustein hat seinen eigenen CS-Pin." },
    { t: "mc", g: "Grundlagen", q: "Warum ist SPI Vollduplex, und was bedeutet das für SPI.transfer()?", o: ["Über MOSI und MISO wird gleichzeitig übertragen: transfer() sendet ein Byte und gibt das gleichzeitig empfangene Byte zurück", "transfer() kann nur senden", "transfer() kann nur empfangen", "Es gibt nur eine Datenleitung"], a: 0, s: "uint8_t antwort = SPI.transfer(0x40); Beim reinen Schreiben ignoriert man die Antwort." },
    { t: "mc", g: "setup()", k: true, q: "Welche Zeile muss vor allen anderen SPI-Befehlen in setup() stehen (nach den Pin-Zuordnungen)?", o: [K("SPI.begin();"), K("SPI.transfer(0x00);"), K("SPI.end();"), K("Serial.begin(115200);")], a: 0, s: "Erst starten, dann Bitorder, Clock Divider und Modus einstellen." },
    { t: "mc", g: "setup()", k: true, q: "Was fehlt in diesem setup()?" + C("SPI.begin();\nSPI.setBitOrder(MSBFIRST);\nSPI.setClockDivider(SPI_CLOCK_DIV16);\nSPI.setDataMode(SPI_MODE0);"), o: [K("pinMode(CS, OUTPUT);") + " und " + K("digitalWrite(CS, HIGH);"), K("SPI.transfer(0x40);"), K("analogRead(CS);"), "Nichts, es ist vollständig"], a: 0, s: "Ohne pinMode ist der CS-Pin kein Ausgang. Ohne HIGH wäre der Baustein beim Start schon ausgewählt." },
    { t: "mc", g: "setup()", q: "Was bewirkt " + K("SPI.setBitOrder(MSBFIRST);") + "?", o: ["Das höchstwertige Bit eines Bytes wird zuerst gesendet", "Das niedrigstwertige Bit zuerst", "Die Bytes werden umgedreht", "Der Takt wird schneller"], a: 0, s: "Bei 1000 0000 kommt die 1 zuerst. Fast alle Bausteine erwarten MSB-first." },
    { t: "mc", g: "setup()", q: "Welche Standard-Pins hat SPI_1 laut lokaler Formelsammlung?", o: ["MOSI D11 (PA7), MISO D12 (PA6), SCK D13 (PA5)", "MOSI PA5, MISO PA6, SCK PA7", "MOSI A0, MISO A1, SCK A2", "MOSI D1, MISO D2, SCK D3"], a: 0, s: "Lokale Formelsammlung S. 17. Den CS-Pin darfst du frei wählen, z. B. PA4." },
    { t: "mc", g: "Übertragung", k: true, q: "Welche Reihenfolge ist richtig, um drei Bytes zu senden?", o: [K("digitalWrite(CS, LOW); SPI.transfer(a); SPI.transfer(b); SPI.transfer(c); digitalWrite(CS, HIGH);"), K("SPI.transfer(a); digitalWrite(CS, LOW); SPI.transfer(b); digitalWrite(CS, HIGH);"), K("digitalWrite(CS, HIGH); SPI.transfer(a); SPI.transfer(b); digitalWrite(CS, LOW);"), K("SPI.transfer(a); SPI.transfer(b); SPI.transfer(c);")], a: 0, s: "Alle Bytes einer Nachricht stehen zwischen CS LOW und CS HIGH. Der Baustein wertet die Nachricht aus, wenn CS wieder HIGH geht." },
    { t: "mc", g: "Übertragung", k: true, q: "Ein Schüler schreibt " + K("digitalWrite(CS, HIGH); SPI.transfer(0x40); digitalWrite(CS, LOW);") + ". Was passiert?", o: ["Nichts kommt an, weil der Baustein während der Übertragung nicht ausgewählt ist (CS ist aktiv-LOW)", "Alles funktioniert", "Der Baustein wird zerstört", "Es werden zwei Bytes gesendet"], a: 0, s: "LOW und HIGH sind vertauscht." },
    { t: "mc", g: "Übertragung", q: "Wie viele Taktpulse erzeugt ein Aufruf von " + K("SPI.transfer(x)") + "?", o: ["8", "1", "16", "12"], a: 0, s: "Ein Byte = 8 Bit = 8 Takte." },
    { t: "num", g: "Divider und Modus", k: true, q: "Ein Baustein verträgt höchstens 3 MHz, der Controller läuft mit 32 MHz. Welcher Teiler (Zweierpotenz) ist der kleinste erlaubte?", a: 16, s: "32/8 = 4 MHz zu viel. 32/16 = 2 MHz passt: SPI_CLOCK_DIV16." },
    { t: "num", g: "Divider und Modus", k: true, q: "Ein Baustein verträgt 10 MHz. Kleinster Teiler bei 32 MHz?", a: 4, s: "32/4 = 8 MHz ≤ 10 MHz. 32/2 = 16 MHz wäre zu viel." },
    { t: "num", g: "Divider und Modus", q: "Welche Frequenz in kHz ergibt SPI_CLOCK_DIV64 bei 32 MHz?", a: 500, s: "32 000 kHz / 64 = 500 kHz." },
    { t: "mc", g: "Divider und Modus", k: true, q: "Laut Datenblatt: Takt ruht LOW, Daten werden bei steigender Flanke übernommen. Welcher Befehl?", o: [K("SPI.setDataMode(SPI_MODE0);"), K("SPI.setDataMode(SPI_MODE2);"), K("SPI.setDataMode(SPI_MODE3);"), K("SPI.setDataMode(SPI_MODE1);")], a: 0, s: "CPOL 0, CPHA 0. MODE3 (CPOL 1, CPHA 1) übernimmt auch bei steigender Flanke, aber der Takt ruht dort HIGH." },
    { t: "rev", g: "Divider und Modus", k: true, q: "Schreibe das komplette Grundgerüst: Bibliothek, CS an PA4, setup() mit MSB-first, Teiler 16, Modus 0, und in loop() das Senden der Bytes 0x40, 0x09, 0x02.", s: C(GERUEST) }
   ] },
 { n: 2, date: "", wd: "", title: "Bits und Bytes im Code", short: "Hex, <<, >>, &, |",
   goal: "Du kannst Hex und Binär umrechnen und mit Schieben (<<, >>), Maskieren (&) und Oder (|) Bytes zerlegen und zusammensetzen, so wie es DAC und ADC brauchen.",
   blocks: [
    ["15", "skript", "<b>Hex und Binär.</b> 4 Bit = 1 Hex-Ziffer, 8 Bit = 1 Byte."],
    ["20", "skript", "<b>Die vier Operatoren.</b> Schieben, Maskieren, Oder, Datentypen uint8_t und uint16_t."],
    ["10", "skript", "<b>High- und Low-Byte.</b> 12 oder 16 Bit auf zwei Bytes verteilen und zurück."],
    ["25", "ueben", "<b>Übungen</b> unten, auf Papier binär mitrechnen."],
    ["5", "test", "<b>Selbsttest.</b> 3000 in zwei Bytes für den DAC zerlegen."]
   ],
   notes: [["tip", "Warum das so wichtig ist", "In fast jeder SPI-Programmieraufgabe musst du Bits verschieben: beim DAC die Konfiguration vor den Wert setzen, beim ADC die zwei Bytes wieder zusammenbauen. Das ist der Teil, an dem die meisten Punkte verloren gehen."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Hex und Binär ineinander umrechnen", "Mit << und >> Bits verschieben", "Mit & Bits ausmaskieren", "Mit | zwei Teile zusammensetzen", "Einen 12-bit-Wert in High- und Low-Byte zerlegen"],
   groups: ["Hex und Binär", "Schieben", "Maskieren", "Zusammensetzen"],
   core: { b: [0, 1, 2, 3], c: [0, 1, 2, 3, 4] },
   ex: [
    { t: "num", g: "Hex und Binär", k: true, q: "Wie viel ist 0x3B dezimal?", a: 59, s: "3 · 16 + 11 = 59. Binär 0011 1011." },
    { t: "num", g: "Hex und Binär", k: true, q: "Wie viel ist 0xB8 dezimal?", a: 184, s: "11 · 16 + 8 = 184. Binär 1011 1000." },
    { t: "mc", g: "Hex und Binär", k: true, q: "Welche Hex-Zahl ist 1011 1011 1000?", o: ["0xBB8", "0xB8B", "0x3B8", "0xBBB"], a: 0, s: "4er-Gruppen von rechts: 1000 = 8, 1011 = B, 1011 = B." },
    { t: "num", g: "Hex und Binär", q: "Wie viel ist 0x1F dezimal?", a: 31, s: "0001 1111 = 16 + 15." },
    { t: "num", g: "Schieben", k: true, q: "Was ergibt " + K("3000 >> 8") + "?", a: 11, s: "3000 = 1011 1011 1000. Acht Stellen nach rechts: 1011 = 11 (0xB). Das sind die oberen 4 Datenbits." },
    { t: "num", g: "Schieben", k: true, q: "Was ergibt " + K("0b0011 << 4") + "?", a: 48, s: "0011 → 0011 0000 = 0x30 = 48. So rutscht das Konfig-Nibble in die obere Hälfte." },
    { t: "num", g: "Schieben", q: "Was ergibt " + K("1 << 3") + "?", a: 8, s: "0000 1000. Damit baut man ein Bitmuster mit nur Bit 3 gesetzt." },
    { t: "num", g: "Schieben", q: "Was ergibt " + K("0xB2 >> 1") + "?", a: 89, s: "1011 0010 → 0101 1001 = 89. Das letzte Bit fällt raus." },
    { t: "num", g: "Maskieren", k: true, q: "Was ergibt " + K("3000 & 0xFF") + "?", a: 184, s: "Nur die unteren 8 Bit bleiben: 1011 1000 = 0xB8 = 184." },
    { t: "num", g: "Maskieren", k: true, q: "Was ergibt " + K("0xE8 & 0x1F") + "?", a: 8, s: "1110 1000 UND 0001 1111 = 0000 1000. Die oberen drei Bits werden gelöscht." },
    { t: "mc", g: "Maskieren", q: "Wozu dient " + K("& 0x1F") + " beim ADC?", o: ["Die oberen drei Bits des ersten Bytes sind undefiniert bzw. das Null-Bit und werden auf 0 gesetzt", "Es verdoppelt den Wert", "Es schaltet den ADC aus", "Es dreht die Bitreihenfolge um"], a: 0, s: "Übrig bleiben B11 bis B7." },
    { t: "num", g: "Zusammensetzen", k: true, q: "Was ergibt " + K("(0b0011 << 4) | (3000 >> 8)") + "?", a: 59, s: "0011 0000 | 0000 1011 = 0011 1011 = 0x3B = 59. Das erste DAC-Byte für 1,5 V." },
    { t: "num", g: "Zusammensetzen", k: true, q: "upper_byte = 0x11, lower_byte = 0xB2. Was ergibt " + K("((upper_byte & 0x1F) << 7) | (lower_byte >> 1)") + "?", a: 2265, s: "0x11 & 0x1F = 17, 17 << 7 = 2176. 0xB2 >> 1 = 89. 2176 | 89 = 2265." },
    { t: "num", g: "Zusammensetzen", q: "upper_byte = 0xE8, lower_byte = 0x00. Ergebnis der gleichen Formel?", a: 1024, s: "0xE8 & 0x1F = 8, 8 << 7 = 1024. Ohne Maske käme mit 0xE8 << 7 ein falscher, viel zu großer Wert heraus." },
    { t: "mc", g: "Zusammensetzen", q: "Welcher Datentyp passt für den 12-bit-Wandelwert?", o: [K("uint16_t"), K("uint8_t"), K("bool"), K("char")], a: 0, s: "uint8_t hat nur 8 Bit (0 bis 255), 12 Bit passen erst in uint16_t (0 bis 65535)." }
   ] },
 { n: 3, date: "", wd: "", title: "IO-Expander programmieren", short: "MCP23S08",
   goal: "Du kannst den MCP23S08 konfigurieren, Bitmuster und Lauflichter ausgeben und Pins einlesen, auch über eigene Funktionen schreibeRegister() und leseRegister().",
   blocks: [
    ["10", "skript", "<b>Prinzip.</b> Opcode, Register, Daten."],
    ["20", "skript", "<b>Funktionen.</b> schreibeRegister() und leseRegister()."],
    ["20", "skript", "<b>Muster und Lauflicht.</b> Mit << und Schleifen LEDs steuern."],
    ["25", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Ein Lauflicht über 8 LEDs ohne Vorlage schreiben."]
   ],
   notes: [["tip", "Datenblatt", "Opcode (0x40 schreiben, 0x41 lesen) und Registeradressen (IODIR 0x00, GPIO 0x09, OLAT 0x0A, GPPU 0x06) stehen im Datenblatt, das ihr bekommt. Wichtig ist, wie du daraus den Code baust."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Die drei Bytes einer Schreib-Nachricht nennen", "Alle Pins als Ausgang konfigurieren", "Ein beliebiges Bitmuster ausgeben", "Eine Funktion schreibeRegister() schreiben", "Ein Lauflicht mit Schleife und << programmieren", "Pins mit dem Lese-Opcode einlesen"],
   groups: ["Prinzip", "Konfigurieren", "Muster", "Lesen"],
   core: { b: [0, 1, 2, 3], c: [0, 1, 2, 3, 4] },
   ex: [
    { t: "mc", g: "Prinzip", k: true, q: "Woraus besteht eine Schreib-Nachricht an den MCP23S08?", o: ["Opcode (0x40), Registeradresse, Datenbyte", "Nur dem Datenbyte", "Adresse, Takt, Daten", "Opcode, Daten, Prüfsumme"], a: 0, s: "Drei transfer()-Aufrufe zwischen CS LOW und CS HIGH." },
    { t: "mc", g: "Prinzip", k: true, q: "Warum ist der Schreib-Opcode 0x40?", o: ["Aufbau 0100 0 A1 A0 R/W, mit A1 = A0 = 0 und R/W = 0 (schreiben): 0100 0000", "Weil 40 die Pinanzahl ist", "Zufall", "Weil GPIO bei 0x40 liegt"], a: 0, s: "Lesen hat R/W = 1: 0100 0001 = 0x41." },
    { t: "mc", g: "Konfigurieren", k: true, q: "Wie konfigurierst du alle 8 Pins als Ausgang?", o: [K("schreibeRegister(0x00, 0x00);"), K("schreibeRegister(0x00, 0xFF);"), K("schreibeRegister(0x09, 0x00);"), K("schreibeRegister(0x40, 0x00);")], a: 0, s: "IODIR (0x00): Bit 0 = Ausgang, Bit 1 = Eingang." },
    { t: "mc", g: "Konfigurieren", q: "Die unteren 4 Pins sollen Eingänge, die oberen 4 Ausgänge sein. Welcher IODIR-Wert?", o: ["0x0F", "0xF0", "0xFF", "0x00"], a: 0, s: "0000 1111: GP0 bis GP3 = 1 (Eingang), GP4 bis GP7 = 0 (Ausgang)." },
    { t: "mc", g: "Konfigurieren", k: true, q: "Wo gehört die Konfiguration hin?", o: ["Einmal in setup(), nach SPI.begin() und der CS-Konfiguration", "In jeden loop()-Durchlauf", "Vor SPI.begin()", "Gar nicht nötig"], a: 0, s: "Ohne SPI.begin() kann noch nichts übertragen werden." },
    { t: "mc", g: "Muster", k: true, q: "Welcher Aufruf schaltet nur die LEDs an GP0 und GP7 ein?", o: [K("schreibeRegister(0x09, 0x81);"), K("schreibeRegister(0x09, 0x18);"), K("schreibeRegister(0x00, 0x81);"), K("schreibeRegister(0x09, 0x7E);")], a: 0, s: "1000 0001 = 0x81." },
    { t: "num", g: "Muster", q: "Welcher Dezimalwert schaltet jede zweite LED ein (1010 1010)?", a: 170, s: "0xAA = 128 + 32 + 8 + 2 = 170." },
    { t: "mc", g: "Muster", k: true, q: "Welche Schleife erzeugt ein Lauflicht von GP0 bis GP7?", o: [K("for (int i = 0; i < 8; i++) { schreibeRegister(0x09, 1 << i); delay(200); }"), K("for (int i = 0; i < 8; i++) { schreibeRegister(0x09, i); delay(200); }"), K("for (int i = 0; i < 8; i++) { schreibeRegister(0x00, 1 << i); }"), K("schreibeRegister(0x09, 0xFF);")], a: 0, s: "1 << i ergibt 1, 2, 4, 8 … 128, also jeweils genau eine LED. Mit i allein würden Muster wie 0000 0011 entstehen." },
    { t: "mc", g: "Muster", q: "Wie schaltest du alle LEDs gleichzeitig um (Blinken)?", o: [K("muster = ~muster; schreibeRegister(0x09, muster);"), K("muster = muster << 1;"), K("muster = 0;"), K("schreibeRegister(0x00, 0xFF);")], a: 0, s: "~ dreht alle Bits um. muster als uint8_t anlegen, sonst entstehen beim ~ zu viele Bits." },
    { t: "mc", g: "Lesen", k: true, q: "Mit welchen Bytes liest du das GPIO-Register?", o: ["0x41, 0x09, dann 0x00 senden und die Antwort speichern", "0x40, 0x09, 0x00", "0x09, 0x41", "Nur 0x41"], a: 0, s: "Beim dritten transfer() ist das gesendete Byte egal, wichtig ist der Rückgabewert." },
    { t: "mc", g: "Lesen", q: "Ein Taster hängt an GP0 (Eingang). Wie prüfst du, ob er gedrückt ist (HIGH)?", o: [K("if (leseRegister(0x09) & 0x01) { … }"), K("if (leseRegister(0x09) == 0x09) { … }"), K("if (leseRegister(0x00) & 0x01) { … }"), K("if (digitalRead(0x09)) { … }")], a: 0, s: "& 0x01 maskiert Bit 0 heraus." },
    { t: "rev", g: "Lesen", k: true, q: "Schreibe die Funktionen schreibeRegister(reg, wert) und leseRegister(reg).", s: C(IO_FUNK) },
    { t: "rev", g: "Muster", k: true, q: "Schreibe ein komplettes Programm: Port als Ausgang, dann ein endloses Lauflicht mit 200 ms pro Schritt.", s: C("void setup() {\n  SPI.begin();\n  SPI.setBitOrder(MSBFIRST);\n  SPI.setClockDivider(SPI_CLOCK_DIV4);\n  SPI.setDataMode(SPI_MODE0);\n  pinMode(CS, OUTPUT);\n  digitalWrite(CS, HIGH);\n  schreibeRegister(0x00, 0x00);\n}\n\nvoid loop() {\n  for (int i = 0; i < 8; i++) {\n    schreibeRegister(0x09, 1 << i);\n    delay(200);\n  }\n}") }
   ] },
 { n: 4, date: "", wd: "", title: "Impulsdiagramm lesen und nachprogrammieren", short: "Analyse wie #1",
   goal: "Du kannst aus einem SPI-Impulsdiagramm CS-Pegel, Modus und übertragene Bytes ablesen und die Kommunikation in setup() und loop() nachprogrammieren.",
   blocks: [
    ["15", "skript", "<b>Diagramm lesen.</b> CS, SCLK, MOSI, MISO, ein Byte = 8 Takte."],
    ["15", "skript", "<b>Modus erkennen.</b> Ruhepegel und Flanke."],
    ["15", "skript", "<b>Nachprogrammieren.</b> Aus Bytes wird Code."],
    ["20", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Deine Lösung aus #1 Aufgabe 4 aus dem Kopf wiederholen."]
   ],
   notes: [["tip", "Deine Lösung aus #1", "Im Diagramm aus Arbeitsblatt #1 hast du 0x40, 0x09, 0x02 und CS aktiv-LOW abgelesen. Das ist richtig und genau das Schreiben des Bitmusters 0000 0010 an den IO-Expander."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Aus dem CS-Verlauf aktiv-LOW oder aktiv-HIGH erkennen", "Den Ruhepegel des Takts (CPOL) ablesen", "Die Flanke der Datenübernahme (CPHA) erkennen", "Bits ablesen und in Hex umrechnen", "Die abgelesene Kommunikation programmieren"],
   groups: ["Ablesen", "Modus", "Programmieren"],
   core: { b: [0, 1, 2, 3], c: [0, 1, 3, 4] },
   ex: [
    { t: "mc", g: "Ablesen", k: true, q: "CS ist in Ruhe HIGH und während der Übertragung LOW. Was folgt?", o: ["CS ist aktiv-LOW", "CS ist aktiv-HIGH", "Man kann es nicht sagen", "Es gibt keinen CS"], a: 0, s: "Aktiv ist der Pegel, während übertragen wird." },
    { t: "num", g: "Ablesen", k: true, q: "Während CS LOW ist, siehst du 24 Taktpulse. Wie viele Bytes wurden übertragen?", a: 3, s: "8 Takte pro Byte." },
    { t: "mc", g: "Ablesen", k: true, q: "Auf MOSI liest du bei den ersten 8 Takten 0 1 0 0 0 0 0 0 (MSB zuerst). Welches Byte?", o: ["0x40", "0x02", "0x04", "0x80"], a: 0, s: "0100 0000 = 0x40, der Schreib-Opcode des IO-Expanders." },
    { t: "mc", g: "Ablesen", q: "Zweites Byte: 0 0 0 0 1 0 0 1. Welches?", o: ["0x09", "0x90", "0x11", "0x19"], a: 0, s: "0000 1001 = 9, das GPIO-Register." },
    { t: "mc", g: "Ablesen", q: "Drittes Byte: 0 0 0 0 0 0 1 0. Was leuchtet am IO-Expander?", o: ["Nur die LED an GP1", "Nur GP0", "Nur GP2", "Alle"], a: 0, s: "0000 0010: Bit 1 gesetzt." },
    { t: "mc", g: "Modus", k: true, q: "SCLK ruht LOW, Datenbits werden an der steigenden Flanke gelesen. Welcher Modus?", o: ["SPI_MODE0", "SPI_MODE1", "SPI_MODE2", "SPI_MODE3"], a: 0, s: "CPOL 0, CPHA 0." },
    { t: "mc", g: "Modus", q: "SCLK ruht HIGH, gelesen wird an der zweiten (steigenden) Flanke. Welcher Modus?", o: ["SPI_MODE3", "SPI_MODE2", "SPI_MODE0", "SPI_MODE1"], a: 0, s: "CPOL 1, CPHA 1, Capture Rising." },
    { t: "mc", g: "Modus", q: "Woran erkennst du MSB-first im Diagramm?", o: ["Das erste übertragene Bit ist das höchstwertige, z. B. bei 0x80 kommt die 1 sofort", "Am CS-Pegel", "Am Ruhepegel des Takts", "Gar nicht"], a: 0, s: "Liest man die Bits in Reihenfolge und erhält sinnvolle Werte wie 0x40, ist es MSB-first." },
    { t: "rev", g: "Programmieren", k: true, q: "Programmiere die abgelesene Kommunikation (0x40, 0x09, 0x02, MODE0, MSB-first) in setup() und loop().", s: C("void setup() {\n  SPI.begin();\n  SPI.setBitOrder(MSBFIRST);\n  SPI.setClockDivider(SPI_CLOCK_DIV4);\n  SPI.setDataMode(SPI_MODE0);\n  pinMode(CS, OUTPUT);\n  digitalWrite(CS, HIGH);\n}\n\nvoid loop() {\n  digitalWrite(CS, LOW);\n  uint8_t b1 = SPI.transfer(0x40);\n  uint8_t b2 = SPI.transfer(0x09);\n  uint8_t b3 = SPI.transfer(0x02);\n  digitalWrite(CS, HIGH);\n}") + "So steht es auch in deiner Lösung. Die Variablen b1 bis b3 fangen nur die gleichzeitig empfangenen Bytes auf." }
   ] },
 { n: 5, date: "", wd: "", title: "DAC programmieren", short: "MCP4822",
   goal: "Du kannst setzeDAC() schreiben, eine Spannung in den 12-bit-Wert umrechnen, Werte über den Serial Monitor einlesen und Rampen ausgeben, auch für DAC B oder Verstärkung 2.",
   blocks: [
    ["15", "skript", "<b>Rechnen.</b> Formel, Konfig-Nibble, zwei Bytes."],
    ["20", "skript", "<b>setzeDAC() und spannungZuWert().</b> Schritt für Schritt."],
    ["15", "skript", "<b>Serial Monitor und Rampen.</b> Eingabe einlesen, Werte durchlaufen."],
    ["25", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> setzeDAC() ohne Vorlage schreiben."]
   ],
   notes: [["tip", "Deine Lösung zu #4", "Dein setzeDAC() mit config_nibble = 0b0011, first_byte = (config_nibble << 4) | (value >> 8) und second_byte = value & 0xFF ist richtig. Darauf baut dieser Teil auf."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Den 12-bit-Wert für eine Spannung berechnen", "Das Konfig-Nibble für DAC A/B und Gain 1/2 bilden", "setzeDAC() schreiben", "spannungZuWert() mit Begrenzung schreiben", "Eine Spannung über den Serial Monitor einlesen und ausgeben", "Eine Rampe mit einer Schleife erzeugen"],
   groups: ["Rechnen", "Konfiguration", "Funktionen", "Anwenden"],
   core: { b: [0, 1, 2, 3], c: [0, 1, 2, 3, 4] },
   ex: [
    { t: "num", g: "Rechnen", k: true, q: "12-bit-Wert für 1,5 V bei Gain 1?", a: 3000, s: "1,5 / 2,048 · 4096 = 3000." },
    { t: "num", g: "Rechnen", k: true, q: "12-bit-Wert für 0,512 V bei Gain 1?", a: 1024, s: "0,512 / 2,048 = 1/4, also 4096/4 = 1024." },
    { t: "num", g: "Rechnen", q: "12-bit-Wert für 3,0 V bei Gain 2?", a: 3000, s: "3,0 / (2,048 · 2) · 4096 = 3000." },
    { t: "num", g: "Rechnen", q: "Welche Spannung (V) liefert der Wert 2048 bei Gain 1? (drei Nachkommastellen)", a: 1.024, s: "2,048 · 2048 / 4096 = 1,024 V." },
    { t: "mc", g: "Konfiguration", k: true, q: "Konfig-Nibble für DAC A, Gain 1, aktiv?", o: ["0011", "1011", "0001", "0010"], a: 0, s: "A/B 0, egal 0, GA 1, SHDN 1." },
    { t: "mc", g: "Konfiguration", k: true, q: "Konfig-Nibble für DAC B, Gain 1, aktiv?", o: ["1011", "0011", "1001", "0111"], a: 0, s: "A/B = 1 für DAC B." },
    { t: "mc", g: "Konfiguration", q: "Konfig-Nibble für DAC A, Gain 2, aktiv?", o: ["0001", "0011", "0010", "1001"], a: 0, s: "GA = 0 heißt Verstärkung 2." },
    { t: "mc", g: "Konfiguration", q: "Wie schaltest du den Ausgang von DAC A ab?", o: ["Nibble 0010 senden (SHDN = 0)", "Wert 0 senden", "CS dauerhaft LOW", "SPI.end()"], a: 0, s: "Mit SHDN = 0 ist der Ausgang hochohmig abgeschaltet." },
    { t: "mc", g: "Funktionen", k: true, q: "Welche Zeile bildet das erste Byte in setzeDAC()?", o: [K("first_byte = (config_nibble << 4) | (value >> 8);"), K("first_byte = value >> 4;"), K("first_byte = config_nibble | value;"), K("first_byte = value & 0xFF;")], a: 0, s: "Oben 4 Konfig-Bits, unten die oberen 4 Datenbits." },
    { t: "mc", g: "Funktionen", k: true, q: "Welche Zeile bildet das zweite Byte?", o: [K("second_byte = value & 0xFF;"), K("second_byte = value >> 8;"), K("second_byte = value << 8;"), K("second_byte = config_nibble;")], a: 0, s: "Die unteren 8 Datenbits." },
    { t: "mc", g: "Funktionen", q: "Warum braucht spannungZuWert() die Zeile " + K("if (wert > 4095) wert = 4095;") + "?", o: ["Bei 2,048 V käme 4096 heraus, das passt nicht in 12 Bit und würde ins Konfig-Nibble rutschen", "Damit der DAC schneller ist", "Damit negative Werte gehen", "Gar nicht nötig"], a: 0, s: "4096 = 1 0000 0000 0000, das 13. Bit würde das Konfig-Nibble verändern." },
    { t: "mc", g: "Anwenden", k: true, q: "Wie liest du im loop() eine Spannung wie 1.5 aus dem Serial Monitor ein?", o: [K("if (Serial.available() > 0) { float u = Serial.parseFloat(); … }"), K("float u = analogRead(Serial);"), K("float u = SPI.transfer(Serial);"), K("Serial.println(u);")], a: 0, s: "Erst prüfen, ob Daten da sind (lokale Formelsammlung S. 16), dann einlesen. In setup() Serial.begin(115200) nicht vergessen." },
    { t: "mc", g: "Anwenden", q: "Welche Schleife erzeugt eine Rampe von 0 V bis fast 2,048 V?", o: [K("for (uint16_t w = 0; w < 4096; w += 64) { setzeDAC(w); delay(10); }"), K("for (int w = 0; w < 12; w++) setzeDAC(w);"), K("setzeDAC(4096);"), K("while (true) setzeDAC(0);")], a: 0, s: "64 Schritte à 64. In loop() wiederholt ergibt das einen Sägezahn." },
    { t: "rev", g: "Funktionen", k: true, q: "Schreibe setzeDAC(uint16_t value) für DAC A mit Gain 1 und spannungZuWert(float u).", s: C(DAC_FUNK) },
    { t: "rev", g: "Anwenden", k: true, q: "Ergänze loop() wie in #4 Aufgabe 4: Eine Spannung wird über den Serial Monitor gesendet und an V_OUTA ausgegeben.", s: C(DAC_LOOP) + "In setup() zusätzlich " + K("Serial.begin(115200);") + "." }
   ] },
 { n: 6, date: "", wd: "", title: "ADC programmieren", short: "MCP3201",
   goal: "Du kannst leseADC() schreiben, den Wandelwert aus zwei Bytes zusammensetzen, in eine Spannung oder mit map() umrechnen und über die serielle Schnittstelle ausgeben.",
   blocks: [
    ["15", "skript", "<b>Rechnen.</b> LSB, Wandelwert, Spannungsbereich."],
    ["20", "skript", "<b>leseADC().</b> Zwei Dummy-Bytes, Maske, Schieben."],
    ["15", "skript", "<b>Weiterverarbeiten.</b> Spannung, map(), Ausgabe, Schwellwert."],
    ["25", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> leseADC() ohne Vorlage schreiben."]
   ],
   notes: [["tip", "Lokale Formelsammlung S. 15", "U_LSB = U_VCC / 2ⁿ, x = U_e / U_VCC · (2ⁿ − 1) und map() stehen dort. Den Aufbau der zwei Bytes (Figure 6-1) liefert das Datenblatt."], ["warn", "Deine Lösung zu #5", "Rechnungen richtig. Beim Clock Divider stand die Frequenz statt des Teilers: Mit 32 MHz ist SPI_CLOCK_DIV64 (500 kHz) sicher. 2c fehlte, die Zeile steht hier in Teil 6."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["LSB-Größe und Wandelwert berechnen", "Die Byte-Struktur des MCP3201 erklären", "leseADC() schreiben", "Den Wert in Volt oder Millivolt umrechnen", "Werte über Serial ausgeben", "Mit dem Wert etwas steuern (Schwellwert)"],
   groups: ["Rechnen", "Lesen", "Weiterverarbeiten"],
   core: { b: [0, 1, 2, 3], c: [0, 1, 2, 3, 4] },
   ex: [
    { t: "num", g: "Rechnen", k: true, q: "U_LSB bei 3,3 V und 12 Bit in mV? (drei Nachkommastellen)", a: 0.806, s: "3,3 V / 4096." },
    { t: "num", g: "Rechnen", k: true, q: "Wandelwert bei 1,65 V?", a: 2048, s: "1,65 · 4096 / 3,3 = 2048." },
    { t: "num", g: "Rechnen", q: "Spannung in V bei Wandelwert 1241? (zwei Nachkommastellen)", a: 1, s: "1241 · 3,3 / 4096 ≈ 1,00 V." },
    { t: "mc", g: "Lesen", k: true, q: "Was steht im ersten gelesenen Byte des MCP3201?", o: ["? ? 0 B11 B10 B9 B8 B7", "B11 bis B4", "B7 bis B0", "Nur Nullen"], a: 0, s: "Zwei undefinierte Bits, das Null-Bit, dann die oberen 5 Datenbits." },
    { t: "mc", g: "Lesen", k: true, q: "Was steht im zweiten Byte?", o: ["B6 B5 B4 B3 B2 B1 B0 und ein Wiederholungsbit", "B11 bis B4", "Die Konfiguration", "Nur das Null-Bit"], a: 0, s: "Darum >> 1, um das letzte Bit loszuwerden." },
    { t: "mc", g: "Lesen", k: true, q: "Welche Zeile setzt den Wert richtig zusammen?", o: [K("wert = ((upper_byte & 0x1F) << 7) | (lower_byte >> 1);"), K("wert = (upper_byte << 8) | lower_byte;"), K("wert = upper_byte + lower_byte;"), K("wert = (upper_byte & 0x1F) | lower_byte;")], a: 0, s: "5 Bits um 7 nach oben, 7 Bits unten." },
    { t: "mc", g: "Lesen", q: "Was sendest du über MOSI, während du liest?", o: [K("SPI.transfer(0x00);") + " als Dummy-Byte", "Einen Opcode", "Die Referenzspannung", "Nichts, man ruft transfer() nicht auf"], a: 0, s: "Der MCP3201 hat gar keinen Dateneingang. Das Byte dient nur dazu, 8 Takte zu erzeugen." },
    { t: "mc", g: "Lesen", q: "Welche SPI-Einstellungen gehören zum MCP3201 auf dem Demoboard?", o: ["MSBFIRST, SPI_MODE0, SPI_CLOCK_DIV64", "LSBFIRST, SPI_MODE2, SPI_CLOCK_DIV2", "MSBFIRST, SPI_MODE1, SPI_CLOCK_DIV2", "Beliebig"], a: 0, s: "Figure 6-1 zeigt Mode 0,0. DIV64 = 500 kHz bleibt sicher unter dem Maximum." },
    { t: "mc", g: "Weiterverarbeiten", k: true, q: "Wie rechnest du den Wert in Volt um?", o: [K("float u = wert * 3.3 / 4096;"), K("float u = wert / 3.3;"), K("float u = wert * 4096 / 3.3;"), K("int u = wert * 3.3;")], a: 0, s: "Mit float rechnen, sonst gehen die Nachkommastellen verloren." },
    { t: "mc", g: "Weiterverarbeiten", q: "Wie rechnest du mit map() in Millivolt um?", o: [K("map(wert, 0, 4095, 0, 3300)"), K("map(wert, 0, 3300, 0, 4095)"), K("map(3300, wert)"), K("map(wert, 3.3)")], a: 0, s: "map(x, vonMin, vonMax, nachMin, nachMax), lokale Formelsammlung S. 15." },
    { t: "mc", g: "Weiterverarbeiten", q: "Eine LED (über digitalWrite an PA8) soll leuchten, wenn mehr als 2 V anliegen. Welche Bedingung?", o: [K("if (leseADC() > 2482) digitalWrite(PA8, HIGH); else digitalWrite(PA8, LOW);"), K("if (leseADC() > 2) …"), K("if (leseADC() == 2000) …"), K("if (analogRead(2)) …")], a: 0, s: "2 V · 4096 / 3,3 ≈ 2482." },
    { t: "rev", g: "Lesen", k: true, q: "Schreibe leseADC() und ein loop(), das alle 500 ms Wandelwert und Spannung ausgibt.", s: C(ADC_FUNK) }
   ] },
 { n: 7, date: "", wd: "", title: "Bausteine kombinieren und EEPROM", short: "Abi-Stil",
   goal: "Du kannst mehrere SPI-Bausteine mit eigenen CS-Pins in einem Programm verwenden, z. B. ADC auf LED-Balken oder DAC, und das EEPROM 25LC020A beschreiben und lesen.",
   blocks: [
    ["15", "skript", "<b>Mehrere Slaves.</b> Ein CS-Pin pro Baustein, Funktionen mit CS-Parameter."],
    ["20", "skript", "<b>Kombinationen.</b> ADC → LED-Balken, ADC → DAC."],
    ["15", "skript", "<b>EEPROM 25LC020A.</b> WREN, WRITE, READ."],
    ["25", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Den LED-Balken ohne Vorlage programmieren."]
   ],
   notes: [["tip", "Mehrere Bausteine", "Jeder Baustein hat einen eigenen CS-Pin. Immer nur einer darf gleichzeitig LOW sein. Brauchen die Bausteine unterschiedliche Modi oder Takte, stellst du vor dem Zugriff mit setDataMode() bzw. setClockDivider() um."]],
   vids: [], links: [["Zur Probeklausur", "#klausur"]],
   checks: ["Mehrere CS-Pins anlegen und richtig schalten", "Den ADC-Wert als LED-Balken am IO-Expander ausgeben", "Den ADC-Wert über den DAC wieder ausgeben", "Das EEPROM beschreiben und lesen", "Fehler in fremdem SPI-Code finden"],
   groups: ["Mehrere Slaves", "Kombinationen", "EEPROM", "Fehler finden"],
   core: { b: [0, 1, 3, 4], c: [0, 1, 2, 4] },
   ex: [
    { t: "mc", g: "Mehrere Slaves", k: true, q: "ADC an CS_ADC, IO-Expander an CS_IO. Was muss in setup() für die CS-Pins stehen?", o: ["Beide als OUTPUT und beide auf HIGH", "Nur einer als OUTPUT", "Beide auf LOW", "Nichts"], a: 0, s: "In Ruhe ist kein Baustein ausgewählt." },
    { t: "mc", g: "Mehrere Slaves", k: true, q: "Was passiert, wenn beide CS-Pins gleichzeitig LOW sind?", o: ["Beide Bausteine antworten auf MISO gleichzeitig, die Daten werden unbrauchbar", "Nichts", "Doppelt so schnell", "Nur der erste antwortet"], a: 0, s: "Darum CS immer direkt nach der Übertragung wieder HIGH." },
    { t: "mc", g: "Kombinationen", k: true, q: "Der ADC-Wert (0 bis 4095) soll als Balken auf 8 LEDs erscheinen. Welche Zeilen?", o: [K("uint8_t n = map(wert, 0, 4095, 0, 8); uint8_t muster = (1 << n) - 1;"), K("uint8_t muster = wert;"), K("uint8_t muster = 1 << wert;"), K("uint8_t muster = wert / 8;")], a: 0, s: "n = 3 ergibt (1 << 3) − 1 = 7 = 0000 0111, also 3 LEDs. Bei n = 8 leuchten alle." },
    { t: "num", g: "Kombinationen", q: "Welches Muster (dezimal) ergibt (1 << 5) − 1?", a: 31, s: "32 − 1 = 31 = 0001 1111, fünf LEDs." },
    { t: "mc", g: "Kombinationen", q: "Der ADC-Wert (3,3 V Referenz) soll am DAC (2,048 V, Gain 2) als gleiche Spannung ausgegeben werden. Welcher Weg ist richtig?", o: ["Erst in Volt umrechnen (wert · 3,3 / 4096), dann mit spannungZuWert() für Gain 2 umrechnen und Nibble 0001 senden", "Den Wert direkt an setzeDAC() geben", "Den Wert halbieren", "Geht nicht"], a: 0, s: "ADC und DAC haben unterschiedliche Referenzen, darum der Umweg über die Spannung." },
    { t: "mc", g: "EEPROM", k: true, q: "Was muss vor jedem Schreiben in das EEPROM 25LC020A gesendet werden?", o: ["WREN (0x06) in einer eigenen CS-Phase", "READ (0x03)", "Nichts", "Die Adresse 0x00"], a: 0, s: "Write Enable. Nach jedem Schreiben ist das wieder zurückgesetzt." },
    { t: "mc", g: "EEPROM", k: true, q: "Welche Bytes schreiben den Wert 0x55 an Adresse 0x10?", o: ["0x02, 0x10, 0x55", "0x03, 0x10, 0x55", "0x10, 0x02, 0x55", "0x55, 0x10"], a: 0, s: "WRITE-Befehl, Adresse, Daten. Danach etwa 5 ms warten (Schreibzyklus)." },
    { t: "mc", g: "EEPROM", q: "Wie liest du Adresse 0x10?", o: ["0x03, 0x10, dann 0x00 senden und Antwort speichern", "0x02, 0x10, 0x00", "Nur 0x10", "0x06, 0x10"], a: 0, s: "READ = 0x03." },
    { t: "mc", g: "Fehler finden", k: true, q: "Was ist falsch?" + C("digitalWrite(CS, LOW);\nSPI.transfer(0x40);\nSPI.transfer(0x09);\ndigitalWrite(CS, HIGH);\nSPI.transfer(0xFF);"), o: ["Das Datenbyte wird nach CS HIGH gesendet und kommt beim IO-Expander nicht an", "0x40 ist falsch", "0x09 ist falsch", "Nichts"], a: 0, s: "Alle drei Bytes gehören zwischen CS LOW und CS HIGH." },
    { t: "mc", g: "Fehler finden", q: "Was ist falsch?" + C("uint8_t wert = ((upper & 0x1F) << 7) | (lower >> 1);"), o: ["uint8_t ist zu klein für 12 Bit, es muss uint16_t sein", "Die Maske ist falsch", ">> 1 ist falsch", "Nichts"], a: 0, s: "Der Wert würde auf 8 Bit abgeschnitten." },
    { t: "rev", g: "Kombinationen", k: true, q: "Schreibe loop(): ADC lesen, als LED-Balken am IO-Expander ausgeben, alle 100 ms.", s: C(BALKEN) },
    { t: "rev", g: "EEPROM", q: "Schreibe eepromSchreiben(adresse, daten) und eepromLesen(adresse) für den 25LC020A.", s: C(EEPROM) + "Befehle aus dem Datenblatt: WREN 0x06, WRITE 0x02, READ 0x03." }
   ] }
];

export const SPI_LESSONS: Record<number, Lesson[]> = {
 1: [
  { t: "SPI fürs Programmieren", g: "Grundlagen", k: true, h:
   TAB(["Leitung", "neu", "Richtung", "im Code"], [["SCLK", "SCLK", "Master → Slave", "SPI.setSCK(PA5)"], ["MOSI", "COPI", "Master → Slave", "SPI.setMOSI(PA7)"], ["MISO", "CIPO", "Slave → Master", "SPI.setMISO(PA6)"], ["CS", "CS", "Master → Slave, aktiv-LOW", "eigener Pin, z. B. PA4, mit digitalWrite"]]) +
   LF("Signale, Modi und Befehle" + LFS("17")) +
   LK("Seriell, synchron, Vollduplex: SPI.transfer() sendet ein Byte und gibt gleichzeitig das empfangene Byte zurück.") },
  { t: "Das Grundgerüst Zeile für Zeile", g: "setup()", k: true, h:
   C(GERUEST) +
   TAB(["Zeile", "Warum"], [[K("#include <SPI.h>"), "Bibliothek einbinden"], [K("SPI.setMOSI/MISO/SCK"), "Pins zuordnen (Standard für SPI_1)"], [K("SPI.begin()"), "SPI starten, vor allen anderen SPI-Befehlen"], [K("setBitOrder(MSBFIRST)"), "höchstwertiges Bit zuerst"], [K("setClockDivider(...)"), "32 MHz / Teiler ≤ Grenze des Bausteins"], [K("setDataMode(...)"), "Modus aus dem Datenblatt"], [K("pinMode(CS, OUTPUT); digitalWrite(CS, HIGH);"), "CS als Ausgang, in Ruhe nicht ausgewählt"]]) },
  { t: "Modus und Teiler wählen", g: "Divider und Modus", k: true, h:
   TAB(["Modus", "CPOL", "CPHA", "Output", "Capture"], [["SPI_MODE0", 0, 0, "Falling", "Rising"], ["SPI_MODE1", 0, 1, "Rising", "Falling"], ["SPI_MODE2", 1, 0, "Rising", "Falling"], ["SPI_MODE3", 1, 1, "Falling", "Rising"]]) +
   LF("f_SPI = 32 MHz / Teiler &nbsp; Teiler: 2, 4, 8, 16, 32, 64, 128" + LFS("17")) +
   LX("<p>Grenze 3 MHz: 32/8 = 4 MHz zu viel, 32/16 = 2 MHz passt → SPI_CLOCK_DIV16.</p>") }
 ],
 2: [
  { t: "Hex und Binär", g: "Hex und Binär", k: true, h:
   TAB(["Binär", "Hex", "Dez"], [["0000", "0", 0], ["0011", "3", 3], ["1000", "8", 8], ["1011", "B", 11], ["1111", "F", 15]]) +
   LK("Eine Hex-Ziffer = 4 Bit. Ein Byte = zwei Hex-Ziffern, z. B. 0011 1011 = 0x3B. Stellenwerte im Byte: 128 64 32 16 8 4 2 1.") },
  { t: "Schieben, Maskieren, Oder", g: "Schieben", k: true, h:
   TAB(["Operator", "Wirkung", "Beispiel"], [[K("x << n"), "Bits n Stellen nach links", K("0b0011 << 4") + " = 0011 0000 = 0x30"], [K("x >> n"), "Bits n Stellen nach rechts, rechts fallen sie raus", K("3000 >> 8") + " = 1011 = 11"], [K("x & maske"), "nur Bits behalten, wo die Maske 1 ist", K("3000 & 0xFF") + " = 1011 1000 = 0xB8"], [K("a | b"), "Bits aus beiden zusammenführen", K("0x30 | 0x0B") + " = 0x3B"], [K("~x"), "alle Bits umdrehen", K("~0x0F") + " = 0xF0 (bei uint8_t)"]]) +
   TAB(["Datentyp", "Bits", "Bereich"], [[K("uint8_t"), 8, "0 bis 255"], [K("uint16_t"), 16, "0 bis 65535"]]) },
  { t: "High- und Low-Byte", g: "Zusammensetzen", k: true, h:
   LX(C("uint16_t value = 3000;\nuint8_t high = value >> 8;\nuint8_t low = value & 0xFF;") + "<p>3000 = 0000 1011 1011 1000 → high = 0x0B, low = 0xB8.</p>") +
   LX(C("uint16_t wert = ((upper_byte & 0x1F) << 7) | (lower_byte >> 1);") + "<p>Zurückbauen beim ADC: obere 5 Bits nach links schieben, untere 7 Bits anfügen.</p>") }
 ],
 3: [
  { t: "Prinzip des IO-Expanders", g: "Prinzip", k: true, h:
   TAB(["Byte", "Bedeutung", "Wert"], [["1", "Opcode", "0x40 schreiben, 0x41 lesen"], ["2", "Register", "0x00 IODIR, 0x09 GPIO, 0x0A OLAT, 0x06 GPPU"], ["3", "Daten", "Bitmuster bzw. 0x00 beim Lesen"]]) +
   LK("Erst Richtung (IODIR, 0 = Ausgang), dann Wert (GPIO). Werte aus dem Datenblatt.") },
  { t: "Funktionen schreiben", g: "Lesen", k: true, h: C(IO_FUNK) + "<p>Damit wird jede weitere Aufgabe kurz: " + K("schreibeRegister(0x00, 0x00);") + " in setup(), " + K("schreibeRegister(0x09, muster);") + " zum Ausgeben.</p>" },
  { t: "Muster und Lauflicht", g: "Muster", k: true, h:
   TAB(["Muster", "Code"], [["eine LED an GPi", K("1 << i")], ["die unteren n LEDs", K("(1 << n) - 1")], ["alle umschalten", K("muster = ~muster")], ["nach links wandern", K("muster = muster << 1")]]) +
   C("for (int i = 0; i < 8; i++) {\n  schreibeRegister(0x09, 1 << i);\n  delay(200);\n}") }
 ],
 4: [
  { t: "Diagramm lesen", g: "Ablesen", k: true, h:
   "<ol><li><b>CS</b>: Welcher Pegel während der Übertragung? LOW → aktiv-LOW.</li><li><b>SCLK</b>: Ruhepegel (CPOL) und Flanke, an der die Daten stabil sind (CPHA).</li><li><b>MOSI</b>: Bei jeder Übernahme-Flanke ein Bit ablesen, 8 Bits = 1 Byte, MSB zuerst.</li><li>In Hex umrechnen, z. B. 0100 0000 = 0x40.</li></ol>" +
   LK("Zähle die Takte: 24 Takte während CS LOW = 3 Bytes.") },
  { t: "Vom Diagramm zum Code", g: "Programmieren", k: true, h:
   C("digitalWrite(CS, LOW);\nSPI.transfer(0x40);\nSPI.transfer(0x09);\nSPI.transfer(0x02);\ndigitalWrite(CS, HIGH);") + "<p>Aus dem Diagramm folgen auch die Einstellungen in setup(): Bitorder, Modus und eventuell der Takt.</p>" }
 ],
 5: [
  { t: "DAC rechnen", g: "Rechnen", k: true, h:
   LF("V_out = 2,048 V · D / 4096 · G &nbsp;&nbsp; D = V_out / (2,048 V · G) · 4096") +
   TAB(["Bit 15", "Bit 14", "Bit 13", "Bit 12", "Bit 11 … 0"], [["A/B (0 = A)", "egal", "GA (1 = 1x)", "SHDN (1 = an)", "D11 … D0"]]) +
   TAB(["Fall", "Nibble"], [["DAC A, Gain 1, an", "0011"], ["DAC B, Gain 1, an", "1011"], ["DAC A, Gain 2, an", "0001"], ["DAC A aus", "0010"]]) },
  { t: "setzeDAC() und spannungZuWert()", g: "Funktionen", k: true, h: C(DAC_FUNK) + LX("<p>1,5 V → 3000 → first_byte = 0x30 | 0x0B = 0x3B, second_byte = 0xB8.</p>") },
  { t: "Serial Monitor und Rampe", g: "Anwenden", k: true, h: C(DAC_LOOP) + C("for (uint16_t w = 0; w < 4096; w += 64) {\n  setzeDAC(w);\n  delay(10);\n}") + LK("Serial.begin(115200) in setup(). Serial.available() und Serial.read() stehen in der lokalen Formelsammlung S. 16.") }
 ],
 6: [
  { t: "ADC rechnen", g: "Rechnen", k: true, h: LF("U_LSB = U_VCC / 2ⁿ &nbsp; x = U_e / U_VCC · (2ⁿ − 1) &nbsp; map(x, vonMin, vonMax, nachMin, nachMax)" + LFS("15")) + LX("<p>3,3 V, 12 Bit: U_LSB ≈ 0,806 mV. 0,5 V → 620. 1,65 V → 2048.</p>") },
  { t: "leseADC() und Ausgabe", g: "Lesen", k: true, h: TAB(["Byte", "Inhalt"], [["1", "? ? 0 B11 B10 B9 B8 B7"], ["2", "B6 B5 B4 B3 B2 B1 B0 (B1)"]]) + C(ADC_FUNK) + LK("Einstellungen: MSBFIRST, SPI_MODE0, SPI_CLOCK_DIV64.") }
 ],
 7: [
  { t: "Mehrere Bausteine", g: "Mehrere Slaves", k: true, h: C("const int CS_ADC = PA4;\nconst int CS_IO = PB6;\n\nvoid setup() {\n  SPI.begin();\n  SPI.setBitOrder(MSBFIRST);\n  SPI.setClockDivider(SPI_CLOCK_DIV64);\n  SPI.setDataMode(SPI_MODE0);\n  pinMode(CS_ADC, OUTPUT);\n  pinMode(CS_IO, OUTPUT);\n  digitalWrite(CS_ADC, HIGH);\n  digitalWrite(CS_IO, HIGH);\n}") + LK("In den Funktionen den jeweils richtigen CS-Pin nutzen. Nie zwei gleichzeitig LOW.") },
  { t: "ADC als LED-Balken", g: "Kombinationen", k: true, h: C(BALKEN) + LX("<p>wert = 2048 → n = 4 → muster = 0000 1111, vier LEDs.</p>") },
  { t: "EEPROM 25LC020A", g: "EEPROM", h: TAB(["Befehl", "Code"], [["WREN (Schreiben erlauben)", "0x06"], ["WRITE", "0x02, Adresse, Daten"], ["READ", "0x03, Adresse, Dummy"], ["RDSR (Status lesen)", "0x05"]]) + C(EEPROM) + LK("2 Kbit = 256 Bytes, Adresse ist ein Byte. Nach dem Schreiben etwa 5 ms warten.") }
 ]
};

export const SPI_REVIEW: Record<number, Review> = {
 1: { points: ["begin, BitOrder, ClockDivider, DataMode, CS OUTPUT und HIGH.", "CS LOW, transfer, CS HIGH.", "Teiler: 32 MHz / Teiler ≤ Grenze."], q: [
  { t: "mc", q: "CS in Ruhe?", o: ["HIGH", "LOW", "egal"], a: 0, s: "Aktiv-LOW." },
  { t: "num", q: "Grenze 5 MHz: kleinster Teiler?", a: 8, s: "4 MHz." },
  { t: "mc", q: "Was zuerst in setup()?", o: ["SPI.begin()", "SPI.transfer()", "digitalWrite(CS, LOW)"], a: 0, s: "Erst starten." }
 ] },
 2: { points: ["<< und >> schieben.", "& maskiert, | fügt zusammen.", "12 Bit brauchen uint16_t."], q: [
  { t: "num", q: "1000 >> 8?", a: 3, s: "1000 = 0x3E8." },
  { t: "num", q: "1000 & 0xFF?", a: 232, s: "0xE8." },
  { t: "num", q: "(1 << 4) − 1?", a: 15, s: "0000 1111." }
 ] },
 3: { points: ["0x40 schreiben, 0x41 lesen.", "IODIR 0x00 = Richtung, GPIO 0x09 = Wert.", "Lauflicht mit 1 << i."], q: [
  { t: "mc", q: "Alle Ausgang?", o: ["0x40, 0x00, 0x00", "0x40, 0x09, 0x00", "0x41, 0x00, 0xFF"], a: 0, s: "IODIR = 0." },
  { t: "num", q: "Muster für GP3 allein (dezimal)?", a: 8, s: "1 << 3." },
  { t: "mc", q: "Opcode zum Lesen?", o: ["0x41", "0x40", "0x09"], a: 0, s: "R/W = 1." }
 ] },
 4: { points: ["CS-Pegel bei Übertragung = aktiver Pegel.", "8 Takte = 1 Byte, MSB zuerst.", "Ruhepegel = CPOL, Flanke = CPHA."], q: [
  { t: "num", q: "40 Takte bei CS LOW: Bytes?", a: 5, s: "40/8." },
  { t: "mc", q: "1000 0001 = ?", o: ["0x81", "0x18", "0x11"], a: 0, s: "8 und 1." },
  { t: "mc", q: "Takt ruht LOW, Rising: Modus?", o: ["0", "1", "3"], a: 0, s: "CPOL 0, CPHA 0." }
 ] },
 5: { points: ["D = V / 2,048 · 4096 / G.", "Nibble 0011 für A, Gain 1, an.", "first = (nibble << 4) | (value >> 8), second = value & 0xFF."], q: [
  { t: "num", q: "D für 0,256 V, Gain 1?", a: 512, s: "1/8 von 4096." },
  { t: "mc", q: "Nibble DAC B, Gain 1, an?", o: ["1011", "0011", "1001"], a: 0, s: "A/B = 1." },
  { t: "num", q: "first_byte für D = 512, Nibble 0011 (dezimal)?", a: 50, s: "0x30 | 0x02 = 0x32 = 50." }
 ] },
 6: { points: ["Zwei Dummy-Bytes lesen.", "((u & 0x1F) << 7) | (l >> 1).", "U = wert · 3,3 / 4096."], q: [
  { t: "num", q: "u = 0x10, l = 0x00. Wert?", a: 2048, s: "16 << 7." },
  { t: "mc", q: "Datentyp für wert?", o: ["uint16_t", "uint8_t", "bool"], a: 0, s: "12 Bit." },
  { t: "num", q: "Wert für 3,3 V (max)?", a: 4095, s: "Höchster Wert." }
 ] },
 7: { points: ["Ein CS pro Baustein, nie zwei LOW.", "Balken: (1 << n) − 1.", "EEPROM: WREN 0x06, WRITE 0x02, READ 0x03."], q: [
  { t: "mc", q: "Vor EEPROM-Schreiben?", o: ["WREN 0x06", "READ 0x03", "nichts"], a: 0, s: "Write Enable." },
  { t: "num", q: "(1 << 6) − 1?", a: 63, s: "Sechs LEDs." },
  { t: "mc", q: "Zwei CS gleichzeitig LOW?", o: ["Datenchaos auf MISO", "doppelte Geschwindigkeit", "kein Problem"], a: 0, s: "Beide antworten." }
 ] }
};

export const SPI_TIPS: Record<string, string> = {
 "1.0": "Master Out.", "1.1": "Aktiv-LOW.", "1.2": "Gleichzeitig.", "1.3": "Erst starten.", "1.4": "CS-Pin.", "1.5": "Höchstwertiges Bit.", "1.6": "D11, D12, D13.", "1.7": "Alle zwischen LOW und HIGH.", "1.8": "Vertauscht.", "1.9": "Ein Byte.", "1.10": "32/16.", "1.11": "32/4.", "1.12": "32 000 / 64.", "1.13": "CPOL 0, CPHA 0.", "1.14": "Include, Pins, begin, Order, Divider, Mode, CS.",
 "2.0": "3 · 16 + 11.", "2.1": "11 · 16 + 8.", "2.2": "4er-Gruppen.", "2.3": "16 + 15.", "2.4": "Acht nach rechts.", "2.5": "Vier nach links.", "2.6": "2³.", "2.7": "Halbieren, abrunden.", "2.8": "Untere 8 Bit.", "2.9": "Obere 3 Bits weg.", "2.10": "Undefinierte Bits.", "2.11": "48 | 11.", "2.12": "17 << 7, dann 89 dazu.", "2.13": "8 << 7.", "2.14": "Mehr als 8 Bit.",
 "3.0": "Drei Bytes.", "3.1": "0100 0 A1 A0 R/W.", "3.2": "IODIR, 0 = Ausgang.", "3.3": "1 = Eingang.", "3.4": "Nach begin.", "3.5": "1000 0001.", "3.6": "0xAA.", "3.7": "Eine LED pro Schritt.", "3.8": "Bits umdrehen.", "3.9": "0x41.", "3.10": "Bit 0 maskieren.", "3.11": "Opcode, Register, Daten.", "3.12": "Konfig in setup, Schleife in loop.",
 "4.0": "Pegel während Übertragung.", "4.1": "24 / 8.", "4.2": "0100 0000.", "4.3": "0000 1001.", "4.4": "Bit 1.", "4.5": "CPOL 0, CPHA 0.", "4.6": "CPOL 1, CPHA 1.", "4.7": "Erstes Bit.", "4.8": "Abgelesene Bytes einsetzen.",
 "5.0": "1,5 / 2,048 · 4096.", "5.1": "Ein Viertel.", "5.2": "Durch 2 · 2,048.", "5.3": "Hälfte von 4096.", "5.4": "A/B 0, GA 1, SHDN 1.", "5.5": "A/B = 1.", "5.6": "GA = 0.", "5.7": "SHDN = 0.", "5.8": "Nibble oben, 4 Bits unten.", "5.9": "Untere 8 Bit.", "5.10": "4096 hat 13 Bit.", "5.11": "available, dann parseFloat.", "5.12": "Schritte bis 4095.", "5.13": "Nibble, schieben, maskieren, CS.", "5.14": "Serial.available.",
 "6.0": "3,3 / 4096.", "6.1": "Hälfte.", "6.2": "1241 · 3,3 / 4096.", "6.3": "Drei Bits vorne.", "6.4": "Letztes Bit doppelt.", "6.5": "Maske und Schieben.", "6.6": "Nur Takt nötig.", "6.7": "Figure 6-1.", "6.8": "Mit float.", "6.9": "von 0..4095 nach 0..3300.", "6.10": "2 · 4096 / 3,3.", "6.11": "Dummy, Dummy, zusammensetzen.",
 "7.0": "Ruhe = nicht ausgewählt.", "7.1": "Beide antworten.", "7.2": "Untere n LEDs.", "7.3": "2⁵ − 1.", "7.4": "Verschiedene Referenzen.", "7.5": "Write Enable.", "7.6": "Befehl, Adresse, Daten.", "7.7": "READ.", "7.8": "Letztes Byte zu spät.", "7.9": "12 Bit passen nicht in 8.", "7.10": "map, schieben, schreibeRegister.", "7.11": "WREN, WRITE, READ."
};

export const SPI_REVIEW_TIPS: Record<string, string> = {
 "1.0": "aktiv-LOW", "1.1": "32/8", "1.2": "begin",
 "2.0": "0x3E8", "2.1": "0xE8", "2.2": "16 − 1",
 "3.0": "IODIR", "3.1": "2³", "3.2": "R/W",
 "4.0": "/8", "4.1": "8 + 1", "4.2": "MODE0",
 "5.0": "4096 / 8", "5.1": "A/B", "5.2": "0x32",
 "6.0": "16 · 128", "6.1": "16 Bit", "6.2": "2¹² − 1",
 "7.0": "0x06", "7.1": "2⁶ − 1", "7.2": "MISO"
};

export const SPI_EXAM: ExamTask[] = [
 { n: 1, title: "Grundgerüst", p: 8, q: "Ein SPI-Baustein an CS-Pin PB6 erwartet MSB-first, Takt in Ruhe HIGH, Übernahme bei der zweiten (steigenden) Flanke und höchstens 5 MHz. Der Controller läuft mit 32 MHz.<br>a) Bestimmen Sie Modus und Clock Divider.<br>b) Schreiben Sie setup() vollständig.<br>c) Schreiben Sie eine Funktion sende2(uint8_t a, uint8_t b), die zwei Bytes in einer Übertragung sendet.", s: "a) CPOL 1, CPHA 1 → SPI_MODE3. 32/8 = 4 MHz ≤ 5 MHz → SPI_CLOCK_DIV8 (2 P).<br>b) SPI.begin(); SPI.setBitOrder(MSBFIRST); SPI.setClockDivider(SPI_CLOCK_DIV8); SPI.setDataMode(SPI_MODE3); pinMode(PB6, OUTPUT); digitalWrite(PB6, HIGH); (3 P)<br>c) void sende2(uint8_t a, uint8_t b) { digitalWrite(PB6, LOW); SPI.transfer(a); SPI.transfer(b); digitalWrite(PB6, HIGH); } (3 P)" },
 { n: 2, title: "IO-Expander", p: 8, q: "Am MCP23S08 (Schreiben 0x40, IODIR 0x00, GPIO 0x09) hängen 8 LEDs.<br>a) Geben Sie die Bytes an, die den Port als Ausgang konfigurieren.<br>b) Schreiben Sie schreibeRegister(uint8_t reg, uint8_t wert).<br>c) Programmieren Sie ein Lauflicht, das von GP7 nach GP0 läuft (je 150 ms).", s: "a) 0x40, 0x00, 0x00 (1 P).<br>b) CS LOW, transfer(0x40), transfer(reg), transfer(wert), CS HIGH (3 P).<br>c) for (int i = 7; i >= 0; i--) { schreibeRegister(0x09, 1 << i); delay(150); } in loop(), Konfiguration in setup() (4 P)." },
 { n: 3, title: "Bits und Bytes", p: 6, q: "a) Berechnen Sie 2500 >> 8 und 2500 & 0xFF (dezimal und hex).<br>b) upper_byte = 0xF3, lower_byte = 0x5A. Berechnen Sie ((upper_byte & 0x1F) << 7) | (lower_byte >> 1).<br>c) Warum muss beim MCP3201 mit 0x1F maskiert werden?", s: "a) 2500 = 0x9C4: 2500 >> 8 = 9 (0x09), 2500 & 0xFF = 196 (0xC4) (2 P).<br>b) 0xF3 & 0x1F = 0x13 = 19, 19 << 7 = 2432. 0x5A >> 1 = 45. Ergebnis 2477 (3 P).<br>c) Die oberen drei Bits des ersten Bytes sind undefiniert bzw. das Null-Bit und dürfen nicht in den Wert eingehen (1 P)." },
 { n: 4, title: "DAC", p: 10, q: "Am MCP4822 sollen über DAC B mit Verstärkung 2 Spannungen ausgegeben werden.<br>a) Geben Sie das Konfig-Nibble an.<br>b) Berechnen Sie den 12-bit-Wert und die beiden Bytes für 3,0 V.<br>c) Schreiben Sie setzeDAC_B(uint16_t value).<br>d) Schreiben Sie loop() so, dass eine über den Serial Monitor gesendete Spannung ausgegeben wird.", s: "a) 1001 (A/B 1, egal 0, GA 0, SHDN 1) (1 P).<br>b) D = 3,0 / (2,048 · 2) · 4096 = 3000 = 0xBB8. Bytes: 1001 1011 = 0x9B, 1011 1000 = 0xB8 (3 P).<br>c) first_byte = (0b1001 << 4) | (value >> 8); second_byte = value & 0xFF; CS LOW, transfer(first_byte), transfer(second_byte), CS HIGH (3 P).<br>d) if (Serial.available() > 0) { float u = Serial.parseFloat(); uint16_t w = u / 4.096 * 4096; if (w > 4095) w = 4095; setzeDAC_B(w); } (3 P)" },
 { n: 5, title: "ADC und Kombination", p: 10, q: "Der MCP3201 (V_ref = 3,3 V) hängt an CS_ADC, der IO-Expander an CS_IO.<br>a) Schreiben Sie leseADC().<br>b) Rechnen Sie den Wert in Millivolt um und geben Sie ihn seriell aus.<br>c) Zeigen Sie den Wert als Balken auf den 8 LEDs.<br>d) Erklären Sie, warum nie beide CS-Pins gleichzeitig LOW sein dürfen.", s: "a) CS_ADC LOW, upper = transfer(0x00), lower = transfer(0x00), CS_ADC HIGH, return ((upper & 0x1F) << 7) | (lower >> 1); (4 P)<br>b) uint16_t mv = map(wert, 0, 4095, 0, 3300); Serial.println(mv); (2 P)<br>c) uint8_t n = map(wert, 0, 4095, 0, 8); schreibeRegister(0x09, (1 << n) - 1); mit CS_IO (3 P)<br>d) Beide Bausteine würden gleichzeitig auf MISO antworten bzw. Befehle annehmen, die Daten wären unbrauchbar (1 P)." }
];

export const SPI_EXAM_TIPS: Record<string, string> = {
 1: "Ruhe HIGH = CPOL 1. 32/8 = 4.",
 2: "1 << i, Schleife rückwärts.",
 3: "2500 = 0x9C4.",
 4: "GA = 0 für Gain 2, A/B = 1.",
 5: "map() aus der lokalen Formelsammlung S. 15."
};

export const SPI_META: CourseMeta = {
 brand: "SPI programmieren",
 label: "SPI",
 word: "Teil",
 unitsLabel: "Lernteile",
 eyebrow: "IT · Technische Informatik IV · SPI programmieren",
 topic: "beim SPI-Programmieren.",
 intro: "7 Lernteile aus dem Abschnitt Technische Informatik IV (#1 bis #5: SPI-Grundlagen, Demoboard, IO-Expander, DAC, ADC) mit Fokus aufs Programmieren: Grundgerüst, Bits und Bytes, IO-Expander, Impulsdiagramm nachprogrammieren, DAC, ADC und Kombinationen. Befehle und Formeln mit Seitenangabe aus der lokalen Formelsammlung, Register und Opcodes aus dem Datenblatt.",
 goal15: "Alles: jede Erklärung, alle Übungen, auch Lesen am IO-Expander, Rampen, Kombinationen mehrerer Bausteine und EEPROM. Etwa 5 Stunden.",
 goalGut: "Das Programmieren, das sicher drankommt: Grundgerüst, Bits schieben, IO-Expander, setzeDAC(), leseADC(). Etwa 3 Stunden.",
 goalSame: "Alles im Schnelldurchlauf: 8 kurze Blöcke mit Code-Merkzettel und vielen kleinen Aufgaben, zusammen etwa 2 Stunden.",
 how: "Jeder Teil beginnt mit „Erst verstehen“: Code mit Erklärung. Danach Übungen direkt hier. Bei den Code-Aufgaben („Lösung zeigen“) immer erst selbst auf Papier schreiben, dann vergleichen. Zum Schluss die Probeklausur mit fünf Programmieraufgaben.",
 navExam: "60 min, " + SPI_EXAM.reduce((a, t) => a + t.p, 0) + " Punkte",
 examMins: 60,
 examEyebrow: "Programmieren wie in der Arbeit",
 examLede: "Mit lokaler Formelsammlung und Datenblättern. Code auf Papier, dann mit der Lösung vergleichen und Punkte eintragen.",
 beforeExam: "Vor der Arbeit",
 formulasEyebrow: "Spickzettel",
 formulasTitle: "Code-Bausteine und Formeln",
 formulasLede: "Alles, was du zum Programmieren brauchst, mit Seitenangabe in der lokalen Formelsammlung. Register und Opcodes stehen im Datenblatt.",
 formulasNav: "Code und Formeln",
 symbols: [["CS", "Chip Select, aktiv-LOW"], ["MOSI / MISO", "Master → Slave / Slave → Master"], ["uint8_t", "8 Bit, 0 bis 255"], ["uint16_t", "16 Bit, 0 bis 65535"], ["<< / >>", "Bits nach links / rechts schieben"], ["& / |", "maskieren / zusammenfügen"], ["~", "alle Bits umdrehen"], ["0x40 / 0x41", "IO-Expander schreiben / lesen"], ["IODIR / GPIO", "Register 0x00 / 0x09"], ["Nibble", "4 Bit, beim DAC die Konfiguration"]],
 formulas: [
  ["SPI · Lokale Formelsammlung S. 17", [["Einbinden", "#include <SPI.h>"], ["Pins SPI_1", "setMOSI(PA7), setMISO(PA6), setSCK(PA5)"], ["Starten", "SPI.begin(); SPI.setBitOrder(MSBFIRST);"], ["Takt", "SPI.setClockDivider(SPI_CLOCK_DIV16); f = 32 MHz / Teiler"], ["Modus", "SPI.setDataMode(SPI_MODE0);"], ["Übertragen", "digitalWrite(CS, LOW); x = SPI.transfer(b); digitalWrite(CS, HIGH);"]]],
  ["Bits", [["High-Byte", "value >> 8"], ["Low-Byte", "value & 0xFF"], ["Bit i setzen", "1 << i"], ["untere n Bits", "(1 << n) - 1"]]],
  ["IO-Expander (Datenblatt)", [["Konfigurieren", "0x40, 0x00, 0x00"], ["Ausgeben", "0x40, 0x09, Muster"], ["Lesen", "0x41, 0x09, Dummy → Wert"]]],
  ["DAC MCP4822 (Datenblatt)", [["Spannung", "V = 2,048 V · D / 4096 · G"], ["Nibble", "A/B – GA SHDN, z. B. 0011"], ["Byte 1", "(nibble << 4) | (value >> 8)"], ["Byte 2", "value & 0xFF"]]],
  ["ADC MCP3201 · Lokale FS S. 15", [["LSB", "U_LSB = U_VCC / 2ⁿ"], ["Wandelwert", "x = U_e / U_VCC · (2ⁿ − 1)"], ["Zusammensetzen", "((u & 0x1F) << 7) | (l >> 1)"], ["Skalieren", "map(x, 0, 4095, 0, 3300)"]]],
  ["Serial · Lokale FS S. 16", [["Starten", "Serial.begin(115200);"], ["Empfangen", "if (Serial.available() > 0) …"], ["Senden", "Serial.println(wert);"]]]
 ],
 killers: ["CS nach der Übertragung nicht wieder HIGH gesetzt", "CS LOW und HIGH vertauscht", "SPI.transfer() vor SPI.begin()", "pinMode(CS, OUTPUT) vergessen", "Clock Divider zu klein, Grenze überschritten", "uint8_t statt uint16_t für 12-bit-Werte", "Beim ADC ohne & 0x1F oder ohne >> 1", "Konfig-Nibble nicht um 4 geschoben", "4096 statt 4095 an den DAC gegeben", "IODIR mit GPIO verwechselt", "Bei mehreren Bausteinen zwei CS gleichzeitig LOW"],
 rulesHtml: '<div class="dayhead"><span class="eyebrow">Für euch zwei</span><h1>Spielregeln</h1></div>' +
  '<section class="card"><ul class="stack" style="padding-left:20px;margin:0">' +
  '<li><b>Code auf Papier:</b> Jede „Lösung zeigen“-Aufgabe erst selbst schreiben. In der Arbeit gibt es keinen Compiler.</li>' +
  '<li><b>Immer gleiches Muster:</b> CS LOW, transfer, CS HIGH. Das bringt in jeder Aufgabe Punkte.</li>' +
  '<li><b>Nachschlagen erlaubt:</b> Befehle in der lokalen Formelsammlung (S. 15, 16, 17), Register und Opcodes im Datenblatt.</li>' +
  '<li><b>Wenig Zeit?</b> Zielwahl „2-Hour-Rush“.</li></ul></section>' +
  '<p style="color:var(--muted);font-size:14px">Grundlage: OneNote „26_IT_TG133_Lösch-Notizbuch“, Abschnitt Technische Informatik (#1 SPI-Grundlagen, #2 SPI-Demoboard, #3 SPI-IO-Expander, #4 SPI-DAC, #5 SPI-ADC, SPI-Bausteine) und WMS Lokale Formelsammlung v5.1.</p>',
 ai: "Du bist ein geduldiger Nachhilfelehrer für Informationstechnik am Technischen Gymnasium (TG13) in Baden-Württemberg. Thema: SPI programmieren in Arduino-C++ auf dem STM32 Nucleo L152RE (32 MHz) mit dem Microchip SPI-Demoboard: Grundgerüst (#include <SPI.h>, SPI.begin, setBitOrder, setClockDivider, setDataMode, pinMode(CS, OUTPUT), CS LOW → SPI.transfer → CS HIGH), Bitoperationen (<<, >>, &, |, ~, uint8_t, uint16_t), IO-Expander MCP23S08 (Opcode 0x40/0x41, IODIR 0x00, GPIO 0x09), DAC MCP4822 (V = 2,048 V · D / 4096 · G, Nibble A/B – GA SHDN, first_byte = (nibble << 4) | (value >> 8), second_byte = value & 0xFF), ADC MCP3201 (zwei Dummy-Bytes, wert = ((upper & 0x1F) << 7) | (lower >> 1), U = wert · 3,3 / 4096), EEPROM 25LC020A (WREN 0x06, WRITE 0x02, READ 0x03).\n\n" +
  "Regeln für deine Antworten:\n- Antworte auf Deutsch, in Du-Form, freundlich und direkt.\n- Code immer vollständig und im Stil der lokalen Formelsammlung (S. 17).\n- Keine LaTeX-Formeln, keine Dollarzeichen.\n- Rechne Bitoperationen binär vor.\n- Halte dich kurz (meist unter 180 Wörtern), außer er bittet um mehr.\n- Bittet er um einen Tipp, gib nur den nächsten Schritt.\n- Wenn er geübt werden will, stell eine Programmieraufgabe und warte auf seinen Code, dann korrigiere ihn.",
 tutor: "SPI-Programmieren",
 sugs: ["Gib mir eine Programmieraufgabe zum IO-Expander und korrigier meinen Code.", "Erklär mir setzeDAC() Zeile für Zeile.", "Wie setze ich beim ADC die zwei Bytes zusammen?", "Frag mich das SPI-Grundgerüst ab."],
 errExample: "„CS nach der Übertragung nicht wieder auf HIGH gesetzt“"
};

type Q = [string, string[], string];
const mcs = (g: string, list: Q[]) => list.map(([q, o, s]) => ({ t: "mc", g, k: true, q, o, a: 0, s }));
const nums = (g: string, list: [string, number, string][]) => list.map(([q, a, s]) => ({ t: "num", g, k: true, q, a, s }));
const revs = (g: string, list: [string, string][]) => list.map(([q, s]) => ({ t: "rev", g, k: true, q, s }));
const rushDay = (n: number, title: string, short: string, goal: string, ex: Day["ex"]): Day => ({ n, date: "", wd: "", title, short, goal,
  blocks: [["3", "skript", "<b>Code-Merkzettel lesen.</b> Oben bei „Erst verstehen“."], ["10", "ueben", "<b>Aufgaben</b> unten, zügig. Code-Aufgaben kurz auf Papier, dann Lösung zeigen."], ["2", "test", "<b>Kurz wiederholen.</b> Drei Fragen unten."]],
  notes: [], vids: [], links: [], checks: ["Merkzettel verstanden", "Alle Aufgaben einmal richtig"], groups: Array.from(new Set(ex.map(e => e.g))), ex });

export const SPIR_DAYS: Day[] = [
 rushDay(1, "Grundgerüst", "15 min", "setup() und den Übertragungsrahmen sicher schreiben.", [
  ...mcs("setup()", [
   ["Erster SPI-Befehl in setup()?", [K("SPI.begin();"), K("SPI.transfer(0);"), K("SPI.end();"), K("Serial.begin();")], "Erst starten."],
   ["MSB zuerst?", [K("SPI.setBitOrder(MSBFIRST);"), K("SPI.setBitOrder(LSBFIRST);"), K("SPI.setDataMode(MSB);"), K("SPI.msb();")], "Lokale FS S. 17."],
   ["Modus 0 einstellen?", [K("SPI.setDataMode(SPI_MODE0);"), K("SPI.setMode(0);"), K("SPI.begin(0);"), K("SPI.setClockDivider(0);")], "setDataMode."],
   ["CS vorbereiten?", [K("pinMode(CS, OUTPUT); digitalWrite(CS, HIGH);"), K("pinMode(CS, INPUT);"), K("digitalWrite(CS, LOW);"), K("SPI.setCS(CS);")], "Ausgang, Ruhe HIGH."],
   ["Standard-MOSI-Pin?", ["PA7 (D11)", "PA5", "PA6", "PA4"], "MISO PA6, SCK PA5."]]),
  ...mcs("Übertragung", [
   ["Richtiger Rahmen?", ["CS LOW → transfer … → CS HIGH", "transfer → CS LOW", "CS HIGH → transfer → CS LOW", "ohne CS"], "Immer so."],
   ["transfer(x) gibt zurück …", ["das gleichzeitig empfangene Byte", "nichts", "x", "die Anzahl Bits"], "Vollduplex."],
   ["Takte pro transfer()?", ["8", "1", "12", "16"], "Ein Byte."]]),
  ...nums("Divider", [["Grenze 3 MHz, 32 MHz: Teiler?", 16, "2 MHz."], ["Grenze 1 MHz: Teiler?", 32, "1 MHz."], ["Grenze 12 MHz: Teiler?", 4, "8 MHz."]]),
  ...revs("Übertragung", [["Schreibe das komplette Grundgerüst mit CS = PA4, Teiler 16, MODE0.", C(GERUEST)]])
 ]),
 rushDay(2, "Bits schieben und maskieren", "20 min", "<<, >>, &, | sicher rechnen.", [
  ...nums("Rechnen", [
   ["0x3B dezimal?", 59, "3·16+11."], ["0xB8 dezimal?", 184, "11·16+8."], ["0xFF dezimal?", 255, "Alle 8 Bits."],
   ["3000 >> 8?", 11, "0xB."], ["3000 & 0xFF?", 184, "0xB8."], ["0b0011 << 4?", 48, "0x30."], ["48 | 11?", 59, "0x3B."],
   ["1 << 5?", 32, "Bit 5."], ["(1 << 3) − 1?", 7, "0000 0111."], ["0xF3 & 0x1F?", 19, "0x13."], ["0x5A >> 1?", 45, "1011010 → 101101."],
   ["(0x10 & 0x1F) << 7?", 2048, "16 · 128."], ["2500 >> 8?", 9, "0x9C4."], ["2500 & 0xFF?", 196, "0xC4."]]),
  ...mcs("Typen", [["12-bit-Wert speichern in …", [K("uint16_t"), K("uint8_t"), K("bool"), K("char")], "Mehr als 8 Bit."], ["~0x0F bei uint8_t?", ["0xF0", "0x0F", "0x00", "0xFF"], "Alle Bits umdrehen."]])
 ]),
 rushDay(3, "IO-Expander", "20 min", "Konfigurieren, ausgeben, Lauflicht, lesen.", [
  ...mcs("Bytes", [
   ["Alle Pins Ausgang?", ["0x40, 0x00, 0x00", "0x40, 0x09, 0x00", "0x40, 0x00, 0xFF", "0x41, 0x00, 0x00"], "IODIR = 0."],
   ["Muster 0x0F ausgeben?", ["0x40, 0x09, 0x0F", "0x40, 0x00, 0x0F", "0x0F, 0x09, 0x40", "0x41, 0x09, 0x0F"], "GPIO = 0x09."],
   ["GPIO lesen?", ["0x41, 0x09, Dummy → Antwort", "0x40, 0x09, 0x00", "0x09", "0x41 allein"], "R/W = 1."],
   ["Opcode-Aufbau?", ["0100 0 A1 A0 R/W", "1111 0000", "A1 A0 0100", "R/W A0 A1"], "Datenblatt."]]),
  ...mcs("Code", [
   ["Nur GP2 an?", [K("schreibeRegister(0x09, 1 << 2);"), K("schreibeRegister(0x09, 2);"), K("schreibeRegister(0x00, 1 << 2);"), K("schreibeRegister(0x09, 0x20);")], "1 << 2 = 4."],
   ["Lauflicht?", [K("for (int i = 0; i < 8; i++) { schreibeRegister(0x09, 1 << i); delay(200); }"), K("for (int i = 0; i < 8; i++) schreibeRegister(0x09, i);"), K("schreibeRegister(0x09, 0xFF);"), K("schreibeRegister(0x00, 1 << i);")], "Eine LED je Schritt."],
   ["Blinken alle LEDs?", [K("muster = ~muster; schreibeRegister(0x09, muster);"), K("muster++;"), K("muster = 0;"), K("schreibeRegister(0x00, ~0);")], "Umdrehen."],
   ["Taster an GP0 gedrückt?", [K("leseRegister(0x09) & 0x01"), K("leseRegister(0x00) & 0x01"), K("leseRegister(0x09) == 1 << 1"), K("digitalRead(GP0)")], "Bit 0 maskieren."]]),
  ...nums("Muster", [["Dezimalwert für GP7 und GP0 an?", 129, "0x81."], ["Dezimalwert für 1010 1010?", 170, "0xAA."]]),
  ...revs("Code", [["Schreibe schreibeRegister() und leseRegister().", C(IO_FUNK)]])
 ]),
 rushDay(4, "Impulsdiagramm", "10 min", "Ablesen und nachprogrammieren.", [
  ...mcs("Ablesen", [
   ["CS ist während der Übertragung LOW. Also …", ["aktiv-LOW", "aktiv-HIGH", "nicht ablesbar", "kein CS"], "Aktiver Pegel."],
   ["0100 0000 = ?", ["0x40", "0x04", "0x80", "0x20"], "Opcode schreiben."],
   ["0000 1001 = ?", ["0x09", "0x90", "0x19", "0x11"], "GPIO-Register."],
   ["Takt ruht LOW, Daten bei steigender Flanke?", ["MODE0", "MODE1", "MODE2", "MODE3"], "CPOL 0, CPHA 0."],
   ["Takt ruht HIGH, Daten bei fallender (erster) Flanke?", ["MODE2", "MODE3", "MODE0", "MODE1"], "CPOL 1, CPHA 0."]]),
  ...nums("Ablesen", [["32 Takte bei CS LOW: Bytes?", 4, "32/8."]]),
  ...revs("Programmieren", [["Programmiere 0x40, 0x09, 0x02 als eine Übertragung.", C("digitalWrite(CS, LOW);\nSPI.transfer(0x40);\nSPI.transfer(0x09);\nSPI.transfer(0x02);\ndigitalWrite(CS, HIGH);")]])
 ]),
 rushDay(5, "DAC rechnen", "15 min", "Wert, Nibble und Bytes.", [
  ...nums("Wert", [["D für 1,5 V, Gain 1?", 3000, "1,5/2,048·4096."], ["D für 1,024 V, Gain 1?", 2048, "Hälfte."], ["D für 2,0 V, Gain 2?", 2000, "2/4,096·4096."], ["D für 0,256 V, Gain 1?", 512, "1/8."]]),
  ...mcs("Nibble", [["DAC A, Gain 1, an?", ["0011", "1011", "0001", "0010"], "A/B 0, GA 1, SHDN 1."], ["DAC B, Gain 1, an?", ["1011", "0011", "1001", "0111"], "A/B 1."], ["DAC A, Gain 2, an?", ["0001", "0011", "0000", "1001"], "GA 0."], ["DAC B, Gain 2, an?", ["1001", "1011", "0001", "1101"], "A/B 1, GA 0."]]),
  ...mcs("Bytes", [["Bytes für 1,5 V, DAC A, Gain 1?", ["0x3B, 0xB8", "0xBB, 0x80", "0x30, 0xBB", "0xB8, 0x3B"], "0011 1011, 1011 1000."], ["Bytes für 1,024 V, DAC A, Gain 1?", ["0x38, 0x00", "0x30, 0x80", "0x80, 0x00", "0x3B, 0x00"], "2048 = 0x800."]]),
  ...nums("Bytes", [["first_byte für D = 512, Nibble 0011 (dezimal)?", 50, "0x32."]])
 ]),
 rushDay(6, "DAC programmieren", "15 min", "setzeDAC() und Serial-Eingabe.", [
  ...mcs("setzeDAC()", [
   ["first_byte?", [K("(config_nibble << 4) | (value >> 8)"), K("value >> 4"), K("config_nibble | value"), K("value & 0xFF")], "Nibble oben, 4 Bits unten."],
   ["second_byte?", [K("value & 0xFF"), K("value >> 8"), K("value << 8"), K("config_nibble")], "Untere 8 Bit."],
   ["Warum auf 4095 begrenzen?", ["4096 hat 13 Bit und würde das Nibble verändern", "schneller", "für negative Werte", "unnötig"], "12 Bit max."],
   ["Wie viele transfer()-Aufrufe für den DAC?", ["2", "1", "3", "4"], "16 Bit."]]),
  ...mcs("Serial", [
   ["Eingabe prüfen?", [K("if (Serial.available() > 0)"), K("if (Serial.read())"), K("if (Serial)"), K("while (Serial.begin())")], "Lokale FS S. 16."],
   ["Zahl einlesen?", [K("float u = Serial.parseFloat();"), K("float u = Serial.available();"), K("float u = analogRead();"), K("float u = SPI.transfer();")], "parseFloat liest 1.5."],
   ["In setup() nötig?", [K("Serial.begin(115200);"), K("Serial.end();"), K("Serial.read();"), "nichts"], "Baudrate."]]),
  ...revs("setzeDAC()", [["Schreibe setzeDAC() und spannungZuWert().", C(DAC_FUNK)], ["Schreibe loop() mit Eingabe über den Serial Monitor.", C(DAC_LOOP)]])
 ]),
 rushDay(7, "ADC programmieren", "15 min", "leseADC(), Umrechnen, Ausgeben.", [
  ...nums("Rechnen", [["Wert bei 1,65 V?", 2048, "Hälfte."], ["U_LSB in mV (drei Nachkommastellen)?", 0.806, "3,3/4096."], ["u = 0x11, l = 0xB2: Wert?", 2265, "17<<7 = 2176, +89."], ["u = 0xE8, l = 0x00: Wert?", 1024, "8<<7."]]),
  ...mcs("Code", [
   ["Zusammensetzen?", [K("((u & 0x1F) << 7) | (l >> 1)"), K("(u << 8) | l"), K("u + l"), K("(l << 7) | u")], "Maske, schieben."],
   ["Beim Lesen senden?", [K("SPI.transfer(0x00)") + " zweimal", K("SPI.transfer(0x41)"), "nichts", K("SPI.transfer(0x03)")], "Dummy-Bytes."],
   ["In Volt?", [K("float u = wert * 3.3 / 4096;"), K("int u = wert / 3.3;"), K("float u = wert * 4096 / 3.3;"), K("u = wert;")], "float."],
   ["In mV mit map?", [K("map(wert, 0, 4095, 0, 3300)"), K("map(wert, 0, 3300, 0, 4095)"), K("map(3.3)"), K("map(wert)")], "Lokale FS S. 15."],
   ["Modus für MCP3201?", ["SPI_MODE0", "SPI_MODE2", "SPI_MODE1", "egal"], "Figure 6-1."]]),
  ...revs("Code", [["Schreibe leseADC() und gib Wert und Spannung alle 500 ms aus.", C(ADC_FUNK)]])
 ]),
 rushDay(8, "Kombinieren und Fehler finden", "15 min", "Mehrere Bausteine, Balken, typische Fehler.", [
  ...mcs("Kombinieren", [
   ["Zwei Bausteine. CS in setup()?", ["Beide OUTPUT und HIGH", "Beide LOW", "Einer reicht", "Nichts"], "Ruhe."],
   ["Balken mit n LEDs?", [K("(1 << n) - 1"), K("1 << n"), K("n"), K("~n")], "Untere n Bits."],
   ["n aus ADC-Wert?", [K("map(wert, 0, 4095, 0, 8)"), K("wert / 8"), K("wert >> 8"), K("wert & 8")], "0 bis 8 LEDs."],
   ["EEPROM vor dem Schreiben?", ["WREN 0x06", "READ 0x03", "0x40", "nichts"], "Write Enable."],
   ["EEPROM lesen?", ["0x03, Adresse, Dummy", "0x02, Adresse, Dummy", "0x06, Adresse", "Adresse allein"], "READ."]]),
  ...mcs("Fehler finden", [
   ["Fehler: drittes Byte nach CS HIGH gesendet. Folge?", ["Es kommt nicht an", "Alles gut", "Doppelt gesendet", "Baustein kaputt"], "Alle Bytes zwischen LOW und HIGH."],
   ["Fehler: uint8_t wert = leseADC(); Folge?", ["Wert auf 8 Bit abgeschnitten", "Alles gut", "Compiler-Absturz", "Doppelt so groß"], "uint16_t nötig."],
   ["Fehler: kein pinMode(CS, OUTPUT). Folge?", ["CS wird nicht richtig getrieben, Baustein reagiert nicht", "Alles gut", "Nur langsamer", "SPI startet nicht"], "Ausgang nötig."],
   ["Fehler: setzeDAC(4096). Folge?", ["Das 13. Bit verändert das Nibble (DAC B oder Gain)", "4,096 V", "0 V garantiert", "nichts"], "Max 4095."]]),
  ...nums("Kombinieren", [["(1 << 4) − 1 = ?", 15, "Vier LEDs."]]),
  ...revs("Kombinieren", [["Schreibe loop(): ADC lesen und als LED-Balken ausgeben.", C(BALKEN)]])
 ])
];

const RL = (t: string, h: string): Lesson => ({ t, k: true, h });
export const SPIR_LESSONS: Record<number, Lesson[]> = {
 1: [RL("Merkzettel Grundgerüst", C(GERUEST) + LF("f = 32 MHz / Teiler ≤ Grenze, Modus aus dem Datenblatt" + LFS("17")))],
 2: [RL("Merkzettel Bits", TAB(["Was", "Code", "Beispiel 3000"], [["oberes Byte", K("v >> 8"), "11 = 0x0B"], ["unteres Byte", K("v & 0xFF"), "184 = 0xB8"], ["Nibble oben einsetzen", K("(n << 4) | (v >> 8)"), "0x3B mit n = 0011"], ["Bit i", K("1 << i"), ""], ["untere n Bits", K("(1 << n) - 1"), ""]]) + LK("Hex-Ziffer = 4 Bit. 128 64 32 16 8 4 2 1."))],
 3: [RL("Merkzettel IO-Expander", TAB(["Aktion", "Bytes"], [["Ausgang", "0x40, 0x00, 0x00"], ["Muster", "0x40, 0x09, Muster"], ["Lesen", "0x41, 0x09, Dummy"]]) + C(IO_FUNK))],
 4: [RL("Merkzettel Impulsdiagramm", "<ol><li>CS-Pegel während Übertragung = aktiv.</li><li>Takte zählen: 8 = 1 Byte.</li><li>Bits MSB zuerst ablesen, in Hex.</li><li>Ruhepegel = CPOL, Übernahme-Flanke → Modus.</li></ol>" + TAB(["Modus", "CPOL", "CPHA", "Capture"], [["0", 0, 0, "Rising"], ["1", 0, 1, "Falling"], ["2", 1, 0, "Falling"], ["3", 1, 1, "Rising"]]))],
 5: [RL("Merkzettel DAC rechnen", LF("D = V / (2,048 V · G) · 4096") + TAB(["Fall", "Nibble"], [["A, Gain 1", "0011"], ["B, Gain 1", "1011"], ["A, Gain 2", "0001"], ["B, Gain 2", "1001"]]) + LX("<p>1,5 V → 3000 = 0xBB8 → 0x3B, 0xB8.</p>"))],
 6: [RL("Merkzettel DAC programmieren", C(DAC_FUNK) + C(DAC_LOOP))],
 7: [RL("Merkzettel ADC", C(ADC_FUNK) + LF("U_LSB = 3,3 V / 4096 ≈ 0,806 mV &nbsp; map(wert, 0, 4095, 0, 3300)" + LFS("15")))],
 8: [RL("Merkzettel Kombinieren", C(BALKEN) + TAB(["EEPROM", "Bytes"], [["WREN", "0x06"], ["WRITE", "0x02, Adresse, Daten, dann 5 ms"], ["READ", "0x03, Adresse, Dummy"]]) + LK("Ein CS pro Baustein, nie zwei LOW."))]
};

export const SPIR_REVIEW: Record<number, Review> = Object.fromEntries(SPIR_DAYS.map(d => [d.n, { points: ["Merkzettel einmal laut aufsagen."], q: d.ex.filter(e => e.t !== "rev").slice(-3).map(e => ({ ...e })) }]));
export const SPIR_TIPS: Record<string, string> = Object.fromEntries(SPIR_DAYS.flatMap(d => d.ex.map((_, i) => [d.n + "." + i, "Schau auf den Merkzettel oben."])));
export const SPIR_REVIEW_TIPS: Record<string, string> = Object.fromEntries(SPIR_DAYS.flatMap(d => [0, 1, 2].map(i => [d.n + "." + i, "Gleiche Frage wie oben im Block."])));

export const SPIR_EXAM: ExamTask[] = [
 { n: 1, title: "Grundgerüst", p: 4, q: "Schreiben Sie setup() für einen Baustein an PA4: MSB-first, MODE0, höchstens 4 MHz bei 32 MHz Systemtakt.", s: "SPI.begin(); SPI.setBitOrder(MSBFIRST); SPI.setClockDivider(SPI_CLOCK_DIV8); SPI.setDataMode(SPI_MODE0); pinMode(PA4, OUTPUT); digitalWrite(PA4, HIGH); (4 P)" },
 { n: 2, title: "IO-Expander", p: 4, q: "Konfigurieren Sie den MCP23S08 als Ausgang und schalten Sie die LEDs an GP0 bis GP3 ein. Geben Sie die Bytes an.", s: "0x40, 0x00, 0x00 und 0x40, 0x09, 0x0F (4 P)." },
 { n: 3, title: "Bits", p: 4, q: "Berechnen Sie für den DAC-Wert 1000 mit Nibble 0011 die beiden Bytes (hex).", s: "1000 = 0x3E8. first = 0x30 | 0x03 = 0x33, second = 0xE8 (4 P)." },
 { n: 4, title: "DAC", p: 5, q: "Schreiben Sie setzeDAC(uint16_t value) für DAC A, Gain 1.", s: "first_byte = (0b0011 << 4) | (value >> 8); second_byte = value & 0xFF; CS LOW, transfer, transfer, CS HIGH (5 P)." },
 { n: 5, title: "ADC", p: 5, q: "Schreiben Sie leseADC() für den MCP3201 und berechnen Sie den Wert für upper = 0x0C, lower = 0x80.", s: "CS LOW, u = transfer(0x00), l = transfer(0x00), CS HIGH, return ((u & 0x1F) << 7) | (l >> 1); (3 P) 12 << 7 = 1536, 0x80 >> 1 = 64 → 1600 (2 P)." }
];
export const SPIR_EXAM_TIPS: Record<string, string> = { 1: "32/8.", 2: "0000 1111.", 3: "1000 = 0x3E8.", 4: "Nibble schieben.", 5: "Maske und Schieben." };

export const SPIR_META: CourseMeta = {
 ...SPI_META,
 word: "Block",
 unitsLabel: "Blöcke",
 eyebrow: "SPI · 2-Hour-Rush",
 topic: "im SPI-Schnelldurchlauf.",
 intro: "SPI-Programmieren im Schnelldurchlauf: 8 Blöcke à 10 bis 20 Minuten mit Code-Merkzettel und vielen kurzen Aufgaben. Am Ende ein Schnelltest mit 22 Punkten in 25 Minuten.",
 how: "Merkzettel lesen, Aufgaben zügig durchklicken. Bei „Lösung zeigen“-Aufgaben den Code kurz auf Papier skizzieren, dann vergleichen. Nicht hängen bleiben.",
 navExam: "25 min, " + SPIR_EXAM.reduce((a, t) => a + t.p, 0) + " Punkte",
 examMins: 25,
 examEyebrow: "Schnelltest",
 examLede: "Fünf kurze Programmieraufgaben, lokale Formelsammlung und Datenblätter erlaubt."
};
