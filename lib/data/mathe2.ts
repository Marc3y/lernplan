import type { Day, ExamTask, Review, Lesson, CourseMeta } from "../types";

const LF = (x: string) => '<div class="lf">' + x + '</div>';
const LX = (x: string) => '<div class="lx"><b>Beispiel</b>' + x + '</div>';
const LK = (x: string) => '<div class="lk"><b>Merke</b>' + x + '</div>';
const TAB = (head: string[], rows: (string | number)[][]) => '<div class="lw"><table class="lta"><tr>' + head.map(h => "<th>" + h + "</th>").join("") + "</tr>" + rows.map(r => "<tr>" + r.map(c => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</table></div>";
const V = (...c: (string | number)[]) => '<span class="cv">' + c.map(x => "<span>" + String(x).replace(/^-/, "−") + "</span>").join("") + "</span>";

const vk = (s: string) => s.replace(/\{([A-Za-z₀-₉']+)\}/g, (_, x) => '<span class="vk">' + x + '</span>');
function deep<T>(o: T): T {
  if (typeof o === "string") return vk(o) as T;
  if (Array.isArray(o)) return o.map(deep) as T;
  if (o && typeof o === "object") { const r: Record<string, unknown> = {}; for (const k in o) r[k] = deep((o as Record<string, unknown>)[k]); return r as T; }
  return o;
}

function svgSpur() {
  return '<svg class="lfig lfig-s" viewBox="0 0 260 220" role="img" aria-label="Spurdreieck der Ebene mit S1(4|0|0), S2(0|3|0) und S3(0|0|6)">' +
    '<polygon points="82,188 182,160 110,52" style="fill:var(--accent-soft);stroke:none"/>' +
    '<line class="la" x1="110" y1="160" x2="245" y2="160"/><line class="la" x1="110" y1="160" x2="110" y2="10"/><line class="la" x1="110" y1="160" x2="50" y2="216"/>' +
    '<text class="lt" x="240" y="152">x₂</text><text class="lt" x="118" y="18">x₃</text><text class="lt" x="54" y="208">x₁</text>' +
    '<line class="lc" x1="82" y1="188" x2="182" y2="160"/><line class="lc" x1="182" y1="160" x2="110" y2="52"/><line class="lc" x1="110" y1="52" x2="82" y2="188"/>' +
    '<circle class="ld" cx="82" cy="188" r="4"/><circle class="ld" cx="182" cy="160" r="4"/><circle class="ld" cx="110" cy="52" r="4"/>' +
    '<text class="lt" x="20" y="186">S₁(4|0|0)</text><text class="lt" x="176" y="182">S₂(0|3|0)</text><text class="lt" x="118" y="50">S₃(0|0|6)</text></svg>';
}

function svgTree() {
  const t = (x: number, y: number, s: string) => '<text class="lt" x="' + x + '" y="' + y + '">' + s + '</text>';
  const l = (x1: number, y1: number, x2: number, y2: number) => '<line class="lc" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
  return '<svg class="lfig" viewBox="0 0 360 170" role="img" aria-label="Zweistufiges Baumdiagramm: Urne mit 4 roten und 8 weißen Kugeln, zweimal ziehen ohne Zurücklegen">' +
    l(20, 85, 110, 40) + l(20, 85, 110, 130) + t(50, 50, "4/12") + t(50, 128, "8/12") + t(116, 45, "r") + t(116, 135, "w") +
    l(130, 40, 220, 18) + l(130, 40, 220, 62) + l(130, 130, 220, 108) + l(130, 130, 220, 152) +
    t(160, 20, "3/11") + t(160, 66, "8/11") + t(160, 110, "4/11") + t(160, 156, "7/11") +
    t(226, 22, "r  P(rr) = 4/12 · 3/11") + t(226, 66, "w  P(rw) = 4/12 · 8/11") + t(226, 112, "r  P(wr) = 8/12 · 4/11") + t(226, 156, "w  P(ww) = 8/12 · 7/11") + '</svg>';
}

export const MAT2_DAYS: Day[] = deep<Day[]>([
 { n: 1, date: "", wd: "", title: "Ebenengleichung aufstellen", short: "Parameterform, 4 Fälle, Punktprobe",
   goal: "Du kannst eine Ebene in Parameterform aus drei Punkten, zwei Geraden oder Gerade und Punkt aufstellen, vorher nachweisen, dass das überhaupt geht, und mit der Punktprobe prüfen, ob ein Punkt in der Ebene liegt.",
   blocks: [
    ["10", "basic", "<b>Parameterform.</b> E: {x} = {p} + r · {u} + s · {v}. Stützvektor, zwei Richtungsvektoren, zwei Parameter."],
    ["15", "basic", "<b>Vier Möglichkeiten.</b> Drei Punkte, zwei schneidende Geraden, zwei parallele Geraden, Gerade und Punkt."],
    ["10", "basic", "<b>Nachweis.</b> Kollinear? Punktprobe? Erst zeigen, dass eine Ebene entsteht."],
    ["10", "basic", "<b>Punktprobe bei Ebenen.</b> Drei Gleichungen, zwei Unbekannte, Probe mit der dritten."],
    ["20", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Sag ohne Zettel die vier Fälle und welcher Vektor jeweils der zweite Richtungsvektor ist."]
   ],
   notes: [["tip", "Wie in eurem OneNote", "Alles hier folgt Kapitel 7 Ebenen (7.1 Parametergleichung, 7.2 besondere Lage, 7.4 Zeichnen) und der Seite „Übung zur KA Ebenen und Stochastik“. Ebenen kommen nur in Parameterform vor."], ["warn", "Fehler in den Notizen", "Bei 7.1 Bsp. 2 ist die Gleichung II falsch abgeschrieben. Richtig gerechnet liegt D(−1|5|4) <b>in</b> der Ebene (r = 0, s = −3). Mehr dazu bei den Spielregeln."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Die Parameterform E: {x} = {p} + r · {u} + s · {v} hinschreiben und die Teile benennen", "Aus drei Punkten eine Ebene aufstellen und prüfen, dass sie nicht auf einer Geraden liegen", "Aus zwei schneidenden oder zwei parallelen Geraden eine Ebene aufstellen", "Aus Gerade und Punkt eine Ebene aufstellen, nachdem die Punktprobe zeigt, dass der Punkt nicht auf der Geraden liegt", "Mit der Punktprobe prüfen, ob ein Punkt in einer Ebene liegt"],
   groups: ["Parameterform", "Drei Punkte", "Zwei Geraden", "Gerade und Punkt", "Punktprobe"],
   core: { b: [0, 1, 2, 3, 4], c: [0, 1, 2, 3, 4] },
   ex: [
    { t: "mc", g: "Parameterform", k: true, q: "In E: {x} = {p} + r · {u} + s · {v}, was ist {p}?", o: ["Der Stützvektor, er zeigt vom Ursprung auf einen Punkt der Ebene", "Ein Richtungsvektor, er liegt in der Ebene", "Der Parameter, eine beliebige reelle Zahl", "Der Normalenvektor, er steht senkrecht auf der Ebene"], a: 0, s: "{p} = {OP} ist der Stützvektor. {u} und {v} sind die Richtungsvektoren, r und s die Parameter." },
    { t: "mc", g: "Drei Punkte", k: true, q: "Wann spannen drei Punkte A, B, C eine Ebene auf?", o: ["Wenn sie nicht auf einer gemeinsamen Geraden liegen", "Wenn alle drei im ersten Oktanten liegen", "Wenn {AB} und {AC} gleich lang sind", "Wenn einer der Punkte der Ursprung ist"], a: 0, s: "Liegen sie auf einer Geraden, sind {AB} und {AC} Vielfache, und es gibt nur eine Richtung statt zwei." },
    { t: "num", g: "Drei Punkte", k: true, q: "A(1|2|0), B(3|1|4), C(0|5|2). Wie groß ist die dritte Koordinate von {AB}?", a: 4, s: "{AB} = {OB} − {OA} = " + V("3 − 1", "1 − 2", "4 − 0") + " = " + V(2, -1, 4) + "." },
    { t: "num", g: "Drei Punkte", k: true, q: "Gleiche Punkte. Wie groß ist die zweite Koordinate von {AC}?", a: 3, s: "{AC} = " + V("0 − 1", "5 − 2", "2 − 0") + " = " + V(-1, 3, 2) + ". E: {x} = " + V(1, 2, 0) + " + r · " + V(2, -1, 4) + " + s · " + V(-1, 3, 2) + "." },
    { t: "num", g: "Parameterform", q: "E: {x} = " + V(1, 2, 0) + " + r · " + V(2, -1, 4) + " + s · " + V(-1, 3, 2) + ". Welche zweite Koordinate hat der Punkt für r = 1 und s = 2?", a: 7, s: "Zweite Zeile: 2 + 1 · (−1) + 2 · 3 = 7. Der Punkt ist (1|7|8)." },
    { t: "mc", g: "Drei Punkte", q: "{AB} = " + V(2, 4, -2) + ", {AC} = " + V(-1, -2, 1) + ". Was folgt?", o: ["A, B und C liegen auf einer Geraden, sie spannen keine Ebene auf", "Die Ebene ist E: {x} = {OA} + r · {AB} + s · {AC}", "A, B und C bilden ein rechtwinkliges Dreieck", "Die Ebene geht durch den Ursprung"], a: 0, s: "{AB} = −2 · {AC}, also kollinear. Es gibt nur eine Richtung, daher keine Ebene." },
    { t: "mc", g: "Zwei Geraden", k: true, q: "g: {x} = " + V(1, 0, 2) + " + r · " + V(1, 2, -1) + ", h: {x} = " + V(3, 1, 0) + " + s · " + V(-2, -4, 2) + ". Die Geraden sind echt parallel. Welcher Vektor ist der zweite Richtungsvektor der Ebene?", o: ["{PQ} = " + V(2, 1, -2), "{v} = " + V(-2, -4, 2), "{u} + {v} = " + V(-1, -2, 1), "{OQ} = " + V(3, 1, 0)], a: 0, s: "{u} und {v} sind Vielfache, also braucht man eine zweite Richtung: von P(1|0|2) nach Q(3|1|0), {PQ} = " + V(2, 1, -2) + "." },
    { t: "mc", g: "Zwei Geraden", k: true, q: "Welche Lage spannt <b>keine</b> Ebene auf?", o: ["Zwei windschiefe Geraden", "Zwei sich schneidende Geraden", "Zwei echt parallele Geraden", "Eine Gerade und ein Punkt, der nicht auf ihr liegt"], a: 0, s: "Windschiefe Geraden liegen in keiner gemeinsamen Ebene. Die anderen drei sind genau die Fälle aus 7.1." },
    { t: "num", g: "Gerade und Punkt", k: true, q: "g: {x} = " + V(2, 0, 1) + " + r · " + V(1, 1, 0) + ", A(4|1|3). Die Punktprobe zeigt A ∉ g. Wie groß ist die dritte Koordinate von {PA}?", a: 2, s: "Punktprobe: I 4 = 2 + r → r = 2, II 1 = r → r = 1. Widerspruch, A ∉ g. {PA} = {OA} − {OP} = " + V(2, 1, 2) + ". E: {x} = " + V(2, 0, 1) + " + r · " + V(1, 1, 0) + " + s · " + V(2, 1, 2) + "." },
    { t: "num", g: "Punktprobe", k: true, q: "E: {x} = " + V(1, 0, 0) + " + r · " + V(1, 1, 0) + " + s · " + V(0, 1, 1) + ", P(3|5|3). Welchen Wert hat s?", a: 3, s: "III: 3 = 0 + 0 + s → s = 3. I: 3 = 1 + r → r = 2." },
    { t: "mc", g: "Punktprobe", k: true, q: "Gleiche Ebene und P(3|5|3), also r = 2 und s = 3. Was ergibt die Probe mit II?", o: ["5 = 0 + 2 + 3, wahr, P liegt in E", "5 ≠ 2 + 3, P liegt nicht in E", "Man braucht keine Probe, r und s reichen", "Die Probe ergibt r = s"], a: 0, s: "Zweite Zeile: 0 + r + s = 2 + 3 = 5. Wahre Aussage, also P ∈ E." },
    { t: "mc", g: "Punktprobe", q: "Gleiche Ebene, Q(3|4|1). I ergibt r = 2, III ergibt s = 1. Was folgt?", o: ["II: 4 = 2 + 1 ist falsch, Q liegt nicht in E", "Q liegt in E für r = 2 und s = 1", "Q liegt auf einer Spurgeraden", "Man muss r und s neu wählen"], a: 0, s: "Probe mit II: 0 + 2 + 1 = 3 ≠ 4. Widerspruch, Q ∉ E." },
    { t: "rev", g: "Gerade und Punkt", k: true, q: "Weisen Sie nach, dass die Gerade g: {x} = " + V(1, 2, 3) + " + t · " + V(2, 1, 4) + " und der Punkt P(1|1|3) eine Ebene aufspannen. Geben Sie eine Ebenengleichung an.", s: "Punktprobe: I 1 = 1 + 2t → t = 0. II 1 = 2 + t → t = −1. Widerspruch, also P ∉ g, und g und P spannen eine Ebene auf.<br>Zweiter Richtungsvektor vom Stützpunkt (1|2|3) zu P: " + V("1 − 1", "1 − 2", "3 − 3") + " = " + V(0, -1, 0) + ".<br>E: {x} = " + V(1, 2, 3) + " + t · " + V(2, 1, 4) + " + s · " + V(0, -1, 0) + "; t, s ∈ ℝ." }
   ] },
 { n: 2, date: "", wd: "", title: "Spurpunkte einer Ebene", short: "Spurpunkte, Spurgeraden",
   goal: "Du kannst die drei Spurpunkte einer Ebene in Parameterform berechnen, eine Spurgerade aufstellen und erkennen, wann es einen Spurpunkt nicht gibt.",
   blocks: [
    ["10", "basic", "<b>Begriff.</b> Spurpunkt = Durchstoßpunkt der Ebene mit einer Koordinatenachse."],
    ["20", "basic", "<b>Rechenweg.</b> Zwei Koordinaten = 0 setzen, LGS mit r und s lösen, einsetzen."],
    ["10", "basic", "<b>Spurgeraden.</b> Gerade durch zwei Spurpunkte."],
    ["5", "basic", "<b>Sonderfall.</b> Widerspruch im LGS heißt: kein Spurpunkt auf dieser Achse."],
    ["20", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Welche Koordinaten setzt du für S₁, S₂, S₃ auf 0?"]
   ],
   notes: [["tip", "Nur zwei Zeilen rechnen", "Für jeden Spurpunkt setzt du zwei Zeilen = 0. Daraus kommen r und s. Erst dann setzt du beide in die Ebenengleichung ein und bekommst die dritte Koordinate."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Erklären, was ein Spurpunkt und eine Spurgerade ist", "S₁, S₂ und S₃ einer Ebene in Parameterform berechnen", "Eine Spurgerade durch zwei Spurpunkte aufstellen", "Am Widerspruch im LGS erkennen, dass es einen Spurpunkt nicht gibt"],
   groups: ["Begriffe", "Spurpunkte berechnen", "Spurgeraden", "Sonderfälle"],
   core: { b: [0, 1, 2, 3, 4], c: [0, 1, 2, 3] },
   ex: [
    { t: "mc", g: "Begriffe", k: true, q: "Was ist ein Spurpunkt einer Ebene?", o: ["Der Punkt, in dem die Ebene eine Koordinatenachse durchstößt", "Der Punkt der Ebene, der dem Ursprung am nächsten liegt", "Der Stützpunkt der Ebene", "Der Schnittpunkt der beiden Richtungsvektoren"], a: 0, s: "Spurpunkt = Durchstoßpunkt mit einer Koordinatenachse. S₁ liegt auf der x₁-Achse, S₂ auf der x₂-Achse, S₃ auf der x₃-Achse." },
    { t: "mc", g: "Begriffe", k: true, q: "Für den Spurpunkt S₂ auf der x₂-Achse setzt du …", o: ["x₁ = 0 und x₃ = 0", "nur x₂ = 0", "x₁ = 0 und x₂ = 0", "x₂ = 0 und x₃ = 0"], a: 0, s: "Auf der x₂-Achse sind die beiden anderen Koordinaten 0, also x₁ = x₃ = 0." },
    { t: "num", g: "Spurpunkte berechnen", k: true, q: "E: {x} = " + V(1, 0, 2) + " + r · " + V(1, 1, 0) + " + s · " + V(0, 1, 1) + ". S₁ hat die Form (a|0|0). Wie groß ist a?", a: 3, s: "x₂ = 0: r + s = 0. x₃ = 0: 2 + s = 0 → s = −2, also r = 2. x₁ = 1 + 2 = 3. S₁(3|0|0)." },
    { t: "num", g: "Spurpunkte berechnen", k: true, q: "Gleiche Ebene. S₂ = (0|b|0). Wie groß ist b?", a: -3, s: "x₁ = 0: 1 + r = 0 → r = −1. x₃ = 0: 2 + s = 0 → s = −2. x₂ = r + s = −3. S₂(0|−3|0)." },
    { t: "num", g: "Spurpunkte berechnen", k: true, q: "Gleiche Ebene. S₃ = (0|0|c). Wie groß ist c?", a: 3, s: "x₁ = 0: r = −1. x₂ = 0: −1 + s = 0 → s = 1. x₃ = 2 + 1 = 3. S₃(0|0|3)." },
    { t: "num", g: "Spurpunkte berechnen", q: "E: {x} = " + V(2, 1, 1) + " + r · " + V(1, 0, -1) + " + s · " + V(0, 1, -1) + ". Wie groß ist die dritte Koordinate von S₃?", a: 4, s: "x₁ = 0: 2 + r = 0 → r = −2. x₂ = 0: 1 + s = 0 → s = −1. x₃ = 1 + 2 + 1 = 4. S₃(0|0|4)." },
    { t: "num", g: "Spurgeraden", k: true, q: "S₁(4|0|0) und S₂(0|3|0). Spurgerade s₁₂: {x} = {OS₁} + t · {S₁S₂}. Wie groß ist die zweite Koordinate des Richtungsvektors?", a: 3, s: "{S₁S₂} = " + V("0 − 4", "3 − 0", "0 − 0") + " = " + V(-4, 3, 0) + ". s₁₂: {x} = " + V(4, 0, 0) + " + t · " + V(-4, 3, 0) + "." },
    { t: "mc", g: "Spurgeraden", q: "Was ist eine Spurgerade?", o: ["Die Schnittgerade der Ebene mit einer Koordinatenebene", "Die Gerade durch Stützpunkt und Ursprung", "Eine Koordinatenachse, die in der Ebene liegt", "Die Gerade, die senkrecht auf der Ebene steht"], a: 0, s: "s₁₂ ist die Schnittgerade mit der x₁x₂-Ebene und geht durch S₁ und S₂." },
    { t: "num", g: "Sonderfälle", k: true, q: "E: {x} = " + V(2, 0, 0) + " + r · " + V(-1, 2, 0) + " + s · " + V(0, 0, 1) + ". Wie groß ist die zweite Koordinate von S₂?", a: 4, s: "x₁ = 0: 2 − r = 0 → r = 2. x₃ = 0: s = 0. x₂ = 2r = 4. S₂(0|4|0)." },
    { t: "mc", g: "Sonderfälle", k: true, q: "Gleiche Ebene. Für S₃ ergibt x₁ = 0 r = 2, aber x₂ = 0 ergibt r = 0. Was bedeutet das?", o: ["Es gibt keinen Spurpunkt S₃, E ist parallel zur x₃-Achse", "S₃ ist der Ursprung", "Man hat sich verrechnet, jede Ebene hat drei Spurpunkte", "S₃ liegt bei (0|0|2)"], a: 0, s: "Widerspruch im LGS, also kein Schnitt mit der x₃-Achse. Ein Richtungsvektor ist (0|0|1), die Ebene läuft parallel zur x₃-Achse." },
    { t: "num", g: "Sonderfälle", q: "E: {x} = " + V(0, 0, 1) + " + r · " + V(1, 0, 0) + " + s · " + V(0, 1, 0) + ". Wie viele Spurpunkte hat E?", a: 1, s: "Nur S₃(0|0|1). Die Ebene ist parallel zur x₁x₂-Ebene und trifft die x₁- und x₂-Achse nie." },
    { t: "rev", g: "Spurpunkte berechnen", k: true, q: "Bestimmen Sie die Spurpunkte von E: {x} = " + V(0, 1, 3) + " + r · " + V(2, -1, 0) + " + s · " + V(0, 1, -3) + ".", s: "x₁-Achse (x₂ = x₃ = 0): III 3 − 3s = 0 → s = 1. II 1 − r + 1 = 0 → r = 2. {OS₁} = " + V(4, 0, 0) + ", S₁(4|0|0).<br>x₂-Achse (x₁ = x₃ = 0): I 2r = 0 → r = 0. III s = 1. x₂ = 1 + 1 = 2, S₂(0|2|0).<br>x₃-Achse (x₁ = x₂ = 0): r = 0. II 1 + s = 0 → s = −1. x₃ = 3 + 3 = 6, S₃(0|0|6)." }
   ] },
 { n: 3, date: "", wd: "", title: "Ebenen zeichnen und Lage", short: "Spurdreieck, besondere Lage",
   goal: "Du kannst eine Ebene mit ihren Spurpunkten ins Koordinatensystem zeichnen und die Lage einer Ebene im Raum beschreiben und begründen, zum Beispiel „parallel zur x₁x₂-Ebene im Abstand 3“.",
   blocks: [
    ["15", "basic", "<b>Zeichnen.</b> Spurpunkte eintragen, zum Spurdreieck verbinden, Fläche markieren."],
    ["15", "basic", "<b>Besondere Lage.</b> Richtungsvektoren wie (1|0|0) und Stützvektoren mit Nullen sofort erkennen."],
    ["10", "basic", "<b>Begründen.</b> Antwortsätze wie in Aufgabe 17 aus dem Buch."],
    ["20", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Zeichne die Ebene mit S₁(4|0|0), S₂(0|3|0), S₃(0|0|6) frei Hand."]
   ],
   notes: [["tip", "Koordinatensystem", "x₂ nach rechts, x₃ nach oben, x₁ schräg nach vorne links. Auf der x₁-Achse ist eine Einheit eine halbe Kästchendiagonale."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Ein Spurdreieck aus drei Spurpunkten zeichnen", "Eine Ebene mit nur zwei Spurpunkten als Streifen parallel zu einer Achse zeichnen", "Ebenen parallel zu einer Koordinatenebene erkennen und den Abstand angeben", "Erkennen, wenn eine Ebene eine Koordinatenachse enthält", "Die Lage einer Ebene in einem Antwortsatz beschreiben"],
   groups: ["Zeichnen", "Parallel zu Koordinatenebene", "Achse in der Ebene", "Lage beschreiben"],
   core: { b: [0, 1, 2, 3], c: [0, 2, 3, 4] },
   ex: [
    { t: "num", g: "Zeichnen", k: true, q: "S₁(4|0|0), S₂(0|3|0), S₃(0|0|6). Wie viele Spurgeraden zeichnest du, um das Spurdreieck zu bekommen?", a: 3, s: "s₁₂, s₁₃ und s₂₃, die drei Seiten des Spurdreiecks." },
    { t: "mc", g: "Zeichnen", k: true, q: "Eine Ebene hat nur S₁(2|0|0) und S₂(0|4|0), kein S₃. Wie sieht die Zeichnung aus?", o: ["Ein Streifen durch S₁ und S₂, der senkrecht nach oben parallel zur x₃-Achse geht", "Ein Dreieck mit der Spitze im Ursprung", "Eine waagrechte Fläche in Höhe 4", "Man kann sie nicht zeichnen"], a: 0, s: "Wie im OneNote-Beispiel: Spurgerade s₁₂ zeichnen, dann senkrechte Kanten nach oben. Die Ebene ist parallel zur x₃-Achse." },
    { t: "mc", g: "Zeichnen", q: "Wie wird die x₁-Achse im Schrägbild gezeichnet?", o: ["Schräg nach vorne links, eine Einheit ist eine halbe Kästchendiagonale", "Waagrecht nach rechts, eine Einheit ist ein Kästchen", "Senkrecht nach oben, eine Einheit sind zwei Kästchen", "Gar nicht, sie zeigt aus dem Blatt"], a: 0, s: "x₂ nach rechts, x₃ nach oben, x₁ schräg nach vorne links mit verkürzten Einheiten." },
    { t: "mc", g: "Parallel zu Koordinatenebene", k: true, q: "E: {x} = " + V(0, 0, 1) + " + r · " + V(0, 1, 0) + " + s · " + V(1, 0, 0) + ". Welche Lage hat E?", o: ["Parallel zur x₁x₂-Ebene im Abstand 1", "Parallel zur x₂x₃-Ebene im Abstand 1", "E ist die x₁x₂-Ebene", "E enthält die x₃-Achse"], a: 0, s: "Die Richtungen sind die x₁- und x₂-Achse, der Stützpunkt liegt auf x₃ = 1. Also parallel zum Boden in Höhe 1." },
    { t: "mc", g: "Parallel zu Koordinatenebene", k: true, q: "E: {x} = " + V(2, 4, 3) + " + r · " + V(1, 0, 0) + " + s · " + V(0, 0, 1) + ". Welche Lage hat E?", o: ["Parallel zur x₁x₃-Ebene, alle Punkte haben x₂ = 4", "Parallel zur x₁x₂-Ebene, alle Punkte haben x₃ = 3", "Parallel zur x₂x₃-Ebene, alle Punkte haben x₁ = 2", "E geht durch den Ursprung"], a: 0, s: "Richtungen x₁ und x₃, x₂ bleibt immer 4. E ist parallel zur x₁x₃-Ebene im Abstand 4." },
    { t: "num", g: "Parallel zu Koordinatenebene", q: "Gleiche Ebene. Welchen Abstand hat E von der x₁x₃-Ebene?", a: 4, s: "Jeder Punkt von E hat x₂ = 4, also Abstand 4." },
    { t: "mc", g: "Achse in der Ebene", k: true, q: "E: {x} = r · " + V(1, -2, 3) + " + s · " + V(0, 0, -2) + ". Was lässt sich sagen?", o: ["E enthält die x₃-Achse", "E ist parallel zur x₁x₂-Ebene", "E hat drei verschiedene Spurpunkte", "E enthält die x₁-Achse"], a: 0, s: "Kein Stützvektor heißt Stützvektor {0}, der Ursprung liegt in E. s · (0|0|−2) läuft entlang der x₃-Achse. Also liegt die ganze x₃-Achse in E." },
    { t: "mc", g: "Achse in der Ebene", q: "g: {x} = r · " + V(3, -4, 5) + " und E: {x} = s · " + V(4, 8, -2) + " + r · " + V(3, -4, 5) + ". Lage?", o: ["g liegt in E", "g ist echt parallel zu E", "g schneidet E nur im Ursprung", "g und E haben keinen gemeinsamen Punkt"], a: 0, s: "Beide gehen durch den Ursprung und g hat genau den Richtungsvektor (3|−4|5) von E. Also liegt g in E." },
    { t: "mc", g: "Lage beschreiben", k: true, q: "E: {x} = " + V(2, 0, 0) + " + r · " + V(-1, 2, 0) + " + s · " + V(0, 0, 1) + " hat keinen Spurpunkt S₃. Welcher Antwortsatz passt?", o: ["E steht senkrecht auf der x₁x₂-Ebene und verläuft parallel zur x₃-Achse", "E verläuft parallel zur x₁x₂-Ebene", "E enthält die x₃-Achse", "E ist die x₂x₃-Ebene"], a: 0, s: "Ein Richtungsvektor ist (0|0|1), die Ebene geht senkrecht nach oben. Sie trifft die x₃-Achse nicht, weil sie nicht durch den Ursprung geht." },
    { t: "mc", g: "Lage beschreiben", q: "E: {x} = " + V(1, 2, 0) + " + r · " + V(1, 0, 0) + " + s · " + V(0, 1, 0) + ". Welche Ebene ist das?", o: ["Die x₁x₂-Ebene selbst", "Eine Ebene parallel zur x₁x₂-Ebene im Abstand 2", "Die x₁x₃-Ebene", "Eine Ebene durch die x₃-Achse"], a: 0, s: "x₃ ist immer 0, und x₁, x₂ können alles werden. Das ist genau der Boden, die x₁x₂-Ebene." },
    { t: "rev", g: "Zeichnen", k: true, q: "Zeichnen Sie die Ebene E: {x} = " + V(1, 0, 2) + " + r · " + V(1, 1, 0) + " + s · " + V(0, 1, 1) + ". Beschreiben Sie Ihr Vorgehen.", s: "1. Spurpunkte berechnen: S₁(3|0|0), S₂(0|−3|0), S₃(0|0|3).<br>2. Koordinatensystem zeichnen, x₁ schräg mit halber Kästchendiagonale.<br>3. Punkte eintragen, S₂ liegt auf der negativen x₂-Achse.<br>4. Zum Spurdreieck verbinden (Spurgeraden s₁₂, s₁₃, s₂₃), Fläche markieren und mit E beschriften." }
   ] },
 { n: 4, date: "", wd: "", title: "Grundbegriffe und Laplace", short: "Ergebnismenge, Ereignisse, Verteilung",
   goal: "Du kannst Ergebnismenge und Ereignisse als Mengen aufschreiben, eine Wahrscheinlichkeitsverteilung als Tabelle angeben, Laplace-Wahrscheinlichkeiten mit g / m ausrechnen und mit Gegenereignis und Additionssatz arbeiten.",
   blocks: [
    ["10", "basic", "<b>Zufallsexperiment.</b> Mehrere Ergebnisse möglich, keins vorhersagbar."],
    ["15", "basic", "<b>Ergebnismenge, Ereignis, Ereignismenge.</b> S, Teilmengen, Gegenereignis."],
    ["10", "basic", "<b>Häufigkeit und Verteilung.</b> h = H / n, Tabelle, Säulendiagramm."],
    ["10", "basic", "<b>Laplace.</b> P(A) = g / m, P(Ā) = 1 − P(A)."],
    ["10", "basic", "<b>Additionssatz.</b> P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."],
    ["20", "ueben", "<b>Übungen</b> unten."]
   ],
   notes: [["warn", "Fehler in den Notizen", "Bei der Aufgabe mit den Stiften (Kapitel 5) ist 0,15 + 0,10 − 0,04 = <b>0,21</b>, nicht 0,14. Fehlerfrei sind also 79 %, nicht 86 %."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Ein Zufallsexperiment von einem physikalischen Experiment unterscheiden", "Die Ergebnismenge S und ein Ereignis als Menge aufschreiben", "Eine Wahrscheinlichkeitsverteilung als Tabelle angeben und prüfen, dass die Summe 1 ist", "Laplace-Wahrscheinlichkeiten mit P(A) = g / m berechnen", "Gegenereignis und Additionssatz anwenden"],
   groups: ["Zufallsexperiment", "Ergebnismenge und Ereignis", "Verteilung", "Laplace", "Additionssatz"],
   core: { b: [0, 1, 2, 3, 4, 5], c: [0, 1, 2, 3, 4] },
   ex: [
    { t: "mc", g: "Zufallsexperiment", k: true, q: "Was ist ein Zufallsexperiment?", o: ["Ein Versuch mit mehreren möglichen Ergebnissen, bei dem man vorher nicht weiß, welches eintritt", "Ein Versuch, der bei gleichen Bedingungen immer dasselbe Ergebnis liefert", "Ein Versuch, bei dem alle Ergebnisse gleich wahrscheinlich sein müssen", "Ein Versuch, der nur einmal durchgeführt werden kann"], a: 0, s: "So steht es in eurem OneNote. Das physikalische Experiment (Widerstand messen) liefert immer dasselbe." },
    { t: "mc", g: "Ergebnismenge und Ereignis", k: true, q: "Eine Münze (W, Z) wird zweimal geworfen. Wie lautet die Ergebnismenge?", o: ["S = { WW; WZ; ZW; ZZ }", "S = { W; Z }", "S = { WW; WZ; ZZ }", "S = { 0; 1; 2 }"], a: 0, s: "Jedes Ergebnis ist ein Paar. WZ und ZW sind verschiedene Ergebnisse, weil die Reihenfolge zählt." },
    { t: "num", g: "Ergebnismenge und Ereignis", k: true, q: "Würfel, A: „Es wird eine Primzahl gewürfelt.“ Wie viele Elemente hat A?", a: 3, s: "A = { 2; 3; 5 }. Die 1 ist keine Primzahl." },
    { t: "mc", g: "Ergebnismenge und Ereignis", k: true, q: "Würfel, A = { 2; 4; 6 }. Wie lautet das Gegenereignis Ā?", o: ["Ā = { 1; 3; 5 }", "Ā = { 2; 4; 6 }", "Ā = { 1; 2; 3; 4; 5; 6 }", "Ā = { 6 }"], a: 0, s: "Ā enthält alle Ergebnisse aus S, die nicht in A sind." },
    { t: "num", g: "Ergebnismenge und Ereignis", q: "Einmal Münze werfen, S = { W; Z }. Wie viele Ereignisse enthält die Ereignismenge?", a: 4, s: "Alle Teilmengen von S: ∅, { W }, { Z }, { W; Z }. Bei n Ergebnissen sind es 2ⁿ, hier 2² = 4." },
    { t: "num", g: "Verteilung", k: true, q: "Flügelmutter: weiß 35-mal, schwarz 31-mal, Boden 12-mal. Wie groß ist die relative Häufigkeit für Boden (als Dezimalzahl)?", a: 0.154, s: "n = 35 + 31 + 12 = 78. h = H / n = 12 / 78 ≈ 0,154." },
    { t: "num", g: "Verteilung", k: true, q: "Glücksrad: P(rot) = 0,4, P(grün) = 0,35. Sonst gibt es nur blau. Wie groß ist P(blau)?", a: 0.25, s: "Die Summe aller Wahrscheinlichkeiten ist 1: 1 − 0,4 − 0,35 = 0,25." },
    { t: "num", g: "Laplace", k: true, q: "Urne mit 4 roten, 6 blauen und 10 weißen Kugeln. Wie groß ist P(rot)?", a: 0.2, s: "P = g / m = 4 / 20 = 0,2 = 20 %." },
    { t: "num", g: "Laplace", k: true, q: "Reisegruppe mit 40 Personen, darunter 6 Schmuggler. Der Zoll kontrolliert eine Person. Wie groß ist P(Schmuggler) in Prozent?", a: 15, s: "6 / 40 = 0,15 = 15 %." },
    { t: "num", g: "Laplace", q: "P(A) = 0,15. Wie groß ist P(Ā)?", a: 0.85, s: "P(Ā) = 1 − P(A) = 0,85." },
    { t: "mc", g: "Additionssatz", k: true, q: "Was bedeutet A ∩ B?", o: ["A und B treten beide ein", "A oder B tritt ein", "Weder A noch B tritt ein", "A tritt ein, B nicht"], a: 0, s: "∩ heißt „und“ (Schnittmenge), ∪ heißt „oder“ (Vereinigungsmenge)." },
    { t: "num", g: "Additionssatz", k: true, q: "Würfel. A: gerade Zahl, B: Zahl größer als 3. Wie groß ist P(A ∪ B)? (Dezimalzahl)", a: 0.667, s: "A = { 2; 4; 6 }, B = { 4; 5; 6 }, A ∩ B = { 4; 6 }. P(A ∪ B) = 3/6 + 3/6 − 2/6 = 4/6 ≈ 0,667." },
    { t: "num", g: "Additionssatz", q: "Stifte: 15 % haben eine falsche Länge, 10 % eine falsche Dicke, 4 % beide Fehler. Wie groß ist P(mindestens ein Fehler)?", a: 0.21, s: "P(L ∪ D) = 0,15 + 0,10 − 0,04 = 0,21. Fehlerfrei: 1 − 0,21 = 0,79. In den Notizen steht hier fälschlich 0,14." },
    { t: "rev", g: "Ergebnismenge und Ereignis", q: "Erklären Sie am Beispiel eines Würfels den Unterschied zwischen Ergebnis, Ergebnismenge und Ereignis.", s: "Ein Ergebnis ist ein einzelner Ausgang, z. B. „4“. Die Ergebnismenge enthält alle Ergebnisse: S = { 1; 2; 3; 4; 5; 6 }. Ein Ereignis ist eine Teilmenge von S, z. B. A: „gerade Zahl“ = { 2; 4; 6 }. Ein Ereignis tritt ein, wenn eines seiner Ergebnisse fällt." }
   ] },
 { n: 5, date: "", wd: "", title: "Baumdiagramm und Pfadregeln", short: "Mehrstufig, mit und ohne Zurücklegen",
   goal: "Du kannst mehrstufige Zufallsexperimente als Baumdiagramm zeichnen, mit Produkt- und Summenregel rechnen, Ziehen mit und ohne Zurücklegen unterscheiden und „mindestens einmal“ über das Gegenereignis lösen.",
   blocks: [
    ["10", "basic", "<b>Baumdiagramm.</b> Stufen, Äste, Wahrscheinlichkeiten an den Ästen."],
    ["15", "basic", "<b>Pfadregeln.</b> Längs des Pfades multiplizieren, mehrere Pfade addieren."],
    ["15", "basic", "<b>Mit und ohne Zurücklegen.</b> Ohne Zurücklegen ändern sich Zähler und Nenner."],
    ["10", "basic", "<b>Mindestens einmal.</b> 1 − P(nie)."],
    ["20", "ueben", "<b>Übungen</b> unten."]
   ],
   notes: [["tip", "Immer erst den Baum", "In der Arbeit gibt es Punkte für das beschriftete Baumdiagramm. Erst zeichnen, dann die passenden Pfade markieren wie im OneNote mit Farben."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Ein zwei- oder dreistufiges Baumdiagramm vollständig beschriften", "Mit der 1. Pfadregel (Produktregel) einen Pfad berechnen", "Mit der 2. Pfadregel (Summenregel) ein Ereignis aus mehreren Pfaden berechnen", "Ziehen mit und ohne Zurücklegen richtig im Baum darstellen", "„Mindestens einmal“ über das Gegenereignis berechnen"],
   groups: ["Baumdiagramm", "Pfadregeln", "Mit Zurücklegen", "Ohne Zurücklegen", "Gegenereignis"],
   core: { b: [0, 1, 2, 3, 4], c: [0, 1, 2, 3, 4] },
   ex: [
    { t: "mc", g: "Baumdiagramm", k: true, q: "Welche Summe ergeben die Wahrscheinlichkeiten an allen Ästen, die von einem Knoten ausgehen?", o: ["1", "0", "Die Anzahl der Äste", "Das hängt vom Experiment ab"], a: 0, s: "An jedem Knoten muss genau eins der Ergebnisse passieren, also Summe 1. Gute Kontrolle für deinen Baum." },
    { t: "num", g: "Pfadregeln", k: true, q: "Glücksrad: rot 0,5, grün 0,25, blau 0,25. Es wird zweimal gedreht. Wie groß ist P(rot, rot)?", a: 0.25, s: "1. Pfadregel: 0,5 · 0,5 = 0,25." },
    { t: "num", g: "Pfadregeln", k: true, q: "Gleiches Glücksrad, zweimal. A: „Es wird kein Rot gedreht.“ P(A)?", a: 0.25, s: "P(gg) + P(gb) + P(bg) + P(bb) = 4 · 0,25² = 0,25. Schneller: (1 − 0,5)² = 0,25." },
    { t: "num", g: "Gegenereignis", k: true, q: "Gleiches Glücksrad. B: „Mindestens einmal Rot.“ P(B)?", a: 0.75, s: "B ist das Gegenereignis von A: 1 − 0,25 = 0,75." },
    { t: "num", g: "Pfadregeln", q: "Gleiches Glücksrad, zweimal. Wie groß ist P(genau einmal blau)?", a: 0.375, s: "Pfade b-nicht b und nicht b-b: 0,25 · 0,75 + 0,75 · 0,25 = 0,375." },
    { t: "num", g: "Ohne Zurücklegen", k: true, q: "Urne: 3 schwarze, 3 weiße Kugeln. Zwei werden ohne Zurücklegen gezogen. Wie groß ist P(beide schwarz)?", a: 0.2, s: "3/6 · 2/5 = 6/30 = 0,2. Auf der zweiten Stufe ist eine schwarze Kugel weniger und insgesamt eine Kugel weniger." },
    { t: "num", g: "Ohne Zurücklegen", q: "Gleiche Urne. Wie groß ist P(die 2. Kugel ist schwarz)?", a: 0.5, s: "P(ss) + P(ws) = 3/6 · 2/5 + 3/6 · 3/5 = 0,2 + 0,3 = 0,5." },
    { t: "num", g: "Ohne Zurücklegen", k: true, q: "Urne: 5 weiße, 8 blaue Kugeln. Zwei ohne Zurücklegen. Wie groß ist P(nur blaue Kugeln)? (Dezimalzahl)", a: 0.359, s: "8/13 · 7/12 = 56/156 = 14/39 ≈ 0,359." },
    { t: "num", g: "Ohne Zurücklegen", q: "Gleiche Urne. Wie groß ist P(genau eine blaue Kugel)?", a: 0.513, s: "P(wb) + P(bw) = 5/13 · 8/12 + 8/13 · 5/12 = 80/156 ≈ 0,513." },
    { t: "num", g: "Mit Zurücklegen", k: true, q: "Urne: 4 rote, 3 blaue Kugeln. Zweimal mit Zurücklegen. P(rot, rot)? (Dezimalzahl)", a: 0.327, s: "4/7 · 4/7 = 16/49 ≈ 0,327. Mit Zurücklegen bleibt der Bruch auf jeder Stufe gleich." },
    { t: "mc", g: "Mit Zurücklegen", q: "Was ändert sich beim Ziehen <b>ohne</b> Zurücklegen auf der zweiten Stufe?", o: ["Der Nenner wird um 1 kleiner und der Zähler hängt vom ersten Zug ab", "Nichts, die Wahrscheinlichkeiten bleiben gleich", "Alle Wahrscheinlichkeiten werden halbiert", "Nur der Zähler wird um 1 kleiner"], a: 0, s: "Eine Kugel fehlt. Wurde vorher rot gezogen, gibt es auch eine rote weniger." },
    { t: "num", g: "Gegenereignis", k: true, q: "Ein Würfel wird dreimal geworfen. Wie groß ist P(mindestens eine Sechs)? (Dezimalzahl)", a: 0.421, s: "1 − P(keine Sechs) = 1 − (5/6)³ = 1 − 125/216 ≈ 0,421." },
    { t: "num", g: "Gegenereignis", q: "Reisegruppe: 40 Personen, 6 Schmuggler. Der Zoll kontrolliert 3 Personen. Wie groß ist P(mindestens ein Schmuggler)? (Dezimalzahl)", a: 0.394, s: "P(kein Schmuggler) = 34/40 · 33/39 · 32/38 ≈ 0,606. Mindestens einer: 1 − 0,606 = 0,394." },
    { t: "rev", g: "Baumdiagramm", k: true, q: "Ein Glücksrad zeigt gelb mit 1/4 und blau mit 3/4. Es wird dreimal gedreht. Geben Sie die Ergebnismenge an und berechnen Sie P(„Blau erscheint mindestens zweimal“).", s: "S = { ggg; ggb; gbg; gbb; bgg; bgb; bbg; bbb }.<br>Mindestens zweimal blau: genau zweimal oder dreimal.<br>Genau zweimal: 3 Pfade (gbb, bgb, bbg) mit je 1/4 · 3/4 · 3/4 = 9/64, also 27/64.<br>Dreimal: (3/4)³ = 27/64.<br>P = 54/64 = 27/32 ≈ 0,844 = 84,4 %." }
   ] },
 { n: 6, date: "", wd: "", title: "Vierfeldertafel und bedingte Wahrscheinlichkeit", short: "Vierfeldertafel, P_B(A), Unabhängigkeit",
   goal: "Du kannst aus einem Text eine Vierfeldertafel aufstellen und ergänzen, bedingte Wahrscheinlichkeiten mit P_B(A) = P(A ∩ B) / P(B) berechnen, den passenden Baum zeichnen und auf stochastische Unabhängigkeit prüfen.",
   blocks: [
    ["15", "basic", "<b>Vierfeldertafel.</b> Vier innere Felder, Randsummen, unten rechts 1 bzw. 100 %."],
    ["15", "basic", "<b>Bedingte Wahrscheinlichkeit.</b> „Wenn …, dann …“ heißt: Bedingung in den Index."],
    ["10", "basic", "<b>Tafel und Baum.</b> Innere Felder = Pfadwahrscheinlichkeiten."],
    ["10", "basic", "<b>Unabhängigkeit.</b> P(A ∩ B) = P(A) · P(B)?"],
    ["20", "ueben", "<b>Übungen</b> unten."]
   ],
   notes: [["tip", "Signalwörter", "„Wenn ein Fan weiblich ist, …“, „Unter den Mädchen …“, „Von den Lernenden, die …“: Das ist immer die Bedingung und kommt in den Index, also P_W(F)."]],
   vids: [], links: [["Formeln", "#formeln"]],
   checks: ["Aus einem Text eine Vierfeldertafel mit Randsummen aufstellen und ergänzen", "Bedingte Wahrscheinlichkeiten P_B(A) und P_A(B) berechnen", "Zu einer Vierfeldertafel ein Baumdiagramm beschriften", "Mit dem Additionssatz aus der Tafel P(A ∪ B) berechnen", "Prüfen, ob zwei Ereignisse stochastisch unabhängig sind"],
   groups: ["Vierfeldertafel", "Bedingte Wahrscheinlichkeit", "Tafel und Baum", "Unabhängigkeit"],
   core: { b: [0, 1, 2, 3, 4], c: [0, 1, 2, 3, 4] },
   ex: [
    { t: "num", g: "Vierfeldertafel", k: true, q: "Vierfeldertafel: P(F ∩ U) = 0,3, P(F ∩ Ū) = 0,2, P(F̄ ∩ U) = 0,4. Wie groß ist P(F̄ ∩ Ū)?", a: 0.1, s: "Alle vier inneren Felder ergeben 1: 1 − 0,3 − 0,2 − 0,4 = 0,1." },
    { t: "num", g: "Vierfeldertafel", k: true, q: "Gleiche Tafel. Wie groß ist P(U)?", a: 0.7, s: "Spaltensumme: P(F ∩ U) + P(F̄ ∩ U) = 0,3 + 0,4 = 0,7." },
    { t: "num", g: "Bedingte Wahrscheinlichkeit", k: true, q: "Gleiche Tafel. Wie groß ist P_F(U)?", a: 0.6, s: "P_F(U) = P(F ∩ U) / P(F) = 0,3 / 0,5 = 0,6 = 3/5." },
    { t: "num", g: "Bedingte Wahrscheinlichkeit", q: "Gleiche Tafel. Wie groß ist P_U(F)? (Dezimalzahl)", a: 0.429, s: "P_U(F) = 0,3 / 0,7 = 3/7 ≈ 0,429. Achtung: P_U(F) ≠ P_F(U)." },
    { t: "mc", g: "Bedingte Wahrscheinlichkeit", k: true, q: "F: Formfehler, L: Lufteinschluss. „Wenn ein Glas einen Formfehler hat, hat es auch einen Lufteinschluss.“ Welche Wahrscheinlichkeit ist gemeint?", o: ["P_F(L)", "P_L(F)", "P(F ∩ L)", "P(F ∪ L)"], a: 0, s: "Die Bedingung (Formfehler) steht nach „wenn“ und kommt in den Index: P_F(L) = P(F ∩ L) / P(F)." },
    { t: "num", g: "Bedingte Wahrscheinlichkeit", q: "Biergläser: 2 % Formfehler, 3 % Lufteinschluss, 1 % beides. Wie groß ist P_F(L)?", a: 0.5, s: "P_F(L) = 0,01 / 0,02 = 0,5 = 50 %." },
    { t: "num", g: "Vierfeldertafel", k: true, q: "30 Lernende: 10 Mädchen, 20 Jungen. 15 haben einen Führerschein, davon 4 Mädchen. Wie viele Jungen haben einen Führerschein?", a: 11, s: "15 − 4 = 11. Tafel: M und F 4, M̄ und F 11, M und F̄ 6, M̄ und F̄ 9." },
    { t: "num", g: "Bedingte Wahrscheinlichkeit", k: true, q: "Gleiche Klasse. „Wenn eine Person ein Mädchen ist, hat sie einen Führerschein.“ Wie groß ist P_M(F)?", a: 0.4, s: "P_M(F) = 4 / 10 = 0,4 = 2/5." },
    { t: "num", g: "Tafel und Baum", q: "Gleiche Klasse, Baum mit erster Stufe M / M̄. Welche Wahrscheinlichkeit steht am Ast M̄ → F? (Dezimalzahl)", a: 0.55, s: "Das ist P_M̄(F) = 11 / 20 = 0,55. Pfad: 20/30 · 11/20 = 11/30 = P(M̄ ∩ F)." },
    { t: "mc", g: "Unabhängigkeit", k: true, q: "P(A) = 0,4, P(B) = 0,5, P(A ∩ B) = 0,2. Sind A und B stochastisch unabhängig?", o: ["Ja, denn P(A) · P(B) = 0,2 = P(A ∩ B)", "Nein, denn 0,4 ≠ 0,5", "Nein, denn P(A ∩ B) ist nicht 0", "Das kann man ohne Baum nicht sagen"], a: 0, s: "Unabhängig heißt: P(A ∩ B) = P(A) · P(B). 0,4 · 0,5 = 0,2. Passt." },
    { t: "mc", g: "Unabhängigkeit", q: "Orchester: 32 Lernende, 20 Jungen (J), 14 im Orchester (O), 5 Jungen im Orchester. Sind J und O unabhängig?", o: ["Nein, P(J ∩ O) ≈ 0,156, aber P(J) · P(O) ≈ 0,273", "Ja, weil 5 kleiner als 14 ist", "Ja, P(J ∩ O) = P(J) · P(O)", "Man braucht dafür die bedingte Wahrscheinlichkeit P_O(J) = 1"], a: 0, s: "P(J ∩ O) = 5/32 ≈ 0,156. P(J) · P(O) = 20/32 · 14/32 ≈ 0,273. Ungleich, also abhängig." },
    { t: "num", g: "Vierfeldertafel", q: "Umfrage: 40 % weiblich (W), 50 % fußballinteressiert (F), 10 % beides. Wie groß ist P(W̄ ∪ F) in Prozent?", a: 70, s: "P(W̄) = 60 %, P(W̄ ∩ F) = 50 % − 10 % = 40 %. P(W̄ ∪ F) = 60 % + 50 % − 40 % = 70 %." },
    { t: "rev", g: "Bedingte Wahrscheinlichkeit", k: true, q: "Umfrage beim Fußball: 40 % der Befragten sind weiblich, 50 % interessieren sich für Fußball, 10 % sind weiblich und fußballinteressiert. Stellen Sie die Vierfeldertafel auf und berechnen Sie, mit welcher Wahrscheinlichkeit sich eine Frau für Fußball interessiert und mit welcher ein Mann.", s: "Tafel (W, W̄ in den Spalten, F, F̄ in den Zeilen): F: 10 % | 40 % | 50 %. F̄: 30 % | 20 % | 50 %. Summe: 40 % | 60 % | 100 %.<br>Frau: P_W(F) = 0,10 / 0,40 = 0,25 = 25 %.<br>Mann: P_W̄(F) = 0,40 / 0,60 ≈ 0,667 = 66,7 %." }
   ] }
]);

export const MAT2_LESSONS: Record<number, Lesson[]> = deep<Record<number, Lesson[]>>({
 1: [
  { t: "Die Parameterform einer Ebene", g: "Parameterform", k: true, h:
   "<p>Eine Ebene braucht einen Punkt und <b>zwei</b> Richtungen, die keine Vielfachen voneinander sind.</p>" +
   LF("E: {x} = {p} + r · {u} + s · {v} &nbsp;&nbsp; r, s ∈ ℝ") +
   TAB(["Teil", "Name", "Bedeutung"], [["{p} = {OP}", "Stützvektor", "zeigt auf einen Punkt der Ebene"], ["{u}, {v}", "Richtungsvektoren", "liegen in der Ebene, keine Vielfachen"], ["r, s", "Parameter", "beliebige Zahlen, jedes Paar gibt einen Punkt"]]) +
   LX("<p>E: {x} = " + V(3, 0, 2) + " + r · " + V(0, 1, 0) + " + s · " + V(2, 3, 5) + ". r = 0, s = 0 gibt P(3|0|2). r = 1, s = 0 gibt Q(3|1|2). r = 0, s = 1 gibt R(5|3|7).</p>") },
  { t: "Ebene durch drei Punkte", g: "Drei Punkte", k: true, h:
   "<p>Drei Punkte spannen eine Ebene auf, wenn sie <b>nicht auf einer gemeinsamen Geraden</b> liegen. Prüfung: {AB} und {AC} sind keine Vielfachen.</p>" +
   LF("E: {x} = {OA} + r · {AB} + s · {AC}") +
   LX("<p>A(5|0|5), B(6|3|2), C(2|9|0) (aus dem OneNote): {AB} = " + V(1, 3, -3) + ", {AC} = " + V(-3, 9, -5) + ". Keine Vielfachen.</p><p>E: {x} = " + V(5, 0, 5) + " + r · " + V(1, 3, -3) + " + s · " + V(-3, 9, -5) + "</p>") },
  { t: "Ebene aus zwei Geraden", g: "Zwei Geraden", k: true, h:
   "<p><b>Schneidende Geraden</b> g: {x} = {p} + r · {u} und h: {x} = {q} + s · {v}: Stützvektor von g, beide Richtungsvektoren.</p>" + LF("E: {x} = {p} + r · {u} + s · {v}") +
   "<p><b>Echt parallele Geraden</b> ({v} = t · {u}): Die Richtungsvektoren sind Vielfache, man braucht eine zweite Richtung. Die nimmt man von P (auf g) nach Q (auf h).</p>" + LF("E: {x} = {p} + r · {u} + s · {PQ}") +
   LX("<p>g: {x} = " + V(1, 1, 0) + " + r · " + V(2, -1, 3) + ", h: {x} = " + V(-2, 0, 1) + " + s · " + V(2, -1, 3) + ". Gleiche Richtung, verschiedene Stützpunkte.</p><p>{PQ} = " + V(-2, 0, 1) + " − " + V(1, 1, 0) + " = " + V(-3, -1, 1) + ". E: {x} = " + V(1, 1, 0) + " + r · " + V(2, -1, 3) + " + s · " + V(-3, -1, 1) + "</p>") +
   LK("Windschiefe Geraden spannen keine Ebene auf, identische Geraden auch nicht.") },
  { t: "Ebene aus Gerade und Punkt", g: "Gerade und Punkt", k: true, h:
   "<p>Erst mit der <b>Punktprobe</b> zeigen, dass A nicht auf g liegt. Dann ist {PA} die zweite Richtung.</p>" + LF("E: {x} = {p} + r · {u} + s · {PA}") +
   LX("<p>g: {x} = " + V(3, 0, 2) + " + r · " + V(2, 1, 7) + ", A(1|1|0).</p><p>Punktprobe: I 1 = 3 + 2r → r = −1. II 1 = 0 + r → r = 1. Widerspruch, A ∉ g.</p><p>{PA} = " + V(1, 1, 0) + " − " + V(3, 0, 2) + " = " + V(-2, 1, -2) + ". E: {x} = " + V(3, 0, 2) + " + r · " + V(2, 1, 7) + " + s · " + V(-2, 1, -2) + "</p>") },
  { t: "Punktprobe bei Ebenen", g: "Punktprobe", k: true, h:
   "<p>Punkt = Ebene setzen. Das gibt drei Gleichungen mit zwei Unbekannten r und s. Zwei Gleichungen lösen, mit der dritten prüfen.</p>" +
   LX("<p>E: {x} = " + V(5, 2, 7) + " + r · " + V(1, 3, 5) + " + s · " + V(2, -1, 1) + ", D(−1|5|4).</p><p>I −1 = 5 + r + 2s → r + 2s = −6<br>II 5 = 2 + 3r − s → 3r − s = 3<br>2 · II + I: 7r = 0 → r = 0, dann s = −3.<br>Probe III: 4 = 7 + 5 · 0 + (−3) = 4. Wahr, also <b>D ∈ E</b>.</p>") +
   LK("In euren Notizen steht hier in II „−1 = …“ statt „5 = …“. Darum kam dort fälschlich D ∉ E heraus.") }
 ],
 2: [
  { t: "Spurpunkte und Spurgeraden", g: "Begriffe", k: true, h:
   "<p><b>Spurpunkt:</b> Durchstoßpunkt der Ebene mit einer Koordinatenachse. <b>Spurgerade:</b> Schnittgerade der Ebene mit einer Koordinatenebene, sie verbindet zwei Spurpunkte.</p>" + svgSpur() +
   TAB(["Spurpunkt", "liegt auf", "Bedingung"], [["S₁", "x₁-Achse", "x₂ = 0 und x₃ = 0"], ["S₂", "x₂-Achse", "x₁ = 0 und x₃ = 0"], ["S₃", "x₃-Achse", "x₁ = 0 und x₂ = 0"]]) },
  { t: "Spurpunkte berechnen", g: "Spurpunkte berechnen", k: true, h:
   "<p>Zwei Zeilen der Ebenengleichung = 0 setzen, das LGS nach r und s lösen, beide einsetzen.</p>" +
   LX("<p>E: {x} = " + V(0, 2, 2) + " + r · " + V(2, -2, 1) + " + s · " + V(2, -1, -1) + "</p><p><b>S₁</b> (x₂ = 0, x₃ = 0): I 2 − 2r − s = 0, II 2 + r − s = 0. I − II: −3r = 0 → r = 0, s = 2. {OS₁} = " + V(0, 2, 2) + " + 2 · " + V(2, -1, -1) + " = " + V(4, 0, 0) + ".</p><p><b>S₂</b> (x₁ = 0, x₃ = 0): 2r + 2s = 0, 2 + r − s = 0 → r = −1, s = 1. S₂(0|3|0).</p><p><b>S₃</b> (x₁ = 0, x₂ = 0): 2r + 2s = 0, 2 − 2r − s = 0 → s = −2, r = 2. S₃(0|0|6).</p>") },
  { t: "Spurgerade aufstellen", g: "Spurgeraden", k: true, h:
   "<p>Wie jede Gerade durch zwei Punkte:</p>" + LF("s₁₂: {x} = {OS₁} + t · {S₁S₂}") +
   LX("<p>S₁(4|0|0), S₂(0|3|0): {S₁S₂} = " + V(-4, 3, 0) + ". s₁₂: {x} = " + V(4, 0, 0) + " + t · " + V(-4, 3, 0) + "</p>") },
  { t: "Wenn ein Spurpunkt fehlt", g: "Sonderfälle", k: true, h:
   "<p>Gibt das LGS einen Widerspruch, schneidet die Ebene diese Achse nicht. Dann ist ein Richtungsvektor parallel zu dieser Achse (oder die Ebene liegt parallel zu einer Koordinatenebene).</p>" +
   LX("<p>E: {x} = " + V(2, 0, 0) + " + r · " + V(-1, 2, 0) + " + s · " + V(0, 0, 1) + "</p><p>S₁(2|0|0), S₂(0|4|0). Für S₃: x₁ = 0 → 2 − r = 0 → r = 2. x₂ = 0 → 2r = 0 → r = 0. Widerspruch, kein S₃.</p><p>Die Ebene steht senkrecht auf der x₁x₂-Ebene und verläuft parallel zur x₃-Achse.</p>") }
 ],
 3: [
  { t: "Ebene zeichnen", g: "Zeichnen", k: true, h:
   "<ol><li>Spurpunkte berechnen.</li><li>Koordinatensystem: x₂ nach rechts, x₃ nach oben, x₁ schräg nach vorne links (halbe Kästchendiagonale pro Einheit).</li><li>Spurpunkte eintragen und verbinden: Das <b>Spurdreieck</b> zeigt die Ebene.</li><li>Fläche markieren und mit E beschriften.</li></ol>" + svgSpur() +
   LK("Fehlt ein Spurpunkt, zeichnest du die Spurgerade der anderen beiden und von dort parallele Kanten in Richtung der fehlenden Achse.") },
  { t: "Besondere Lage erkennen", g: "Parallel zu Koordinatenebene", k: true, h:
   TAB(["Du siehst", "Das heißt"], [["Richtungsvektoren (1|0|0) und (0|1|0)", "E ist parallel zur x₁x₂-Ebene, Abstand = x₃ des Stützpunkts"], ["Richtungsvektoren (1|0|0) und (0|0|1)", "E ist parallel zur x₁x₃-Ebene, Abstand = x₂"], ["Richtungsvektoren (0|1|0) und (0|0|1)", "E ist parallel zur x₂x₃-Ebene, Abstand = x₁"], ["ein Richtungsvektor ist Vielfaches von (0|0|1)", "E ist parallel zur x₃-Achse (kein S₃ oder Achse in E)"], ["kein Stützvektor (also {0})", "Der Ursprung liegt in E"]]) +
   LX("<p>E: {x} = " + V(0, 0, 1) + " + r · " + V(0, 1, 0) + " + s · " + V(1, 0, 0) + ": Der Punkt P(0|0|1) liegt auf der x₃-Achse, die Richtungen sind die x₂- und x₁-Achse. E liegt parallel zur x₁x₂-Ebene und hat von ihr den Abstand 1.</p>") },
  { t: "Achsen und Geraden in der Ebene", g: "Achse in der Ebene", k: true, h:
   "<p>Geht E durch den Ursprung und hat einen Richtungsvektor, der ein Vielfaches einer Achse ist, dann <b>liegt die ganze Achse in E</b>.</p>" +
   LX("<p>E: {x} = r · " + V(1, -2, 3) + " + s · " + V(0, 0, -2) + ". s · " + V(0, 0, -2) + " ist die x₃-Richtung, der Ursprung liegt in E. Also enthält E die x₃-Achse.</p>") +
   "<p>Eine Gerade liegt in E, wenn ihr Stützpunkt in E liegt und ihr Richtungsvektor sich aus {u} und {v} bilden lässt. Ist er genau {u} oder {v}, sieht man es sofort.</p>" },
  { t: "Lage beschreiben", g: "Lage beschreiben", k: true, h:
   "<p>In der Arbeit wird oft „Begründen Sie“ oder „Beschreiben Sie die Lage“ gefragt. Immer zwei Dinge nennen: <b>was du siehst</b> und <b>was daraus folgt</b>.</p>" +
   LX("<p>„Der Richtungsvektor s · (0|0|−2) zeigt in Richtung der x₃-Achse, und die Ebene hat keinen Stützvektor, geht also durch den Ursprung. Daher enthält E die x₃-Achse. Die Aussage ist wahr.“</p>") }
 ],
 4: [
  { t: "Zufallsexperiment", g: "Zufallsexperiment", k: true, h:
   "<p>Ein <b>Zufallsexperiment</b> hat mehrere mögliche Ergebnisse, und man weiß vorher nicht, welches eintritt: Münze werfen, Würfeln, Glücksrad drehen.</p><p>Ein <b>physikalisches Experiment</b> liefert bei gleichen Bedingungen immer dasselbe, z. B. der Widerstand eines Bauteils bei gleicher Spannung.</p>" },
  { t: "Ergebnismenge, Ereignis, Ereignismenge", g: "Ergebnismenge und Ereignis", k: true, h:
   TAB(["Begriff", "Bedeutung", "Würfel"], [["Ergebnis", "ein einzelner Ausgang", "4"], ["Ergebnismenge S", "alle Ergebnisse", "S = { 1; 2; 3; 4; 5; 6 }"], ["Ereignis A", "Teilmenge von S", "A: gerade Zahl = { 2; 4; 6 }"], ["Gegenereignis Ā", "alles aus S, was nicht in A ist", "Ā = { 1; 3; 5 }"], ["Ereignismenge", "alle möglichen Ereignisse (alle Teilmengen)", "2⁶ = 64 Ereignisse"]]) +
   LK("Bei mehrstufigen Experimenten sind die Ergebnisse Paare oder Tripel: Münze zweimal gibt S = { WW; WZ; ZW; ZZ }.") },
  { t: "Häufigkeit und Wahrscheinlichkeitsverteilung", g: "Verteilung", k: true, h:
   LF("h = H / n &nbsp;&nbsp; H: absolute Häufigkeit, n: Anzahl aller Versuche") +
   "<p>Eine <b>Wahrscheinlichkeitsverteilung</b> ordnet jedem Ergebnis seine Wahrscheinlichkeit zu, als Tabelle oder Säulendiagramm. Die Summe ist immer 1.</p>" +
   LX("<p>Flügelmutter (LB S. 266/1), n = 78:</p>" + TAB(["Ergebnis", "weiß", "schwarz", "Boden"], [["H", 35, 31, 12], ["P ≈ h", "0,45", "0,40", "0,15"]])) },
  { t: "Laplace-Experiment und Gegenereignis", g: "Laplace", k: true, h:
   "<p>Sind alle Ergebnisse gleich wahrscheinlich, ist es ein <b>Laplace-Experiment</b>.</p>" +
   LF("P(A) = g / m = Anzahl günstige / Anzahl mögliche Ergebnisse") + LF("P(Ā) = 1 − P(A)") +
   LX("<p>Urne mit 2 roten, 3 weißen, 5 grünen Kugeln: P(weiß) = 3 / 10 = 30 %.</p><p>40 Personen, 6 Schmuggler: P(Schmuggler) = 6 / 40 = 15 %.</p>") },
  { t: "Verknüpfte Ereignisse und Additionssatz", g: "Additionssatz", k: true, h:
   TAB(["Zeichen", "Sprechweise", "Menge"], [["A ∪ B", "A oder B", "Vereinigungsmenge"], ["A ∩ B", "A und B", "Schnittmenge"], ["Ā", "nicht A", "Gegenereignis"]]) +
   LF("P(A ∪ B) = P(A) + P(B) − P(A ∩ B)") +
   "<p>Die Schnittmenge wird abgezogen, weil sie in P(A) und P(B) doppelt gezählt ist (Venn-Diagramm).</p>" +
   LX("<p>Würfel, A: gerade = { 2; 4; 6 }, B: Sechs = { 6 }. P(A ∪ B) = 3/6 + 1/6 − 1/6 = 1/2.</p>") }
 ],
 5: [
  { t: "Baumdiagramm", g: "Baumdiagramm", k: true, h:
   "<p>Mehrstufige Zufallsexperimente bestehen aus mehreren Zufallsexperimenten hintereinander. Jede Stufe ist eine Verzweigung, an jedem Ast steht seine Wahrscheinlichkeit.</p>" + svgTree() +
   LK("Die Äste an einem Knoten ergeben zusammen 1.") },
  { t: "Die Pfadregeln", g: "Pfadregeln", k: true, h:
   LF("1. Pfadregel (Produktregel): Wahrscheinlichkeiten längs eines Pfades multiplizieren") +
   LF("2. Pfadregel (Summenregel): Wahrscheinlichkeiten der passenden Pfade addieren") +
   LX("<p>Glücksrad rot 0,5, grün 0,25, blau 0,25, zweimal.<br>A: kein Rot. P(A) = P(gg) + P(gb) + P(bg) + P(bb) = 4 · 0,25 · 0,25 = 0,25.</p>") },
  { t: "Ziehen mit Zurücklegen", g: "Mit Zurücklegen", k: true, h:
   "<p>Die Kugel kommt zurück. Auf jeder Stufe gelten dieselben Wahrscheinlichkeiten.</p>" +
   LX("<p>Urne mit 4 roten und 8 weißen Kugeln, dreimal mit Zurücklegen.<br>A: drei rote. P(A) = (4/12)³ = 1/27 ≈ 3,7 %.<br>B: höchstens eine rote. P(B) = P(www) + P(rww) + P(wrw) + P(wwr) = 8/27 + 3 · 4/27 = 20/27 ≈ 74,1 %.</p>") },
  { t: "Ziehen ohne Zurücklegen", g: "Ohne Zurücklegen", k: true, h:
   "<p>Die Kugel bleibt draußen. Auf jeder Stufe wird der Nenner um 1 kleiner, und der Zähler hängt davon ab, was vorher gezogen wurde.</p>" +
   LX("<p>Urne mit 4 roten und 8 weißen Kugeln, dreimal ohne Zurücklegen.<br>A: genau zwei rote. P(A) = P(rrw) + P(rwr) + P(wrr) = 3 · (4 · 3 · 8) / (12 · 11 · 10) = 12/55 ≈ 21,8 %.<br>B: höchstens zwei rote. P(B) = 1 − P(rrr) = 1 − 1/55 = 54/55 ≈ 98,2 %.</p>") },
  { t: "Mindestens einmal: Gegenereignis", g: "Gegenereignis", k: true, h:
   LF("P(mindestens einmal) = 1 − P(keinmal)") +
   LX("<p>Zoll, 40 Personen, 6 Schmuggler, 3 werden kontrolliert.<br>P(kein Schmuggler) = 34/40 · 33/39 · 32/38 ≈ 0,606.<br>P(mindestens einer) = 1 − 0,606 = 0,394 = 39,4 %.</p>") }
 ],
 6: [
  { t: "Die Vierfeldertafel", g: "Vierfeldertafel", k: true, h:
   "<p>Zwei Merkmale mit je zwei Ausprägungen (A, Ā und B, B̄). Die vier inneren Felder sind die „und“-Wahrscheinlichkeiten, am Rand stehen die Summen.</p>" +
   TAB(["", "W (weiblich)", "W̄ (männlich)", "Summe"], [["F (Fußball)", "10 %", "40 %", "50 %"], ["F̄", "30 %", "20 %", "50 %"], ["Summe", "40 %", "60 %", "100 %"]]) +
   LK("Aus drei Angaben im Text (hier 40 %, 50 %, 10 %) lässt sich die ganze Tafel ergänzen: erst Zeilen- und Spaltensummen, dann den Rest.") },
  { t: "Bedingte Wahrscheinlichkeit", g: "Bedingte Wahrscheinlichkeit", k: true, h:
   LF("P_B(A) = P(A ∩ B) / P(B)") +
   "<p>Gelesen: Wahrscheinlichkeit von A <b>unter der Bedingung</b> B. Man rechnet nur noch in der Spalte oder Zeile von B: günstig / möglich.</p>" +
   LX("<p>Wenn ein Fan weiblich ist, interessiert er sich für Fußball: P_W(F) = 0,10 / 0,40 = 25 %.<br>Wenn ein Fan ein Mann ist: P_W̄(F) = 0,40 / 0,60 ≈ 66,7 %.</p>") +
   LK("P_W(F) und P_F(W) sind verschieden. P_F(W) = 0,10 / 0,50 = 20 %.") },
  { t: "Vierfeldertafel und Baumdiagramm", g: "Tafel und Baum", k: true, h:
   "<p>Im Baum steht auf der ersten Stufe P(A), auf der zweiten Stufe die bedingten Wahrscheinlichkeiten P_A(B). Am Pfadende stehen die inneren Felder der Tafel.</p>" +
   LX("<p>30 Lernende, 10 Mädchen (4 mit Führerschein), 20 Jungen (11 mit Führerschein).</p>" + TAB(["Ast", "Wahrscheinlichkeit", "Pfadende"], [["M → F", "P_M(F) = 4/10", "10/30 · 4/10 = 4/30"], ["M → F̄", "P_M(F̄) = 6/10", "6/30"], ["M̄ → F", "P_M̄(F) = 11/20", "11/30"], ["M̄ → F̄", "P_M̄(F̄) = 9/20", "9/30"]])) },
  { t: "Stochastische Unabhängigkeit", g: "Unabhängigkeit", k: true, h:
   LF("A und B unabhängig ⇔ P(A ∩ B) = P(A) · P(B)") +
   "<p>Gleichbedeutend: P_B(A) = P(A). Das Eintreten von B ändert nichts an A.</p>" +
   LX("<p>Orchester: P(J ∩ O) = 5/32 ≈ 0,156. P(J) · P(O) = 20/32 · 14/32 ≈ 0,273. Ungleich, also sind J und O <b>abhängig</b>.</p>") }
 ]
});

export const MAT2_REVIEW: Record<number, Review> = deep<Record<number, Review>>({
 1: { points: ["E: {x} = {p} + r · {u} + s · {v}, {u} und {v} keine Vielfachen.", "Drei Punkte: {OA} + r · {AB} + s · {AC}. Parallele Geraden: zweite Richtung {PQ}.", "Punktprobe: zwei Gleichungen lösen, Probe mit der dritten."], q: [
  { t: "num", q: "A(0|1|2), B(2|1|0). Erste Koordinate von {AB}?", a: 2, s: "2 − 0 = 2" },
  { t: "mc", q: "Welche zwei Geraden spannen keine Ebene auf?", o: ["Windschiefe", "Schneidende", "Echt parallele", "Gerade mit Punkt außerhalb"], a: 0, s: "Windschiefe Geraden liegen in keiner gemeinsamen Ebene." },
  { t: "mc", q: "Punktprobe: I und II ergeben r = 1, s = 2, III ergibt 4 = 5. Ergebnis?", o: ["Der Punkt liegt nicht in E", "Der Punkt liegt in E", "Die Ebene gibt es nicht", "Man muss s neu wählen"], a: 0, s: "Widerspruch in der Probe." }
 ] },
 2: { points: ["S₁: x₂ = x₃ = 0, S₂: x₁ = x₃ = 0, S₃: x₁ = x₂ = 0.", "r und s ausrechnen, in E einsetzen.", "Widerspruch → kein Spurpunkt, E parallel zu dieser Achse."], q: [
  { t: "mc", q: "Für S₃ setzt du …", o: ["x₁ = 0 und x₂ = 0", "x₃ = 0", "x₁ = 0 und x₃ = 0", "x₂ = 0 und x₃ = 0"], a: 0, s: "Auf der x₃-Achse sind x₁ und x₂ null." },
  { t: "num", q: "E: {x} = (1|0|0) + r · (0|1|0) + s · (−1|0|1). x₃ von S₃?", a: 1, s: "x₁ = 0: 1 − s = 0 → s = 1. x₂ = 0: r = 0. x₃ = s = 1." },
  { t: "num", q: "S₂(0|2|0), S₃(0|0|6). Dritte Koordinate des Richtungsvektors von s₂₃?", a: 6, s: "{S₂S₃} = (0|−2|6)" }
 ] },
 3: { points: ["Spurpunkte eintragen, zum Spurdreieck verbinden.", "Richtungen (1|0|0) und (0|1|0): parallel zur x₁x₂-Ebene.", "Ohne Stützvektor geht E durch den Ursprung."], q: [
  { t: "mc", q: "E: {x} = (0|5|0) + r · (1|0|0) + s · (0|0|1). Lage?", o: ["Parallel zur x₁x₃-Ebene im Abstand 5", "Parallel zur x₁x₂-Ebene im Abstand 5", "Enthält die x₂-Achse", "Ist die x₁x₃-Ebene"], a: 0, s: "x₂ ist immer 5." },
  { t: "mc", q: "E: {x} = r · (2|1|−1) + s · (0|3|0). Welche Achse liegt in E?", o: ["x₂-Achse", "x₁-Achse", "x₃-Achse", "Keine"], a: 0, s: "Ursprung in E und Richtung (0|3|0)." },
  { t: "num", q: "Wie viele Spurpunkte hat eine Ebene parallel zur x₁x₃-Ebene (nicht die x₁x₃-Ebene selbst)?", a: 1, s: "Nur S₂." }
 ] },
 4: { points: ["S = alle Ergebnisse, Ereignis = Teilmenge, Ā = Rest.", "Laplace: P(A) = g / m. Gegenereignis: 1 − P(A).", "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."], q: [
  { t: "num", q: "Würfel: P(Zahl kleiner als 3)? (Dezimalzahl)", a: 0.333, s: "2 / 6 ≈ 0,333" },
  { t: "num", q: "P(A) = 0,3, P(B) = 0,5, P(A ∩ B) = 0,1. P(A ∪ B)?", a: 0.7, s: "0,3 + 0,5 − 0,1 = 0,7" },
  { t: "mc", q: "A ∪ B heißt …", o: ["A oder B", "A und B", "Weder A noch B", "Nicht A"], a: 0, s: "∪ = oder" }
 ] },
 5: { points: ["Längs des Pfades multiplizieren, Pfade addieren.", "Ohne Zurücklegen: Nenner −1, Zähler passend.", "Mindestens einmal = 1 − keinmal."], q: [
  { t: "num", q: "Münze dreimal. P(dreimal Wappen)?", a: 0.125, s: "0,5³ = 0,125" },
  { t: "num", q: "Urne 2 rote, 3 blaue, zwei ohne Zurücklegen. P(rr)?", a: 0.1, s: "2/5 · 1/4 = 0,1" },
  { t: "num", q: "P(Treffer) = 0,2, viermal. P(mindestens ein Treffer)? (Dezimalzahl)", a: 0.59, s: "1 − 0,8⁴ ≈ 0,590" }
 ] },
 6: { points: ["Innere Felder = „und“, Rand = Summen, unten rechts 1.", "P_B(A) = P(A ∩ B) / P(B), Bedingung in den Index.", "Unabhängig ⇔ P(A ∩ B) = P(A) · P(B)."], q: [
  { t: "num", q: "P(A ∩ B) = 0,12, P(B) = 0,4. P_B(A)?", a: 0.3, s: "0,12 / 0,4 = 0,3" },
  { t: "mc", q: "P(A) = 0,5, P(B) = 0,4, P(A ∩ B) = 0,3. Unabhängig?", o: ["Nein, 0,5 · 0,4 = 0,2 ≠ 0,3", "Ja", "Ja, weil 0,3 < 0,5", "Nicht entscheidbar"], a: 0, s: "Produkt ≠ Schnitt." },
  { t: "num", q: "P(A) = 0,6, P(A ∩ B) = 0,2, P(Ā ∩ B) = 0,1. P(B)?", a: 0.3, s: "0,2 + 0,1 = 0,3" }
 ] }
});

export const MAT2_TIPS: Record<string, string> = deep<Record<string, string>>({
 "1.0": "Der Vektor ohne Parameter davor.", "1.1": "Was passiert, wenn {AB} und {AC} Vielfache sind?", "1.2": "{OB} − {OA}, dritte Zeile: 4 − 0.", "1.3": "{OC} − {OA}, zweite Zeile: 5 − 2.", "1.4": "Zweite Zeile: 2 + 1 · (−1) + 2 · 3.",
 "1.5": "Ist {AB} ein Vielfaches von {AC}?", "1.6": "Von welchem Punkt zu welchem Punkt?", "1.7": "Welche Geraden liegen in keiner gemeinsamen Ebene?", "1.8": "{OA} − {OP} mit P(2|0|1).", "1.9": "Die dritte Zeile hat nur s.",
 "1.10": "r = 2 und s = 3 in die zweite Zeile einsetzen.", "1.11": "Zweite Zeile: 0 + r + s.", "1.12": "Erst Punktprobe von P mit g, dann Vektor vom Stützpunkt zu P.",
 "2.0": "Durch was stößt die Ebene?", "2.1": "Auf der x₂-Achse sind die anderen beiden Koordinaten 0.", "2.2": "x₂ = 0 und x₃ = 0 setzen, erst s aus III.", "2.3": "x₁ = 0 gibt r, x₃ = 0 gibt s.", "2.4": "x₁ = 0 und x₂ = 0.",
 "2.5": "x₁ = 0 gibt r = −2, x₂ = 0 gibt s = −1.", "2.6": "{OS₂} − {OS₁}.", "2.7": "Sie verbindet zwei Spurpunkte.", "2.8": "x₁ = 0 → r = 2, x₃ = 0 → s = 0.", "2.9": "Zwei verschiedene r gleichzeitig geht nicht.",
 "2.10": "Welche Achsen trifft eine Ebene, die parallel zum Boden ist?", "2.11": "Pro Spurpunkt zwei Zeilen = 0.",
 "3.0": "Jede Seite des Dreiecks ist eine Spurgerade.", "3.1": "Welche Achse hat keinen Spurpunkt?", "3.2": "x₂ rechts, x₃ oben.", "3.3": "Welche Koordinate ändert sich nie?", "3.4": "Die Richtungen sind x₁ und x₃.",
 "3.5": "Welche Koordinate bleibt immer gleich?", "3.6": "Ursprung? Welche Achse steckt im zweiten Richtungsvektor?", "3.7": "Gleicher Stützpunkt, gleiche Richtung.", "3.8": "Ein Richtungsvektor ist (0|0|1).", "3.9": "Welche Koordinate ist immer 0?",
 "3.10": "Erst S₁, S₂, S₃ ausrechnen, dann zeichnen.",
 "4.0": "Weiß man vorher, was rauskommt?", "4.1": "Reihenfolge zählt.", "4.2": "Primzahlen bis 6.", "4.3": "Alles, was nicht gerade ist.", "4.4": "Alle Teilmengen, auch die leere.",
 "4.5": "Erst n ausrechnen.", "4.6": "Summe aller Wahrscheinlichkeiten ist 1.", "4.7": "Günstige durch alle Kugeln.", "4.8": "6 von 40.", "4.9": "1 − P(A).",
 "4.10": "∩ ist die Schnittmenge.", "4.11": "Schnittmenge nicht doppelt zählen.", "4.12": "0,15 + 0,10 − 0,04.", "4.13": "Einzelner Ausgang, alle Ausgänge, Teilmenge.",
 "5.0": "Ein Ergebnis muss passieren.", "5.1": "Multiplizieren längs des Pfades.", "5.2": "Nicht rot hat 0,5.", "5.3": "Gegenereignis von „kein Rot“.", "5.4": "Zwei Pfade.",
 "5.5": "Zweiter Zug: 2 von 5.", "5.6": "Zwei Pfade enden mit s.", "5.7": "8/13 · 7/12.", "5.8": "Zwei Pfade wb und bw.", "5.9": "Bruch bleibt gleich.",
 "5.10": "Eine Kugel fehlt.", "5.11": "1 − (5/6)³.", "5.12": "Erst P(kein Schmuggler) mit drei Stufen.", "5.13": "Genau zweimal (drei Pfade) plus dreimal.",
 "6.0": "Alle vier inneren Felder zusammen sind 1.", "6.1": "Spalte U addieren.", "6.2": "P(F) = 0,3 + 0,2.", "6.3": "Durch P(U) teilen.", "6.4": "Was steht nach „wenn“?",
 "6.5": "0,01 durch 0,02.", "6.6": "Alle Führerscheine minus die der Mädchen.", "6.7": "Nur unter den 10 Mädchen.", "6.8": "Unter den 20 Jungen.", "6.9": "P(A) · P(B) ausrechnen.",
 "6.10": "20/32 · 14/32 mit 5/32 vergleichen.", "6.11": "Erst P(W̄ ∩ F) aus der Tafel.", "6.12": "Tafel aus 40 %, 50 %, 10 % ergänzen."
});

export const MAT2_REVIEW_TIPS: Record<string, string> = deep<Record<string, string>>({
 "1.0": "2 − 0", "1.1": "Kein gemeinsamer Punkt, keine gleiche Richtung.", "1.2": "4 ≠ 5",
 "2.0": "Zwei Achsen weg.", "2.1": "Erst s aus x₁ = 0.", "2.2": "{OS₃} − {OS₂}",
 "3.0": "x₂ fest.", "3.1": "(0|3|0)", "3.2": "Nur eine Achse wird getroffen.",
 "4.0": "{ 1; 2 } von 6.", "4.1": "Additionssatz.", "4.2": "Vereinigung.",
 "5.0": "0,5 · 0,5 · 0,5", "5.1": "2/5 · 1/4", "5.2": "1 − 0,8⁴",
 "6.0": "Schnitt durch Bedingung.", "6.1": "Produkt mit Schnitt vergleichen.", "6.2": "Spalte B addieren."
});

export const MAT2_EXAM: ExamTask[] = deep<ExamTask[]>([
 { n: 1, title: "Ebene durch drei Punkte", p: 8, q: "Gegeben sind A(1|2|0), B(3|1|4) und C(0|5|2).<br>a) Zeigen Sie, dass A, B und C eine Ebene E aufspannen, und geben Sie eine Parametergleichung von E an.<br>b) Prüfen Sie, ob D(2|4|6) und Q(2|4|7) in E liegen.", s: "a) {AB} = (2|−1|4), {AC} = (−1|3|2). Aus der ersten Zeile müsste der Faktor −2 sein, aus der zweiten −1/3. Keine Vielfachen, also liegen die Punkte nicht auf einer Geraden (2 P). E: {x} = (1|2|0) + r · (2|−1|4) + s · (−1|3|2) (2 P).<br>b) D: I 2r − s = 1, II −r + 3s = 2 → r = 1, s = 1. III 4 + 2 = 6, wahr. D ∈ E (2 P).<br>Q: gleiche r und s, III 6 ≠ 7. Q ∉ E (2 P)." },
 { n: 2, title: "Gerade und Punkt", p: 6, q: "a) Nennen Sie die vier Lagen von Punkten oder Geraden, die eine Ebene aufspannen.<br>b) Weisen Sie nach, dass g: {x} = (1|3|0) + t · (2|0|1) und P(3|1|2) eine Ebene aufspannen, und geben Sie eine Gleichung dieser Ebene an.", s: "a) Drei Punkte, die nicht auf einer Geraden liegen; zwei sich schneidende Geraden; zwei echt parallele Geraden; eine Gerade und ein Punkt, der nicht auf ihr liegt (2 P).<br>b) Punktprobe: I 3 = 1 + 2t → t = 1. II 1 = 3, falsch. Also P ∉ g (2 P). Zweite Richtung von (1|3|0) zu P: (2|−2|2). E: {x} = (1|3|0) + t · (2|0|1) + s · (2|−2|2) (2 P)." },
 { n: 3, title: "Spurpunkte und Zeichnung", p: 10, q: "E: {x} = (0|1|3) + r · (2|−1|0) + s · (0|1|−3).<br>a) Berechnen Sie die Spurpunkte von E.<br>b) Stellen Sie eine Gleichung der Spurgeraden s₁₂ auf.<br>c) Zeichnen Sie die Ebene in ein Koordinatensystem.", s: "a) S₁: x₂ = x₃ = 0 → s = 1, r = 2 → S₁(4|0|0). S₂: x₁ = x₃ = 0 → r = 0, s = 1 → S₂(0|2|0). S₃: x₁ = x₂ = 0 → r = 0, s = −1 → S₃(0|0|6) (6 P).<br>b) s₁₂: {x} = (4|0|0) + t · (−4|2|0) (2 P).<br>c) Spurdreieck mit S₁, S₂, S₃, x₁ schräg mit verkürzten Einheiten, Fläche markiert und beschriftet (2 P)." },
 { n: 4, title: "Besondere Lage", p: 6, q: "Begründen Sie jeweils die Lage der Ebene.<br>a) E₁: {x} = (3|0|0) + r · (0|1|0) + s · (0|0|1)<br>b) E₂: {x} = r · (2|1|−1) + s · (0|3|0)<br>c) E₃: {x} = (1|2|0) + r · (1|0|0) + s · (0|1|0)", s: "a) Richtungen x₂ und x₃, x₁ ist immer 3. E₁ ist parallel zur x₂x₃-Ebene im Abstand 3 (2 P).<br>b) Kein Stützvektor, also Ursprung in E₂. s · (0|3|0) ist die x₂-Richtung. E₂ enthält die x₂-Achse (2 P).<br>c) Richtungen x₁ und x₂, x₃ ist immer 0. E₃ ist die x₁x₂-Ebene selbst (2 P)." },
 { n: 5, title: "Glücksrad", p: 10, q: "Ein Glücksrad zeigt rot mit 0,5, grün mit 0,3 und blau mit 0,2. Es wird zweimal gedreht.<br>a) Geben Sie die Ergebnismenge an.<br>b) Zeichnen Sie das Baumdiagramm.<br>c) Berechnen Sie die Wahrscheinlichkeit der Ereignisse A: „Es wird kein Rot gedreht.“, B: „Mindestens einmal Rot.“ und C: „Genau einmal Grün.“<br>d) Mit welcher Wahrscheinlichkeit erscheint zweimal dieselbe Farbe?", s: "a) S = { rr; rg; rb; gr; gg; gb; br; bg; bb } (1 P).<br>b) Zwei Stufen mit je drei Ästen 0,5 / 0,3 / 0,2 (2 P).<br>c) P(A) = 0,5 · 0,5 = 0,25 (2 P). P(B) = 1 − 0,25 = 0,75 (1 P). P(C) = 2 · 0,3 · 0,7 = 0,42 (2 P).<br>d) 0,5² + 0,3² + 0,2² = 0,25 + 0,09 + 0,04 = 0,38 (2 P)." },
 { n: 6, title: "Ziehen ohne Zurücklegen", p: 6, q: "Aus einer Urne mit 5 roten und 3 blauen Kugeln werden zwei Kugeln ohne Zurücklegen gezogen. Berechnen Sie die Wahrscheinlichkeit für<br>A: „Beide Kugeln sind rot.“<br>B: „Genau eine Kugel ist blau.“<br>C: „Mindestens eine Kugel ist blau.“", s: "A: 5/8 · 4/7 = 20/56 ≈ 0,357 (2 P).<br>B: 5/8 · 3/7 + 3/8 · 5/7 = 30/56 ≈ 0,536 (2 P).<br>C: 1 − P(A) = 36/56 ≈ 0,643 (2 P)." },
 { n: 7, title: "Vierfeldertafel", p: 10, q: "An einer Schule fahren 60 % der Lernenden mit dem Bus (B). 25 % aller Lernenden kommen manchmal zu spät (Z). 10 % fahren Bus und kommen manchmal zu spät.<br>a) Stellen Sie eine vollständige Vierfeldertafel auf.<br>b) Berechnen Sie P_B(Z) und P_B̄(Z) und deuten Sie die Werte.<br>c) Berechnen Sie P(B ∪ Z).<br>d) Prüfen Sie, ob B und Z stochastisch unabhängig sind.", s: "a) B ∩ Z 0,10, B̄ ∩ Z 0,15, Summe Z 0,25. B ∩ Z̄ 0,50, B̄ ∩ Z̄ 0,25, Summe Z̄ 0,75. Summe B 0,60, B̄ 0,40, gesamt 1 (3 P).<br>b) P_B(Z) = 0,10 / 0,60 ≈ 16,7 %. P_B̄(Z) = 0,15 / 0,40 = 37,5 %. Wer nicht Bus fährt, kommt häufiger zu spät (3 P).<br>c) 0,60 + 0,25 − 0,10 = 0,75 (2 P).<br>d) P(B) · P(Z) = 0,15 ≠ 0,10 = P(B ∩ Z). Abhängig (2 P)." }
]);

export const MAT2_EXAM_TIPS: Record<string, string> = deep<Record<string, string>>({
 1: "a) Kollinear prüfen. b) Zwei Gleichungen lösen, mit der dritten prüfen.",
 2: "b) Erst Punktprobe von P mit g.",
 3: "Pro Spurpunkt zwei Koordinaten = 0. s₁₂ durch S₁ und S₂.",
 4: "Welche Koordinate bleibt immer gleich? Gibt es einen Stützvektor?",
 5: "c) A: zweimal „nicht rot“ mit 0,5. B: Gegenereignis. C: zwei Pfade.",
 6: "Zweite Stufe: Nenner 7.",
 7: "Erst die Tafel, dann P_B(Z) = P(B ∩ Z) / P(B)."
});

export const MAT2_META: CourseMeta = deep<CourseMeta>({
 brand: "Ebenen und Stochastik",
 label: "Mathe gAN 2",
 word: "Teil",
 unitsLabel: "Lernteile",
 eyebrow: "Mathe gAN · 2. Arbeit · Ebenen und Stochastik",
 topic: "in der zweiten Mathearbeit.",
 intro: "6 Lernteile, aufgebaut auf eurem OneNote „MgAN 2025_2026“: Vektorgeometrie Kapitel 7 Ebenen und Stochastik Kapitel 1 bis 6, dazu die Seite „Übung zur KA Ebenen und Stochastik“. Teil 1 bis 3 sind Ebenen, Teil 4 bis 6 Stochastik. Gute Note dauert etwa 3 Stunden, 15 Punkte etwa 5.",
 goal15: "Alles: jede Erklärung, alle Übungen, Sonderfälle wie fehlende Spurpunkte, Ereignismenge und stochastische Unabhängigkeit. Etwa 5 Stunden.",
 goalGut: "Nur das, was sicher drankommt: Ebene aufstellen, Spurpunkte, Zeichnen, Laplace, Baumdiagramm, Vierfeldertafel und bedingte Wahrscheinlichkeit. Etwa 3 Stunden.",
 how: "Jeder Teil beginnt mit „Erst verstehen“: kurze Erklärungen mit Rechenbeispiel. Danach Übungen direkt hier, eine Checkliste „Du kannst …“ und drei Wiederholungsfragen. Zum Schluss die Probeklausur. Ab 90 % bist du bereit.",
 navExam: "90 min, " + MAT2_EXAM.reduce((a, t) => a + t.p, 0) + " Punkte",
 examMins: 90,
 examEyebrow: "Wie in der Arbeit",
 examLede: "Nur Taschenrechner und Merkhilfe, keine Unterlagen. Ebenen und Stochastik wie auf der Übungsseite zur KA, mit neuen Zahlen. Erst nach dem Timer die Lösungen aufklappen und Punkte eintragen.",
 beforeExam: "Vor der Arbeit",
 formulasEyebrow: "Alles für die Arbeit auf einer Seite",
 formulasTitle: "Formeln und Verfahren",
 formulasLede: "Ebenen in Parameterform, Spurpunkte, Laplace, Pfadregeln, Additionssatz und bedingte Wahrscheinlichkeit, mit den Buchstaben aus dem Unterricht.",
 formulasNav: "Formeln und Rezepte",
 symbols: [["{p} = {OP}", "Stützvektor der Ebene"], ["{u}, {v}", "Richtungsvektoren der Ebene"], ["r, s", "Parameter (r, s ∈ ℝ)"], ["S₁, S₂, S₃", "Spurpunkte auf x₁-, x₂-, x₃-Achse"], ["s₁₂", "Spurgerade in der x₁x₂-Ebene"], ["S", "Ergebnismenge"], ["A, Ā", "Ereignis und Gegenereignis"], ["A ∪ B", "A oder B"], ["A ∩ B", "A und B"], ["H, h, n", "absolute, relative Häufigkeit, Anzahl Versuche"], ["g, m", "günstige, mögliche Ergebnisse"], ["P_B(A)", "Wahrscheinlichkeit von A unter der Bedingung B"]],
 formulas: [
  ["Ebene aufstellen", [["Parameterform", "E: {x} = {p} + r · {u} + s · {v}"], ["Drei Punkte", "{x} = {OA} + r · {AB} + s · {AC}"], ["Schneidende Geraden", "{x} = {p} + r · {u} + s · {v}"], ["Parallele Geraden", "{x} = {p} + r · {u} + s · {PQ}"], ["Gerade und Punkt A", "{x} = {p} + r · {u} + s · {PA}"]]],
  ["Prüfen", [["Kollinear?", "{AB} = c · {AC} mit gleichem c in allen Zeilen"], ["Punktprobe Gerade", "dreimal dasselbe r?"], ["Punktprobe Ebene", "zwei Gleichungen nach r, s lösen, Probe mit der dritten"]]],
  ["Spurpunkte", [["S₁ (x₁-Achse)", "x₂ = 0, x₃ = 0"], ["S₂ (x₂-Achse)", "x₁ = 0, x₃ = 0"], ["S₃ (x₃-Achse)", "x₁ = 0, x₂ = 0"], ["Spurgerade", "s₁₂: {x} = {OS₁} + t · {S₁S₂}"], ["Widerspruch", "kein Spurpunkt, E parallel zur Achse"]]],
  ["Besondere Lage", [["Richtungen x₁, x₂", "parallel zur x₁x₂-Ebene"], ["Richtungen x₁, x₃", "parallel zur x₁x₃-Ebene"], ["Richtungen x₂, x₃", "parallel zur x₂x₃-Ebene"], ["kein Stützvektor", "Ursprung liegt in E"]]],
  ["Grundbegriffe", [["Relative Häufigkeit", "h = H / n"], ["Laplace", "P(A) = g / m"], ["Gegenereignis", "P(Ā) = 1 − P(A)"], ["Additionssatz", "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)"], ["Ereignismenge", "2ⁿ Ereignisse bei n Ergebnissen"]]],
  ["Baumdiagramm", [["1. Pfadregel", "längs des Pfades multiplizieren"], ["2. Pfadregel", "Pfade addieren"], ["Mit Zurücklegen", "gleiche Brüche auf jeder Stufe"], ["Ohne Zurücklegen", "Nenner −1, Zähler je nach Zug"], ["Mindestens einmal", "1 − P(keinmal)"]]],
  ["Vierfeldertafel", [["Bedingte Wahrscheinlichkeit", "P_B(A) = P(A ∩ B) / P(B)"], ["Baum, 2. Stufe", "bedingte Wahrscheinlichkeiten P_A(B)"], ["Pfadende", "innere Felder P(A ∩ B)"], ["Unabhängig", "P(A ∩ B) = P(A) · P(B)"]]]
 ],
 killers: ["Bei drei Punkten nicht geprüft, ob sie auf einer Geraden liegen", "Bei parallelen Geraden {u} und {v} als Richtungsvektoren genommen statt {u} und {PQ}", "Bei Gerade und Punkt die Punktprobe vergessen", "Punktprobe bei der Ebene ohne Probe mit der dritten Gleichung", "Für einen Spurpunkt die falsche Koordinate auf 0 gesetzt", "Nur r oder s eingesetzt statt beide", "Ohne Zurücklegen den Nenner auf der zweiten Stufe nicht verkleinert", "„Mindestens einmal“ über viele Pfade statt über 1 − P(keinmal)", "Bedingung im Index vertauscht: P_F(W) statt P_W(F)", "Beim Additionssatz die Schnittmenge nicht abgezogen", "Kein Antwortsatz"],
 rulesHtml: '<div class="dayhead"><span class="eyebrow">Für die 2. Arbeit</span><h1>Spielregeln</h1></div>' +
  '<section class="card"><ul class="stack" style="padding-left:20px;margin:0">' +
  '<li><b>Reihenfolge:</b> Teil 1 bis 3 (Ebenen), dann Teil 4 bis 6 (Stochastik), zum Schluss die Probeklausur.</li>' +
  '<li><b>Auf Papier rechnen</b> und zeichnen. Spurdreieck und Baumdiagramm geben in der Arbeit eigene Punkte.</li>' +
  '<li><b>Immer erst prüfen:</b> Spannen die Punkte oder Geraden überhaupt eine Ebene auf? Kollinear? Punktprobe?</li>' +
  '<li><b>Fehlerheft:</b> Jeden Fehler mit einem Satz eintragen und vor der Arbeit nur noch Fehlerheft und Formeln lesen.</li></ul></section>' +
  '<div class="note tip"><b>So gibt es volle Punkte</b>Ansatz hinschreiben („S₁: x₂ = x₃ = 0“, „P_W(F) = P(W ∩ F) / P(W)“), Zwischenschritte zeigen und mit einem Satz antworten: „D liegt in E.“, „Mit 25 % interessiert sich eine Frau für Fußball.“</div>' +
  '<section class="card stack"><h2>Zwei Fehler in den Unterrichtsnotizen</h2><ul style="padding-left:20px;margin:0" class="stack"><li><b>7.1 Bsp. 2:</b> Für D(−1|5|4) muss Gleichung II „5 = 2 + 3r − s“ heißen, nicht „−1 = …“. Richtig gerechnet ist r = 0, s = −3, und die Probe 4 = 7 − 3 stimmt. D liegt also <b>in</b> E.</li><li><b>Stochastik 5, Aufgabe 10 (Stifte):</b> 0,15 + 0,10 − 0,04 = 0,21, nicht 0,14. Mindestens ein Fehler: 21 %, fehlerfrei: 79 %.</li></ul></section>' +
  '<p style="color:var(--muted);font-size:14px">Grundlage: OneNote „MgAN 2025_2026-Notizbuch“, Inhaltsbibliothek: Vektorgeometrie „7 Ebenen“ (7.1 Parametergleichung, 7.2 besondere Lage, 7.4 Zeichnen von Ebenen) und Stochastik „1 Wahrscheinlichkeit eines Zufallsexperiments“, „2 Wahrscheinlichkeitsverteilung“, „3 Laplace-Experiment“, „4 Mehrstufige Zufallsexperimente“, „5 Verknüpfte Ereignisse, Additionssatz“, „6 Vierfeldertafel, bedingte Wahrscheinlichkeit“ und „Übung zur KA Ebenen und Stochastik“.</p>',
 ai: "Du bist ein geduldiger Mathe-Nachhilfelehrer für einen Schüler im Technischen Gymnasium in Baden-Württemberg. Er schreibt bald die zweite Mathearbeit über Ebenen in Parameterform (Ebenengleichung aufstellen, Spurpunkte, Ebenen zeichnen, besondere Lage) und Stochastik (Ergebnismenge, Ereignisse, Wahrscheinlichkeitsverteilung, Laplace, Baumdiagramm mit Pfadregeln, Vierfeldertafel, bedingte Wahrscheinlichkeit).\n\n" +
  "Regeln für deine Antworten:\n- Antworte auf Deutsch, in Du-Form, freundlich und direkt.\n- Erkläre einfach und Schritt für Schritt, mit konkreten Zahlen.\n- Schreibe Vektoren als Zeilen in Klammern wie (2|1|−3), Punkte als P(2|1|−3), niemals LaTeX und keine Dollarzeichen.\n- Ebenen nur in Parameterform: E: x = p + r·u + s·v. Keine Normalen- oder Koordinatenform, die hatten sie nicht.\n- Spurpunkte: zwei Koordinaten 0 setzen, r und s lösen, einsetzen.\n- Mengen schreibst du wie S = { 1; 2; 3 }, bedingte Wahrscheinlichkeit als P_B(A).\n- Halte dich kurz (meist unter 180 Wörtern), außer er bittet um mehr.\n- Bittet er um einen Tipp, gib nur den nächsten Schritt.",
 tutor: "Ebenen und Stochastik",
 sugs: ["Erklär mir Spurpunkte, als wäre ich in der 9. Klasse.", "Wie stelle ich eine Ebene aus zwei parallelen Geraden auf?", "Gib mir eine neue Vierfeldertafel-Aufgabe mit Lösung zum Aufklappen.", "Frag mich die Pfadregeln und den Additionssatz ab, eine Frage nach der anderen."],
 errExample: "„Bei parallelen Geraden u und v als Richtungsvektoren genommen“"
});
