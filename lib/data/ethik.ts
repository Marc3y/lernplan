import type { Day, ExamTask, Review, Lesson, CourseMeta, Exercise } from "../types";

const LF = (x: string) => '<div class="lf">' + x + '</div>';
const LX = (x: string) => '<div class="lx"><b>Beispiel</b>' + x + '</div>';
const LK = (x: string) => '<div class="lk"><b>Merke</b>' + x + '</div>';
const TAB = (head: string[], rows: (string | number)[][]) => '<div class="lw"><table class="lta"><tr>' + head.map(h => "<th>" + h + "</th>").join("") + "</tr>" + rows.map(r => "<tr>" + r.map(c => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</table></div>";

type Ex = Exercise & { tip?: string };
const mc = (g: string, k: boolean, q: string, o: string[], s: string, tip: string): Ex => ({ t: "mc", g, k, q, o, a: 0, s, tip });
const rv = (g: string, k: boolean, q: string, s: string, tip: string): Ex => ({ t: "rev", g, k, q, s, tip });

const LINKS: [string, string][] = [["Merkblatt", "#formeln"]];

export const ETH_DAYS: Day[] = [
 { n: 1, date: "", wd: "", title: "Zwei Arten von Freiheit", short: "Isaiah Berlin und der Fall Anna",
   goal: "Du kannst negative und positive Freiheit nach Isaiah Berlin erklären, jeweils äußere und innere Seite unterscheiden und die Faktoren aus dem Fall Anna richtig zuordnen.",
   blocks: [
    ["15", "skript", "<b>Negative Freiheit.</b> „Freiheit von“: keine Zwänge, keine Hindernisse durch andere."],
    ["15", "skript", "<b>Positive Freiheit.</b> „Freiheit zu“: Herr über sich selbst sein, Ziele selbst setzen und verwirklichen."],
    ["10", "skript", "<b>Vier Felder.</b> Äußere und innere negative Freiheit, äußere und innere positive Freiheit."],
    ["15", "skript", "<b>Fall Anna.</b> Faktoren herausarbeiten und den Arten von Freiheit zuordnen."],
    ["20", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Die Vier-Felder-Tabelle mit je einem Beispiel aus dem Kopf."]
   ],
   notes: [["tip", "So gibt es Punkte", "Immer erst die Art von Freiheit <b>nennen</b>, dann den Faktor aus dem Text <b>zitieren</b>, dann begründen, warum er dorthin gehört: „Die Kleidervorschriften schränken Annas äußere negative Freiheit ein, weil der Staat ihr von außen ein Hindernis setzt.“"]],
   vids: [], links: LINKS,
   checks: ["Negative Freiheit mit eigenen Worten erklären", "Positive Freiheit mit eigenen Worten erklären", "Äußere und innere Seite jeweils mit Beispiel nennen", "Die Faktoren aus dem Fall Anna herausarbeiten", "Jeden Faktor einer Art von Freiheit zuordnen und begründen", "Erklären, warum Berlins Freiheitsbegriff mehrdimensional ist"],
   groups: ["Berlin", "Vier Felder", "Fall Anna"],
   core: { b: [0, 1, 2, 3, 4], c: [0, 1, 2, 3, 4] },
   ex: [] },
 { n: 2, date: "", wd: "", title: "Die drei Bedingungen der Willensfreiheit", short: "Alternativen, kein Zwang, keine Manipulation",
   goal: "Du kannst die drei Bedingungen der Willensfreiheit erklären, an Beispielen prüfen und den Einwand der sozialen Prägung darauf anwenden.",
   blocks: [
    ["10", "skript", "<b>Handlungsfreiheit und Willensfreiheit.</b> Tun können, was man will, gegen wollen können, was man will."],
    ["20", "skript", "<b>Die drei Bedingungen.</b> Prinzip der alternativen Möglichkeiten, Zwangsbedingung, Manipulationsbedingung."],
    ["15", "skript", "<b>Der Einwand.</b> Unser Wille entsteht nicht im luftleeren Raum, sondern in Familie, Kultur und Gesellschaft."],
    ["20", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Die drei Bedingungen mit je einem Gegenbeispiel aufschreiben."]
   ],
   notes: [["tip", "Typische Aufgabe", "„Diskutiere, welche Bedingungen aufgrund des Einwands nicht gegeben sind.“ Geh die drei Bedingungen <b>einzeln</b> durch und sag jeweils: erfüllt, eingeschränkt oder nicht erfüllt, mit Begründung. Am Ende ein eigenes Urteil."]],
   vids: [], links: LINKS,
   checks: ["Handlungsfreiheit und Willensfreiheit unterscheiden", "Das Prinzip der alternativen Möglichkeiten erklären", "Die Zwangsbedingung mit äußerem und innerem Zwang erklären", "Die Manipulationsbedingung erklären", "Den Einwand der sozialen Prägung wiedergeben", "Diskutieren, welche Bedingungen der Einwand angreift"],
   groups: ["Grundbegriffe", "Drei Bedingungen", "Einwand"],
   core: { b: [1, 2, 3], c: [1, 2, 3, 4, 5] },
   ex: [] },
 { n: 3, date: "", wd: "", title: "Prägung und Willensfreiheit", short: "Gene, Kindheit, Umfeld, Gehirn",
   goal: "Du kannst die Faktoren nennen, die unsere Persönlichkeit prägen, Determinismus und Indeterminismus unterscheiden und erklären, warum viele heute von einer bedingten Freiheit sprechen.",
   blocks: [
    ["15", "skript", "<b>Prägende Faktoren.</b> Biologische Anlagen, frühe Kindheit, soziales Umfeld, Kultur und Medien."],
    ["10", "skript", "<b>Das Gehirn.</b> Plastizität, Erfahrungen formen neuronale Verbindungen, Libet-Experiment."],
    ["15", "skript", "<b>Drei Positionen.</b> Harter Determinismus, Indeterminismus, Kompatibilismus."],
    ["10", "skript", "<b>Bedingte Freiheit.</b> Frei ist, wer sich mit seinen Gründen identifizieren kann (Bieri)."],
    ["20", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Die drei Positionen in je einem Satz."]
   ],
   notes: [["tip", "Achtung Begriff", "<b>Bedingt</b> heißt nicht „unfrei“. Gemeint ist: Unser Wille hat Ursachen (Gene, Erziehung), aber er ist trotzdem unser eigener, wenn wir ihn durch Nachdenken prüfen und uns mit ihm identifizieren."]],
   vids: [], links: LINKS,
   checks: ["Vier prägende Faktoren mit Beispiel nennen", "Die Bedeutung der frühen Kindheit erklären", "Das Libet-Experiment und seine Deutung wiedergeben", "Determinismus, Indeterminismus und Kompatibilismus unterscheiden", "Bieris bedingte Freiheit erklären", "Ein eigenes Urteil zur Willensfreiheit begründen"],
   groups: ["Prägung", "Gehirn", "Positionen"],
   core: { b: [0, 1, 2, 3, 4], c: [0, 1, 3, 4, 5] },
   ex: [] },
 { n: 4, date: "", wd: "", title: "Straftheorien", short: "Vergeltung, Abschreckung, Besserung",
   goal: "Du kannst absolute und relative Straftheorien unterscheiden, General- und Spezialprävention mit ihren positiven und negativen Formen erklären und die Vereinigungstheorie im deutschen Recht beurteilen.",
   blocks: [
    ["10", "skript", "<b>Warum strafen wir?</b> Strafe als Übel, das gerechtfertigt werden muss."],
    ["15", "skript", "<b>Absolute Theorien.</b> Kant und Hegel: Strafe als Vergeltung, weil Unrecht geschehen ist."],
    ["20", "skript", "<b>Relative Theorien.</b> Protagoras, Feuerbach, Liszt: Strafe, damit kein Unrecht geschieht. General- und Spezialprävention."],
    ["10", "skript", "<b>Vereinigungstheorie.</b> Das deutsche Strafrecht verbindet Schuldausgleich und Prävention."],
    ["20", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Die Vier-Felder-Tabelle der Prävention aus dem Kopf."]
   ],
   notes: [["tip", "Lateinische Merksätze", "Absolut: <b>punitur, quia peccatum est</b> (es wird bestraft, weil gesündigt wurde). Relativ: <b>punitur, ne peccetur</b> (es wird bestraft, damit nicht gesündigt wird). Mit diesen zwei Sätzen kannst du jede Theorie einordnen."]],
   vids: [], links: LINKS,
   checks: ["Absolute und relative Straftheorie unterscheiden", "Kants Vergeltungstheorie mit dem Inselbeispiel erklären", "Negative und positive Generalprävention erklären", "Negative und positive Spezialprävention erklären", "Die Vereinigungstheorie im deutschen Recht erklären", "Je eine Stärke und Schwäche jeder Theorie nennen"],
   groups: ["Absolut", "Relativ", "Vereinigung"],
   core: { b: [1, 2, 3, 4], c: [0, 1, 2, 3, 4] },
   ex: [] },
 { n: 5, date: "", wd: "", title: "Schuldbegriffe nach Jaspers", short: "Kriminell, politisch, moralisch, metaphysisch",
   goal: "Du kannst die vier Schuldbegriffe von Karl Jaspers mit ihrer Instanz und Folge erklären und auf Beispiele anwenden.",
   blocks: [
    ["10", "skript", "<b>Hintergrund.</b> Jaspers, „Die Schuldfrage“ 1946: Sind alle Deutschen schuldig?"],
    ["25", "skript", "<b>Die vier Schuldbegriffe.</b> Kriminell, politisch, moralisch, metaphysisch, jeweils mit Instanz."],
    ["10", "skript", "<b>Schuld und Haftung.</b> Kollektivschuld gibt es nicht, kollektive Haftung schon."],
    ["20", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Die Tabelle Schuld, Instanz, Folge aus dem Kopf."]
   ],
   notes: [["tip", "So gibt es Punkte", "Zu jedem Schuldbegriff gehören drei Dinge: <b>Was</b> ist die Schuld, <b>wer</b> urteilt (Instanz) und <b>welche Folge</b> hat sie. Wer nur die Namen kennt, holt höchstens die Hälfte."]],
   vids: [], links: LINKS,
   checks: ["Die vier Schuldbegriffe nennen", "Zu jedem Schuldbegriff die Instanz nennen", "Kriminelle und moralische Schuld unterscheiden", "Politische Schuld als Haftung erklären", "Metaphysische Schuld mit eigenen Worten erklären", "Ein Beispiel einem Schuldbegriff zuordnen"],
   groups: ["Jaspers", "Vier Schuldbegriffe", "Anwendung"],
   core: { b: [1, 2, 3], c: [0, 1, 2, 3, 4, 5] },
   ex: [] },
 { n: 6, date: "", wd: "", title: "Die Anomie-Theorie", short: "Merton: Ziele, Mittel, fünf Anpassungsformen",
   goal: "Du kannst die Anomie-Theorie von Durkheim und Merton erklären, die fünf Anpassungsformen mit Beispiel nennen und darstellen, wie die Theorie Gewalt und Kriminalität erklärt.",
   blocks: [
    ["10", "skript", "<b>Anomie.</b> Durkheim: Zustand der Regellosigkeit, wenn Normen ihre Kraft verlieren."],
    ["15", "skript", "<b>Merton.</b> Kulturelle Ziele und legitime Mittel klaffen auseinander, daraus entsteht Druck."],
    ["20", "skript", "<b>Fünf Anpassungsformen.</b> Konformität, Innovation, Ritualismus, Rückzug, Rebellion."],
    ["10", "skript", "<b>Gewalt und Kritik.</b> Wie die Theorie Gewalt erklärt und wo sie an Grenzen stößt."],
    ["20", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Die Plus-Minus-Tabelle der Anpassungsformen."]
   ],
   notes: [["tip", "Plus-Minus-Tabelle", "Merke die Formen über Ziel und Mittel: Konformität <b>+ +</b>, Innovation <b>+ −</b>, Ritualismus <b>− +</b>, Rückzug <b>− −</b>, Rebellion <b>± ±</b>. Erst Ziel, dann Mittel."]],
   vids: [], links: LINKS,
   checks: ["Den Begriff Anomie erklären", "Mertons Grundidee von Zielen und Mitteln erklären", "Die fünf Anpassungsformen mit Beispiel nennen", "Erklären, warum Innovation am ehesten zu Kriminalität führt", "Darstellen, wie die Theorie Gewalt erklärt", "Zwei Kritikpunkte nennen"],
   groups: ["Grundidee", "Anpassungsformen", "Gewalt"],
   core: { b: [1, 2, 3, 4], c: [1, 2, 3, 4] },
   ex: [] },
 { n: 7, date: "", wd: "", title: "Kant: Zum ewigen Frieden", short: "Drei Definitivartikel, Vergleich mit Hobbes",
   goal: "Du kannst Kants drei Definitivartikel erklären, Kant und Hobbes in einer Tabelle vergleichen und begründet beurteilen, ob Kants Friedensidee eine Utopie ist.",
   blocks: [
    ["10", "skript", "<b>Hintergrund.</b> 1795, Frieden von Basel: Frieden darf kein bloßer Waffenstillstand sein."],
    ["20", "skript", "<b>Drei Definitivartikel.</b> Republikanische Verfassung, Föderalismus freier Staaten, Weltbürgerrecht."],
    ["15", "skript", "<b>Hobbes und Kant.</b> Menschenbild, Grundkonflikt, Gewalt, Stabilität, Freiheit, Sicherheit."],
    ["10", "skript", "<b>Utopie oder nicht?</b> UNO, EU, Demokratischer Frieden."],
    ["20", "ueben", "<b>Übungen</b> unten."],
    ["5", "test", "<b>Selbsttest.</b> Die Vergleichstabelle Hobbes und Kant mit sechs Zeilen."]
   ],
   notes: [["tip", "Typische Aufgabe", "„Überlege, ob Kants Idee eine Utopie ist.“ Pro: Kriege gibt es weiter, Weltbürgerrecht nur teilweise. Contra: UNO, EU und der Befund, dass Demokratien kaum gegeneinander Krieg führen. Am Ende ein <b>eigenes Urteil</b>, z. B. „regulative Idee“: nie ganz erreicht, aber Richtung."]],
   vids: [], links: LINKS,
   checks: ["Kants Anlass und Grundthese nennen", "Die drei Definitivartikel erklären", "Erklären, warum Republiken seltener Krieg führen", "Hobbes und Kant nach sechs Punkten vergleichen", "Heutige Umsetzungen von Kants Idee nennen", "Beurteilen, ob Kants Idee eine Utopie ist"],
   groups: ["Definitivartikel", "Hobbes und Kant", "Utopie"],
   core: { b: [1, 2, 3, 4], c: [1, 2, 3, 4, 5] },
   ex: [] }
];

const EX: Record<number, Ex[]> = {
 1: [
  mc("Berlin", true, "Was versteht Isaiah Berlin unter negativer Freiheit?", ["Die Abwesenheit von Zwängen und Hindernissen, die andere mir in den Weg legen („Freiheit von“)", "Die Fähigkeit, sein Leben selbst zu bestimmen („Freiheit zu“)", "Freiheit, die schlecht für die Gesellschaft ist", "Den Verzicht auf alle Regeln"], "Negativ heißt hier nicht schlecht, sondern: Freiheit wird über das Fehlen von etwas bestimmt, nämlich von Eingriffen.", "von etwas frei"),
  mc("Berlin", true, "Was versteht Berlin unter positiver Freiheit?", ["Die Fähigkeit, Herr über sich selbst zu sein, eigene Ziele zu setzen und zu verwirklichen („Freiheit zu“)", "Das Fehlen staatlicher Gesetze", "Freiheit, die immer gut ist", "Die Erlaubnis des Staates"], "Positive Freiheit fragt: Wer bestimmt über mein Leben? Ich selbst, mit eigenen Fähigkeiten und Mitteln.", "zu etwas frei"),
  mc("Vier Felder", true, "Ein Gesetz verbietet, sich die Haare zu färben. Welche Freiheit ist betroffen?", ["Äußere negative Freiheit", "Innere negative Freiheit", "Äußere positive Freiheit", "Innere positive Freiheit"], "Ein äußeres Hindernis durch den Staat schränkt die Freiheit von Eingriffen ein.", "Staat, von außen"),
  mc("Vier Felder", true, "Jemand möchte Gitarre spielen, kann sich aber keine leisten. Welche Freiheit fehlt?", ["Äußere positive Freiheit (fehlende Mittel)", "Äußere negative Freiheit", "Innere negative Freiheit", "Gar keine, niemand verbietet es"], "Niemand hindert ihn, aber ihm fehlen die äußeren Voraussetzungen, sein Ziel zu verwirklichen.", "Mittel fehlen"),
  mc("Vier Felder", true, "Prüfungsangst blockiert jemanden, obwohl niemand ihn hindert. Welche Freiheit ist eingeschränkt?", ["Innere negative Freiheit (innere Blockade)", "Äußere negative Freiheit", "Äußere positive Freiheit", "Keine"], "Das Hindernis liegt in der Person selbst: Angst, Sucht oder Zwänge sind innere Hindernisse.", "Hindernis im Kopf"),
  mc("Fall Anna", true, "Welcher Faktor aus dem Fall Anna schränkt ihre äußere negative Freiheit ein?", ["Vorgegebene Arbeit, reglementierte Freizeit und Kleidervorschriften", "Fehlendes Selbstvertrauen", "Fehlende Zeit zum Üben", "Ihr Traum, Musikerin zu werden"], "Staatliche Vorschriften sind äußere Hindernisse von anderen.", "Gesetze"),
  mc("Fall Anna", true, "Annas fehlende finanzielle Ressourcen gehören zu …", ["der äußeren positiven Freiheit", "der inneren negativen Freiheit", "der äußeren negativen Freiheit", "keiner Art von Freiheit"], "Geld und Zeit sind äußere Mittel, um ein Ziel zu verwirklichen.", "Mittel"),
  mc("Fall Anna", false, "Annas innere Unsicherheit und fehlendes Selbstvertrauen gehören vor allem zu …", ["der inneren Freiheit: als innere Blockade (negativ) und als fehlende Fähigkeit zur Selbstbestimmung (positiv)", "der äußeren negativen Freiheit", "der äußeren positiven Freiheit", "keiner, weil es Gefühle sind"], "Beide Zuordnungen sind vertretbar, wenn du begründest. Entscheidend: Das Hindernis liegt in Anna.", "in ihr selbst"),
  rv("Vier Felder", true, "Erstelle die Vier-Felder-Tabelle der Freiheit nach Berlin mit je einem Beispiel.", TAB(["", "negativ (Freiheit von)", "positiv (Freiheit zu)"], [["äußer", "keine Zwänge durch Staat oder andere, z. B. keine Zensur", "äußere Mittel, z. B. Geld, Zeit, Bildungsangebot"], ["inner", "keine inneren Zwänge, z. B. keine Sucht, keine lähmende Angst", "innere Fähigkeiten, z. B. Selbstvertrauen, Wissen, Willenskraft"]]), "zwei mal zwei"),
  rv("Fall Anna", true, "Arbeite die Faktoren heraus, die Annas Freiheit einschränken, und ordne sie den Arten von Freiheit zu.", TAB(["Faktor", "Art von Freiheit", "Begründung"], [["Gesetze, vorgegebene Arbeit, reglementierte Freizeit, Kleidervorschriften", "äußere negative", "Hindernisse von außen durch den Staat"], ["gesellschaftliche Kontrolle, Überlebenskampf", "äußere negative (und äußere positive)", "Druck von außen, nimmt Zeit und Kraft"], ["keine finanziellen Ressourcen, keine Zeit", "äußere positive", "Mittel zur Verwirklichung fehlen"], ["fehlendes Selbstvertrauen, innere Unsicherheit", "innere negative / innere positive", "innere Blockade, fehlende Fähigkeit, den Willen umzusetzen"]]) + "<p>Fazit: Annas Freiheit ist in allen vier Feldern eingeschränkt, deshalb kann sie ihre Talente nicht verwirklichen.</p>", "vier Felder durchgehen"),
  rv("Berlin", false, "Erkläre, warum Berlins Unterscheidung zeigt, dass Freiheit mehr ist als „keiner verbietet es mir“.", "Negative Freiheit allein reicht nicht: Auch wenn niemand Anna etwas verbietet, kann sie ohne Geld, Zeit und Selbstvertrauen nicht Musikerin werden. Freiheit braucht also auch positive Bedingungen, äußere Mittel und innere Fähigkeiten. Freiheit ist mehrdimensional.", "Mittel und Fähigkeiten")
 ],
 2: [
  mc("Grundbegriffe", true, "Was ist der Unterschied zwischen Handlungsfreiheit und Willensfreiheit?", ["Handlungsfreiheit: tun können, was man will. Willensfreiheit: frei bestimmen können, was man überhaupt will", "Beides ist dasselbe", "Handlungsfreiheit betrifft nur Gesetze, Willensfreiheit nur Gefühle", "Willensfreiheit ist eine Form der negativen Freiheit"], "Ein Gefangener hat keine Handlungsfreiheit, kann aber trotzdem frei wollen. Ein Süchtiger kann handeln, sein Wille ist aber nicht frei.", "tun oder wollen"),
  mc("Drei Bedingungen", true, "Was besagt das Prinzip der alternativen Möglichkeiten?", ["Man muss in der Situation tatsächlich auch anders hätte handeln können", "Man muss immer die beste Möglichkeit wählen", "Man muss mindestens zehn Optionen haben", "Man darf sich nie festlegen"], "Freiheit heißt hier nicht nur, dass kein Hindernis da ist, sondern dass echte Optionen verfügbar sind.", "anders können"),
  mc("Drei Bedingungen", true, "Was besagt die Zwangsbedingung?", ["Eine Handlung ist nur frei, wenn sie nicht unter äußerem oder innerem Zwang erfolgt", "Man muss zum Handeln gezwungen werden", "Nur der Staat darf Zwang ausüben", "Zwang macht frei"], "Äußerer Zwang: Drohung, Gewalt. Innerer Zwang: Sucht, Zwangsstörung, extreme Angst.", "Drohung oder Sucht"),
  mc("Drei Bedingungen", true, "Was besagt die Manipulationsbedingung?", ["Der Wille ist nicht frei, wenn er durch verdeckte Beeinflussung so verändert wurde, dass man ihn nur für den eigenen hält", "Man darf andere nicht überreden", "Werbung ist immer verboten", "Jeder Wille ist manipuliert"], "Das Gemeine an Manipulation: Man merkt sie nicht und hält den fremden Willen für den eigenen.", "unbemerkt"),
  mc("Drei Bedingungen", true, "Jemand wird mit einer Waffe bedroht und gibt sein Geld her. Welche Bedingung ist verletzt?", ["Die Zwangsbedingung (äußerer Zwang)", "Die Manipulationsbedingung", "Keine, er hat ja selbst gegeben", "Nur das Prinzip der alternativen Möglichkeiten"], "Er handelt unter Drohung. Formal hätte er sich wehren können, aber die Handlung ist erzwungen.", "Drohung"),
  mc("Drei Bedingungen", false, "Eine Sekte bringt jemanden über Monate unbemerkt dazu, sein Vermögen zu spenden. Welche Bedingung ist verletzt?", ["Die Manipulationsbedingung", "Die Zwangsbedingung", "Keine, er wollte es ja", "Nur die Handlungsfreiheit"], "Er hält den Wunsch für seinen eigenen, er wurde aber gezielt und verdeckt erzeugt.", "verdeckte Steuerung"),
  mc("Einwand", true, "Was ist der Einwand gegen die drei Bedingungen?", ["Unser Wille entsteht in sozialen und kulturellen Kontexten. Familie, Erziehung und Normen prägen ihn, bevor wir wählen", "Der Wille ist immer völlig frei", "Nur Gesetze schränken den Willen ein", "Die Bedingungen gelten nur für Erwachsene"], "Wenn schon die Wünsche geprägt sind, ist fraglich, ob wir wirklich echte Alternativen haben und ob Prägung nicht eine Art unbemerkte Beeinflussung ist.", "luftleerer Raum"),
  rv("Drei Bedingungen", true, "Arbeite die drei Bedingungen der Willensfreiheit heraus und erkläre sie in eigenen Worten mit je einem Gegenbeispiel.", TAB(["Bedingung", "Erklärung", "Gegenbeispiel"], [["Prinzip der alternativen Möglichkeiten", "Ich hätte auch anders handeln können, es gab echte Optionen", "Jemand ist eingesperrt und kann nur bleiben"], ["Zwangsbedingung", "kein äußerer Zwang (Drohung, Gewalt) und kein innerer Zwang (Sucht, Zwangsstörung)", "Erpressung, Spielsucht"], ["Manipulationsbedingung", "der Wille wurde nicht verdeckt von anderen gesteuert, er ist authentisch meiner", "Gehirnwäsche, Sekte, gezielte Propaganda"]]), "Optionen, Zwang, Manipulation"),
  rv("Einwand", true, "Diskutiere, welche Bedingungen aufgrund des Einwands der sozialen Prägung sehr wahrscheinlich nicht gegeben sind.", "<b>Alternative Möglichkeiten:</b> eingeschränkt, weil wir viele Optionen gar nicht als Möglichkeit wahrnehmen, wenn unsere Kultur sie nicht kennt.<br><b>Zwangsbedingung:</b> meist erfüllt, Prägung ist kein Zwang mit Drohung, kann aber inneren Druck erzeugen (Erwartungen der Familie).<br><b>Manipulationsbedingung:</b> am stärksten betroffen, weil Erziehung, Normen und Medien unseren Willen formen, ohne dass wir es merken, ähnlich wie verdeckte Beeinflussung.<br><b>Urteil:</b> Prägung ist aber keine gezielte Manipulation. Wer seine Prägung reflektiert, kann sich zu ihr verhalten. Freiheit ist also eingeschränkt, nicht aufgehoben.", "einzeln durchgehen"),
  rv("Grundbegriffe", false, "Erkläre an einem eigenen Beispiel, dass jemand Handlungsfreiheit, aber keine Willensfreiheit haben kann.", "Ein Raucher kann jederzeit Zigaretten kaufen und rauchen (Handlungsfreiheit). Er will eigentlich aufhören, aber die Sucht bestimmt seinen Willen (innerer Zwang). Er tut, was er will, kann aber nicht wollen, was er wollen möchte.", "Sucht")
 ],
 3: [
  mc("Prägung", true, "Welche Faktoren prägen nach dem Text unsere Persönlichkeit?", ["Biologische Anlagen, frühe Kindheit, soziales Umfeld sowie Kultur und Medien", "Nur die Gene", "Nur die eigenen Entscheidungen", "Nur die Schule"], "Kein Faktor wirkt allein. Anlage und Umwelt wirken zusammen.", "Anlage und Umwelt"),
  mc("Prägung", true, "Was gehört zu den biologischen Voraussetzungen?", ["Gene, Temperament, Hormonhaushalt", "Freunde und Medien", "Bindung zu den Eltern", "Schulnoten"], "Sie legen einen Rahmen fest, z. B. ob jemand eher ruhig oder impulsiv ist, bestimmen aber nicht alles.", "angeboren"),
  mc("Prägung", true, "Warum gilt die frühe Kindheit als besonders prägend?", ["Bindung und erste Erfahrungen formen Urvertrauen, Selbstwertgefühl und Muster, die oft lebenslang bleiben", "Weil Kinder schon alles bewusst entscheiden", "Weil man sich später an nichts erinnert", "Weil dort die Gene entstehen"], "Wer sichere Bindung erlebt, entwickelt eher Selbstvertrauen. Unsichere Bindung kann Ängste prägen.", "Bindung"),
  mc("Gehirn", true, "Was zeigte das Libet-Experiment (1983) nach gängiger Deutung?", ["Das Bereitschaftspotenzial im Gehirn beginnt messbar vor der bewussten Entscheidung", "Menschen entscheiden immer zufällig", "Das Gehirn arbeitet langsamer als der Wille", "Willensfreiheit ist bewiesen"], "Deterministen deuten das so: Das Gehirn entscheidet, das Bewusstsein erfährt es nur. Kritik: Es ging nur um eine einfache Handbewegung, und Libet sah ein Vetorecht des Bewusstseins.", "Gehirn zuerst"),
  mc("Gehirn", false, "Was bedeutet Plastizität des Gehirns?", ["Erfahrungen und Lernen verändern neuronale Verbindungen, das Gehirn bleibt formbar", "Das Gehirn ist aus Kunststoff", "Das Gehirn ist ab der Geburt fertig", "Nur Kinder lernen"], "Daraus folgt: Prägung ist nicht endgültig. Wer anders handelt, verändert auch sein Gehirn.", "formbar"),
  mc("Positionen", true, "Was behauptet der harte Determinismus?", ["Alles ist durch Ursachen festgelegt, deshalb gibt es keine Willensfreiheit", "Der Mensch ist völlig frei von Ursachen", "Freiheit und Ursachen passen zusammen", "Nur Tiere sind determiniert"], "Indeterminismus: Es gibt echte, nicht festgelegte Entscheidungen. Kompatibilismus: Determinismus und Freiheit sind vereinbar.", "alles festgelegt"),
  mc("Positionen", true, "Was meint Peter Bieri mit „bedingter Freiheit“?", ["Der Wille hat Ursachen, ist aber frei, wenn er durch eigenes Überlegen geformt ist und wir uns mit ihm identifizieren", "Freiheit gibt es nur unter Bedingungen des Staates", "Nur wer reich ist, ist frei", "Der Wille ist völlig ohne Ursachen"], "Ein unbedingter Wille, der aus dem Nichts kommt, wäre zufällig und gerade nicht meiner. Freiheit heißt Urheberschaft durch Überlegung.", "Kompatibilismus"),
  rv("Prägung", true, "Fasse in eigenen Worten zusammen, welche Faktoren unsere Persönlichkeit prägen, mit je einem Beispiel.", TAB(["Faktor", "Beispiel"], [["Biologie: Gene, Temperament, Hormone", "angeborene Neigung zu Schüchternheit"], ["frühe Kindheit: Bindung, Erziehung", "sichere Bindung führt zu Selbstvertrauen"], ["soziales Umfeld: Familie, Freunde, Schule", "Gruppendruck beim Rauchen"], ["Kultur und Medien: Werte, Normen, Vorbilder", "Schönheitsideale aus Social Media"]]) + "<p>Das Gehirn ist plastisch: Erfahrungen verändern es, Prägung ist nicht endgültig.</p>", "vier Faktoren"),
  rv("Positionen", true, "Nimm Stellung: Sind wir trotz Prägung frei?", "Pro Unfreiheit: Gene, Kindheit und Umfeld wählen wir nicht, Libet zeigt Gehirnprozesse vor dem bewussten Entschluss. Pro Freiheit: Wir können über unsere Prägung nachdenken, Gründe abwägen und uns ändern (Plastizität). Urteil (Kompatibilismus, Bieri): Freiheit ist bedingt. Sie heißt nicht frei von Ursachen, sondern dass der Wille durch eigenes Überlegen entsteht und wir ihn als unseren anerkennen.", "Pro, Contra, Urteil")
 ],
 4: [
  mc("Absolut", true, "Was ist der Kern der absoluten Straftheorie?", ["Strafe ist Vergeltung für begangenes Unrecht und braucht keinen weiteren Zweck", "Strafe soll Täter bessern", "Strafe soll andere abschrecken", "Strafe soll den Staat finanzieren"], "Punitur, quia peccatum est. Blick in die Vergangenheit, auf die Tat.", "weil"),
  mc("Absolut", true, "Was zeigt Kants Inselbeispiel?", ["Selbst wenn sich eine Inselgesellschaft auflöst, müsste der letzte Mörder noch hingerichtet werden, weil Gerechtigkeit es verlangt", "Strafe ist auf Inseln unnötig", "Mörder sollen auf Inseln verbannt werden", "Strafe dient der Abschreckung anderer"], "Strafe hat für Kant keinen Nutzen als Zweck. Den Menschen nur als Mittel zur Abschreckung zu benutzen, verletzt seine Würde.", "obwohl niemand mehr da ist"),
  mc("Relativ", true, "Was ist der Kern der relativen Straftheorien?", ["Strafe soll künftige Taten verhindern (Prävention)", "Strafe gleicht nur die Schuld aus", "Strafe soll Rache ermöglichen", "Strafe ist sinnlos"], "Punitur, ne peccetur. Blick in die Zukunft. Schon Protagoras (bei Platon): Wer vernünftig straft, straft nicht wegen des Vergangenen, sondern für die Zukunft.", "damit nicht"),
  mc("Relativ", true, "Was meint negative Generalprävention (Feuerbach)?", ["Die Allgemeinheit soll durch Strafandrohung abgeschreckt werden („psychologischer Zwang“)", "Der Täter soll gebessert werden", "Das Vertrauen der Bürger ins Recht soll gestärkt werden", "Der Täter soll weggesperrt werden"], "General = alle. Negativ = abschrecken. Feuerbach: Die Unlust der Strafe soll größer sein als die Lust an der Tat.", "alle, abschrecken"),
  mc("Relativ", true, "Was meint positive Generalprävention?", ["Die Strafe bestätigt die Geltung der Norm und stärkt das Vertrauen der Bürger in die Rechtsordnung", "Der Täter wird resozialisiert", "Der Täter wird abgeschreckt", "Die Allgemeinheit wird bedroht"], "Positiv = etwas aufbauen: Rechtstreue und Normvertrauen.", "Normvertrauen"),
  mc("Relativ", true, "Was meint positive Spezialprävention (Liszt)?", ["Der Täter soll gebessert und resozialisiert werden", "Die Allgemeinheit soll abgeschreckt werden", "Der Täter soll vergolten werden", "Die Norm soll bestätigt werden"], "Spezial = der einzelne Täter. Negative Spezialprävention: Abschreckung des Täters und Sicherung der Allgemeinheit vor ihm (Wegsperren).", "Täter, bessern"),
  mc("Vereinigung", true, "Was gilt im deutschen Strafrecht?", ["Vereinigungstheorie: Die Schuld ist Grundlage der Strafe (§ 46 StGB), Prävention wird zusätzlich berücksichtigt", "Nur Vergeltung", "Nur Abschreckung", "Nur Resozialisierung"], "Die Schuld setzt die Obergrenze, innerhalb davon zählen General- und Spezialprävention. Im Strafvollzug ist Resozialisierung das Ziel (§ 2 StVollzG).", "beides"),
  rv("Relativ", true, "Stelle General- und Spezialprävention in einer Vier-Felder-Tabelle dar.", TAB(["", "negativ", "positiv"], [["Generalprävention (alle)", "Abschreckung der Allgemeinheit (Feuerbach)", "Stärkung des Normvertrauens, Rechtstreue"], ["Spezialprävention (Täter)", "Abschreckung des Täters, Sicherung durch Wegsperren", "Besserung, Resozialisierung (Liszt)"]]), "alle oder Täter"),
  rv("Absolut", true, "Nenne je eine Stärke und Schwäche der absoluten und der relativen Straftheorie.", TAB(["", "Stärke", "Schwäche"], [["absolut", "Strafe ist an die Schuld gebunden, keine überzogenen Strafen, Würde des Täters", "kein Nutzen für die Zukunft, kann wie Rache wirken"], ["relativ", "will künftige Taten verhindern, Resozialisierung hilft Täter und Gesellschaft", "Täter wird als Mittel zur Abschreckung benutzt, Strafe könnte unbegrenzt hoch sein, Abschreckung wirkt oft nicht"]]), "Schuld und Nutzen")
 ],
 5: [
  mc("Jaspers", true, "Worum geht es in Jaspers' „Die Schuldfrage“ (1946)?", ["Um die Frage, in welchem Sinn die Deutschen nach dem Nationalsozialismus schuldig sind, mit vier Schuldbegriffen", "Um das Strafrecht im Kaiserreich", "Um Schuld im Wirtschaftsrecht", "Um die Kriegsschuld am Ersten Weltkrieg"], "Jaspers will die pauschale Kollektivschuld zurückweisen und Schuld genau unterscheiden.", "nach 1945"),
  mc("Vier Schuldbegriffe", true, "Was ist kriminelle Schuld nach Jaspers?", ["Verbrechen gegen eindeutige Gesetze, Instanz ist das Gericht", "Mitverantwortung jedes Bürgers für den Staat", "Schuld vor dem eigenen Gewissen", "Schuld vor Gott"], "Sie wird in einem förmlichen Verfahren nachgewiesen, z. B. Nürnberger Prozesse.", "Gericht"),
  mc("Vier Schuldbegriffe", true, "Was ist politische Schuld?", ["Haftung aller Staatsbürger für die Handlungen ihres Staates, Instanz ist der Wille des Siegers", "Ein Verbrechen gegen ein Gesetz", "Ein Verstoß gegen das eigene Gewissen", "Eine Sünde vor Gott"], "Jeder Bürger muss die Folgen tragen (z. B. Reparationen), auch wenn er persönlich nichts getan hat. Es ist Haftung, keine moralische Schuld.", "Staatsbürger"),
  mc("Vier Schuldbegriffe", true, "Was ist moralische Schuld?", ["Schuld für alle Handlungen, die ich als Einzelner begehe, auch für ausgeführte Befehle. Instanz ist das eigene Gewissen", "Haftung für den Staat", "Ein Verbrechen vor Gericht", "Schuld, nur weil man lebt"], "„Befehl ist Befehl“ entlastet moralisch nicht. Auch Mitlaufen und Wegschauen können moralische Schuld sein.", "Gewissen"),
  mc("Vier Schuldbegriffe", true, "Was ist metaphysische Schuld?", ["Mitverantwortung für jedes Unrecht in der Welt, wenn ich nicht alles tue, um es zu verhindern, Instanz ist Gott allein", "Schuld vor Gericht", "Haftung für Reparationen", "Ein Verstoß gegen die Schulordnung"], "Sie beruht auf der Solidarität aller Menschen. Dass ich noch lebe, wo solches geschah, ist für Jaspers eine untilgbare Schuld.", "Gott"),
  mc("Anwendung", true, "Ein Beamter sagt „Ich habe nur Befehle ausgeführt“ und hat dabei gegen kein Gesetz verstoßen. Welche Schuld bleibt?", ["Moralische Schuld", "Kriminelle Schuld", "Keine Schuld", "Nur metaphysische Schuld"], "Auch wer legal handelt, kann vor seinem Gewissen schuldig sein.", "Gewissen"),
  mc("Anwendung", false, "Was sagt Jaspers zur Kollektivschuld?", ["Ein ganzes Volk kann nicht kriminell oder moralisch schuldig sein, es gibt aber politische Haftung aller Bürger", "Alle Deutschen sind kriminell schuldig", "Niemand ist schuldig", "Nur Hitler ist schuldig"], "Moralische und kriminelle Schuld betreffen immer Einzelne.", "Haftung, nicht Schuld"),
  rv("Vier Schuldbegriffe", true, "Fasse die vier Schuldbegriffe in einer Tabelle zusammen (Was, Instanz, Folge).", TAB(["Schuld", "Was", "Instanz", "Folge"], [["kriminell", "Verbrechen gegen eindeutige Gesetze", "Gericht", "Strafe"], ["politisch", "Handlungen des Staates, für die jeder Bürger mithaftet", "Gewalt und Wille des Siegers", "Haftung, z. B. Reparationen"], ["moralisch", "eigene Handlungen, auch Befehle, Mitlaufen, Wegschauen", "eigenes Gewissen, Gespräch mit Nahestehenden", "Einsicht, Buße, Erneuerung"], ["metaphysisch", "fehlende Solidarität mit allen Menschen, Unrecht nicht verhindert", "Gott allein", "Verwandlung des Selbstbewusstseins"]]), "Was, wer, Folge"),
  rv("Anwendung", true, "Ordne begründet zu: Ein Bürger sah 1938 zu, wie die Synagoge brannte, und tat nichts.", "Keine kriminelle Schuld, er hat kein Gesetz gebrochen. Politische Schuld als Staatsbürger, er haftet mit. Moralische Schuld, wenn er hätte helfen können, ohne sich zu opfern, und aus Feigheit wegsah (Gewissen). Metaphysische Schuld, weil er nicht alles tat, um das Unrecht zu verhindern, und weiterlebte, wo solches geschah.", "alle vier prüfen")
 ],
 6: [
  mc("Grundidee", true, "Was bedeutet Anomie bei Durkheim?", ["Ein Zustand der Regellosigkeit, wenn gesellschaftliche Normen ihre Bindungskraft verlieren", "Eine Form der Demokratie", "Ein Verbrechen gegen den Staat", "Eine psychische Krankheit"], "Griechisch a-nomos: ohne Gesetz. Typisch in Zeiten schnellen Wandels.", "ohne Norm"),
  mc("Grundidee", true, "Was ist Mertons Grundidee?", ["Abweichendes Verhalten entsteht, wenn kulturelle Ziele (z. B. Wohlstand) und legitime Mittel (z. B. Bildung, Arbeit) auseinanderklaffen", "Kriminalität ist angeboren", "Nur Arme werden kriminell", "Gesetze verursachen Kriminalität"], "Die Gesellschaft verspricht allen Erfolg, gibt aber nicht allen die Mittel. Das erzeugt Druck.", "Ziele gegen Mittel"),
  mc("Anpassungsformen", true, "Ziel akzeptiert, legitime Mittel abgelehnt. Welche Anpassungsform?", ["Innovation", "Konformität", "Ritualismus", "Rückzug"], "Beispiel: Betrug, Diebstahl, Drogenhandel, um reich zu werden. Am stärksten mit Kriminalität verbunden.", "+ −"),
  mc("Anpassungsformen", true, "Ziel aufgegeben, Regeln aber streng befolgt. Welche Anpassungsform?", ["Ritualismus", "Innovation", "Rebellion", "Konformität"], "Beispiel: Beamter, der Dienst nach Vorschrift macht und nicht mehr aufsteigen will.", "− +"),
  mc("Anpassungsformen", true, "Ziele und Mittel werden abgelehnt, ohne Ersatz. Welche Form?", ["Rückzug", "Rebellion", "Ritualismus", "Innovation"], "Beispiel: Drogenabhängige, Obdachlose, Aussteiger, die sich aus der Gesellschaft zurückziehen.", "− −"),
  mc("Anpassungsformen", true, "Ziele und Mittel werden abgelehnt und durch neue ersetzt. Welche Form?", ["Rebellion", "Rückzug", "Konformität", "Innovation"], "Beispiel: Revolutionäre, radikale politische Gruppen. Hier kann Gewalt als Mittel für neue Ziele entstehen.", "± ±"),
  mc("Gewalt", false, "Was ist ein Kritikpunkt an der Anomie-Theorie?", ["Sie erklärt nicht, warum die meisten Menschen trotz Druck konform bleiben, und kaum Kriminalität der Oberschicht", "Sie ist zu neu", "Sie gilt nur für Tiere", "Sie leugnet jede Kriminalität"], "Weitere Kritik: Gewalt ohne Bereicherungsziel (z. B. Affekttaten) passt schlecht ins Schema, individuelle Faktoren fehlen.", "nicht alle werden kriminell"),
  rv("Anpassungsformen", true, "Arbeite die fünf Anpassungsformen in einer Tabelle heraus.", TAB(["Form", "Ziel", "Mittel", "Beispiel"], [["Konformität", "+", "+", "Schüler lernt, macht Ausbildung, arbeitet"], ["Innovation", "+", "−", "Betrug, Diebstahl, Drogenhandel"], ["Ritualismus", "−", "+", "Dienst nach Vorschrift"], ["Rückzug", "−", "−", "Sucht, Obdachlosigkeit, Aussteiger"], ["Rebellion", "±", "±", "Revolutionäre, Extremisten"]]), "Ziel, dann Mittel"),
  rv("Gewalt", true, "Erkläre, wie die Anomie-Theorie die Entstehung von Gewalt erklärt.", "Gewalt ist für Merton keine Eigenschaft des Einzelnen, sondern Folge gesellschaftlicher Strukturen. Die Gesellschaft setzt für alle die gleichen Ziele (Wohlstand, Erfolg), gibt aber nicht allen die legitimen Mittel (Bildung, Jobs). Wer blockiert ist, erlebt Druck und Frustration. Bei <b>Innovation</b> greift er zu illegitimen Mitteln, auch zu Gewalt (Raub). Bei <b>Rebellion</b> wird Gewalt Mittel, um die Ordnung zu stürzen. Je größer die Kluft zwischen Ziel und Mitteln, desto höher die Rate abweichenden Verhaltens. Folgerung: Bildungschancen und soziale Teilhabe verbessern, statt nur zu strafen.", "Kluft, Druck, Form")
 ],
 7: [
  mc("Definitivartikel", true, "Was ist Kants Grundthese in „Zum ewigen Frieden“ (1795)?", ["Frieden entsteht nicht von selbst, sondern muss durch Recht gestiftet werden, ein Waffenstillstand ist kein Frieden", "Frieden entsteht durch einen starken Weltherrscher", "Krieg ist natürlich und gut", "Frieden gibt es nur durch Religion"], "Der Naturzustand zwischen Staaten ist ein Kriegszustand, auch wenn gerade nicht gekämpft wird.", "gestiftet"),
  mc("Definitivartikel", true, "Erster Definitivartikel:", ["Die bürgerliche Verfassung in jedem Staat soll republikanisch sein", "Das Völkerrecht soll auf einen Föderalismus freier Staaten gegründet sein", "Das Weltbürgerrecht soll auf Hospitalität beschränkt sein", "Stehende Heere sollen abgeschafft werden"], "Republik: Gewaltenteilung, Freiheit und Gleichheit der Bürger, Bürger stimmen über Krieg ab.", "Verfassung"),
  mc("Definitivartikel", true, "Warum führen Republiken laut Kant seltener Krieg?", ["Weil die Bürger, die die Lasten des Kriegs tragen, selbst darüber entscheiden und es sich gut überlegen", "Weil sie keine Armee haben", "Weil sie reicher sind", "Weil der König es verbietet"], "Die Bürger müssten selbst kämpfen, zahlen und die Verwüstung reparieren.", "wer zahlt, entscheidet"),
  mc("Definitivartikel", true, "Zweiter Definitivartikel:", ["Das Völkerrecht soll auf einen Föderalismus freier Staaten gegründet sein (Friedensbund ohne Weltstaat)", "Jeder Staat soll eine Monarchie sein", "Alle Staaten sollen zu einem Weltstaat verschmelzen", "Jeder darf überall wohnen"], "Ein freiwilliger Bund, der Kriege für immer beenden will, ohne die Souveränität der Staaten aufzuheben. Vorbild für UNO und EU.", "Bund"),
  mc("Definitivartikel", true, "Dritter Definitivartikel:", ["Das Weltbürgerrecht ist auf Bedingungen der allgemeinen Hospitalität (Gastfreundschaft) beschränkt", "Jeder Mensch hat das Recht, überall Bürger zu werden", "Ausländer dürfen nicht einreisen", "Handel ist verboten"], "Besuchsrecht: Fremde dürfen nicht feindselig behandelt werden, haben aber kein Gastrecht auf Dauer.", "Gast"),
  mc("Hobbes und Kant", true, "Wie sichert Hobbes den Frieden?", ["Durch einen allmächtigen Souverän (Leviathan), dem alle ihre Freiheit übertragen, Frieden durch Furcht", "Durch einen freiwilligen Völkerbund", "Durch Handel", "Durch Abschaffung des Staates"], "Hobbes: Im Naturzustand herrscht Krieg aller gegen alle, der Mensch ist dem Menschen ein Wolf.", "Leviathan"),
  mc("Utopie", false, "Welche heutige Einrichtung kommt Kants zweitem Definitivartikel am nächsten?", ["UNO und EU", "Ein Weltstaat", "Die NATO als Militärbündnis gegen einen Feind", "Die Monarchie"], "Kant wollte einen Bund freier Staaten zur Friedenssicherung, keinen Weltstaat.", "Bund freier Staaten"),
  rv("Hobbes und Kant", true, "Vergleiche Hobbes und Kant nach Menschenbild, Grundkonflikt, Rolle der Gewalt, Stabilität des Friedens, Freiheit der Beteiligten und Sicherheitsfaktor.", TAB(["Vergleichspunkt", "Hobbes", "Kant"], [["Menschenbild", "egoistisch, „der Mensch ist dem Menschen ein Wolf“", "vernunftbegabt, aber auch eigennützig („ungesellige Geselligkeit“)"], ["Grundkonflikt", "Naturzustand: Krieg aller gegen alle", "Naturzustand zwischen Staaten ist Kriegszustand"], ["Rolle der Gewalt", "Gewaltmonopol des Souveräns, Frieden durch Angst", "Gewalt wird durch Recht ersetzt"], ["Stabilität des Friedens", "stabil nur, solange der Souverän stark ist", "dauerhaft, weil durch Recht und Institutionen gesichert"], ["Freiheit der Beteiligten", "Bürger geben Freiheit an den Souverän ab", "Bürger bestimmen mit, Staaten bleiben frei im Bund"], ["Sicherheitsfaktor", "Furcht vor Strafe und starker Staat", "Vernunft, Recht, Republik, Handel"]]), "sechs Zeilen"),
  rv("Utopie", true, "Überlege, ob Kants Idee eine Utopie ist.", "<b>Pro Utopie:</b> Es gibt weiter Kriege (Ukraine, Nahost), auch Demokratien führen Kriege gegen Nicht-Demokratien, die UNO ist durch das Vetorecht oft blockiert, Hospitalität wird an Grenzen oft verletzt.<br><b>Contra:</b> UNO und EU setzen den Friedensbund teilweise um, Demokratien führen fast nie gegeneinander Krieg (Theorie des Demokratischen Friedens), in der EU herrscht seit 1945 Frieden, Menschenrechte sind kodifiziert.<br><b>Urteil:</b> Kants Idee ist keine reine Utopie, sondern eine <b>regulative Idee</b>: Ein Ziel, das nie ganz erreicht wird, aber zeigt, in welche Richtung Politik gehen soll, und das schon teilweise verwirklicht ist.", "Pro, Contra, Urteil")
 ]
};
ETH_DAYS.forEach(d => { d.ex = EX[d.n]; });

export const ETH_LESSONS: Record<number, Lesson[]> = {
 1: [
  { t: "Negative Freiheit: Freiheit von", g: "Berlin", k: true, h:
   "<p>Der Philosoph <b>Isaiah Berlin</b> (1909 bis 1997) unterscheidet in seinem Aufsatz „Zwei Freiheitsbegriffe“ (1958) zwei grundsätzlich verschiedene Arten von Freiheit.</p>" +
   "<p>Unter <b>negativer Freiheit</b> versteht er die Abwesenheit von Zwängen oder Hindernissen, die das Handeln eines Menschen einschränken. Frei ist, wem niemand in den Weg tritt. „Negativ“ heißt nicht schlecht, sondern: Freiheit wird über das <b>Fehlen</b> von Eingriffen bestimmt.</p>" +
   LF("Negative Freiheit = Freiheit <b>von</b> etwas: von Zwang, Verboten, Hindernissen.") +
   "<p>Sie kann äußere Lebensumstände betreffen, etwa politische oder gesellschaftliche Zwänge, aber auch innere Zustände, wenn innere Blockaden oder Zwänge das Handeln verhindern.</p>" },
  { t: "Positive Freiheit: Freiheit zu", g: "Berlin", k: true, h:
   "<p><b>Positive Freiheit</b> bezieht sich auf die Fähigkeit des Individuums, Herr über sich selbst zu sein und sein Leben nach eigenen Entscheidungen und Zielen zu gestalten. Sie setzt die Entfaltung und Nutzung der eigenen Fähigkeiten voraus und umfasst damit auch die innere Selbstbestimmung.</p>" +
   LF("Positive Freiheit = Freiheit <b>zu</b> etwas: zur Selbstbestimmung und Selbstverwirklichung.") +
   "<p>Auch sie hat zwei Seiten: <b>äußere Bedingungen</b>, die es ermöglichen, die eigenen Möglichkeiten zu verwirklichen (Geld, Zeit, Bildung), und <b>innere Aspekte</b> wie die Fähigkeit, den eigenen Willen bewusst zu formen und umzusetzen.</p>" +
   LK("Negative Freiheit fragt: <b>Wie weit</b> darf ich ungestört handeln? Positive Freiheit fragt: <b>Wer bestimmt</b> über mein Leben?") },
  { t: "Die vier Felder der Freiheit", g: "Vier Felder", k: true, h:
   "<p>Weil beide Arten eine äußere und eine innere Seite haben, ergibt sich ein mehrdimensionales Bild:</p>" +
   TAB(["", "negativ: Freiheit von", "positiv: Freiheit zu"], [["äußere", "keine politischen oder gesellschaftlichen Zwänge, keine Verbote, keine Gewalt", "äußere Mittel und Möglichkeiten: Geld, Zeit, Bildungsangebote, Infrastruktur"], ["innere", "keine inneren Zwänge oder Blockaden: Sucht, lähmende Angst, Zwangsgedanken", "innere Fähigkeiten: Selbstvertrauen, Wissen, Willenskraft, Selbstreflexion"]]) +
   LX("Zensur verletzt die äußere negative Freiheit. Armut die äußere positive. Spielsucht die innere negative. Fehlendes Selbstvertrauen die innere positive.") },
  { t: "Fallbeispiel Anna", g: "Fall Anna", k: true, h:
   "<p>Anna lebt in einer streng kontrollierten Gesellschaft. Arbeit ist vorgegeben, Freizeit reglementiert, selbst die Kleidung unterliegt Normen. Sie träumt davon, Musikerin zu werden, hat aber kein Geld, keine Zeit und kein Selbstvertrauen. Der ständige Überlebenskampf und ihre Unsicherheit verhindern, dass sie ihre Talente verwirklicht.</p>" +
   TAB(["Faktor", "Art von Freiheit"], [["Gesetze, vorgegebene Arbeit, reglementierte Freizeit, Kleidervorschriften", "äußere negative Freiheit"], ["gesellschaftliche Kontrolle, Zwang zum Überlebenskampf", "äußere negative Freiheit (Zwang von außen)"], ["keine finanziellen Ressourcen, keine Zeit", "äußere positive Freiheit (Mittel fehlen)"], ["fehlendes Selbstvertrauen, innere Unsicherheit", "innere negative Freiheit (Blockade) bzw. innere positive Freiheit (fehlende Fähigkeit zur Selbstbestimmung)"]]) +
   LK("Anna ist in allen vier Feldern eingeschränkt. Ihr Fall zeigt: Es reicht nicht, dass niemand etwas verbietet. Freiheit braucht auch Mittel und innere Stärke.") }
 ],
 2: [
  { t: "Handlungsfreiheit und Willensfreiheit", g: "Grundbegriffe", k: true, h:
   "<p>Die Diskussion um Willensfreiheit kreist klassisch um die Frage, ob ein Mensch <b>wirklich anders hätte wollen und handeln können</b>.</p>" +
   TAB(["", "Handlungsfreiheit", "Willensfreiheit"], [["Frage", "Kann ich tun, was ich will?", "Kann ich frei bestimmen, was ich will?"], ["Gegenteil", "äußere Hindernisse, Gefängnis", "Sucht, Zwang, Manipulation"], ["Beispiel", "Ich darf demonstrieren gehen", "Ich will demonstrieren, weil ich es selbst für richtig halte"]]) },
  { t: "Die drei Bedingungen", g: "Drei Bedingungen", k: true, h:
   "<p><b>1. Prinzip der alternativen Möglichkeiten.</b> Ein Mensch muss in einer konkreten Entscheidungssituation tatsächlich zwischen verschiedenen Optionen wählen können. Freiheit bedeutet hier nicht nur das Fehlen äußerer Hindernisse, sondern die reale Verfügbarkeit verschiedener Handlungsoptionen.</p>" +
   "<p><b>2. Zwangsbedingung.</b> Eine Handlung ist nur dann frei, wenn sie nicht unter Zwang erfolgt. Gemeint ist äußerer Zwang (Drohung, Gewalt, Erpressung) und innerer Zwang (Sucht, Zwangsstörung, überwältigende Angst). Wer unter psychischem Druck handelt, folgt nicht seinem eigenen Willen.</p>" +
   "<p><b>3. Manipulationsbedingung.</b> Auch ohne direkten Zwang ist ein Wille nicht frei, wenn er durch subtile Eingriffe, verdeckte Beeinflussung oder Steuerung so verändert wurde, dass die Person ihn zwar für den eigenen hält, er aber nicht ihr authentischer Wille ist.</p>" +
   LK("Optionen haben, nicht gezwungen sein, nicht manipuliert sein. Erst wenn alle drei erfüllt sind, gilt der Wille als frei.") },
  { t: "Der Einwand der sozialen Prägung", g: "Einwand", k: true, h:
   "<p>Gegen die drei Bedingungen lässt sich ein grundlegender Einwand formulieren: Menschen entwickeln ihren Willen nicht im luftleeren Raum, sondern innerhalb sozialer und kultureller Kontexte. Familie, Erziehung, gesellschaftliche Normen und kollektive Wertvorstellungen prägen, welche Wünsche wir überhaupt haben und welche Optionen wir für möglich halten.</p>" +
   TAB(["Bedingung", "Was der Einwand zeigt"], [["alternative Möglichkeiten", "eingeschränkt: Was die Kultur nicht kennt, sehen wir gar nicht als Option"], ["Zwangsbedingung", "meist erfüllt, aber Erwartungen können inneren Druck erzeugen"], ["Manipulationsbedingung", "am stärksten angegriffen: Prägung formt unseren Willen, ohne dass wir es merken"]]) +
   LX("Jemand wird Arzt wie seine Eltern und hält das für seine freie Wahl. Ob er ohne diese Familie überhaupt daran gedacht hätte, ist offen.") +
   LK("Prägung ist keine gezielte Manipulation. Wer seine Prägung erkennt und reflektiert, gewinnt Freiheit zurück.") }
 ],
 3: [
  { t: "Was prägt uns?", g: "Prägung", k: true, h:
   "<p>Lange galt der Charakter eines Menschen als frei gewählt. Heute weiß man, dass viele Faktoren unsere Persönlichkeit formen, lange bevor wir bewusst entscheiden.</p>" +
   TAB(["Faktor", "Was gemeint ist"], [["Biologische Voraussetzungen", "Gene, Temperament, Intelligenz, Hormonhaushalt legen einen Rahmen fest"], ["Frühe Kindheit", "Bindung zu den Eltern, Urvertrauen, Selbstwertgefühl, erste Erfahrungen"], ["Soziales Umfeld", "Familie, Freunde, Schule, Gruppendruck, Vorbilder"], ["Kultur und Medien", "Werte, Normen, Religion, Sprache, Rollenbilder, Social Media"]]) +
   LK("Anlage und Umwelt wirken zusammen. Kein Faktor bestimmt allein.") },
  { t: "Das Gehirn", g: "Gehirn", k: true, h:
   "<p>Das Gehirn ist <b>plastisch</b>: Erfahrungen und Lernen verändern neuronale Verbindungen ein Leben lang. Prägung ist also nicht endgültig.</p>" +
   "<p><b>Libet-Experiment (1983):</b> Versuchspersonen sollten spontan die Hand bewegen und den Zeitpunkt ihres Entschlusses angeben. Das <b>Bereitschaftspotenzial</b> im Gehirn begann messbar etwa 0,35 Sekunden vor dem bewussten Entschluss. Viele Neurowissenschaftler (z. B. Gerhard Roth, Wolf Singer) folgern: Das Gehirn entscheidet, das Bewusstsein erfährt es nur.</p>" +
   LX("Kritik: Es ging nur um eine einfache, bedeutungslose Bewegung, nicht um überlegte Entscheidungen. Libet selbst sah ein Vetorecht des Bewusstseins, das die Handlung noch stoppen kann.") },
  { t: "Drei Positionen zur Willensfreiheit", g: "Positionen", k: true, h:
   TAB(["Position", "These", "Freiheit?"], [["Harter Determinismus", "Alles hat Ursachen und ist festgelegt", "nein, Freiheit ist Illusion"], ["Indeterminismus", "Es gibt Entscheidungen, die nicht festgelegt sind", "ja, aber Gefahr: Zufall ist auch nicht frei"], ["Kompatibilismus", "Determinismus und Freiheit passen zusammen", "ja, als bedingte Freiheit"]]) +
   "<p><b>Peter Bieri</b> (Das Handwerk der Freiheit, 2001): Ein unbedingter Wille, der aus dem Nichts kommt, wäre zufällig und gerade nicht meiner. Frei ist ein Wille, der durch mein eigenes Überlegen und Urteilen entstanden ist und mit dem ich mich identifizieren kann. Freiheit ist <b>bedingt</b>.</p>" +
   LK("Bedingte Freiheit: Mein Wille hat Ursachen, aber ich kann sie prüfen, mich zu ihnen verhalten und so Urheber meines Willens werden.") }
 ],
 4: [
  { t: "Warum strafen wir?", g: "Absolut", k: true, h:
   "<p>Strafe fügt einem Menschen bewusst ein Übel zu: Freiheitsentzug, Geldstrafe. Das muss gerechtfertigt werden. Die Straftheorien geben zwei Grundantworten.</p>" +
   TAB(["", "absolute Theorie", "relative Theorien"], [["Leitsatz", "punitur, quia peccatum est (weil Unrecht geschah)", "punitur, ne peccetur (damit kein Unrecht geschieht)"], ["Blick", "in die Vergangenheit, auf die Tat", "in die Zukunft, auf die Folgen"], ["Zweck", "keiner außer Gerechtigkeit", "Prävention"], ["Vertreter", "Kant, Hegel", "Protagoras (bei Platon), Seneca, Feuerbach, Liszt"]]) },
  { t: "Absolute Theorie: Vergeltung", g: "Absolut", k: true, h:
   "<p><b>Immanuel Kant</b> (Metaphysik der Sitten, 1797): Strafe ist ein kategorischer Imperativ. Sie darf nie nur als Mittel für einen anderen Zweck verhängt werden, sondern nur, weil jemand ein Verbrechen begangen hat. Sonst würde man den Menschen als bloßes Mittel benutzen und seine Würde verletzen. Maß ist das <b>Wiedervergeltungsrecht</b> (ius talionis): Gleiches mit Gleichem.</p>" +
   LX("Inselbeispiel: Auch wenn sich ein Volk auf einer Insel auflöst und in alle Welt zerstreut, müsste vorher der letzte Mörder hingerichtet werden, damit jeder bekommt, was seine Taten wert sind.") +
   "<p><b>Hegel:</b> Das Verbrechen ist die Negation des Rechts, die Strafe die Negation der Negation. Sie stellt das Recht wieder her und ehrt den Täter als vernünftiges Wesen.</p>" },
  { t: "Relative Theorien: Prävention", g: "Relativ", k: true, h:
   "<p>Schon <b>Protagoras</b> sagt in Platons Dialog: Niemand, der vernünftig straft, straft wegen des Vergangenen, denn das Geschehene kann nicht ungeschehen gemacht werden, sondern um der Zukunft willen.</p>" +
   TAB(["", "negativ", "positiv"], [["Generalprävention (Allgemeinheit)", "Abschreckung aller durch Strafandrohung. <b>Feuerbach</b>: „psychologischer Zwang“, die Unlust der Strafe soll größer sein als die Lust an der Tat", "Stärkung des Vertrauens in die Rechtsordnung, Normbestätigung, Rechtstreue"], ["Spezialprävention (Täter)", "Abschreckung des Täters, Sicherung der Allgemeinheit (Wegsperren)", "Besserung und Resozialisierung. <b>Franz von Liszt</b>, Marburger Programm 1882"]]) +
   LK("General = alle. Spezial = der Täter. Negativ = abschrecken oder sichern. Positiv = aufbauen.") },
  { t: "Vereinigungstheorie und Bewertung", g: "Vereinigung", k: true, h:
   "<p>Das deutsche Strafrecht verbindet beide Ansätze (<b>Vereinigungstheorie</b>). § 46 StGB: „Die Schuld des Täters ist Grundlage für die Zumessung der Strafe. Die Wirkungen, die von der Strafe für das künftige Leben des Täters in der Gesellschaft zu erwarten sind, sind zu berücksichtigen.“ Im Vollzug ist Resozialisierung das Ziel.</p>" +
   TAB(["", "Stärke", "Schwäche"], [["absolut", "Schuld begrenzt die Strafe, Würde des Täters", "kein Nutzen, wirkt wie Rache"], ["Generalprävention", "schützt die Gesellschaft", "Täter als Mittel, Abschreckung wirkt oft nicht (Affekttaten)"], ["Spezialprävention", "hilft dem Täter, senkt Rückfälle", "Strafe könnte unbegrenzt lang sein, bis der Täter „gebessert“ ist"]]) }
 ],
 5: [
  { t: "Jaspers: Die Schuldfrage", g: "Jaspers", k: true, h:
   "<p><b>Karl Jaspers</b> (1883 bis 1969), Philosoph und Psychiater, hielt 1945/46 in Heidelberg Vorlesungen, die 1946 als „Die Schuldfrage“ erschienen. Er fragt, in welchem Sinn die Deutschen nach den NS-Verbrechen schuldig sind. Statt pauschaler Kollektivschuld unterscheidet er <b>vier Schuldbegriffe</b>.</p>" +
   LK("Ein ganzes Volk kann nicht kriminell oder moralisch schuldig sein. Es gibt aber eine politische Haftung aller Bürger.") },
  { t: "Die vier Schuldbegriffe", g: "Vier Schuldbegriffe", k: true, h:
   TAB(["Schuld", "Was", "Instanz", "Folge"], [["<b>kriminell</b>", "Handlungen, die objektiv nachweisbar gegen eindeutige Gesetze verstoßen", "das Gericht im förmlichen Verfahren", "Strafe"], ["<b>politisch</b>", "Handlungen der Staatsmänner und der Staatsbürgerschaft. Jeder Bürger haftet für die Folgen der Taten seines Staates, unter dessen Ordnung er lebt", "Gewalt und Wille des Siegers, innen- und außenpolitisch", "Haftung, z. B. Reparationen, Verlust von Macht"], ["<b>moralisch</b>", "alle Handlungen, die ich als Einzelner begehe, auch politische und militärische. Befehl ist Befehl gilt nicht", "das eigene Gewissen, Kommunikation mit Freunden und Nächsten", "Einsicht, Buße, Erneuerung"], ["<b>metaphysisch</b>", "Solidarität zwischen Menschen als Menschen: Jeder ist mitverantwortlich für alles Unrecht, besonders in seiner Gegenwart, wenn er nicht alles tut, um es zu verhindern", "Gott allein", "Verwandlung des menschlichen Selbstbewusstseins"]]) +
   LX("Dass ich noch lebe, wenn solches geschehen ist, legt mir laut Jaspers eine Schuld auf, die nicht juristisch, politisch oder moralisch fassbar ist: die metaphysische Schuld.") },
  { t: "Anwenden", g: "Anwendung", h:
   TAB(["Fall", "Schuld"], [["Ein KZ-Wächter tötet Häftlinge", "kriminell (und moralisch)"], ["Ein Bürger wählte 1933 die NSDAP", "politisch (und moralisch)"], ["Ein Nachbar schaut beim Abtransport weg", "moralisch"], ["Jemand überlebt, während andere ermordet werden", "metaphysisch"]]) +
   LK("Die Begriffe schließen sich nicht aus. Ein Fall kann mehrere Schuldarten enthalten, prüfe immer alle vier.") }
 ],
 6: [
  { t: "Anomie bei Durkheim und Merton", g: "Grundidee", k: true, h:
   "<p>Die Anomie-Theorie wurde ursprünglich von <b>Émile Durkheim</b> entwickelt und von <b>Robert K. Merton</b> (1938) weitergeführt. Durkheim versteht unter Anomie einen Zustand der Regellosigkeit, in dem soziale Normen ihre Bindungskraft verlieren.</p>" +
   "<p>Merton bietet eine soziologische Erklärung für abweichendes Verhalten, Kriminalität und Gewalt. Er geht davon aus, dass soziale Spannungen entstehen, wenn gesellschaftlich oder kulturell vorgegebene <b>Ziele</b> (z. B. materieller Wohlstand, beruflicher Erfolg) nicht für alle mit den <b>legitimen Mitteln</b> (Bildung, Arbeit) erreichbar sind.</p>" +
   LF("Kluft zwischen kulturellen Zielen und legitimen Mitteln → Druck → individuelle Anpassungsformen") },
  { t: "Die fünf Anpassungsformen", g: "Anpassungsformen", k: true, h:
   TAB(["Form", "Ziel", "Mittel", "Erklärung", "Beispiel"], [["1. Konformität", "+", "+", "akzeptiert Ziele und legitime Mittel, häufigste Form", "lernen, arbeiten, sparen"], ["2. Innovation", "+", "−", "will das Ziel, nutzt aber illegitime Mittel, wenn legale versperrt sind", "Betrug, Diebstahl, Drogenhandel"], ["3. Ritualismus", "−", "+", "gibt das Ziel auf, hält aber strikt an Regeln fest", "Dienst nach Vorschrift"], ["4. Rückzug", "−", "−", "lehnt Ziele und Mittel ab und zieht sich zurück", "Sucht, Obdachlosigkeit"], ["5. Rebellion", "±", "±", "lehnt Ziele und Mittel ab und will neue durchsetzen", "Revolutionäre, Extremisten"]]) +
   LK("Innovation und Rebellion hängen am stärksten mit Kriminalität und Gewalt zusammen.") },
  { t: "Gewalt erklären und Kritik", g: "Gewalt", k: true, h:
   "<p>Die Theorie erklärt Gewalt nicht als individuelle Fehlleistung, sondern als Reaktion auf strukturelle Ungleichheiten und soziale Spannungen. Wenn das Gefühl der Benachteiligung und der Druck zu groß werden, greifen manche zu illegitimen Mitteln, auch zu Gewalt. In Gesellschaften, die Erfolg stark betonen, aber wenig Aufstiegschancen bieten, ist die Rate abweichenden Verhaltens höher.</p>" +
   "<p><b>Kritik:</b> Erklärt nicht, warum die meisten Benachteiligten konform bleiben. Kriminalität der Oberschicht (Wirtschaftskriminalität) passt schlecht. Affektgewalt ohne Ziel wird kaum erfasst. Persönliche Faktoren fehlen.</p>" +
   LX("Folgerung für die Politik: Chancengleichheit in Bildung und Arbeit senkt nach Merton die Kriminalität besser als härtere Strafen.") }
 ],
 7: [
  { t: "Kant: Zum ewigen Frieden (1795)", g: "Definitivartikel", k: true, h:
   "<p>Kant schrieb kurz nach der Französischen Revolution, mitten in den europäischen Koalitionskriegen, nach dem Frieden von Basel. Seine These: Frieden entsteht nicht von selbst und nicht aus Angst, sondern muss durch <b>Recht und Vernunft</b> hergestellt werden. Ein bloßer Waffenstillstand ist kein Frieden. Der Naturzustand zwischen Staaten ist ein Kriegszustand.</p>" +
   TAB(["Definitivartikel", "Inhalt"], [["1. Republikanische Verfassung", "Jeder Staat soll eine Republik sein: Freiheit, Gleichheit, Gewaltenteilung. Die Bürger, die die Lasten tragen, entscheiden über Krieg und werden sich ein so schlimmes Spiel gut überlegen."], ["2. Föderalismus freier Staaten", "Das Völkerrecht soll auf einen freiwilligen Friedensbund freier Staaten gegründet sein, der alle Kriege für immer beendet. Kein Weltstaat, die Staaten bleiben souverän."], ["3. Weltbürgerrecht", "Beschränkt auf allgemeine Hospitalität: Fremde dürfen nicht feindselig behandelt werden (Besuchsrecht, kein Gastrecht auf Dauer)."]]) +
   LK("Republik nach innen, Bund zwischen Staaten, Gastrecht für alle Menschen.") },
  { t: "Hobbes und Kant im Vergleich", g: "Hobbes und Kant", k: true, h:
   "<p><b>Thomas Hobbes</b> (Leviathan, 1651): Im Naturzustand herrscht Krieg aller gegen alle, der Mensch ist dem Menschen ein Wolf. Frieden entsteht nur, wenn alle ihre Freiheit einem allmächtigen Souverän übertragen, der durch Furcht Ordnung schafft.</p>" +
   TAB(["Vergleichspunkt", "Hobbes", "Kant"], [["Menschenbild", "egoistisch, ängstlich, machtgierig", "vernunftbegabt, aber eigennützig (ungesellige Geselligkeit)"], ["Grundkonflikt", "Krieg aller gegen alle im Naturzustand", "Kriegszustand zwischen Staaten ohne Recht"], ["Rolle der Gewalt", "Gewaltmonopol des Souveräns, Frieden durch Angst", "Gewalt wird durch Recht ersetzt"], ["Stabilität des Friedens", "nur solange der Souverän stark ist", "dauerhaft durch Recht und Institutionen"], ["Freiheit der Beteiligten", "Bürger geben ihre Freiheit ab", "Bürger und Staaten bleiben frei"], ["Sicherheitsfaktor", "Furcht vor Strafe, starker Staat", "Vernunft, Recht, Republik, Handelsgeist"]]) },
  { t: "Utopie oder nicht?", g: "Utopie", k: true, h:
   TAB(["Pro Utopie", "Contra Utopie"], [["Kriege gibt es weiterhin (Ukraine, Nahost)", "UNO (1945) und EU setzen den Friedensbund teilweise um"], ["UNO-Sicherheitsrat durch Veto oft blockiert", "Demokratien führen kaum gegeneinander Krieg (Demokratischer Frieden)"], ["Viele Staaten sind keine Republiken", "In der EU herrscht seit 1945 Frieden"], ["Hospitalität wird an Grenzen oft verletzt", "Menschenrechte und Völkerrecht sind kodifiziert"]]) +
   LK("Urteil: Kants Idee ist eine <b>regulative Idee</b>. Sie wird nie ganz erreicht, zeigt aber die Richtung und ist teilweise schon Wirklichkeit.") }
 ]
};

export const ETH_REVIEW: Record<number, Review> = {
 1: { points: ["Negative Freiheit = Freiheit von Zwang, positive Freiheit = Freiheit zur Selbstbestimmung.", "Beide haben eine äußere und eine innere Seite: vier Felder.", "Anna: Gesetze = äußere negative, Geld und Zeit = äußere positive, Selbstvertrauen = innere."], q: [
  { t: "mc", q: "„Freiheit zu“ ist bei Berlin …", o: ["positive Freiheit", "negative Freiheit", "Handlungsfreiheit"], a: 0, s: "Selbstbestimmung." },
  { t: "mc", q: "Spielsucht schränkt welche Freiheit ein?", o: ["innere negative", "äußere negative", "äußere positive"], a: 0, s: "Innerer Zwang." },
  { t: "mc", q: "Annas fehlendes Geld betrifft …", o: ["die äußere positive Freiheit", "die innere negative Freiheit", "keine Freiheit"], a: 0, s: "Mittel fehlen." }
 ] },
 2: { points: ["Drei Bedingungen: alternative Möglichkeiten, kein Zwang, keine Manipulation.", "Zwang kann äußer (Drohung) oder inner (Sucht) sein.", "Einwand: Der Wille entsteht in sozialen Kontexten und ist geprägt."], q: [
  { t: "mc", q: "„Ich hätte auch anders handeln können“ ist …", o: ["das Prinzip der alternativen Möglichkeiten", "die Zwangsbedingung", "die Manipulationsbedingung"], a: 0, s: "Echte Optionen." },
  { t: "mc", q: "Gehirnwäsche verletzt vor allem …", o: ["die Manipulationsbedingung", "die Zwangsbedingung", "die Handlungsfreiheit"], a: 0, s: "Verdeckte Steuerung." },
  { t: "mc", q: "Welche Bedingung greift der Prägungs-Einwand am stärksten an?", o: ["Manipulationsbedingung", "Zwangsbedingung", "keine"], a: 0, s: "Prägung formt den Willen unbemerkt." }
 ] },
 3: { points: ["Prägung: Biologie, frühe Kindheit, soziales Umfeld, Kultur und Medien.", "Libet: Bereitschaftspotenzial vor dem bewussten Entschluss.", "Kompatibilismus (Bieri): Freiheit ist bedingt, nicht ursachenlos."], q: [
  { t: "mc", q: "Determinismus und Freiheit sind vereinbar sagt der …", o: ["Kompatibilismus", "harte Determinismus", "Indeterminismus"], a: 0, s: "Bieri." },
  { t: "mc", q: "Was kam bei Libet zuerst?", o: ["Bereitschaftspotenzial", "bewusster Entschluss", "Handbewegung"], a: 0, s: "Ca. 0,35 s vor dem Entschluss." },
  { t: "mc", q: "Plastizität heißt:", o: ["Das Gehirn bleibt durch Erfahrung formbar", "Das Gehirn ist fest", "Gene ändern sich"], a: 0, s: "Prägung ist nicht endgültig." }
 ] },
 4: { points: ["Absolut (Kant, Hegel): Strafe, weil Unrecht geschah, Vergeltung.", "Relativ: Strafe, damit kein Unrecht geschieht. General (alle) und Spezial (Täter), je negativ und positiv.", "Deutschland: Vereinigungstheorie, § 46 StGB."], q: [
  { t: "mc", q: "Feuerbachs „psychologischer Zwang“ ist …", o: ["negative Generalprävention", "positive Spezialprävention", "Vergeltung"], a: 0, s: "Abschreckung aller." },
  { t: "mc", q: "Resozialisierung ist …", o: ["positive Spezialprävention", "negative Generalprävention", "absolute Theorie"], a: 0, s: "Liszt." },
  { t: "mc", q: "Das Inselbeispiel stammt von …", o: ["Kant", "Feuerbach", "Liszt"], a: 0, s: "Vergeltung ohne Zweck." }
 ] },
 5: { points: ["Kriminell (Gericht), politisch (Sieger, Haftung), moralisch (Gewissen), metaphysisch (Gott).", "Keine Kollektivschuld, aber kollektive politische Haftung.", "Befehl ist Befehl entlastet moralisch nicht."], q: [
  { t: "mc", q: "Instanz der moralischen Schuld:", o: ["das eigene Gewissen", "das Gericht", "Gott allein"], a: 0, s: "Gewissen." },
  { t: "mc", q: "Reparationen sind Folge der …", o: ["politischen Schuld", "kriminellen Schuld", "metaphysischen Schuld"], a: 0, s: "Haftung." },
  { t: "mc", q: "Schuld aus fehlender Solidarität aller Menschen:", o: ["metaphysisch", "moralisch", "kriminell"], a: 0, s: "Instanz: Gott." }
 ] },
 6: { points: ["Anomie: Normen verlieren ihre Kraft (Durkheim).", "Merton: Kluft zwischen Zielen und legitimen Mitteln erzeugt Druck.", "Konformität, Innovation, Ritualismus, Rückzug, Rebellion."], q: [
  { t: "mc", q: "Ziel ja, Mittel nein:", o: ["Innovation", "Ritualismus", "Rückzug"], a: 0, s: "+ −" },
  { t: "mc", q: "Dienst nach Vorschrift ohne Ziel:", o: ["Ritualismus", "Konformität", "Rebellion"], a: 0, s: "− +" },
  { t: "mc", q: "Neue Ziele und neue Mittel:", o: ["Rebellion", "Innovation", "Rückzug"], a: 0, s: "± ±" }
 ] },
 7: { points: ["1795, Frieden muss gestiftet werden, Waffenstillstand ist kein Frieden.", "Republik, Föderalismus freier Staaten, Weltbürgerrecht (Hospitalität).", "Hobbes: Frieden durch Furcht vor dem Leviathan. Kant: Frieden durch Recht."], q: [
  { t: "mc", q: "Zweiter Definitivartikel:", o: ["Föderalismus freier Staaten", "Republikanische Verfassung", "Hospitalität"], a: 0, s: "Friedensbund." },
  { t: "mc", q: "Bei Hobbes sichert den Frieden …", o: ["der Leviathan durch Furcht", "ein Völkerbund", "der Handel"], a: 0, s: "Gewaltmonopol." },
  { t: "mc", q: "Hospitalität bedeutet:", o: ["Besuchsrecht, nicht feindselig behandelt werden", "Recht auf Staatsbürgerschaft überall", "Grenzen schließen"], a: 0, s: "Weltbürgerrecht." }
 ] }
};

export const ETH_TIPS: Record<string, string> = Object.fromEntries(ETH_DAYS.flatMap(d => (d.ex as Ex[]).map((e, i) => [d.n + "." + i, e.tip || "Schau in „Erst verstehen“."])));

export const ETH_REVIEW_TIPS: Record<string, string> = {
 "1.0": "zu etwas", "1.1": "Sucht", "1.2": "Mittel",
 "2.0": "anders können", "2.1": "unbemerkt", "2.2": "unbemerkt geformt",
 "3.0": "vereinbar", "3.1": "Gehirn zuerst", "3.2": "formbar",
 "4.0": "alle abschrecken", "4.1": "Täter bessern", "4.2": "Königsberg",
 "5.0": "innen", "5.1": "Haftung", "5.2": "Gott",
 "6.0": "+ −", "6.1": "− +", "6.2": "± ±",
 "7.0": "Bund", "7.1": "Furcht", "7.2": "Gast"
};

export const ETH_CHECK: Record<number, Ex[]> = {
 1: [
  mc("Berlin", true, "Welche Aussage beschreibt negative Freiheit?", ["Niemand hindert mich durch Verbote oder Zwang an meinem Handeln", "Ich habe genug Geld, um meinen Traum zu verwirklichen", "Ich habe das Selbstvertrauen, aufzutreten", "Ich setze mir eigene Lebensziele"], "Negativ = Freiheit von Eingriffen. Die anderen Antworten beschreiben positive Freiheit.", "von"),
  mc("Berlin", true, "Welche Frage stellt die positive Freiheit?", ["Wer bestimmt über mein Leben?", "Wie weit darf ich ungestört handeln?", "Welche Gesetze gibt es?", "Wer ist schuld?"], "Negative Freiheit fragt: Wie groß ist der Bereich, in dem mich niemand stört?", "Herr über sich"),
  mc("Vier Felder", true, "Zensur der Presse betrifft …", ["die äußere negative Freiheit", "die innere negative Freiheit", "die äußere positive Freiheit", "die innere positive Freiheit"], "Ein äußeres Verbot durch den Staat.", "Verbot von außen"),
  mc("Vier Felder", true, "Kostenlose Schulbildung erweitert vor allem …", ["die äußere positive Freiheit", "die äußere negative Freiheit", "die innere negative Freiheit", "keine Freiheit"], "Sie gibt Mittel, Ziele zu verwirklichen.", "Mittel"),
  mc("Vier Felder", true, "Wissen und Selbstvertrauen gehören zur …", ["inneren positiven Freiheit", "äußeren negativen Freiheit", "äußeren positiven Freiheit", "Handlungsfreiheit"], "Innere Fähigkeiten zur Selbstbestimmung.", "in mir, ermöglicht"),
  mc("Vier Felder", true, "Lähmende Angst vor Menschenmengen betrifft …", ["die innere negative Freiheit", "die äußere negative Freiheit", "die äußere positive Freiheit", "keine Freiheit"], "Ein inneres Hindernis.", "Blockade"),
  mc("Fall Anna", true, "Annas Kleidervorschriften ordnet man zu …", ["äußere negative Freiheit", "innere positive Freiheit", "äußere positive Freiheit", "innere negative Freiheit"], "Staatliche Norm von außen.", "Staat"),
  mc("Fall Anna", true, "Dass Anna keine Zeit hat, zu üben, gehört zu …", ["äußere positive Freiheit", "innere negative Freiheit", "äußere negative Freiheit", "keiner Freiheit"], "Zeit ist ein äußeres Mittel.", "Mittel"),
  rv("Berlin", true, "Erkläre negative und positive Freiheit nach Berlin in je zwei Sätzen.", "Negative Freiheit ist Freiheit von Zwängen und Hindernissen. Frei ist, wem niemand im Weg steht. Positive Freiheit ist die Freiheit zur Selbstbestimmung. Frei ist, wer Herr über sich ist und eigene Ziele mit eigenen Fähigkeiten und Mitteln verwirklichen kann.", "von und zu"),
  rv("Vier Felder", true, "Nenne für jede der vier Arten von Freiheit ein Beispiel, das sie ermöglicht oder einschränkt.", "Äußere negative: Meinungsfreiheit (ermöglicht) / Ausgangssperre (schränkt ein). Innere negative: Sucht schränkt ein. Äußere positive: BAföG ermöglicht Studium / Armut schränkt ein. Innere positive: Selbstvertrauen und Wissen ermöglichen Selbstbestimmung.", "vier Felder"),
  rv("Fall Anna", true, "Ordne drei Faktoren aus dem Fall Anna begründet zu.", "Kleidervorschriften und vorgegebene Arbeit: äußere negative Freiheit, weil der Staat von außen Hindernisse setzt. Fehlendes Geld und keine Zeit: äußere positive Freiheit, weil ihr die Mittel fehlen. Fehlendes Selbstvertrauen: innere Freiheit, weil ein inneres Hindernis sie blockiert und ihr die Fähigkeit fehlt, ihren Willen umzusetzen.", "Faktor, Art, weil"),
  rv("Berlin", false, "Begründe, warum Anna trotz eines Wegfalls aller Gesetze noch nicht frei wäre.", "Dann wäre nur ihre äußere negative Freiheit hergestellt. Ihr fehlen weiter Geld und Zeit (äußere positive) und Selbstvertrauen (innere). Ohne Mittel und innere Stärke kann sie ihre Ziele nicht verwirklichen. Freiheit ist mehrdimensional.", "positive Seite fehlt")
 ],
 2: [
  mc("Grundbegriffe", true, "Ein Gefangener will fliehen, kann aber nicht. Was fehlt ihm?", ["Handlungsfreiheit", "Willensfreiheit", "beides nicht", "nur positive Freiheit"], "Sein Wille kann frei sein, nur die Umsetzung ist blockiert.", "tun"),
  mc("Grundbegriffe", true, "Ein Spielsüchtiger kann spielen, will aber eigentlich aufhören. Was fehlt ihm?", ["Willensfreiheit", "Handlungsfreiheit", "nichts", "nur äußere Freiheit"], "Innerer Zwang bestimmt seinen Willen.", "wollen"),
  mc("Drei Bedingungen", true, "Welche drei Bedingungen der Willensfreiheit gibt es?", ["Alternative Möglichkeiten, Zwangsbedingung, Manipulationsbedingung", "Freiheit, Gleichheit, Brüderlichkeit", "Gene, Kindheit, Umfeld", "Ziel, Mittel, Anpassung"], "Optionen, kein Zwang, keine Manipulation.", "OZM"),
  mc("Drei Bedingungen", true, "Welcher Fall verletzt die Zwangsbedingung durch inneren Zwang?", ["Eine Person mit Waschzwang muss sich ständig die Hände waschen", "Ein Bankräuber bedroht den Kassierer", "Eine Werbung beeinflusst unbemerkt", "Jemand hat nur eine Möglichkeit"], "Zwangsstörung, Sucht, Panik sind innere Zwänge. Die Bedrohung wäre äußerer Zwang.", "innen"),
  mc("Drei Bedingungen", true, "Was unterscheidet Manipulation von Zwang?", ["Bei Manipulation merkt man den Eingriff nicht und hält den Willen für den eigenen", "Manipulation ist immer gewaltsam", "Zwang ist immer unbemerkt", "Es gibt keinen Unterschied"], "Wer gezwungen wird, weiß, dass er nicht will. Wer manipuliert wird, glaubt zu wollen.", "unbemerkt"),
  mc("Drei Bedingungen", true, "Das Prinzip der alternativen Möglichkeiten verlangt …", ["echte, real verfügbare Handlungsoptionen", "nur das Fehlen von Verboten", "die beste Entscheidung", "eine Begründung vor Gericht"], "Nicht nur keine Hindernisse, sondern reale Optionen.", "anders können"),
  mc("Einwand", true, "Was prägt nach dem Einwand unseren Willen?", ["Familie, Erziehung, gesellschaftliche Normen und kollektive Werte", "Nur unsere Gene", "Nur der Zufall", "Nur der Staat"], "Der Wille entsteht nicht im luftleeren Raum.", "Kontext"),
  mc("Einwand", false, "Warum ähnelt soziale Prägung der Manipulation?", ["Weil sie unseren Willen formt, ohne dass wir es bemerken", "Weil sie mit Gewalt arbeitet", "Weil sie gezielt von einer Person gesteuert wird", "Weil sie verboten ist"], "Unterschied: Prägung ist meist nicht gezielt und nicht böswillig.", "unbemerkt"),
  rv("Drei Bedingungen", true, "Erkläre die drei Bedingungen der Willensfreiheit in eigenen Worten.", "1. Alternative Möglichkeiten: Ich muss in der Situation wirklich auch anders handeln können. 2. Zwangsbedingung: Ich handle weder unter äußerem Zwang (Drohung) noch unter innerem Zwang (Sucht). 3. Manipulationsbedingung: Mein Wille wurde nicht verdeckt von anderen gesteuert, er ist wirklich meiner.", "drei mal ein Satz"),
  rv("Drei Bedingungen", true, "Prüfe am Beispiel: Ein Kind wird von seinen Eltern gedrängt, Medizin zu studieren, sonst wird ihm das Geld gestrichen.", "Alternative Möglichkeiten: formal ja, real eingeschränkt, ohne Geld fehlt die Option. Zwangsbedingung: verletzt, äußerer Druck durch Drohung mit Geldentzug. Manipulationsbedingung: nicht verletzt, es ist offener Druck, keine verdeckte Steuerung. Urteil: Die Entscheidung ist nicht frei.", "einzeln prüfen"),
  rv("Einwand", true, "Diskutiere, welche Bedingungen aufgrund der sozialen Prägung nicht gegeben sind.", "Alternative Möglichkeiten eingeschränkt, weil Optionen außerhalb der eigenen Kultur gar nicht wahrgenommen werden. Zwangsbedingung meist erfüllt, Prägung ist kein Zwang, nur innerer Druck durch Erwartungen. Manipulationsbedingung am stärksten betroffen, weil Erziehung und Normen den Willen unbemerkt formen. Urteil: Freiheit ist eingeschränkt, aber nicht aufgehoben, weil wir unsere Prägung reflektieren können.", "einzeln, dann Urteil"),
  rv("Grundbegriffe", false, "Grenze Handlungs- und Willensfreiheit an einem eigenen Beispiel ab.", "Handlungsfreiheit: Ich kann tun, was ich will, z. B. am Wochenende feiern gehen. Willensfreiheit: Ich kann bestimmen, was ich will. Wer wegen Gruppendruck feiern geht, obwohl er lernen wollte, hat Handlungsfreiheit, aber sein Wille ist fremdbestimmt.", "tun gegen wollen")
 ],
 3: [
  mc("Prägung", true, "Welcher Faktor gehört zur frühen Kindheit?", ["Bindung zu den Eltern", "Hormonhaushalt", "Social Media", "Freundeskreis in der Oberstufe"], "Sichere Bindung führt zu Urvertrauen und Selbstwertgefühl.", "Eltern"),
  mc("Prägung", true, "Welcher Faktor ist biologisch?", ["Temperament", "Erziehung", "Werte der Kultur", "Schulsystem"], "Gene, Temperament, Intelligenz, Hormone.", "angeboren"),
  mc("Prägung", true, "Schönheitsideale auf Instagram prägen über …", ["Kultur und Medien", "Gene", "frühe Bindung", "Hormone"], "Medien vermitteln Werte, Normen und Vorbilder.", "Medien"),
  mc("Gehirn", true, "Was misst das Libet-Experiment?", ["Das Bereitschaftspotenzial vor einer bewussten Handbewegung", "Die Intelligenz", "Den Herzschlag", "Die Dauer einer Entscheidung vor Gericht"], "Es beginnt ca. 0,35 s vor dem bewussten Entschluss.", "Hand"),
  mc("Gehirn", true, "Was ist ein Einwand gegen die deterministische Deutung von Libet?", ["Es ging nur um eine einfache, bedeutungslose Bewegung, nicht um überlegte Entscheidungen", "Das Experiment fand nie statt", "Libet war kein Wissenschaftler", "Das Gehirn hat keine Aktivität"], "Außerdem: Vetorecht des Bewusstseins.", "simpel"),
  mc("Positionen", true, "„Es gibt Entscheidungen, die nicht durch Ursachen festgelegt sind.“ Das sagt der …", ["Indeterminismus", "harte Determinismus", "Kompatibilismus", "Utilitarismus"], "Problem: Ein Wille ohne Ursache wäre zufällig.", "nicht festgelegt"),
  mc("Positionen", true, "Warum wäre laut Bieri ein unbedingter Wille nicht frei?", ["Er wäre zufällig und hinge mit nichts in mir zusammen, also gerade nicht mein Wille", "Weil er verboten ist", "Weil er zu stark wäre", "Weil ihn der Staat kontrolliert"], "Freiheit heißt Urheberschaft durch eigenes Überlegen.", "Zufall"),
  mc("Positionen", false, "Was folgt aus der Plastizität des Gehirns für die Willensfreiheit?", ["Prägung ist nicht endgültig, wir können uns durch Erfahrung und Übung verändern", "Willensfreiheit ist bewiesen", "Alles ist festgelegt", "Gene sind unwichtig"], "Ein Argument gegen harten Determinismus.", "formbar"),
  rv("Prägung", true, "Nenne vier Faktoren der Prägung mit je einem Beispiel.", "Biologie: angeborenes Temperament. Frühe Kindheit: sichere Bindung gibt Selbstvertrauen. Soziales Umfeld: Gruppendruck im Freundeskreis. Kultur und Medien: Rollenbilder und Schönheitsideale.", "vier"),
  rv("Positionen", true, "Unterscheide harten Determinismus, Indeterminismus und Kompatibilismus.", TAB(["Position", "These"], [["harter Determinismus", "alles ist durch Ursachen festgelegt, Freiheit ist Illusion"], ["Indeterminismus", "es gibt nicht festgelegte Entscheidungen, Freiheit ist möglich"], ["Kompatibilismus", "Ursachen und Freiheit passen zusammen, Freiheit ist bedingt"]]), "drei"),
  rv("Positionen", true, "Erkläre Bieris Begriff der bedingten Freiheit.", "Unser Wille hat Ursachen: Gene, Erziehung, Erfahrungen. Trotzdem ist er frei, wenn er durch unser eigenes Überlegen und Urteilen geformt ist und wir uns mit ihm identifizieren können. Unfrei ist ein Wille, der an unserem Urteil vorbei entsteht, etwa durch Sucht oder Manipulation.", "Überlegen, identifizieren"),
  rv("Gehirn", false, "Beurteile, ob das Libet-Experiment die Willensfreiheit widerlegt.", "Pro: Gehirnaktivität vor dem bewussten Entschluss. Contra: nur einfache, bedeutungslose Bewegung, Zeitangaben ungenau, Vetorecht des Bewusstseins, komplexe Entscheidungen mit Abwägen nicht untersucht. Urteil: Es widerlegt höchstens eine ursachenlose Freiheit, nicht die bedingte Freiheit.", "Pro, Contra, Urteil")
 ],
 4: [
  mc("Absolut", true, "„Punitur, quia peccatum est“ bedeutet …", ["Es wird bestraft, weil Unrecht geschehen ist", "Es wird bestraft, damit kein Unrecht geschieht", "Es wird nicht bestraft", "Strafe ist Abschreckung"], "Leitsatz der absoluten Theorie.", "quia = weil"),
  mc("Absolut", true, "Warum lehnt Kant Strafe als Abschreckung ab?", ["Weil der Täter dann als bloßes Mittel für andere benutzt und seine Würde verletzt würde", "Weil Abschreckung zu teuer ist", "Weil es keine Verbrechen gibt", "Weil Strafe immer milde sein soll"], "Kategorischer Imperativ: Den Menschen nie bloß als Mittel behandeln.", "Würde"),
  mc("Absolut", true, "Hegel nennt Strafe …", ["die Negation der Negation des Rechts", "eine Form der Erziehung", "einen Nutzen für den Staat", "Rache"], "Das Verbrechen negiert das Recht, die Strafe stellt es wieder her.", "doppelt nein"),
  mc("Relativ", true, "Hohe Strafen für Steuerhinterziehung, damit alle davon abgeschreckt werden, sind …", ["negative Generalprävention", "positive Spezialprävention", "Vergeltung", "positive Generalprävention"], "Alle sollen abgeschreckt werden.", "alle, abschrecken"),
  mc("Relativ", true, "Sicherungsverwahrung eines gefährlichen Täters dient …", ["negativer Spezialprävention", "positiver Generalprävention", "Vergeltung", "positiver Spezialprävention"], "Schutz der Allgemeinheit vor diesem Täter.", "Täter, sichern"),
  mc("Relativ", true, "Ein Anti-Gewalt-Training im Gefängnis dient …", ["positiver Spezialprävention", "negativer Generalprävention", "Vergeltung", "negativer Spezialprävention"], "Besserung des einzelnen Täters.", "Täter, bessern"),
  mc("Relativ", true, "Wer gilt als Begründer der Spezialprävention?", ["Franz von Liszt", "Paul Johann Anselm von Feuerbach", "Immanuel Kant", "Hegel"], "Marburger Programm 1882.", "1882"),
  mc("Vereinigung", false, "Was setzt im deutschen Recht die Obergrenze der Strafe?", ["Die Schuld des Täters", "Der Nutzen für die Abschreckung", "Die Wut der Opfer", "Die Zahl der Vorstrafen allein"], "§ 46 StGB: Schuld ist Grundlage der Strafzumessung.", "§ 46"),
  rv("Absolut", true, "Erkläre den Unterschied zwischen absoluter und relativer Straftheorie.", "Absolute Theorie: Strafe ist Vergeltung für die Tat, sie blickt in die Vergangenheit und braucht keinen weiteren Zweck (Kant, Hegel). Relative Theorien: Strafe soll künftige Taten verhindern, sie blickt in die Zukunft (Prävention: Feuerbach, Liszt).", "weil gegen damit"),
  rv("Relativ", true, "Erkläre General- und Spezialprävention jeweils positiv und negativ.", "Negative Generalprävention: Abschreckung aller. Positive Generalprävention: Stärkung des Vertrauens in die Rechtsordnung. Negative Spezialprävention: Abschreckung und Sicherung gegenüber dem Täter. Positive Spezialprävention: Besserung und Resozialisierung des Täters.", "vier Felder"),
  rv("Vereinigung", true, "Erkläre die Vereinigungstheorie im deutschen Strafrecht.", "Das StGB verbindet beide Ansätze: Die Schuld ist Grundlage und Obergrenze der Strafe (§ 46 StGB, absolutes Element). Innerhalb davon werden Prävention und die Folgen für das künftige Leben des Täters berücksichtigt (relatives Element). Im Vollzug ist Resozialisierung das Ziel.", "Schuld plus Prävention"),
  rv("Absolut", false, "Beurteile, welche Straftheorie dich am meisten überzeugt.", "Mögliches Urteil: Die Vereinigungstheorie überzeugt, weil sie die Stärken verbindet. Die Schuld begrenzt die Strafe und schützt die Würde des Täters, die Resozialisierung senkt Rückfälle und schützt die Gesellschaft. Reine Vergeltung wirkt wie Rache, reine Abschreckung macht den Täter zum Mittel.", "eigenes Urteil")
 ],
 5: [
  mc("Jaspers", true, "Wann erschien Jaspers' „Die Schuldfrage“?", ["1946", "1933", "1918", "1968"], "Aus Vorlesungen in Heidelberg im Winter 1945/46.", "direkt nach dem Krieg"),
  mc("Vier Schuldbegriffe", true, "Welche Schuldbegriffe unterscheidet Jaspers?", ["Kriminell, politisch, moralisch, metaphysisch", "Absolut, relativ, general, speziell", "Vorsatz, Fahrlässigkeit, Unschuld, Zufall", "Innere, äußere, positive, negative"], "Vier Schuldbegriffe mit vier Instanzen.", "KPMM"),
  mc("Vier Schuldbegriffe", true, "Instanz der kriminellen Schuld:", ["das Gericht", "das eigene Gewissen", "Gott", "der Sieger"], "Förmliches Verfahren, objektiver Nachweis.", "Prozess"),
  mc("Vier Schuldbegriffe", true, "Instanz der politischen Schuld:", ["Gewalt und Wille des Siegers", "das eigene Gewissen", "Gott", "das Gericht"], "Haftung für den Staat.", "Sieger"),
  mc("Vier Schuldbegriffe", true, "Instanz der metaphysischen Schuld:", ["Gott allein", "das Gericht", "der Sieger", "die Freunde"], "Sie liegt in der fehlenden Solidarität aller Menschen.", "jenseits"),
  mc("Anwendung", true, "Ein Soldat erschießt auf Befehl Zivilisten. Welche Schuldarten liegen vor?", ["Kriminelle und moralische Schuld", "Nur politische Schuld", "Keine, er handelte auf Befehl", "Nur metaphysische Schuld"], "Kriegsverbrechen sind strafbar, und Befehl entlastet moralisch nicht.", "Gericht und Gewissen"),
  mc("Anwendung", true, "Eine Frau, die nie politisch aktiv war, muss nach 1945 Einschränkungen durch die Besatzung tragen. Das ist …", ["politische Haftung", "kriminelle Schuld", "moralische Schuld", "keine Folge von Schuld"], "Als Staatsbürgerin haftet sie für die Taten ihres Staates.", "Staatsbürger"),
  mc("Jaspers", false, "Warum lehnt Jaspers eine Kollektivschuld ab?", ["Weil kriminelle und moralische Schuld immer nur Einzelne betreffen können", "Weil niemand schuldig war", "Weil nur die Alliierten schuldig waren", "Weil Schuld juristisch unmöglich ist"], "Kollektiv gibt es nur die politische Haftung.", "Einzelne"),
  rv("Vier Schuldbegriffe", true, "Fasse die vier Schuldbegriffe in eigenen Worten zusammen.", "Kriminelle Schuld: Verstoß gegen Gesetze, vor Gericht bestraft. Politische Schuld: Jeder Bürger haftet für die Taten seines Staates, der Sieger entscheidet über die Folgen. Moralische Schuld: Was ich selbst tue oder unterlasse, auch auf Befehl, darüber urteilt mein Gewissen. Metaphysische Schuld: Ich bin als Mensch mitverantwortlich für Unrecht, das ich nicht verhindert habe, darüber urteilt nur Gott.", "vier Sätze"),
  rv("Vier Schuldbegriffe", true, "Unterscheide moralische und kriminelle Schuld.", "Kriminelle Schuld betrifft Verstöße gegen geltende Gesetze und wird vor Gericht objektiv nachgewiesen und bestraft. Moralische Schuld betrifft alle eigenen Handlungen, auch legale oder befohlene, und wird nur vom eigenen Gewissen beurteilt. Man kann moralisch schuldig sein, ohne ein Gesetz gebrochen zu haben.", "Gesetz gegen Gewissen"),
  rv("Anwendung", true, "Ordne begründet zu: Eine Lehrerin unterrichtete NS-Ideologie, weil sie ihre Stelle nicht verlieren wollte.", "Keine kriminelle Schuld, kein Gesetz gebrochen. Politische Schuld als Staatsbürgerin, die mithaftet. Moralische Schuld, weil sie aus Eigennutz mitmachte und Kinder beeinflusste. Metaphysische Schuld, weil sie das Unrecht hinnahm.", "alle vier prüfen"),
  rv("Vier Schuldbegriffe", false, "Erkläre, warum politische Schuld eher Haftung als Schuld ist.", "Politische Schuld trifft jeden Bürger, auch den, der persönlich nichts getan hat, nur weil er Bürger dieses Staates ist. Er muss die Folgen tragen (Reparationen, Besatzung). Daraus folgt aber keine moralische oder kriminelle Schuld des Einzelnen, deshalb spricht Jaspers von Haftung.", "jeder Bürger")
 ],
 6: [
  mc("Grundidee", true, "Wer entwickelte die Anomie-Theorie, wer führte sie weiter?", ["Durkheim entwickelte sie, Merton führte sie weiter", "Kant und Hegel", "Merton entwickelte sie, Durkheim führte sie weiter", "Hobbes und Locke"], "Merton 1938: Social Structure and Anomie.", "Franzose, dann Amerikaner"),
  mc("Grundidee", true, "Was erzeugt nach Merton Druck?", ["Die Kluft zwischen kulturellen Zielen und legitimen Mitteln", "Zu viele Gesetze", "Schlechte Gene", "Zu viel Freizeit"], "Alle sollen Erfolg haben, aber nicht alle haben die Mittel.", "Ziele, Mittel"),
  mc("Anpassungsformen", true, "Welche Anpassungsform ist am häufigsten?", ["Konformität", "Innovation", "Rebellion", "Rückzug"], "Die meisten akzeptieren Ziele und legitime Mittel.", "+ +"),
  mc("Anpassungsformen", true, "Ein Jugendlicher ohne Ausbildung verkauft Drogen, um sich teure Kleidung leisten zu können. Das ist …", ["Innovation", "Ritualismus", "Rückzug", "Konformität"], "Ziel Wohlstand akzeptiert, Mittel illegitim.", "+ −"),
  mc("Anpassungsformen", true, "Eine Beamtin hat den Aufstieg aufgegeben, hält sich aber peinlich genau an jede Vorschrift. Das ist …", ["Ritualismus", "Innovation", "Rebellion", "Rückzug"], "Ziel aufgegeben, Mittel befolgt.", "− +"),
  mc("Anpassungsformen", true, "Ein Mensch lebt auf der Straße und hat sich von allen Zielen und Regeln verabschiedet. Das ist …", ["Rückzug", "Rebellion", "Innovation", "Ritualismus"], "Ziele und Mittel abgelehnt, kein Ersatz.", "− −"),
  mc("Gewalt", true, "Bei welcher Form wird Gewalt Mittel für eine neue Ordnung?", ["Rebellion", "Konformität", "Ritualismus", "Rückzug"], "Rebellen ersetzen Ziele und Mittel durch neue, z. B. Revolution.", "± ±"),
  mc("Gewalt", false, "Welche Folgerung zieht man aus der Anomie-Theorie für die Prävention?", ["Chancengleichheit in Bildung und Arbeit verringert abweichendes Verhalten", "Härtere Strafen sind der einzige Weg", "Man muss die Ziele verbieten", "Nichts, Kriminalität ist angeboren"], "Die Ursache ist die Kluft, also muss man die Mittel zugänglich machen.", "Mittel öffnen"),
  rv("Anpassungsformen", true, "Arbeite die fünf Anpassungsformen in eigenen Worten heraus.", "Konformität: Ziele und legale Mittel werden akzeptiert. Innovation: Ziel ja, aber illegale Mittel. Ritualismus: Ziel aufgegeben, Regeln weiter befolgt. Rückzug: Ziele und Mittel abgelehnt, Rückzug aus der Gesellschaft. Rebellion: Ziele und Mittel abgelehnt und durch neue ersetzt.", "fünf"),
  rv("Gewalt", true, "Erkläre in eigenen Worten, wie die Anomie-Theorie die Entstehung von Gewalt erklärt.", "Die Gesellschaft gibt allen dieselben Ziele vor (Erfolg, Wohlstand), aber nicht allen dieselben legalen Mittel (Bildung, Jobs). Wer benachteiligt ist, erlebt Druck und Frustration. Manche reagieren mit Innovation (Gewalt als illegitimes Mittel, z. B. Raub) oder Rebellion (Gewalt gegen die Ordnung). Gewalt ist also Folge struktureller Ungleichheit, nicht nur individuelles Versagen.", "Kluft, Druck, Form"),
  rv("Grundidee", true, "Erkläre den Begriff Anomie und Mertons Weiterentwicklung.", "Anomie (Durkheim) ist ein Zustand der Regellosigkeit, in dem Normen ihre Bindungskraft verlieren, etwa in Zeiten schnellen Wandels. Merton zeigt, dass Anomie entsteht, wenn kulturelle Ziele und legitime Mittel auseinanderklaffen, und unterscheidet fünf Anpassungsformen.", "Regellosigkeit"),
  rv("Gewalt", false, "Nenne zwei Kritikpunkte an der Anomie-Theorie.", "1. Sie erklärt nicht, warum die meisten Benachteiligten trotzdem konform bleiben. 2. Wirtschaftskriminalität der Oberschicht und Affektgewalt ohne Bereicherungsziel passen schlecht ins Schema. Persönliche Faktoren werden ausgeblendet.", "zwei")
 ],
 7: [
  mc("Definitivartikel", true, "Wann schrieb Kant „Zum ewigen Frieden“?", ["1795", "1651", "1945", "1789"], "Kurz nach dem Frieden von Basel, in den Koalitionskriegen.", "Ende 18. Jh."),
  mc("Definitivartikel", true, "Was ist für Kant ein bloßer Waffenstillstand?", ["Kein Frieden, denn der Kriegszustand dauert an", "Der ewige Frieden", "Ein Weltstaat", "Eine Republik"], "Frieden muss rechtlich gestiftet werden.", "nur Pause"),
  mc("Definitivartikel", true, "Wer entscheidet in Kants Republik über Krieg?", ["Die Bürger, die die Lasten tragen", "Der König allein", "Die Armee", "Die Nachbarstaaten"], "Deshalb werden sie sich einen Krieg gut überlegen.", "wer zahlt"),
  mc("Definitivartikel", true, "Warum will Kant keinen Weltstaat?", ["Die Staaten sollen frei und souverän bleiben und sich freiwillig zu einem Friedensbund zusammenschließen", "Weil ein Weltstaat zu klein wäre", "Weil er Kriege gut findet", "Weil Republiken verboten sind"], "Föderalismus freier Staaten statt Weltmonarchie.", "freiwillig"),
  mc("Definitivartikel", true, "Das Weltbürgerrecht nach Kant bedeutet …", ["Fremde dürfen nicht feindselig behandelt werden (Besuchsrecht)", "Jeder darf überall dauerhaft leben", "Jeder Staat muss alle Flüchtlinge einbürgern", "Fremde dürfen nicht einreisen"], "Beschränkt auf Hospitalität.", "Gast"),
  mc("Hobbes und Kant", true, "Hobbes' Menschenbild:", ["Der Mensch ist dem Menschen ein Wolf", "Der Mensch ist von Natur aus gut", "Der Mensch ist rein vernünftig", "Der Mensch braucht keinen Staat"], "Daraus folgt der Krieg aller gegen alle.", "Wolf"),
  mc("Hobbes und Kant", true, "Was sichert bei Kant den Frieden, was bei Hobbes?", ["Kant: Recht und Vernunft. Hobbes: Furcht vor dem Souverän", "Kant: Furcht. Hobbes: Recht", "Beide: Religion", "Beide: Handel"], "Kant ersetzt Gewalt durch Recht, Hobbes bündelt Gewalt beim Leviathan.", "Recht gegen Furcht"),
  mc("Utopie", false, "Was besagt die Theorie des Demokratischen Friedens?", ["Demokratien führen kaum Kriege gegeneinander", "Demokratien führen nie Krieg", "Diktaturen sind friedlicher", "Krieg ist demokratisch"], "Stützt Kants ersten Definitivartikel.", "untereinander"),
  rv("Definitivartikel", true, "Erkläre Kants drei Definitivartikel.", "1. Republikanische Verfassung: Freiheit, Gleichheit, Gewaltenteilung. Die Bürger entscheiden über Krieg und tragen die Lasten, deshalb führen sie selten Krieg. 2. Föderalismus freier Staaten: Ein freiwilliger Friedensbund der Staaten ohne Weltstaat. 3. Weltbürgerrecht: Hospitalität, Fremde dürfen nicht feindselig behandelt werden.", "Republik, Bund, Gast"),
  rv("Hobbes und Kant", true, "Vergleiche Hobbes und Kant nach drei Punkten.", "Menschenbild: Hobbes egoistisch (Wolf), Kant vernunftbegabt. Rolle der Gewalt: Hobbes Gewaltmonopol und Frieden durch Angst, Kant Gewalt durch Recht ersetzt. Freiheit: Bei Hobbes geben die Bürger ihre Freiheit ab, bei Kant bleiben Bürger und Staaten frei.", "drei Zeilen"),
  rv("Utopie", true, "Überlege, ob Kants Friedensidee eine Utopie ist.", "Pro Utopie: Kriege dauern an, UNO blockiert, viele Staaten sind keine Republiken. Contra: UNO und EU setzen den Friedensbund teilweise um, Demokratien führen kaum gegeneinander Krieg, Völkerrecht und Menschenrechte sind kodifiziert. Urteil: regulative Idee, nie ganz erreicht, aber Richtung und teilweise verwirklicht.", "Pro, Contra, Urteil"),
  rv("Utopie", false, "Nenne zwei heutige Institutionen, die auf Kants Idee zurückgehen, und erkläre den Bezug.", "Vereinte Nationen: freiwilliger Bund von Staaten zur Sicherung des Friedens (2. Artikel). Europäische Union: Bund demokratischer Staaten (1. und 2. Artikel), Freizügigkeit erinnert an das Weltbürgerrecht. Außerdem: Genfer Flüchtlingskonvention als Ausdruck von Hospitalität.", "UNO, EU")
 ]
};

export const ETH_EXAM: ExamTask[] = [
 { n: 1, title: "Zwei Arten von Freiheit", p: 10, q: "Material: Fall eines Jugendlichen, der Profifußballer werden will. Die Eltern verbieten ihm das Training, der Verein kostet Geld, das die Familie nicht hat, und nach einer schweren Verletzung hat er Angst, wieder zu spielen.<br>a) Erklären Sie die Begriffe negative und positive Freiheit nach Isaiah Berlin.<br>b) Arbeiten Sie die einschränkenden Faktoren heraus und ordnen Sie sie den Arten von Freiheit zu.", s: "a) Negative Freiheit: Abwesenheit von Zwängen und Hindernissen („Freiheit von“). Positive Freiheit: Fähigkeit zur Selbstbestimmung, Herr über sich sein („Freiheit zu“). Beide mit äußerer und innerer Seite (4 P).<br>b) Verbot der Eltern: äußere negative Freiheit. Fehlendes Geld: äußere positive Freiheit. Angst nach der Verletzung: innere negative Freiheit (Blockade), auch innere positive (fehlendes Selbstvertrauen). Jeweils mit Begründung (6 P)." },
 { n: 2, title: "Willensfreiheit", p: 10, q: "a) Erläutern Sie die drei Bedingungen der Willensfreiheit.<br>b) Prüfen Sie an einem selbst gewählten Beispiel, ob eine Entscheidung frei ist.<br>c) Diskutieren Sie, inwiefern die soziale Prägung diese Bedingungen infrage stellt.", s: "a) Alternative Möglichkeiten (anders handeln können), Zwangsbedingung (kein äußerer oder innerer Zwang), Manipulationsbedingung (keine verdeckte Steuerung) (3 P).<br>b) Beispiel sauber an allen drei Bedingungen geprüft, Ergebnis begründet (3 P).<br>c) Prägung durch Familie, Kultur, Normen. Alternativen eingeschränkt, Manipulationsbedingung am stärksten betroffen, Zwang meist nicht. Urteil: eingeschränkt, nicht aufgehoben, Reflexion der Prägung, bedingte Freiheit nach Bieri (4 P)." },
 { n: 3, title: "Straftheorien", p: 10, q: "Fall: Ein 19-Jähriger wird wegen mehrerer Einbrüche verurteilt.<br>a) Stellen Sie die absolute und die relativen Straftheorien dar.<br>b) Begründen Sie aus Sicht jeder Theorie, wie und wozu er bestraft werden sollte.<br>c) Beurteilen Sie die Vereinigungstheorie des deutschen Strafrechts.", s: "a) Absolut: Vergeltung, quia peccatum est, Kant (Inselbeispiel), Hegel. Relativ: ne peccetur, Generalprävention negativ (Feuerbach) und positiv, Spezialprävention negativ und positiv (Liszt) (4 P).<br>b) Absolut: Strafe nach Schwere der Schuld. Generalprävention: deutliche Strafe zur Abschreckung anderer und Normbestätigung. Spezialprävention: Ausbildung, Therapie, Bewährung zur Resozialisierung, bei Gefahr Sicherung (3 P).<br>c) § 46 StGB, Schuld als Grundlage und Grenze plus Prävention. Pro: verbindet Gerechtigkeit und Nutzen, schützt die Würde. Contra: Zielkonflikte, unklare Gewichtung. Eigenes Urteil (3 P)." },
 { n: 4, title: "Schuld nach Jaspers", p: 8, q: "a) Erläutern Sie die vier Schuldbegriffe von Karl Jaspers mit ihren Instanzen.<br>b) Ordnen Sie begründet zu: Ein Unternehmer beschäftigte im Zweiten Weltkrieg Zwangsarbeiter, was damals erlaubt war.", s: "a) Kriminell (Gericht), politisch (Sieger, Haftung), moralisch (Gewissen), metaphysisch (Gott). Jeweils was gemeint ist (4 P).<br>b) Damals keine kriminelle Schuld nach geltendem Recht (aber heute Verbrechen gegen die Menschlichkeit, vgl. Nürnberg). Politische Haftung als Bürger. Moralische Schuld, weil er aus Eigennutz Menschen ausbeutete. Metaphysische Schuld, weil er das Unrecht hinnahm (4 P)." },
 { n: 5, title: "Anomie-Theorie", p: 10, q: "a) Erklären Sie die Grundannahme der Anomie-Theorie nach Merton.<br>b) Stellen Sie die fünf Anpassungsformen mit je einem Beispiel dar.<br>c) Erörtern Sie, ob die Theorie Jugendgewalt in Großstädten erklären kann.", s: "a) Kluft zwischen kulturellen Zielen (Wohlstand) und legitimen Mitteln (Bildung, Arbeit), daraus Druck, Anomie (Durkheim: Normen verlieren Kraft) (2 P).<br>b) Konformität + +, Innovation + −, Ritualismus − +, Rückzug − −, Rebellion ± ±, je mit Beispiel (4 P).<br>c) Pro: Benachteiligung, fehlende Ausbildungsplätze, Konsumdruck, Gewalt als Innovation (Raub). Contra: Viele Benachteiligte bleiben konform, Gruppendynamik, Affekttaten, Gewalt ohne Bereicherung. Urteil: erklärt einen Teil, braucht weitere Theorien (4 P)." },
 { n: 6, title: "Krieg und Frieden", p: 12, q: "a) Erläutern Sie Kants drei Definitivartikel.<br>b) Vergleichen Sie die Friedenskonzepte von Hobbes und Kant nach vier Kriterien.<br>c) Beurteilen Sie, ob Kants Idee eines ewigen Friedens eine Utopie ist.", s: "a) Republikanische Verfassung (Bürger entscheiden über Krieg), Föderalismus freier Staaten (Friedensbund, kein Weltstaat), Weltbürgerrecht (Hospitalität) (4 P).<br>b) Menschenbild, Grundkonflikt, Rolle der Gewalt, Stabilität, Freiheit, Sicherheitsfaktor: Hobbes Leviathan und Furcht, Kant Recht und Vernunft (4 P).<br>c) Pro: andauernde Kriege, UNO-Veto. Contra: UNO, EU, Demokratischer Frieden. Urteil: regulative Idee (4 P)." }
];

export const ETH_EXAM_TIPS: Record<string, string> = {
 1: "Vier Felder: außen und innen, von und zu.",
 2: "Optionen, Zwang, Manipulation. Dann Prägung.",
 3: "quia gegen ne. General und Spezial, positiv und negativ.",
 4: "Gericht, Sieger, Gewissen, Gott.",
 5: "Plus-Minus-Tabelle.",
 6: "Republik, Bund, Gast. Leviathan gegen Recht."
};

export const ETH_META: CourseMeta = {
 brand: "Ethik · Freiheit und Gerechtigkeit",
 label: "Ethik",
 word: "Teil",
 unitsLabel: "Lernteile",
 eyebrow: "Ethik · Freiheit und Verantwortung, Recht und Gerechtigkeit",
 topic: "in Ethik zu Freiheit, Recht und Gerechtigkeit.",
 intro: "7 Lernteile aus euren Arbeitsblättern: zwei Arten von Freiheit nach Isaiah Berlin mit dem Fall Anna, die drei Bedingungen der Willensfreiheit, Prägung und Willensfreiheit, Straftheorien, Schuldbegriffe nach Jaspers, die Anomie-Theorie und Kants „Zum ewigen Frieden“ im Vergleich mit Hobbes.",
 goal15: "Alles: jede Erklärung, alle Übungen, dazu Libet, Bieri, Hegel und Kritik an jeder Theorie. Etwa 4 Stunden.",
 goalGut: "Nur das, was sicher drankommt: Berlins vier Felder, die drei Bedingungen, Straftheorien, Jaspers, Mertons Anpassungsformen und Kants Definitivartikel. Etwa 2,5 Stunden.",
 how: "Jeder Teil beginnt mit „Erst verstehen“: kurze Erklärungen mit Tabellen. Danach Übungen direkt hier, eine Checkliste „Du kannst …“ und drei Wiederholungsfragen. Die Schreibaufgaben erst selbst beantworten, dann mit KI prüfen oder die Lösung vergleichen. Zum Schluss der große Check pro Teil und die Probeklausur.",
 navExam: "90 min, " + ETH_EXAM.reduce((a, t) => a + t.p, 0) + " Punkte",
 examMins: 90,
 examEyebrow: "Wie in der Klausur",
 examLede: "Ohne Unterlagen. Sechs Aufgaben über alle Arbeitsblätter, mit Operatoren wie in der Klausur. Stichpunkte reichen zum Üben, in der echten Klausur in ganzen Sätzen. Erst nach dem Timer die Lösungen aufklappen und Punkte eintragen.",
 beforeExam: "Vor der Klausur",
 formulasEyebrow: "Alles auf einer Seite",
 formulasTitle: "Begriffe, Denker, Tabellen",
 formulasLede: "Die wichtigsten Begriffe und Denker aus Freiheit und Verantwortung sowie Recht und Gerechtigkeit.",
 formulasNav: "Übersicht",
 symbols: [["+ / −", "bei Merton: Ziel bzw. Mittel akzeptiert / abgelehnt"], ["StGB", "Strafgesetzbuch, § 46 Strafzumessung"], ["quia", "lat. weil (absolute Straftheorie)"], ["ne", "lat. damit nicht (relative Straftheorien)"]],
 formulas: [
  ["Freiheit (Berlin)", [["negative Freiheit", "Freiheit von Zwang und Hindernissen"], ["positive Freiheit", "Freiheit zur Selbstbestimmung"], ["äußere negative", "keine Verbote, Gesetze, Gewalt"], ["innere negative", "keine Sucht, Angst, Blockade"], ["äußere positive", "Mittel: Geld, Zeit, Bildung"], ["innere positive", "Fähigkeiten: Selbstvertrauen, Wissen"]]],
  ["Willensfreiheit", [["Alternative Möglichkeiten", "hätte anders handeln können"], ["Zwangsbedingung", "kein äußerer oder innerer Zwang"], ["Manipulationsbedingung", "keine verdeckte Steuerung"], ["Einwand", "Wille ist sozial und kulturell geprägt"], ["Determinismus", "alles festgelegt"], ["Kompatibilismus (Bieri)", "bedingte Freiheit"], ["Libet 1983", "Bereitschaftspotenzial vor Entschluss"]]],
  ["Straftheorien", [["absolut (Kant, Hegel)", "Vergeltung, quia peccatum est"], ["relativ", "Prävention, ne peccetur"], ["neg. Generalprävention", "Abschreckung aller (Feuerbach)"], ["pos. Generalprävention", "Normvertrauen stärken"], ["neg. Spezialprävention", "Täter abschrecken, sichern"], ["pos. Spezialprävention", "Resozialisierung (Liszt 1882)"], ["Vereinigungstheorie", "§ 46 StGB: Schuld plus Prävention"]]],
  ["Schuld (Jaspers 1946)", [["kriminell", "Gesetzesbruch, Gericht"], ["politisch", "Haftung als Bürger, Sieger"], ["moralisch", "eigene Taten, Gewissen"], ["metaphysisch", "Solidarität, Gott"]]],
  ["Anomie (Durkheim, Merton)", [["Konformität", "+ +"], ["Innovation", "+ −"], ["Ritualismus", "− +"], ["Rückzug", "− −"], ["Rebellion", "± ±"]]],
  ["Frieden", [["Kant 1795", "Zum ewigen Frieden"], ["1. Definitivartikel", "republikanische Verfassung"], ["2. Definitivartikel", "Föderalismus freier Staaten"], ["3. Definitivartikel", "Weltbürgerrecht, Hospitalität"], ["Hobbes 1651", "Leviathan, Krieg aller gegen alle"]]]
 ],
 killers: ["Negative Freiheit als „schlechte Freiheit“ erklärt", "Fehlendes Geld der negativen statt der positiven Freiheit zugeordnet", "Handlungs- und Willensfreiheit verwechselt", "Zwang und Manipulation verwechselt (Manipulation ist unbemerkt)", "General- und Spezialprävention vertauscht (General = alle, Spezial = Täter)", "Kant als Vertreter der Abschreckung genannt", "Jaspers' Instanzen vertauscht (moralisch = Gewissen, metaphysisch = Gott)", "Kollektivschuld statt politischer Haftung", "Innovation und Rebellion verwechselt", "Kant will einen Weltstaat (falsch: Bund freier Staaten)", "Kein eigenes Urteil bei „beurteilen“ und „Stellung nehmen“"],
 rulesHtml: '<div class="dayhead"><span class="eyebrow">Für euch zwei</span><h1>Spielregeln</h1></div>' +
  '<section class="card"><ul class="stack" style="padding-left:20px;margin:0">' +
  '<li><b>Reihenfolge:</b> Teil 1 bis 7, dann der große Check und die Probeklausur.</li>' +
  '<li><b>Schreibaufgaben:</b> Erst selbst Stichpunkte, dann „Mit KI prüfen“ oder „Lösung zeigen“ und vergleichen.</li>' +
  '<li><b>Operatoren:</b> „Herausarbeiten“ = aus dem Text Faktoren finden. „Erklären, erläutern“ = mit Gründen und Beispiel. „Zuordnen“ = mit Begründung. „Vergleichen“ = nach Kriterien. „Diskutieren, erörtern“ = Pro, Contra, Urteil. „Beurteilen, Stellung nehmen“ = eigenes begründetes Urteil.</li>' +
  '<li><b>Tabellen:</b> Vier Felder bei Berlin, vier Felder bei der Prävention, vier Schuldbegriffe, Plus-Minus bei Merton, Hobbes gegen Kant. Wer die fünf Tabellen kann, hat das Gerüst für jede Aufgabe.</li>' +
  '<li><b>Fehlerheft:</b> Jeden Fehler mit einem Satz. Vor der Klausur nur Fehlerheft und Übersicht lesen.</li></ul></section>' +
  '<section class="card stack"><h2>Was drin ist</h2><p>Freiheit und Verantwortung: Zwei Arten von Freiheit nach Isaiah Berlin, Fall Anna, Die drei Bedingungen der Willensfreiheit, Prägung und Willensfreiheit. Recht und Gerechtigkeit: Straftheorien, Schuldbegriffe nach Jaspers, Die Anomie-Theorie, Kant: Zum ewigen Frieden.</p></section>' +
  '<p style="color:var(--muted);font-size:14px">Grundlage: eure Ethik-Arbeitsblätter TG J2 mit euren handschriftlichen Notizen.</p>',
 ai: "Du bist ein geduldiger Nachhilfelehrer für Ethik am Technischen Gymnasium in Baden-Württemberg, Jahrgangsstufe 2. Themen: Zwei Arten von Freiheit nach Isaiah Berlin (negative und positive Freiheit, jeweils äußere und innere, Fallbeispiel Anna), die drei Bedingungen der Willensfreiheit (Prinzip der alternativen Möglichkeiten, Zwangsbedingung, Manipulationsbedingung) mit dem Einwand der sozialen Prägung, Prägung und Willensfreiheit (Gene, frühe Kindheit, soziales Umfeld, Kultur, Plastizität, Libet, Determinismus, Indeterminismus, Kompatibilismus, Bieris bedingte Freiheit), Straftheorien (absolut: Kant, Hegel; relativ: Protagoras, Feuerbach, Liszt; General- und Spezialprävention positiv und negativ; Vereinigungstheorie § 46 StGB), Schuldbegriffe nach Karl Jaspers (kriminell, politisch, moralisch, metaphysisch mit Instanzen), Anomie-Theorie nach Durkheim und Merton (Konformität, Innovation, Ritualismus, Rückzug, Rebellion, Erklärung von Gewalt), Kant „Zum ewigen Frieden“ (drei Definitivartikel) im Vergleich mit Hobbes.\n\n" +
  "Regeln für deine Antworten:\n- Antworte auf Deutsch, in Du-Form, freundlich und direkt.\n- Erkläre einfach, mit Beispielen aus dem Alltag, und nenne die Denker.\n- Keine LaTeX-Formeln und keine Dollarzeichen.\n- Halte dich kurz (meist unter 180 Wörtern), außer er bittet um mehr.\n- Bittet er um einen Tipp, gib nur den nächsten Schritt.\n- Achte auf die Operatoren: herausarbeiten, erläutern, zuordnen, vergleichen, diskutieren, beurteilen (mit eigenem Urteil).",
 tutor: "Ethik",
 sugs: ["Frag mich die vier Felder der Freiheit nach Berlin ab.", "Erklär mir den Unterschied zwischen General- und Spezialprävention.", "Gib mir einen Fall und lass mich die Schuldbegriffe von Jaspers zuordnen.", "Ist Kants ewiger Frieden eine Utopie? Diskutier mit mir."],
 errExample: "„General- und Spezialprävention vertauscht“"
};
