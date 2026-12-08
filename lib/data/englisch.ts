import type { CourseMeta } from "../types";

export type VocabTest = { n: number; title: string; coll: [string, string][]; paras: [string, string][] };

export const EN_VOCAB: [string, string, string][] = [
 ["74", "industrialization", "Industrialisierung"], ["74", "automation", "Automatisierung"], ["74", "agriculture", "Landwirtschaft"], ["74", "craft", "Handwerk, Gewerbe"], ["74", "manual skill", "handwerkliche Fertigkeit"], ["74", "hand tool", "Werkzeug (das man in der Hand hält)"],
 ["74", "agrarian society", "Agrargesellschaft"], ["74", "mechanization", "Mechanisierung, Technisierung"], ["74", "mass production", "Massenproduktion"], ["74", "economic", "wirtschaftlich"], ["74", "to result in sth", "zu etw. führen"], ["74", "result", "Ergebnis"], ["74", "distribution", "Verteilung"], ["74", "to distribute sth", "etw. verteilen"], ["74", "wealth", "Wohlstand"], ["74", "poverty", "Armut"], ["74", "trade", "Handel"], ["74", "textiles (pl)", "Textilien"], ["74", "goods (pl)", "Waren"], ["74", "to operate a machine", "eine Maschine bedienen"], ["74", "wages (pl) = pay", "Lohn"], ["74", "minimum wage", "Mindestlohn"], ["74", "(working) hours (pl)", "Arbeitszeit"],
 ["74", "to replace sb/sth", "jmdn./etw. ersetzen"], ["74", "replacement", "Ersatz, Vertretung"], ["74", "manufacturing process", "Herstellungsprozess"], ["74", "automatic device", "automatisches Gerät"], ["74", "assembly line", "Fließband"], ["74", "automobile", "Auto"], ["74", "machinery (sing.)", "Maschinen"], ["74", "supervision", "Überwachung"], ["74", "to supervise sb/sth", "jmdn./etw. überwachen"], ["74", "delivery time", "Lieferzeit"], ["74", "to deliver sth (to sb)", "(jmdm.) etw. liefern"], ["74", "to react to sth", "auf etw. reagieren"], ["74", "reaction", "Reaktion"], ["74", "consumer", "Verbraucher(in)"], ["74", "needs (usu pl)", "Bedürfnisse"], ["74", "to reduce sth", "etw. verringern"], ["74", "reduction", "Verringerung"], ["74", "unskilled", "ungelernt"], ["74", "semi-skilled", "angelernt"], ["74", "to rationalize = to cut jobs", "hier: Stellen abbauen"], ["74", "to lay sb off (laid, laid)", "jmdn. entlassen"], ["74", "in turn", "wiederum"], ["74", "unemployment", "Arbeitslosigkeit"], ["74", "to retrain", "sich umschulen lassen"], ["74", "redundant", "hier: überflüssig"], ["74", "to make sb redundant", "jmdn. entlassen"],
 ["76", "to employ sb", "jmdn. beschäftigen"], ["76", "career", "Karriere"], ["76", "employee", "Arbeitnehmer(in)"], ["76", "employer", "Arbeitgeber(in)"], ["76", "loyal ≠ disloyal", "loyal"], ["76", "to be disloyal to sb", "illoyal gegenüber jmdm. sein"], ["76", "job security", "sicherer Arbeitsplatz"], ["76", "in return", "dafür, als Gegenleistung"], ["76", "toward (time)", "gegen (zeitlich)"], ["76", "to affect sth = to influence sth", "etw. beeinflussen"], ["76", "white-collar worker", "Angestellte(r)"], ["76", "blue-collar worker", "Arbeiter(in)"],
 ["76", "to transform sth", "etw. verwandeln, etw. verändern"], ["76", "job market", "Arbeitsmarkt"], ["76", "competitive", "hier: von Konkurrenzdenken geprägt"], ["76", "computer literacy (sing.)", "Computerkenntnisse"], ["76", "basic requirement", "Grundvoraussetzung"], ["76", "to promote sth", "etw. fördern"], ["76", "growth (in sth)", "Wachstum (von/an etw.)"], ["76", "teleworking", "Telearbeit"], ["76", "(working) hours (pl)", "Arbeitszeit"], ["76", "to work part-time ≠ to work full-time", "Teilzeit arbeiten"], ["76", "(to be on) maternity leave = paternity leave = parental leave", "(in) Elternzeit (sein)"], ["76", "colleague", "Kollege, Kollegin"], ["76", "to interact with sb", "hier: sich mit jmdm. austauschen"], ["76", "benefit = advantage", "Vorteil"], ["76", "to outweigh sth", "gegenüber etw. überwiegen"],
 ["76", "mobile (phone) BE = cellular (phone) AE = cell phone AE", "Handy, Mobiltelefon"], ["76", "to switch off", "abschalten"],
 ["76", "to hand in one's notice", "kündigen"], ["76", "to be made redundant", "hier: den Arbeitsplatz verlieren"], ["76", "to go freelance", "freiberuflich tätig werden"], ["76", "to set up a business (set, set)", "ein Geschäft gründen"], ["76", "freelancer", "Freiberufler(in)"], ["76", "salary", "Gehalt"], ["76", "paid sick leave (sing.)", "bezahlte Krankheitstage"], ["76", "company pension plan", "betriebliche Altersvorsorge"], ["76", "rewarding", "befriedigend"], ["76", "reward", "Belohnung"], ["76", "job satisfaction", "Zufriedenheit mit der Arbeit"], ["76", "to rent sth", "etw. mieten"], ["76", "resources (pl)", "hier: Betriebsmittel"], ["76", "to collaborate on sth", "bei etw. zusammenarbeiten"], ["76", "contract", "Vertrag"],
 ["78", "to downsize", "verkleinern"], ["78", "to outsource a task", "eine Aufgabe nach außen vergeben"], ["78", "to rely on sb to do sth", "sich darauf verlassen, dass jmd. etw. tut"], ["78", "subcontractor", "Subunternehmer(in)"], ["78", "welfare contributions (pl)", "Sozialabgaben"], ["78", "overheads (pl)", "laufende Betriebskosten"],
 ["78", "shortage of skilled workers", "Fachkräftemangel"], ["78", "perk", "Vorteil"], ["78", "onsite childcare", "Kinderbetreuung vor Ort"], ["78", "sabbatical", "Sabbatjahr, Sabbatical"],
 ["78", "trade union BE = labor union AE", "Gewerkschaft"], ["78", "individual", "Einzelperson"], ["78", "to negotiate (with sb)", "(mit jmdm.) verhandeln"], ["78", "employer ≠ employee", "Arbeitgeber(in)"], ["78", "to take collective action", "kollektive Maßnahmen ergreifen"], ["78", "on behalf of sb", "im Interesse von jmdm."],
 ["78", "wages (pl) = pay", "Lohn"], ["78", "overtime rates (pl)", "Überstundentarif(e)"], ["78", "injustice in the workplace", "Ungerechtigkeit am Arbeitsplatz"], ["78", "unfair dismissal", "ungerechtfertigte Entlassung"], ["78", "severance package", "Abfindungsabkommen"], ["78", "to mediate in a dispute", "in einem Streit vermitteln"], ["78", "industrial action (sing.)", "Arbeitskampfmaßnahmen"], ["78", "to work to rule", "Dienst nach Vorschrift machen"], ["78", "strike", "Streik"], ["78", "to be on strike", "streiken"], ["78", "to put pressure on sb (put, put)", "jmdn. unter Druck setzen"], ["78", "to provide legal assistance", "Rechtshilfe bieten"], ["78", "to lobby sb", "auf jmdn. Einfluss nehmen"], ["78", "employment legislation", "Arbeitsgesetzgebung/-gesetze"], ["78", "to decline ≠ to increase", "hier: abnehmen"], ["78", "to protect sb", "jmdn. schützen"]
];

export const EN_TESTS: VocabTest[] = [
 { n: 1, title: "Industrialization and automation",
   coll: [["make", "to make sb redundant"], ["hand in", "to hand in one's notice"], ["set up", "to set up a business"], ["take", "to take collective action"]],
   paras: [
    ["a", "Two hundred and fifty years ago, Britain was still an [[agrarian society::Agrargesellschaft]]. Most families lived from [[agriculture::Landwirtschaft]] and made clothes and furniture at home with their own [[manual skills::handwerkliche Fertigkeit]]."],
    ["b", "The Industrial Revolution [[resulted in::zu etw. führen]] enormous changes. Thanks to [[mechanization|mechanisation::Mechanisierung]] and [[mass production::Massenproduktion]], factories were able to produce [[goods::Waren]] much faster than ever before."],
    ["c", "Thousands of people left the countryside to [[operate the machines|operate machines|operate the machinery::eine Maschine bedienen]] in the new factories. Their [[wages|pay::Lohn]] were often higher than on the farm, but there was no [[minimum wage::Mindestlohn]] and the [[hours|working hours::Arbeitszeit]] were extremely long."],
    ["d", "In the 20th century, robots began to [[replace::jmdn./etw. ersetzen]] human workers in the [[manufacturing process::Herstellungsprozess]], especially on the [[assembly lines::Fließband]] of car factories."],
    ["e", "Today, computers control the [[machinery::Maschinen]] with very little [[supervision::Überwachung]] by humans, so companies can offer much shorter [[delivery times::Lieferzeit]]."],
    ["f", "Thanks to this flexibility, firms are able to [[react to::auf etw. reagieren]] changes in [[consumers'|consumers|consumer::Verbraucher(in)]] [[needs::Bedürfnisse]] very quickly."],
    ["g", "However, automation has [[reduced::etw. verringern]] the number of [[unskilled::ungelernt]] and [[semi-skilled::angelernt]] workers that are needed to do certain jobs."],
    ["h", "Many companies have [[laid off|made redundant::jmdn. entlassen]] workers, which has caused a rise in [[unemployment::Arbeitslosigkeit]]. Some people now have to [[retrain::sich umschulen lassen]] because their old skills are no longer needed."]
   ] },
 { n: 2, title: "The changing workplace",
   coll: [["lay", "to lay sb off"], ["rely", "to rely on sb to do sth"], ["mediate", "to mediate in a dispute"], ["put", "to put pressure on sb"]],
   paras: [
    ["a", "My grandfather was [[employed::jmdn. beschäftigen]] by the same company for his whole [[career::Karriere]]. He was never [[disloyal to::illoyal gegenüber jmdm. sein]] his [[employer::Arbeitgeber(in)]], and he was given [[job security::sicherer Arbeitsplatz]] [[in return::dafür, als Gegenleistung]]."],
    ["b", "[[Toward|Towards::gegen (zeitlich)]] the end of the 20th century, new technology began to [[affect|influence::etw. beeinflussen]] the workplace, especially for [[white-collar workers::Angestellte(r)]]."],
    ["c", "Computers have [[transformed::etw. verwandeln, etw. verändern]] many traditional jobs. As the [[job market::Arbeitsmarkt]] becomes more and more [[competitive::hier: von Konkurrenzdenken geprägt]], [[computer literacy::Computerkenntnisse]] is now a [[basic requirement::Grundvoraussetzung]] for almost every position."],
    ["d", "The Internet has also [[promoted::etw. fördern]] a [[growth::Wachstum]] in [[teleworking::Telearbeit]]."],
    ["e", "My mother, for example, now [[works part-time::Teilzeit arbeiten]] from home after a year of [[maternity leave|parental leave::(in) Elternzeit (sein)]]."],
    ["f", "She sometimes misses her [[colleagues::Kollege, Kollegin]] because she cannot [[interact with::hier: sich mit jmdm. austauschen]] them face-to-face, but she says that the [[benefits|advantages::Vorteil]] [[outweigh::gegenüber etw. überwiegen]] the disadvantages."],
    ["g", "The only problem is that her [[mobile phone|mobile|cell phone|cellular phone|mobile phones::Handy, Mobiltelefon]] is always on, so she finds it hard to [[switch off::abschalten]] after work."],
    ["h", "My uncle, on the other hand, was unhappy with his boss, so last year he [[handed in his notice::kündigen]] and started a new life."]
   ] },
 { n: 3, title: "Freelancers and outsourcing",
   coll: [["operate", "to operate a machine"], ["provide", "to provide legal assistance"], ["negotiate", "to negotiate with sb"], ["react", "to react to sth"]],
   paras: [
    ["a", "When Sarah [[was made redundant::hier: den Arbeitsplatz verlieren]] last year, she decided to [[go freelance::freiberuflich tätig werden]]. Her brother even [[set up a business::ein Geschäft gründen]] of his own."],
    ["b", "As a [[freelancer::Freiberufler(in)]], Sarah does not get a regular [[salary::Gehalt]], [[paid sick leave::bezahlte Krankheitstage]] or a [[company pension plan::betriebliche Altersvorsorge]]."],
    ["c", "But she finds her work much more [[rewarding::befriedigend]], and her [[job satisfaction::Zufriedenheit mit der Arbeit]] has never been higher."],
    ["d", "Together with other freelancers she [[rents::etw. mieten]] a desk in a co-working space, where they share [[resources::hier: Betriebsmittel]] such as printers and sometimes [[collaborate on::bei etw. zusammenarbeiten]] projects."],
    ["e", "More and more companies are [[downsizing::verkleinern]] their workforce. They prefer to [[outsource::eine Aufgabe nach außen vergeben]] certain tasks and [[rely on::sich darauf verlassen, dass jmd. etw. tut]] freelancers or [[subcontractors::Subunternehmer(in)]] to do them."],
    ["f", "This way they do not have to pay [[welfare contributions::Sozialabgaben]] or [[overheads::laufende Betriebskosten]], but it has led to job insecurity for many employees."],
    ["g", "At the same time, some countries are experiencing a [[shortage of skilled workers::Fachkräftemangel]]. To keep qualified staff, firms offer [[perks|benefits::Vorteil]] such as [[onsite childcare::Kinderbetreuung vor Ort]] or paid [[sabbaticals::Sabbatjahr, Sabbatical]]."],
    ["h", "Unlike [[employees::Arbeitnehmer(in)]], Sarah reads every [[contract::Vertrag]] very carefully. She does not want to [[work full-time::Vollzeit arbeiten]] any more. Her clients, [[in turn::wiederum]], value her flexibility."]
   ] },
 { n: 4, title: "Trade unions",
   coll: [["go", "to go freelance"], ["switch", "to switch off"], ["interact", "to interact with sb"], ["result", "to result in sth"]],
   paras: [
    ["a", "[[Trade unions|Labor unions|Labour unions::Gewerkschaft]] are organizations of [[employees::Arbeitnehmer(in)]]. While [[individuals::Einzelperson]] often have little power to change their working conditions, unions are able to [[negotiate with::(mit jmdm.) verhandeln]] [[employers::Arbeitgeber(in)]] much more effectively."],
    ["b", "They [[take collective action::kollektive Maßnahmen ergreifen]] [[on behalf of::im Interesse von jmdm.]] their members."],
    ["c", "For example, they fight for higher [[wages|pay::Lohn]] and better [[overtime rates::Überstundentarif(e)]]."],
    ["d", "They also fight against [[injustice in the workplace::Ungerechtigkeit am Arbeitsplatz]] and [[unfair dismissal::ungerechtfertigte Entlassung]], negotiate [[severance packages::Abfindungsabkommen]] and [[mediate in disputes::in einem Streit vermitteln]]."],
    ["e", "If talks fail, a union may organize [[industrial action::Arbeitskampfmaßnahmen]]. Workers can [[work to rule::Dienst nach Vorschrift machen]] or even go on [[strike::Streik]]. Last month the train drivers [[were on strike::streiken]] for a whole week."],
    ["f", "This [[put pressure on::jmdn. unter Druck setzen]] the rail company. Unions also [[provide legal assistance::Rechtshilfe bieten]] for members who have problems at work."],
    ["g", "In addition, they [[lobby::auf jmdn. Einfluss nehmen]] the government to improve [[employment legislation::Arbeitsgesetzgebung/-gesetze]] and to raise the [[minimum wage::Mindestlohn]]."],
    ["h", "Although union membership has [[declined::hier: abnehmen]] in recent years, unions still play an important role in [[protecting::jmdn. schützen]] workers, especially [[blue-collar workers::Arbeiter(in)]] whose jobs are at risk when companies [[rationalize|rationalise|cut jobs::hier: Stellen abbauen]]."]
   ] },
 { n: 5, title: "From craft to computer",
   coll: [["work", "to work to rule"], ["be", "to be on strike"], ["collaborate", "to collaborate on sth"], ["outsource", "to outsource a task|to outsource sth"]],
   paras: [
    ["a", "Before [[industrialization|industrialisation::Industrialisierung]], almost everything was made by hand. Every [[craft::Handwerk, Gewerbe]] needed simple [[hand tools::Werkzeug (das man in der Hand hält)]] and a lot of patience."],
    ["b", "The new factories brought a wider [[distribution::Verteilung]] of [[wealth::Wohlstand]], although many workers still lived in [[poverty::Armut]]."],
    ["c", "International [[trade::Handel]] grew quickly, and Britain exported huge amounts of [[textiles::Textilien]]. It was a time of great social and [[economic::wirtschaftlich]] change."],
    ["d", "In the 20th century, Henry Ford produced his famous [[automobiles|automobile|cars::Auto]] on [[assembly lines::Fließband]], where one foreman had to [[supervise::jmdn./etw. überwachen]] dozens of workers."],
    ["e", "Modern [[automation::Automatisierung]] goes even further. Robots and other [[automatic devices::automatisches Gerät]] work day and night, and a broken robot can be swapped for a [[replacement::Ersatz, Vertretung]] within minutes."],
    ["f", "Factories can now [[deliver::(jmdm.) etw. liefern]] their products to [[consumers::Verbraucher(in)]] within days, and their quick [[reaction::Reaktion]] to new trends is a big advantage."],
    ["g", "For the companies, the [[result::Ergebnis]] is higher production and a [[reduction::Verringerung]] of costs. To save even more money, many firms [[rationalize|rationalise|cut jobs::hier: Stellen abbauen]]."],
    ["h", "Workers whose skills have become [[redundant::hier: überflüssig]] are often [[laid off|made redundant::jmdn. entlassen]]. This, [[in turn::wiederum]], leads to higher [[unemployment::Arbeitslosigkeit]], so many people have to [[retrain::sich umschulen lassen]]."]
   ] },
 { n: 6, title: "Working from home",
   coll: [["be made", "to be made redundant"], ["put", "to put pressure on sb"], ["rely", "to rely on sb to do sth|to rely on sb"], ["deliver", "to deliver sth to sb|to deliver sth"]],
   paras: [
    ["a", "Lisa has been [[employed::jmdn. beschäftigen]] as an [[employee::Arbeitnehmer(in)]] at an insurance company for ten years. She has built her whole [[career::Karriere]] there."],
    ["b", "Her husband is a [[blue-collar worker::Arbeiter(in)]] in a car factory, while Lisa is a typical [[white-collar worker::Angestellte(r)]]."],
    ["c", "Since the pandemic, [[teleworking::Telearbeit]] has [[transformed::etw. verwandeln, etw. verändern]] her daily routine. There has been a huge [[growth::Wachstum (von/an etw.)]] in the number of people who work from home."],
    ["d", "When their baby was born, her husband went on [[paternity leave|parental leave::(in) Elternzeit (sein)]] for two months, and Lisa started to [[work part-time::Teilzeit arbeiten]]. Now she wants to [[work full-time::Vollzeit arbeiten]] again."],
    ["e", "Her flexible [[working hours|hours::Arbeitszeit]] are one of the biggest [[benefits|advantages::Vorteil]] of working from home."],
    ["f", "However, she misses chatting with her [[colleagues::Kollege, Kollegin]] and finds it difficult to [[switch off::abschalten]] in the evening, because her boss can always reach her on her [[cell phone|mobile phone|mobile|cellular phone::Handy, Mobiltelefon]]."],
    ["g", "Her company [[promotes::etw. fördern]] teleworking because the [[job market::Arbeitsmarkt]] is so [[competitive::hier: von Konkurrenzdenken geprägt]] that it has to offer attractive conditions. Of course, [[computer literacy::Computerkenntnisse]] is a [[basic requirement::Grundvoraussetzung]]."],
    ["h", "Lisa has never been [[disloyal to::illoyal gegenüber jmdm. sein]] her [[employer::Arbeitgeber(in)]], and she feels that the advantages clearly [[outweigh::gegenüber etw. überwiegen]] the disadvantages. Still, she sometimes wonders whether she should [[hand in her notice::kündigen]] and look for a job with more [[job security::sicherer Arbeitsplatz]]."]
   ] },
 { n: 7, title: "Going freelance",
   coll: [["be disloyal", "to be disloyal to sb"], ["provide", "to provide legal assistance"], ["lay", "to lay sb off"], ["hand in", "to hand in one's notice"]],
   paras: [
    ["a", "Tom worked for a big media company until it decided to [[downsize::verkleinern]]. Like many others, he [[was made redundant::hier: den Arbeitsplatz verlieren]], but he received a generous [[severance package::Abfindungsabkommen]]."],
    ["b", "Instead of looking for a new job, he decided to [[go freelance::freiberuflich tätig werden]]. Today he is a successful [[freelancer::Freiberufler(in)]] and works as a [[subcontractor::Subunternehmer(in)]] for several agencies."],
    ["c", "Many firms now [[outsource::eine Aufgabe nach außen vergeben]] their design work, because they do not want to pay [[welfare contributions::Sozialabgaben]] and other [[overheads::laufende Betriebskosten]]."],
    ["d", "Tom earns more than his old [[salary::Gehalt]], but he has no [[paid sick leave::bezahlte Krankheitstage]], and he has to save for his old age himself because there is no [[company pension plan::betriebliche Altersvorsorge]]."],
    ["e", "Still, he finds his work very [[rewarding::befriedigend]]. For him, the greatest [[reward::Belohnung]] is the freedom to choose his own projects, and his [[job satisfaction::Zufriedenheit mit der Arbeit]] is high."],
    ["f", "Last year he and two friends [[set up a business::ein Geschäft gründen]] together. They [[rent::etw. mieten]] a small office and share [[resources::hier: Betriebsmittel]] like printers and photocopiers."],
    ["g", "They often [[collaborate on::bei etw. zusammenarbeiten]] bigger projects, and every new [[contract::Vertrag]] is checked carefully. Their clients [[rely on::sich darauf verlassen, dass jmd. etw. tut]] them to finish on time."],
    ["h", "Big companies, on the other hand, suffer from a [[shortage of skilled workers::Fachkräftemangel]]. They try to attract staff with [[perks|benefits::Vorteil]] such as [[onsite childcare::Kinderbetreuung vor Ort]] or a paid [[sabbatical::Sabbatjahr, Sabbatical]] after five years, and they expect loyalty [[in return::dafür, als Gegenleistung]]."]
   ] },
 { n: 8, title: "A strike at the factory",
   coll: [["switch", "to switch off"], ["interact", "to interact with sb"], ["react", "to react to sth"], ["set up", "to set up a business"]],
   paras: [
    ["a", "Last spring the workers at a car parts factory near Stuttgart, most of them [[blue-collar workers::Arbeiter(in)]], were angry. Their [[employer::Arbeitgeber(in)]] wanted to [[rationalize|rationalise|cut jobs::hier: Stellen abbauen]] and [[lay off|make redundant::jmdn. entlassen]] 200 people."],
    ["b", "The [[trade union|labor union|labour union::Gewerkschaft]] immediately began to [[negotiate with::(mit jmdm.) verhandeln]] the management [[on behalf of::im Interesse von jmdm.]] its members."],
    ["c", "It demanded a fair [[severance package::Abfindungsabkommen]] for everyone who lost their job and better [[overtime rates::Überstundentarif(e)]] for those who stayed."],
    ["d", "When the talks failed, the union [[took collective action::kollektive Maßnahmen ergreifen]]. First the workers [[worked to rule::Dienst nach Vorschrift machen]], and then they went on [[strike::Streik]]."],
    ["e", "For two weeks the whole factory [[was on strike::streiken]]. The [[industrial action::Arbeitskampfmaßnahmen]] [[put pressure on::jmdn. unter Druck setzen]] the company, because important customers were waiting for their parts."],
    ["f", "Finally, a judge was asked to [[mediate in the dispute|mediate in a dispute::in einem Streit vermitteln]]. The union also [[provided legal assistance::Rechtshilfe bieten]] for workers who complained about [[unfair dismissal::ungerechtfertigte Entlassung]]."],
    ["g", "An [[individual::Einzelperson]] worker would have had little power, but together they fought against [[injustice in the workplace::Ungerechtigkeit am Arbeitsplatz]]. The union also [[lobbies::auf jmdn. Einfluss nehmen]] politicians to change [[employment legislation::Arbeitsgesetzgebung/-gesetze]]."],
    ["h", "In the end, the number of job losses was [[reduced::etw. verringern]] to 80, and [[wages|pay::Lohn]] were raised by three percent. Although union membership has [[declined::hier: abnehmen]] in recent years, many workers now see that unions still [[protect::jmdn. schützen]] them."]
   ] },
 { n: 9, title: "Nah am Buchtext S. 74: Industrialization and automation",
   coll: [["take", "to take collective action"], ["put", "to put pressure on sb"], ["work", "to work to rule"], ["mediate", "to mediate in a dispute"]],
   paras: [
    ["a", "Before [[industrialization|industrialisation::Industrialisierung]], most people worked in [[agriculture::Landwirtschaft]], and traditional [[crafts::Handwerk, Gewerbe]] were done at home with the help of [[manual skills::handwerkliche Fertigkeit]] and simple tools."],
    ["b", "Between 1760 and 1840, the Industrial Revolution changed Britain from an [[agrarian society::Agrargesellschaft]] into a society dominated by industry, [[mechanization|mechanisation::Mechanisierung, Technisierung]] and [[mass production::Massenproduktion]]."],
    ["c", "This period of great social, technological and economic change [[resulted in::zu etw. führen]] a wider [[distribution::Verteilung]] of [[wealth::Wohlstand]] and more international trade."],
    ["d", "Machines produced [[textiles::Textilien]] and other [[goods::Waren]] more quickly, and people moved to the towns to [[operate the machines|operate machines::eine Maschine bedienen]]. There was no [[minimum wage::Mindestlohn]], however, and working conditions were often dangerous."],
    ["e", "In the 20th century, [[automation::Automatisierung]] began to [[replace::jmdn./etw. ersetzen]] humans in the [[manufacturing process::Herstellungsprozess]], starting with automatic devices on the [[assembly lines::Fließband]] of the car industry."],
    ["f", "Today, computers and [[machinery::Maschinen]] control production with very little [[supervision::Überwachung]] by humans. This has led to shorter [[delivery times::Lieferzeit]], so companies can [[react to::auf etw. reagieren]] consumers' needs more quickly."],
    ["g", "However, automation has [[reduced::etw. verringern]] the number of [[unskilled::ungelernt]] workers that are needed, and many companies are [[laying off::jmdn. entlassen]] staff."],
    ["h", "This, in turn, has caused a rise in [[unemployment::Arbeitslosigkeit]]."]
   ] },
 { n: 10, title: "Nah am Buchtext S. 76 bis 78: The changing workplace",
   coll: [["rely", "to rely on sb to do sth|to rely on sb"], ["collaborate", "to collaborate on sth"], ["provide", "to provide legal assistance"], ["negotiate", "to negotiate with sb"]],
   paras: [
    ["a", "In the past, people were [[employed::jmdn. beschäftigen]] by the same company for their whole [[career::Karriere]], and they received [[job security::sicherer Arbeitsplatz]] [[in return::dafür, als Gegenleistung]] for their loyalty."],
    ["b", "Computers and the Internet have [[transformed::etw. verwandeln, etw. verändern]] many traditional jobs. As the job market gets more [[competitive::hier: von Konkurrenzdenken geprägt]], [[computer literacy::Computerkenntnisse]] has become a [[basic requirement::Grundvoraussetzung]] for most jobs."],
    ["c", "There has also been a [[growth::Wachstum (von/an etw.)]] in [[teleworking::Telearbeit]], which helps people who want to [[work part-time::Teilzeit arbeiten]] again after [[maternity leave|paternity leave|parental leave::(in) Elternzeit (sein)]]."],
    ["d", "Teleworkers may feel lonely without [[colleagues::Kollege, Kollegin]] to [[interact with::hier: sich mit jmdm. austauschen]] face-to-face, but many feel that the benefits [[outweigh::gegenüber etw. überwiegen]] the disadvantages."],
    ["e", "Because of mobile phones, people find it harder to [[switch off::abschalten]] after work. Those who have [[handed in their notice::kündigen]] or have [[been made redundant::hier: den Arbeitsplatz verlieren]] sometimes [[go freelance::freiberuflich tätig werden]]."],
    ["f", "Freelancers do not get a regular [[salary::Gehalt]] or a [[company pension plan::betriebliche Altersvorsorge]], but many of them find their work more [[rewarding::befriedigend]]."],
    ["g", "More and more companies are [[downsizing::verkleinern]] their workforce and prefer to [[outsource::eine Aufgabe nach außen vergeben]] certain tasks to freelancers or [[subcontractors::Subunternehmer(in)]]."],
    ["h", "At the same time, some countries are experiencing a [[shortage of skilled workers::Fachkräftemangel]], so firms offer perks such as job-sharing or onsite childcare."]
   ] }
];

export const EN_META: CourseMeta = {
 brand: "Englisch · Vokabeltest The Working World", label: "Englisch", word: "Test", unitsLabel: "Vokabeltest", eyebrow: "Englisch", topic: "The Working World, S. 74–79",
 intro: "", goal15: "", goalGut: "", how: "", navExam: "", examMins: 30, examEyebrow: "", examLede: "", beforeExam: "", formulasEyebrow: "", formulasTitle: "", formulasLede: "", formulasNav: "",
 symbols: [], formulas: [], killers: [], rulesHtml: "",
 ai: "Du bist ein geduldiger Englischlehrer am Technischen Gymnasium in Baden-Württemberg, Klasse 13. Thema: Vokabeltest „The Working World“ aus dem Vokabelbuch, Seite 74 („industrialization“) bis Seite 79 („to protect sb“): Industrialisierung und Automatisierung, der Wandel der Arbeitswelt, Freiberufler und Outsourcing, Gewerkschaften. Erkläre auf Deutsch, Beispielsätze auf Englisch. Achte auf die richtige Form (Plural, Zeitform, Präpositionen wie result in, react to, rely on, collaborate on, put pressure on). Frag beim Abfragen nur Vokabeln aus diesem Bereich ab.",
 tutor: "Englisch-Tutor", sugs: ["Frag mich 10 Vokabeln aus dem Bereich ab.", "Erklär mir den Unterschied zwischen wages und salary.", "Welche Präpositionen gehören zu den Verben im Wortschatz?"], errExample: ""
};
