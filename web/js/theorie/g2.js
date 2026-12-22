// G2 – Allgemeine BWL 1: Einführung in die BWL (G2-1) und Accounting 1 (G2-2). Rechtsstand HGB 2026.
const R = String.raw;

export default {
  "bilanz-inventur": {
    leitfrage: "Was gehört dir wirklich, wenn auf deinem Hof für 500.000 € Maschinen stehen, die zur Hälfte die Bank bezahlt hat?",
    kern: "Die Bilanz zeigt dasselbe Vermögen von zwei Seiten: links, **wofür** das Kapital verwendet wurde (Aktiva), rechts, **woher** es stammt (Passiva). Darum sind beide Seiten immer gleich groß.",
    quelle: "katalog",
    abschnitte: [
      { h: "Inventur, Inventar, Bilanz", b: [
        { schema: [
          ["Inventur", "die **Tätigkeit**: zählen, messen, wiegen, bewerten"],
          ["Inventar", "das **Verzeichnis**: jeder Posten einzeln mit Menge und Wert (§ 240 HGB)"],
          ["Bilanz", "die **Kurzfassung** in Kontoform: nur noch Summen (§ 242 Abs. 1, § 266 HGB)"],
        ] },
        { formel: R`\text{Eigenkapital} = \text{Vermögen} - \text{Schulden}`, text: "Das Eigenkapital ist also kein Geld in einer Kasse, sondern eine Restgröße." },
        { bilanz: { titel: "Bilanz zum 31.12. in T€", aktiv: [["Anlagevermögen", null, "kopf"], ["Gebäude", 300], ["Maschinen", 200], ["Umlaufvermögen", null, "kopf"], ["Vorräte", 120], ["Forderungen", 50], ["Bank", 80]], passiv: [["Eigenkapital", 400], ["Fremdkapital", null, "kopf"], ["Darlehen", 270], ["Verbindlichkeiten aus LuL", 80]] } },
        { p: "**Anlagevermögen** ist bestimmt, dauernd dem Geschäftsbetrieb zu dienen (§ 247 Abs. 2 HGB). Alles andere ist Umlaufvermögen. Es entscheidet der Zweck, nicht die Sache: Der Pkw im Autohaus ist Umlaufvermögen." },
        { frage: "Ein Unternehmen hat 750.000 € Vermögen und 350.000 € Schulden. Wie hoch sind Eigenkapital und Eigenkapitalquote?", antwort: "Eigenkapital 400.000 €. Quote = 400.000 / 750.000 = **53,3 %**." },
      ] },
      { h: "Wer muss Bücher führen?", b: [
        { p: "Jeder **Kaufmann** (§ 238 Abs. 1 HGB). Einzelkaufleute sind befreit, wenn sie an zwei aufeinanderfolgenden Abschlussstichtagen höchstens **800.000 € Umsatz** und höchstens **80.000 € Jahresüberschuss** haben (§ 241a HGB)." },
      ] },
      { h: "Grundsätze ordnungsmäßiger Buchführung (GoB)", b: [
        { p: "Die GoB sind teils im Gesetz, teils allgemein anerkannt. Leitgedanke: Ein **sachverständiger Dritter** muss sich in angemessener Zeit einen Überblick verschaffen können (§ 238 Abs. 1 Satz 2 HGB)." },
        { tab: { kopf: ["Grundsatz", "Bedeutet", "HGB"], zeilen: [
          ["Klarheit und Übersichtlichkeit", "Posten eindeutig bezeichnen und gliedern", "§ 243 Abs. 2"],
          ["Vollständigkeit", "alles erfassen, nichts weglassen", "§ 246 Abs. 1"],
          ["Verrechnungsverbot", "Aktiva nicht mit Passiva, Aufwand nicht mit Ertrag saldieren", "§ 246 Abs. 2"],
          ["Bilanzidentität", "Eröffnungsbilanz = Schlussbilanz des Vorjahres", "§ 252 Abs. 1 Nr. 1"],
          ["Unternehmensfortführung", "bewerten, als ob es weitergeht (going concern)", "§ 252 Abs. 1 Nr. 2"],
          ["Einzelbewertung am Stichtag", "jeden Posten für sich", "§ 252 Abs. 1 Nr. 3"],
          ["Vorsicht", "Verluste früh, Gewinne erst bei Realisierung", "§ 252 Abs. 1 Nr. 4"],
          ["Periodenabgrenzung", "der Zeitpunkt der Zahlung ist egal", "§ 252 Abs. 1 Nr. 5"],
          ["Stetigkeit", "Methoden beibehalten", "§ 246 Abs. 3, § 252 Abs. 1 Nr. 6"],
        ] } },
        { merke: "**Keine Buchung ohne Beleg.** Bücher und Abschlüsse sind zehn, Buchungsbelege grundsätzlich acht und Handelsbriefe sechs Jahre aufzubewahren. Bei Banken gelten auch für Buchungsbelege zehn Jahre (§ 257 Abs. 4 HGB)." },
      ] },
      { h: "Wozu ist die Bilanz da? Zwei Theorien", b: [
        { tab: { kopf: ["", "Statisch", "Dynamisch"], zeilen: [
          ["Hauptzweck", "das **Vermögen** am Stichtag zeigen", "den **Erfolg** des Jahres richtig messen"],
          ["Im Mittelpunkt", "die Bilanz", "die GuV"],
          ["Die Bilanz ist", "ein Verzeichnis von Vermögen und Schulden", "ein Speicher für Zahlungen, die noch nicht erfolgswirksam waren"],
        ] } },
        { p: "Die statische Sicht verbindet man vor allem mit Heinrich Nicklisch, die dynamische mit Eugen Schmalenbach. Fritz Schmidts **organische** Theorie will beides zugleich und rechnet mit Wiederbeschaffungswerten. Das HGB enthält beides: Rechnungsabgrenzungsposten passen nur zur dynamischen Sicht, der Gläubigerschutz zur statischen." },
      ] },
    ],
    fallen: ["Eigenkapital mit Bankguthaben verwechselt.", "Inventur und Inventar vertauscht: Inventur ist die Tätigkeit.", "Aktiva nach Fälligkeit statt nach Liquidität sortiert. Nach § 266 HGB steht das am schwersten verwertbare Vermögen oben."],
    abfrage: [
      ["Wie lautet die Bilanzgleichung?", "Aktiva = Passiva, also Vermögen = Eigenkapital + Schulden."],
      ["Was ist der Unterschied zwischen Inventur und Inventar?", "Inventur ist die Bestandsaufnahme (Tätigkeit), Inventar das ausführliche Bestandsverzeichnis."],
      ["Wann gehört ein Gegenstand zum Anlagevermögen?", "Wenn er dazu bestimmt ist, dauernd dem Geschäftsbetrieb zu dienen (§ 247 Abs. 2 HGB)."],
      ["Welche Grenzen gelten für die Befreiung nach § 241a HGB?", "Höchstens 800.000 € Umsatzerlöse und höchstens 80.000 € Jahresüberschuss an zwei aufeinanderfolgenden Abschlussstichtagen, nur für Einzelkaufleute."],
      ["Statische oder dynamische Bilanztheorie: Welche stellt den Erfolg in den Mittelpunkt?", "Die dynamische. Die statische will das Vermögen am Stichtag zeigen."],
      ["Was verlangt das Verrechnungsverbot?", "Posten der Aktivseite dürfen nicht mit Posten der Passivseite und Aufwendungen nicht mit Erträgen verrechnet werden."],
    ],
  },

  buchungssaetze: {
    leitfrage: "Du hebst 500 € am Automaten ab. Bist du danach ärmer?",
    kern: "Jeder Geschäftsvorfall berührt **mindestens zwei Konten** mit demselben Betrag: eines im **Soll**, eines im **Haben**. Der Buchungssatz nennt zuerst das Sollkonto, dann „an“, dann das Habenkonto.",
    quelle: "katalog",
    abschnitte: [
      { h: "Die eine Regel, aus der alles folgt", b: [
        { p: "Soll heißt nur **links**, Haben nur **rechts**. Mehr bedeutet es nicht. Wo ein Konto zunimmt, hängt davon ab, auf welcher Seite der Bilanz es steht." },
        { tab: { kopf: ["Kontoart", "Mehrung", "Minderung"], zeilen: [
          ["Aktivkonto (Bank, Maschinen)", "**Soll**", "Haben"],
          ["Passivkonto (Darlehen, Eigenkapital)", "**Haben**", "Soll"],
          ["Aufwandskonto (Miete, Gehälter)", "**Soll**", "Haben (Korrektur)"],
          ["Ertragskonto (Umsatzerlöse, Zinserträge)", "**Haben**", "Soll (Korrektur)"],
        ] } },
        { merke: "Aufwand mindert das Eigenkapital. Eigenkapital ist passiv, Minderung steht im Soll. Deshalb steht Aufwand im Soll." },
      ] },
      { h: "In vier Fragen zum Buchungssatz", b: [
        { schema: [
          ["Welche Konten sind betroffen?", "mindestens zwei"],
          ["Welche Kontoart ist es jeweils?", "aktiv, passiv, Aufwand oder Ertrag"],
          ["Nimmt das Konto zu oder ab?", "Betrag dazu notieren"],
          ["Also Soll oder Haben?", "Regel aus der Tabelle anwenden, dann Sollkonto **an** Habenkonto"],
        ] },
        { beispiel: { titel: "Kauf einer Maschine auf Ziel", sv: "Kauf einer Maschine für 10.000 € zuzüglich 19 % Umsatzsteuer. Die Rechnung wird später bezahlt.", schritte: [
          ["Konten: Maschinen, Vorsteuer, Verbindlichkeiten aus Lieferungen und Leistungen (LuL)."],
          ["Maschinen ist aktiv und nimmt zu: Soll 10.000. Vorsteuer ist eine Forderung an das Finanzamt, also aktiv, und nimmt zu: Soll 1.900."],
          ["Verbindlichkeiten sind passiv und nehmen zu: Haben 11.900."],
        ], buchung: { soll: [["Maschinen", 10000], ["Vorsteuer", 1900]], haben: [["Verbindlichkeiten aus LuL", 11900]] } } },
        { frage: "Du hebst 500 € vom betrieblichen Bankkonto ab und legst sie in die Kasse. Buchungssatz?", antwort: "**Kasse 500 € an Bank 500 €.** Beides sind Aktivkonten. Die Kasse nimmt zu (Soll), die Bank ab (Haben). Das Eigenkapital bleibt gleich." },
      ] },
      { h: "Vier Typen erfolgsneutraler Vorgänge", b: [
        { tab: { kopf: ["Typ", "Beispiel", "Bilanzsumme"], zeilen: [
          ["Aktivtausch", "Kasse an Bank", "gleich"],
          ["Passivtausch", "Verbindlichkeiten aus LuL an Darlehen", "gleich"],
          ["Aktiv-Passiv-Mehrung", "Maschinen an Darlehen", "steigt"],
          ["Aktiv-Passiv-Minderung", "Darlehen an Bank (Tilgung)", "sinkt"],
        ] } },
      ] },
      { h: "Erfolg und Abschluss", b: [
        { p: "Aufwands- und Ertragskonten sind Unterkonten des Eigenkapitals. Am Jahresende werden sie über das **GuV-Konto** abgeschlossen. Der Saldo, Gewinn oder Verlust, geht ins Eigenkapital." },
        { schema: [
          ["Eröffnen", "Anfangsbestände aus der Bilanz auf die Konten"],
          ["Laufend buchen", "Geschäftsvorfälle nach Belegen"],
          ["Vorbereitend abschließen", "Abschreibungen, Abgrenzungen, Rückstellungen"],
          ["Erfolgskonten abschließen", "Aufwand und Ertrag → GuV-Konto → Eigenkapital"],
          ["Bestandskonten abschließen", "Schlussbestände → Schlussbilanzkonto"],
        ] },
        { konto: { titel: "GuV-Konto (€)", soll: [["Gehälter", 40000], ["Abschreibungen", 10000], ["Gewinn (Saldo)", 25000]], haben: [["Umsatzerlöse", 75000]] } },
        { frage: "Das Darlehen wird getilgt, 1.000 €, und es werden 200 € Zinsen überwiesen. Welcher Teil mindert den Gewinn?", antwort: "Nur die Zinsen. Buchung: **Darlehen 1.000 € und Zinsaufwand 200 € an Bank 1.200 €.** Tilgung ist erfolgsneutral." },
      ] },
    ],
    fallen: ["Tilgung als Aufwand gebucht.", "Aus Sicht der Bank gedacht: Dein Guthaben ist für dich ein Aktivkonto, für die Bank eine Verbindlichkeit.", "Umsatzsteuer als Aufwand gebucht. Sie ist beim vorsteuerberechtigten Unternehmen ein durchlaufender Posten."],
    abfrage: [
      ["Auf welcher Seite nimmt ein Aktivkonto zu?", "Im Soll."],
      ["Auf welcher Seite nimmt ein Passivkonto zu?", "Im Haben."],
      ["Warum steht Aufwand im Soll?", "Aufwand mindert das Eigenkapital. Eigenkapital ist ein Passivkonto, und dessen Minderung steht im Soll."],
      ["Was passiert mit der Bilanzsumme bei einem Aktivtausch?", "Sie bleibt gleich."],
      ["Barverkauf von Waren für 200 € zuzüglich 19 % USt: Buchungssatz?", "Kasse 238 € an Umsatzerlöse 200 € und Umsatzsteuer 38 €."],
      ["Worüber werden Aufwands- und Ertragskonten abgeschlossen?", "Über das GuV-Konto. Dessen Saldo geht ins Eigenkapital."],
    ],
  },

  "buchen-abschluss": {
    leitfrage: "Du zahlst im Oktober die Miete für ein halbes Jahr. Wie viel davon ist Aufwand dieses Jahres?",
    kern: "Am Jahresende zählt, **wohin ein Aufwand wirtschaftlich gehört**, nicht wann gezahlt wurde. Abschreibungen, Rechnungsabgrenzung und Rückstellungen sorgen für die richtige Zuordnung.",
    quelle: "katalog",
    abschnitte: [
      { h: "Planmäßige Abschreibung", b: [
        { p: "Abnutzbares Anlagevermögen verliert an Wert. Die Anschaffungskosten werden auf die Nutzungsdauer verteilt (§ 253 Abs. 3 Satz 1 HGB). Im ersten Jahr zählt nur die Zeit ab Anschaffung." },
        { formel: R`\text{Abschreibung pro Jahr} = \frac{\text{Anschaffungskosten} - \text{Restwert}}{\text{Nutzungsdauer}}`, text: "Lineare Abschreibung. Ein Restwert wird nur abgezogen, wenn er wesentlich ist." },
        { beispiel: { titel: "Lineare Abschreibung mit angebrochenem Jahr", sv: "Maschine, Anschaffungskosten 60.000 €, Nutzungsdauer 5 Jahre, Kauf am 1. April.", schritte: [
          ["Voller Jahresbetrag:", R`\frac{60\,000}{5} = 12\,000\ €`],
          ["Im ersten Jahr zählen April bis Dezember, also 9 Monate:", R`12\,000 \cdot \frac{9}{12} = 9\,000\ €`],
          ["Buchwert am 31.12.:", R`60\,000 - 9\,000 = 51\,000\ €`],
        ], buchung: { soll: [["Abschreibungen auf Sachanlagen", 9000]], haben: [["Maschinen", 9000]] } } },
      ] },
      { h: "Rechnungsabgrenzung: vier Fälle", b: [
        { p: "Frage zuerst: **Ist schon gezahlt?** Dann: **In welches Jahr gehört der Erfolg?**" },
        { tab: { kopf: ["Zahlung", "Erfolg", "Posten", "Beispiel"], zeilen: [
          ["altes Jahr, Ausgabe", "neues Jahr", "**aktiver RAP** (§ 250 Abs. 1 HGB)", "Miete im Voraus gezahlt"],
          ["altes Jahr, Einnahme", "neues Jahr", "**passiver RAP** (§ 250 Abs. 2 HGB)", "Miete im Voraus erhalten"],
          ["neues Jahr, Ausgabe", "altes Jahr", "**sonstige Verbindlichkeit**", "Zinsen für Dezember im Januar fällig"],
          ["neues Jahr, Einnahme", "altes Jahr", "**sonstiger Vermögensgegenstand**", "Zinsertrag, der noch nicht eingegangen ist"],
        ] } },
        { beispiel: { titel: "Miete im Voraus", sv: "Am 1. Oktober werden 6.000 € Miete für Oktober bis März überwiesen.", schritte: [
          ["Je Monat sind es 6.000 / 6 = 1.000 €."],
          ["Zum alten Jahr gehören 3 Monate, also 3.000 €. Zum neuen Jahr gehören 3.000 €."],
          ["Bei Zahlung wurden 6.000 € als Mietaufwand gebucht. Am 31.12. werden 3.000 € herausgenommen."],
        ], buchung: { soll: [["Aktive Rechnungsabgrenzung", 3000]], haben: [["Mietaufwand", 3000]] } } },
      ] },
      { h: "Rückstellungen", b: [
        { p: "Eine **Rückstellung** ist eine Schuld, bei der **Höhe oder Zeitpunkt oder das Bestehen ungewiss** ist. Pflicht sind unter anderem (§ 249 Abs. 1 HGB):" },
        { liste: ["ungewisse Verbindlichkeiten, z. B. Prozesskosten, Steuern, Pensionen", "drohende Verluste aus schwebenden Geschäften", "im Geschäftsjahr unterlassene Instandhaltung, die in den ersten **drei Monaten** nachgeholt wird", "Gewährleistung ohne rechtliche Verpflichtung (Kulanz)"] },
        { frage: "Der Lieferant hat geliefert, die Rechnung über 4.000 € liegt vor, ist aber erst im Januar fällig. Rückstellung oder Verbindlichkeit?", antwort: "Verbindlichkeit. Höhe und Zeitpunkt stehen fest, es ist nichts ungewiss." },
        { merke: "**Rücklagen** sind Eigenkapital, **Rückstellungen** sind Fremdkapital." },
      ] },
    ],
    fallen: ["Im Anschaffungsjahr das volle Jahr abgeschrieben.", "Grundstücke planmäßig abgeschrieben: Grund und Boden nutzt sich nicht ab.", "Aktiven RAP gebildet, obwohl noch gar nicht gezahlt wurde."],
    abfrage: [
      ["Wann bildest du einen aktiven Rechnungsabgrenzungsposten?", "Bei Ausgaben vor dem Abschlussstichtag, die Aufwand für eine bestimmte Zeit danach sind (§ 250 Abs. 1 HGB)."],
      ["Rücklage oder Rückstellung: Was ist Fremdkapital?", "Die Rückstellung. Rücklagen gehören zum Eigenkapital."],
      ["Anschaffungskosten 48.000 €, 4 Jahre, Kauf am 1. Juli: Abschreibung im ersten Jahr?", "48.000 / 4 = 12.000 € im Jahr, davon 6/12 = 6.000 €."],
      ["Was macht eine Rückstellung aus?", "Eine Verpflichtung, die dem Grunde, der Höhe oder dem Zeitpunkt nach ungewiss ist."],
      ["Zinsen für das alte Jahr gehen erst im Januar ein. Welcher Posten?", "Sonstiger Vermögensgegenstand (sonstige Forderung)."],
    ],
  },

  bewertung: {
    leitfrage: "Eine Aktie wurde für 100 € gekauft und steht am 31.12. bei 130 €. Warum darf die Bilanz trotzdem nur 100 € zeigen?",
    kern: "Das HGB schützt Gläubiger durch **Vorsicht**: Verluste werden schon ausgewiesen, wenn sie drohen, Gewinne erst, wenn sie durch Verkauf **realisiert** sind. Obergrenze sind immer die Anschaffungs- oder Herstellungskosten.",
    quelle: "katalog",
    abschnitte: [
      { h: "Erst Ansatz, dann Bewertung", b: [
        { schema: [
          ["Ansatz dem Grunde nach", "Muss, darf oder darf nicht bilanziert werden? (§§ 246 bis 251 HGB)"],
          ["Ausweis", "Wo in der Gliederung? (§ 266 HGB)"],
          ["Zugangsbewertung", "Anschaffungs- oder Herstellungskosten (§ 253 Abs. 1, § 255 HGB)"],
          ["Folgebewertung", "Abschreibung, Niederstwert, Zuschreibung (§ 253 Abs. 3 bis 5 HGB)"],
        ] },
        { p: "**Wahlrecht:** Selbst geschaffene immaterielle Vermögensgegenstände des Anlagevermögens dürfen angesetzt werden (§ 248 Abs. 2 Satz 1 HGB). **Verbot:** selbst geschaffene Marken, Drucktitel, Verlagsrechte und Kundenlisten (Satz 2)." },
      ] },
      { h: "Anschaffungskosten berechnen", b: [
        { p: "Anschaffungskosten sind alles, was nötig ist, um den Gegenstand zu **erwerben** und **betriebsbereit** zu machen, soweit es sich einzeln zuordnen lässt (§ 255 Abs. 1 HGB)." },
        { beispiel: { titel: "Anschaffungskosten einer Anlage", sv: "Nettopreis 80.000 €, 10 % Rabatt, Fracht 1.500 €, Montage 2.500 €, danach 2 % Skonto auf den Rechnungsbetrag der Anlage (72.000 € netto).", schritte: [
          ["Preis nach Rabatt:", R`80\,000 - 8\,000 = 72\,000\ €`],
          ["Nebenkosten dazu:", R`72\,000 + 1\,500 + 2\,500 = 76\,000\ €`],
          ["Skonto als Preisminderung abziehen:", R`76\,000 - 0{,}02 \cdot 72\,000 = 74\,560\ €`],
          ["Die abziehbare Vorsteuer gehört nicht dazu, Finanzierungskosten grundsätzlich auch nicht."],
        ] } },
        { p: "Bei **Herstellungskosten** müssen Material-, Fertigungs- und Sonderkosten der Fertigung sowie angemessene Teile der Gemeinkosten und des Werteverzehrs hinein. Allgemeine Verwaltung darf, **Forschung und Vertrieb dürfen nicht** hinein (§ 255 Abs. 2 HGB)." },
      ] },
      { h: "Niederstwertprinzip", b: [
        { tab: { kopf: ["", "vorübergehend gesunken", "dauernd gesunken"], zeilen: [
          ["Sach- und immaterielle Anlagen", "**verboten** abzuschreiben", "Pflicht"],
          ["Finanzanlagen", "**Wahlrecht**", "Pflicht"],
          ["Umlaufvermögen", "**Pflicht** (strenges Niederstwertprinzip)", "Pflicht"],
        ] } },
        { p: "Fällt der Grund weg, muss wieder zugeschrieben werden, höchstens bis zu den fortgeführten Anschaffungskosten (**Wertaufholungsgebot**, § 253 Abs. 5 HGB). Ausnahme: Geschäfts- oder Firmenwert." },
        { frage: "Waren wurden für 40.000 € gekauft, der Marktpreis am Stichtag ist 36.000 €. Im Januar steigt er auf 41.000 €. Welcher Wert steht in der Bilanz?", antwort: "**36.000 €.** Vorräte sind Umlaufvermögen, es gilt das strenge Niederstwertprinzip. Der Anstieg im Januar ist nur wertbegründend und zählt nicht." },
      ] },
      { h: "Schulden", b: [
        { p: "Verbindlichkeiten werden mit dem **Erfüllungsbetrag** angesetzt, Rückstellungen mit dem nach vernünftiger kaufmännischer Beurteilung notwendigen Erfüllungsbetrag (§ 253 Abs. 1 Satz 2 HGB). Rückstellungen mit mehr als einem Jahr Restlaufzeit werden abgezinst (§ 253 Abs. 2 HGB)." },
        { merke: "Bei Vermögen gilt im Zweifel der niedrigere Wert, bei Schulden der höhere." },
      ] },
    ],
    fallen: ["Bei vorübergehender Wertminderung eine Maschine außerplanmäßig abgeschrieben.", "Über die Anschaffungskosten hinaus zugeschrieben.", "Wertaufhellung (Umstand bestand schon am Stichtag) mit Wertbegründung (entstand erst danach) verwechselt."],
    abfrage: [
      ["Was besagen Realisations- und Imparitätsprinzip?", "Gewinne erst bei Realisierung, vorhersehbare Risiken und Verluste schon vorher (§ 252 Abs. 1 Nr. 4 HGB)."],
      ["Für welches Vermögen gilt das strenge Niederstwertprinzip?", "Für das Umlaufvermögen (§ 253 Abs. 4 HGB)."],
      ["Wann darf eine Finanzanlage bei nur vorübergehender Wertminderung abgeschrieben werden?", "Immer wahlweise: Es besteht ein Wahlrecht (§ 253 Abs. 3 Satz 6 HGB)."],
      ["Welche Kosten dürfen nie in die Herstellungskosten?", "Forschungs- und Vertriebskosten (§ 255 Abs. 2 Satz 4 HGB)."],
      ["Womit werden Verbindlichkeiten bewertet?", "Mit dem Erfüllungsbetrag."],
      ["Wie weit darf nach § 253 Abs. 5 HGB zugeschrieben werden?", "Höchstens bis zu den (fortgeführten) Anschaffungs- oder Herstellungskosten. Beim Geschäfts- oder Firmenwert gar nicht."],
    ],
  },

  bankabschluss: {
    leitfrage: "Warum steht bei einer Bank das Geld ganz oben in der Bilanz und nicht das Gebäude?",
    kern: "Bei Banken **ist** Geld die Ware. Ihre Bilanz ist deshalb nach **Liquidität** geordnet: links zuerst die Barreserve, rechts zuerst die Verbindlichkeiten. Grundlage sind §§ 340 bis 340o HGB und die RechKredV.",
    quelle: "katalog",
    abschnitte: [
      { h: "Bilanz einer Bank lesen", b: [
        { bilanz: { titel: "Vereinfachte Bankbilanz in Mio. €", aktiv: [["Barreserve", 60], ["Forderungen an Kreditinstitute", 140], ["Forderungen an Kunden", 620], ["Schuldverschreibungen", 130], ["Aktien und Beteiligungen", 30], ["Sachanlagen", 20]], passiv: [["Verbindlichkeiten gegenüber Kreditinstituten", 180], ["Verbindlichkeiten gegenüber Kunden", 640], ["Verbriefte Verbindlichkeiten", 90], ["Rückstellungen", 10], ["Fonds für allgemeine Bankrisiken", 15], ["Eigenkapital", 65]] } },
        { p: "**Barreserve** ist Kassenbestand plus Guthaben bei der Zentralbank. Kundeneinlagen stehen **rechts**: Die Bank schuldet sie." },
        { frage: "Ein Kunde überzieht sein Girokonto um 800 €. Wo steht das in der Bankbilanz?", antwort: "Auf der **Aktivseite** unter Forderungen an Kunden. Ein Kontokorrentkonto ist je nach Saldo Forderung (Debitor) oder Verbindlichkeit (Kreditor)." },
      ] },
      { h: "Typische Buchungen aus Sicht der Bank", b: [
        { buchung: { text: "Kunde zahlt 500 € bar ein", soll: [["Kasse", 500]], haben: [["Kundenkontokorrent", 500]] } },
        { buchung: { text: "Bank zahlt ein Darlehen von 20.000 € auf das Girokonto aus", soll: [["Darlehensforderungen", 20000]], haben: [["Kundenkontokorrent", 20000]] } },
        { buchung: { text: "Kunde überweist 300 € an eine andere Bank, Verrechnung über die Bundesbank", soll: [["Kundenkontokorrent", 300]], haben: [["Bundesbankguthaben", 300]] } },
        { merke: "Die zweite Buchung ist **Geldschöpfung**: Forderung und Einlage entstehen im selben Moment." },
      ] },
      { h: "Risikovorsorge für Kredite", b: [
        { p: "Forderungen an Kunden sind Umlaufvermögen. Also gilt das strenge Niederstwertprinzip." },
        { tab: { kopf: ["Lage der Forderung", "Maßnahme"], zeilen: [
          ["einwandfrei", "nur **Pauschalwertberichtigung** für das allgemeine Ausfallrisiko des ganzen Bestands"],
          ["zweifelhaft", "**Einzelwertberichtigung** in Höhe des erwarteten Ausfalls"],
          ["uneinbringlich", "**Direktabschreibung**: Forderung ausbuchen"],
        ] } },
        { beispiel: { titel: "Einzelwertberichtigung", sv: "Ein Kunde schuldet 200.000 €. Die Sicherheit bringt voraussichtlich 120.000 €, weitere Zahlungen sind nicht zu erwarten.", schritte: [
          ["Ungesicherter Teil (Blankoanteil):", R`200\,000 - 120\,000 = 80\,000\ €`],
          ["Damit ist ein Ausfall von 80.000 € zu erwarten. In dieser Höhe wird wertberichtigt."],
        ], buchung: { soll: [["Zuführung zu Einzelwertberichtigungen", 80000]], haben: [["Einzelwertberichtigungen auf Forderungen", 80000]] } } },
      ] },
      { h: "Drei Wertpapierbestände", b: [
        { tab: { kopf: ["Bestand", "Zweck", "Bewertung"], zeilen: [
          ["Handelsbestand", "kurzfristiger Eigenhandel", "beizulegender Zeitwert abzüglich Risikoabschlag (§ 340e Abs. 3 HGB)"],
          ["Liquiditätsreserve", "bei Bedarf verkaufen", "strenges Niederstwertprinzip"],
          ["Anlagebestand", "dauernd halten", "gemildertes Niederstwertprinzip"],
        ] } },
        { p: "Der Handelsbestand ist die große Ausnahme vom Realisationsprinzip: Hier erscheinen auch **unrealisierte** Gewinne." },
      ] },
      { h: "Kundenaufträge: das Kommissionsgeschäft", b: [
        { p: "Kauft ein Kunde über seine Bank Aktien, handelt die Bank meist als **Kommissionärin**: im **eigenen Namen**, aber für **fremde Rechnung** (§ 383 HGB). Die Aktien gehören dem Kunden und stehen deshalb nicht in der Bilanz der Bank. Ihr Ertrag ist die **Provision**." },
        { buchung: { text: "Kunde kauft Aktien für 5.000 €, Provision 25 €, Lieferung über die Wertpapiersammelbank", soll: [["Kundenkontokorrent", 5025]], haben: [["Verrechnungskonto Wertpapiersammelbank", 5000], ["Provisionserträge", 25]] } },
      ] },
      { h: "Vorsorge gegen allgemeine Bankrisiken", b: [
        { p: "**Still** (§ 340f HGB): Forderungen und Wertpapiere der Liquiditätsreserve dürfen niedriger angesetzt werden, die Reserve beträgt höchstens **4 %** des Gesamtbetrags. Von außen sieht man das nicht. **Offen** (§ 340g HGB): der sichtbare Passivposten „Fonds für allgemeine Bankrisiken“." },
      ] },
    ],
    fallen: ["Einlagen als Vermögen der Bank behandelt.", "Kundenguthaben aus Kundensicht gebucht. Für die Bank ist es ein Passivkonto.", "§ 340f (still) und § 340g (offen) vertauscht."],
    abfrage: [
      ["Nach welchem Prinzip ist die Bankbilanz gegliedert?", "Nach abnehmender Liquidität: Barreserve zuerst."],
      ["Wie bucht die Bank eine Bareinzahlung des Kunden?", "Kasse an Kundenkontokorrent."],
      ["EWB, PWB, Direktabschreibung: Wann was?", "EWB bei zweifelhafter, Direktabschreibung bei uneinbringlicher Forderung, PWB für das latente Risiko des übrigen Bestands."],
      ["In wessen Namen und auf wessen Rechnung handelt ein Kommissionär?", "Im eigenen Namen, für fremde Rechnung (§ 383 HGB)."],
      ["Wie wird der Handelsbestand bewertet?", "Zum beizulegenden Zeitwert abzüglich eines Risikoabschlags (§ 340e Abs. 3 HGB)."],
      ["Was unterscheidet § 340f und § 340g HGB?", "§ 340f: stille Vorsorgereserven, höchstens 4 %. § 340g: offen ausgewiesener Fonds für allgemeine Bankrisiken."],
    ],
  },

  kostenarten: {
    leitfrage: "Warum kann ein Unternehmen Gewinn ausweisen und trotzdem mit jedem Auftrag Geld verlieren?",
    kern: "Die Finanzbuchhaltung zeigt den Erfolg des **ganzen** Unternehmens nach außen. Die Kostenrechnung zeigt nach innen, **welche** Kosten **wo** und **wofür** entstehen.",
    quelle: "katalog",
    abschnitte: [
      { h: "Vier Begriffspaare", b: [
        { tab: { kopf: ["Ebene", "Abfluss", "Zufluss"], zeilen: [
          ["Zahlungsmittel (Kasse, Bank)", "Auszahlung", "Einzahlung"],
          ["Geldvermögen (+ Forderungen − Schulden)", "Ausgabe", "Einnahme"],
          ["Gesamtvermögen, GuV", "Aufwand", "Ertrag"],
          ["betriebsnotwendiges Vermögen", "Kosten", "Leistung"],
        ] } },
        { frage: "Rohstoffe für 5.000 € werden auf Rechnung gekauft und eingelagert. Auszahlung, Ausgabe, Aufwand?", antwort: "Nur eine **Ausgabe** (Verbindlichkeit steigt). Auszahlung erst bei Zahlung, Aufwand erst beim Verbrauch." },
      ] },
      { h: "Vom Aufwand zu den Kosten", b: [
        { p: "**Kosten** sind der bewertete, betriebsbedingte Verbrauch von Gütern und Leistungen. Nicht jeder Aufwand ist Kosten und umgekehrt." },
        { tab: { kopf: ["Begriff", "Bedeutung", "Beispiel"], zeilen: [
          ["neutraler Aufwand", "Aufwand, aber keine Kosten: betriebsfremd, außerordentlich, periodenfremd", "Spende, Brandschaden"],
          ["Grundkosten = Zweckaufwand", "in beiden Rechnungen gleich", "Löhne, Material"],
          ["Anderskosten", "in der Kostenrechnung anders hoch", "kalkulatorische Abschreibung vom Wiederbeschaffungswert"],
          ["Zusatzkosten", "nur in der Kostenrechnung", "kalkulatorischer Unternehmerlohn, Zinsen auf Eigenkapital"],
        ] } },
      ] },
      { h: "Kosten nach zwei Fragen einteilen", b: [
        { tab: { kopf: ["Frage", "Antwort A", "Antwort B"], zeilen: [
          ["Lassen sie sich **einem Produkt** direkt zurechnen?", "Einzelkosten (Material)", "Gemeinkosten (Miete, Verwaltung)"],
          ["Ändern sie sich mit der **Menge**?", "variable Kosten", "fixe Kosten"],
        ] } },
        { formel: R`K(x) = K_f + k_v \cdot x \qquad k(x) = \frac{K(x)}{x}`, text: "Gesamtkosten und Stückkosten. Je größer x, desto kleiner der Fixkostenanteil je Stück (Fixkostendegression)." },
        { merke: "Einzelkosten sind meist variabel, aber variable Kosten sind nicht immer Einzelkosten: Strom einer Maschine ist variabel und wird trotzdem oft als Gemeinkosten behandelt." },
      ] },
      { h: "Die drei Stufen", b: [
        { schema: [
          ["Kostenartenrechnung", "**Welche** Kosten sind angefallen?"],
          ["Kostenstellenrechnung", "**Wo** sind sie angefallen? (BAB)"],
          ["Kostenträgerrechnung", "**Wofür** sind sie angefallen? (Kalkulation)"],
        ] },
      ] },
    ],
    fallen: ["Einzelkosten mit variablen Kosten gleichgesetzt.", "Kalkulatorischen Unternehmerlohn bei der GmbH angesetzt: Dort gibt es ein echtes Geschäftsführergehalt.", "Tilgung als Aufwand oder Kosten gezählt."],
    abfrage: [
      ["Nenne die drei Stufen der Kostenrechnung mit ihrer Frage.", "Kostenarten (welche?), Kostenstellen (wo?), Kostenträger (wofür?)."],
      ["Was sind Zusatzkosten?", "Kosten, denen kein Aufwand gegenübersteht, z. B. kalkulatorischer Unternehmerlohn."],
      ["Wann ist Aufwand neutral?", "Wenn er betriebsfremd, außerordentlich oder periodenfremd ist."],
      ["Einzel- oder Gemeinkosten: Gehalt der Pförtnerin?", "Gemeinkosten. Es lässt sich keinem Produkt direkt zurechnen."],
      ["Warum sinken bei steigender Menge die Stückkosten?", "Die Fixkosten verteilen sich auf mehr Stück (Fixkostendegression)."],
    ],
  },

  kalkulation: {
    leitfrage: "Wie kommt die Miete der Verwaltung in den Preis eines einzelnen Schreibtischs?",
    kern: "Gemeinkosten werden im **Betriebsabrechnungsbogen** auf Kostenstellen verteilt und dann als **prozentualer Zuschlag** auf die Einzelkosten auf die Produkte umgelegt.",
    quelle: "katalog",
    abschnitte: [
      { h: "Der Betriebsabrechnungsbogen (BAB)", b: [
        { schema: [
          ["Primäre Gemeinkosten verteilen", "nach Belegen oder Schlüsseln, z. B. Miete nach m²"],
          ["Hilfskostenstellen umlegen", "z. B. Kantine auf die Hauptstellen nach Mitarbeiterzahl"],
          ["Zuschlagssätze bilden", "Gemeinkosten der Stelle geteilt durch ihre Bezugsgröße"],
        ] },
        { tab: { kopf: ["in €", "Material", "Fertigung", "Verwaltung", "Vertrieb"], zeilen: [
          ["Gemeinkosten", "20.000", "180.000", "45.000", "27.000"],
          ["Bezugsgröße", "Material-EK 100.000", "Fertigungs-EK 150.000", "HK 450.000", "HK 450.000"],
          ["Zuschlagssatz", "**20 %**", "**120 %**", "**10 %**", "**6 %**"],
        ] } },
        { p: "Die Herstellkosten (HK) sind hier 100.000 + 20.000 + 150.000 + 180.000 = 450.000 €." },
      ] },
      { h: "Zuschlagskalkulation", b: [
        { beispiel: { titel: "Selbstkosten eines Schreibtischs", sv: "Fertigungsmaterial 200 €, Fertigungslöhne 100 €, Zuschlagssätze aus dem BAB oben.", schritte: [
          ["Materialkosten: Material plus 20 % Gemeinkosten", R`200 + 40 = 240\ €`],
          ["Fertigungskosten: Löhne plus 120 % Gemeinkosten", R`100 + 120 = 220\ €`],
          ["Herstellkosten:", R`240 + 220 = 460\ €`],
          ["Verwaltung 10 % und Vertrieb 6 %, beide auf die Herstellkosten:", R`46 + 27{,}60 = 73{,}60\ €`],
          ["Selbstkosten:", R`460 + 73{,}60 = 533{,}60\ €`],
        ] } },
      ] },
      { h: "Weiter bis zum Listenpreis", b: [
        { p: "Der Gewinn kommt **auf** die Selbstkosten. Skonto und Rabatt werden dagegen **im Hundert** gerechnet, weil der Kunde sie vom höheren Preis abzieht." },
        { beispiel: { titel: "Vom Selbstkostenpreis zum Listenpreis", sv: "Selbstkosten 533,60 €, Gewinn 25 %, Skonto 2 %, Rabatt 10 %.", schritte: [
          ["Barverkaufspreis:", R`533{,}60 \cdot 1{,}25 = 667{,}00\ €`],
          ["Zielverkaufspreis, denn 667,00 € sind 98 %:", R`\frac{667{,}00}{0{,}98} = 680{,}61\ €`],
          ["Listenverkaufspreis netto, denn 680,61 € sind 90 %:", R`\frac{680{,}61}{0{,}90} = 756{,}23\ €`],
        ] } },
        { frage: "Warum darfst du bei 2 % Skonto nicht einfach 667 € · 1,02 rechnen?", antwort: "Der Kunde zieht 2 % vom **höheren** Zielpreis ab. 667 · 1,02 = 680,34 €; davon 2 % weg sind nur 666,73 €. Es fehlen 27 Cent." },
      ] },
      { h: "Andere Verfahren", b: [
        { tab: { kopf: ["Verfahren", "Passt bei", "Rechnung"], zeilen: [
          ["Divisionskalkulation", "einem einheitlichen Produkt", "Gesamtkosten / Menge"],
          ["Äquivalenzziffern", "ähnlichen Sorten (Bleche, Bier)", "Mengen in Einheiten der Hauptsorte umrechnen"],
          ["Zuschlagskalkulation", "verschiedenen Produkten", "Einzelkosten + Zuschläge"],
        ] } },
        { p: "Grenze der Vollkostenrechnung: Sie verteilt **Fixkosten** auf Stück, obwohl sie von der Menge unabhängig sind. Für kurzfristige Entscheidungen, etwa einen Zusatzauftrag, zählt deshalb der **Deckungsbeitrag** = Preis − variable Stückkosten." },
      ] },
      { h: "Vom Stück zum Betriebsergebnis", b: [
        { p: "Die Ergebnisrechnung stellt den Kosten die Erlöse gegenüber. Es gibt zwei Wege mit demselben Ergebnis:" },
        { tab: { paar: 1, kopf: ["Gesamtkostenverfahren", "Umsatzkostenverfahren"], zeilen: [
          ["alle Kosten der Periode", "nur Kosten der **verkauften** Stücke"],
          ["gegliedert nach Kostenarten", "gegliedert nach Funktionen oder Produkten"],
          ["Bestandsänderungen müssen dazu", "Bestandsänderungen sind schon berücksichtigt"],
        ] } },
        { beispiel: { titel: "Beide Wege im Vergleich", sv: "100 Stück hergestellt, 80 verkauft zu je 50 €. Herstellkosten 30 € je Stück, Verwaltung und Vertrieb zusammen 600 €.", schritte: [
          ["Umsatzkostenverfahren: Erlöse minus Herstellkosten der 80 verkauften Stück minus Verwaltung und Vertrieb.", R`4\,000 - 2\,400 - 600 = 1\,000\ €`],
          ["Gesamtkostenverfahren: Die 20 Stück auf Lager erhöhen die Leistung.", R`20 \cdot 30 = 600\ €`],
          ["Erlöse plus Bestandserhöhung minus alle Kosten:", R`4\,000 + 600 - 3\,000 - 600 = 1\,000\ €`],
        ] } },
      ] },
    ],
    fallen: ["Verwaltungs- und Vertriebsgemeinkosten auf die Einzelkosten statt auf die Herstellkosten bezogen.", "Skonto und Rabatt auf Hundert gerechnet.", "Über- und Unterdeckung verwechselt: Überdeckung heißt, es wurde mehr verrechnet als angefallen."],
    abfrage: [
      ["Worauf bezieht sich der Fertigungsgemeinkostenzuschlag?", "Auf die Fertigungseinzelkosten (Fertigungslöhne)."],
      ["Worauf beziehen sich Verwaltungs- und Vertriebszuschlag?", "Auf die Herstellkosten."],
      ["Schema der Zuschlagskalkulation bis zu den Selbstkosten?", "Material-EK + MGK + Fertigungs-EK + FGK (+ Sondereinzelkosten der Fertigung) = Herstellkosten; + VwGK + VtGK (+ Sondereinzelkosten des Vertriebs) = Selbstkosten."],
      ["Barverkaufspreis 490 €, 2 % Skonto: Zielverkaufspreis?", "490 / 0,98 = 500 €."],
      ["Was muss man im Gesamtkostenverfahren zusätzlich berücksichtigen?", "Bestandsänderungen: Eine Erhöhung kommt zu den Erlösen, eine Minderung wird abgezogen."],
      ["Was ist der Deckungsbeitrag je Stück?", "Preis minus variable Stückkosten."],
    ],
  },

  "bwl-grundbegriffe": {
    leitfrage: "Kann ein Unternehmen produktiver werden und trotzdem unwirtschaftlicher?",
    kern: "BWL handelt davon, mit **knappen Mitteln** vernünftig umzugehen. Ob das gelingt, messen drei verschiedene Kennzahlen: **Produktivität** (Mengen), **Wirtschaftlichkeit** (Werte) und **Rentabilität** (Gewinn je Kapital).",
    quelle: "katalog",
    abschnitte: [
      { h: "Ökonomisches Prinzip", b: [
        { tab: { kopf: ["Variante", "Gegeben", "Gesucht"], zeilen: [
          ["Minimalprinzip", "Ziel", "möglichst wenig Mittel"],
          ["Maximalprinzip", "Mittel", "möglichst viel Ergebnis"],
          ["Extremumprinzip", "nichts fest", "bestes Verhältnis von beidem"],
        ] } },
        { merke: "„Mit möglichst wenig möglichst viel“ ist keine gültige Formulierung des Minimal- oder Maximalprinzips: Eine Seite muss feststehen." },
      ] },
      { h: "Drei Kennzahlen", b: [
        { formel: R`\text{Produktivität} = \frac{\text{Output (Menge)}}{\text{Input (Menge)}}`, text: "z. B. Stück je Arbeitsstunde" },
        { formel: R`\text{Wirtschaftlichkeit} = \frac{\text{Ertrag}}{\text{Aufwand}}`, text: "größer als 1 bedeutet Gewinn" },
        { formel: R`\text{Eigenkapitalrentabilität} = \frac{\text{Gewinn}}{\text{Eigenkapital}} \cdot 100`, text: "Gesamtkapitalrentabilität: (Gewinn + Fremdkapitalzinsen) / Gesamtkapital" },
        { beispiel: { titel: "Rentabilitäten vergleichen", sv: "Gewinn 60.000 €, Fremdkapitalzinsen 20.000 €, Eigenkapital 400.000 €, Fremdkapital 600.000 €.", schritte: [
          ["Eigenkapitalrentabilität:", R`\frac{60\,000}{400\,000} = 15\,\%`],
          ["Gesamtkapitalrentabilität: Zinsen dazu, weil das ganze Kapital sie erwirtschaftet hat.", R`\frac{60\,000 + 20\,000}{1\,000\,000} = 8\,\%`],
          ["Das Fremdkapital kostet 20.000 / 600.000 = 3,33 %, bringt aber 8 %. Der Überschuss hebt die Eigenkapitalrentabilität: **Leverage-Effekt**."],
        ] } },
        { frage: "Die Arbeiter schaffen 10 % mehr Stück je Stunde, die Löhne steigen um 20 %. Was passiert mit Produktivität und Wirtschaftlichkeit?", antwort: "Die Produktivität steigt. Die Wirtschaftlichkeit kann trotzdem sinken, weil die Kosten stärker steigen als die Menge. Mengen und Werte sind verschiedene Dinge." },
      ] },
      { h: "Ziele", b: [
        { p: "Ziele brauchen **Inhalt, Ausmaß und Zeitbezug**. Als Merkhilfe dient SMART: spezifisch, messbar, attraktiv, realistisch, terminiert." },
        { tab: { kopf: ["Zielbeziehung", "Bedeutet", "Beispiel"], zeilen: [
          ["komplementär", "ein Ziel fördert das andere", "Qualität – Kundenzufriedenheit"],
          ["konkurrierend", "ein Ziel schadet dem anderen", "Liquidität – Rentabilität"],
          ["indifferent", "keine Wirkung", "Kantinenessen – Marktanteil"],
        ] } },
        { p: "Nach dem Gegenstand unterscheidet man **ökonomische, ökologische und soziale** Ziele. Die Bundesbank verfolgt als Zentralbank kein Gewinnziel; ihr Auftrag steht im Gesetz." },
      ] },
      { h: "Shareholder und Stakeholder", b: [
        { p: "**Shareholder** sind nur die Eigentümer. **Stakeholder** sind alle, die ein berechtigtes Interesse am Unternehmen haben: Beschäftigte, Kunden, Lieferanten, Gläubiger, Staat, Gesellschaft." },
      ] },
      { h: "Rechtsformen im Überblick", b: [
        { tab: { kopf: ["Rechtsform", "Wer haftet?", "Leitung", "Kapital"], zeilen: [
          ["Einzelkaufmann", "Inhaber mit allem, was er hat", "Inhaber", "–"],
          ["OHG", "alle Gesellschafter unbeschränkt", "Gesellschafter", "–"],
          ["KG", "Komplementär unbeschränkt, Kommanditist nur bis zur Haftsumme", "Komplementär", "–"],
          ["GmbH", "nur das Gesellschaftsvermögen", "Geschäftsführer", "25.000 €"],
          ["AG", "nur das Gesellschaftsvermögen", "Vorstand", "50.000 €"],
        ] } },
      ] },
    ],
    fallen: ["Produktivität in Euro gemessen. Sie ist ein Mengenverhältnis.", "Bei der Gesamtkapitalrentabilität die Fremdkapitalzinsen vergessen.", "Rentabilität (Verhältnis) mit Gewinn (Betrag) verwechselt."],
    abfrage: [
      ["Minimal- oder Maximalprinzip: Mit 40 Litern möglichst weit fahren?", "Maximalprinzip: Die Mittel sind gegeben, das Ergebnis soll maximal sein."],
      ["Formel der Gesamtkapitalrentabilität?", "(Gewinn + Fremdkapitalzinsen) / Gesamtkapital · 100."],
      ["Wann wirkt der Leverage-Effekt positiv?", "Solange die Gesamtkapitalrentabilität über dem Fremdkapitalzins liegt."],
      ["Was sind konkurrierende Ziele?", "Ziele, bei denen die Erreichung des einen die des anderen beeinträchtigt, z. B. Liquidität und Rentabilität."],
      ["Mindestkapital von GmbH und AG?", "GmbH 25.000 € Stammkapital (§ 5 GmbHG), AG 50.000 € Grundkapital (§ 7 AktG)."],
    ],
  },

  fuehrung: {
    leitfrage: "Was macht eine Führungskraft eigentlich den ganzen Tag?",
    kern: "Unternehmensführung ist ein **Kreislauf**: Ziele setzen, planen, entscheiden, umsetzen, kontrollieren. Die Kontrolle liefert den Anstoß für die nächste Runde.",
    quelle: "katalog",
    abschnitte: [
      { h: "Der Managementkreislauf", b: [
        { schema: [
          ["Ziele setzen", "Was soll erreicht werden?"],
          ["Planen", "Welche Wege gibt es?"],
          ["Entscheiden", "Welcher Weg ist der beste?"],
          ["Realisieren", "Organisieren, Personal führen"],
          ["Kontrollieren", "Soll-Ist-Vergleich; Abweichungen führen zu neuen Zielen oder Plänen"],
        ] },
      ] },
      { h: "Drei Planungsebenen", b: [
        { tab: { kopf: ["Ebene", "Zeithorizont", "Beispiel"], zeilen: [
          ["strategisch", "langfristig, über etwa 5 Jahre", "In welchen Märkten sind wir tätig?"],
          ["taktisch", "mittelfristig, etwa 1 bis 5 Jahre", "Welche Anlage kaufen wir?"],
          ["operativ", "kurzfristig, bis 1 Jahr", "Schichtplan, Monatsbudget"],
        ] } },
        { tab: { kopf: ["Richtung", "Vorteil", "Nachteil"], zeilen: [
          ["Top-down", "einheitliche Ziele", "Wissen der Basis fehlt"],
          ["Bottom-up", "realistische Teilpläne", "Pläne passen nicht zusammen"],
          ["Gegenstrom", "verbindet beides", "aufwendig"],
        ] } },
      ] },
      { h: "Strategische Werkzeuge", b: [
        { p: "**SWOT:** Stärken und Schwächen liegen **im** Unternehmen, Chancen und Risiken in der **Umwelt**. **Portfolio (BCG):** Geschäftsfelder nach Marktwachstum und relativem Marktanteil." },
        { matrix: { x: ["Marktanteil hoch", "Marktanteil niedrig"], y: ["Wachstum hoch", "Wachstum niedrig"], felder: [["Stars", "investieren"], ["Question Marks", "ausbauen oder aufgeben"], ["Cash Cows", "abschöpfen"], ["Poor Dogs", "zurückziehen"]] } },
        { frage: "Eine Bank stellt fest, dass immer mehr Kunden nur noch online kommen. Stärke, Schwäche, Chance oder Risiko?", antwort: "Chance oder Risiko, denn es ist eine Entwicklung der **Umwelt**. Eine Stärke wäre die eigene gute App." },
      ] },
      { h: "Aufbauorganisation", b: [
        { tab: { kopf: ["Form", "Prinzip", "Vorteil / Nachteil"], zeilen: [
          ["Einliniensystem", "jede Stelle hat **eine** Vorgesetzte", "klar / lange Wege"],
          ["Stabliniensystem", "Stäbe beraten, haben kein Weisungsrecht", "entlastet Leitung / Stab gegen Linie"],
          ["Mehrliniensystem", "mehrere fachliche Vorgesetzte", "Fachwissen / widersprüchliche Weisungen"],
          ["Spartenorganisation", "Gliederung nach Produkten oder Regionen", "marktnah / doppelte Funktionen"],
          ["Matrixorganisation", "zwei Dimensionen gleichberechtigt", "Austausch / Konflikte"],
        ] } },
        { p: "Die **Aufbauorganisation** regelt, wer zuständig ist. Die **Ablauforganisation** regelt, in welcher Reihenfolge gearbeitet wird; dazu gehört BPMN." },
      ] },
      { h: "Führungsstile", b: [
        { p: "**Autoritär:** Die Führungskraft entscheidet allein. **Kooperativ:** Das Team wird beteiligt. **Laissez-faire:** Das Team bekommt weitgehend freie Hand. **Management by Objectives** heißt: Führung über vereinbarte Ziele, der Weg bleibt frei." },
      ] },
      { h: "Steuerung in der Bundesbank", b: [
        { p: "Auch eine Zentralbank plant und steuert, aber **nicht über Gewinn**. An die Stelle treten der gesetzliche Auftrag, Aufgabenerfüllung, Wirtschaftlichkeit und Budgets. Das nennt man **Sachzieldominanz**: Das Sachziel steht vor dem Formalziel." },
      ] },
    ],
    fallen: ["Stäben ein Weisungsrecht gegeben.", "Chancen und Risiken mit eigenen Stärken und Schwächen gemischt.", "Strategisch mit wichtig gleichgesetzt. Gemeint ist grundsätzlich und langfristig."],
    abfrage: [
      ["Nenne die Phasen des Managementkreislaufs.", "Ziele setzen, planen, entscheiden, realisieren, kontrollieren."],
      ["Welche SWOT-Felder sind intern, welche extern?", "Intern: Stärken, Schwächen. Extern: Chancen, Risiken."],
      ["Welche Portfolio-Felder haben einen hohen Marktanteil?", "Stars (hohes Wachstum) und Cash Cows (niedriges Wachstum)."],
      ["Was darf ein Stab nicht?", "Weisungen erteilen. Er berät und bereitet vor."],
      ["Was ist das Gegenstromverfahren?", "Eine Planung, die Top-down und Bottom-up verbindet."],
    ],
  },

  entscheidung: {
    leitfrage: "Wie entscheidest du vernünftig, wenn du die Zukunft nicht kennst?",
    kern: "Schreibe Alternativen, Umweltzustände und Ergebnisse in eine **Matrix**. Kennst du keine Wahrscheinlichkeiten, wählst du eine Regel, die zu deiner **Risikoeinstellung** passt. Kennst du sie, rechnest du mit dem Erwartungswert.",
    quelle: "katalog",
    abschnitte: [
      { h: "Drei Situationen", b: [
        { tab: { kopf: ["Situation", "Was weißt du?", "Werkzeug"], zeilen: [
          ["Sicherheit", "welcher Zustand eintritt", "größtes Ergebnis wählen"],
          ["Risiko", "die **Wahrscheinlichkeiten**", "μ-Regel, μ-σ-Regel, Bernoulli-Prinzip"],
          ["Ungewissheit", "nur die möglichen Zustände", "die fünf Regeln unten"],
        ] } },
        { p: "**Unsicherheit** ist der Oberbegriff für Risiko und Ungewissheit." },
      ] },
      { h: "Ein Beispiel für alle Regeln", b: [
        { p: "Gewinne in T€ bei drei möglichen Entwicklungen der Konjunktur:" },
        { tab: { kopf: ["", "Boom", "normal", "Krise"], zeilen: [
          ["A₁ große Filiale", "100", "40", "−20"],
          ["A₂ kleine Filiale", "60", "50", "10"],
          ["A₃ nur online", "30", "30", "25"],
        ] } },
        { p: "Prüfe zuerst die **Dominanz**: Ist eine Alternative in keinem Zustand besser und in mindestens einem schlechter als eine andere, fällt sie weg. Hier dominiert keine." },
      ] },
      { h: "Die fünf Regeln unter Ungewissheit", b: [
        { tab: { kopf: ["Regel", "Haltung", "A₁", "A₂", "A₃", "Wahl"], zeilen: [
          ["Maximin (Wald)", "sehr vorsichtig: bestes schlechtestes Ergebnis", "−20", "10", "**25**", "A₃"],
          ["Maximax", "optimistisch: bestes bestes Ergebnis", "**100**", "60", "30", "A₁"],
          ["Hurwicz, α = 0,4", "Mischung aus beidem", "28", "**30**", "27", "A₂"],
          ["Laplace", "alle Zustände gleich wahrscheinlich", "**40**", "**40**", "28,33", "A₁, A₂"],
          ["Savage-Niehans", "kleinstes größtes Bedauern", "45", "**40**", "70", "A₂"],
        ] } },
        { beispiel: { titel: "Hurwicz Schritt für Schritt", sv: "α ist der Optimismusparameter: α gewichtet das Maximum, 1 − α das Minimum. Hier α = 0,4.", schritte: [
          ["A₁:", R`0{,}4 \cdot 100 + 0{,}6 \cdot (-20) = 40 - 12 = 28`],
          ["A₂:", R`0{,}4 \cdot 60 + 0{,}6 \cdot 10 = 24 + 6 = 30`],
          ["A₃:", R`0{,}4 \cdot 30 + 0{,}6 \cdot 25 = 12 + 15 = 27`],
          ["Größter Wert: A₂."],
        ] } },
        { beispiel: { titel: "Savage-Niehans Schritt für Schritt", sv: "Bedauern = bestes Ergebnis der **Spalte** minus eigenes Ergebnis.", schritte: [
          ["Spaltenmaxima: Boom 100, normal 50, Krise 25."],
          ["A₁: 0, 10, 45. Das größte Bedauern ist 45."],
          ["A₂: 40, 0, 15. Das größte Bedauern ist 40."],
          ["A₃: 70, 20, 0. Das größte Bedauern ist 70."],
          ["Kleinster dieser Werte: A₂ mit 40."],
        ] } },
      ] },
      { h: "Entscheidung bei Risiko", b: [
        { formel: R`\mu = \sum_j p_j \cdot e_j`, text: "Bayes- oder μ-Regel: Alternative mit dem höchsten Erwartungswert. Sie passt für Risikoneutrale." },
        { p: "Mit den Wahrscheinlichkeiten 0,3 / 0,5 / 0,2 gilt: μ₁ = 30 + 20 − 4 = 46, μ₂ = 18 + 25 + 2 = 45, μ₃ = 9 + 15 + 5 = 29. Gewählt wird A₁. Die **μ-σ-Regel** zieht für Risikoscheue noch die Streuung ab." },
        { frage: "Warum könnte jemand trotzdem A₂ wählen, obwohl μ₁ höher ist?", antwort: "Weil A₁ viel stärker schwankt und in der Krise Verlust bringt. Wer **risikoscheu** ist, verzichtet für weniger Risiko auf 1 T€ Erwartungswert." },
      ] },
    ],
    fallen: ["Bei Savage zeilenweise statt spaltenweise das Maximum gesucht.", "Bei Savage das größte statt das kleinste maximale Bedauern gewählt.", "Kostenmatrix wie eine Gewinnmatrix behandelt. Bei Kosten ist klein gut."],
    abfrage: [
      ["Was unterscheidet Risiko und Ungewissheit?", "Bei Risiko kennt man die Eintrittswahrscheinlichkeiten, bei Ungewissheit nicht."],
      ["Was macht die Maximin-Regel?", "Sie wählt die Alternative mit dem besten schlechtesten Ergebnis (pessimistisch)."],
      ["Was gewichtet α bei Hurwicz?", "Das beste Ergebnis jeder Alternative. 1 − α gewichtet das schlechteste."],
      ["Wie entsteht die Bedauernsmatrix bei Savage-Niehans?", "Je Umweltzustand (Spalte): Spaltenmaximum minus jeweiliges Ergebnis."],
      ["Welche Annahme steckt in der Laplace-Regel?", "Alle Umweltzustände sind gleich wahrscheinlich."],
      ["Welche Risikoeinstellung unterstellt die μ-Regel?", "Risikoneutralität."],
    ],
  },

  bestellmenge: {
    leitfrage: "Lieber selten viel bestellen oder oft wenig?",
    kern: "Große Bestellungen sparen **Bestellkosten**, erhöhen aber die **Lagerkosten**. Die optimale Bestellmenge liegt genau dort, wo beide gleich hoch sind.",
    quelle: "katalog",
    abschnitte: [
      { h: "Die Andler-Formel", b: [
        { grafik: "bestellmenge" },
        { formel: R`x_{opt} = \sqrt{\frac{200 \cdot B \cdot k_f}{p \cdot q}}`, text: "B = Jahresbedarf, $k_f$ = Kosten je Bestellung, p = Einstandspreis je Stück, q = Lagerhaltungssatz in Prozent. Steht der Satz als Dezimalzahl, lautet der Zähler 2 · B · $k_f$." },
        { beispiel: { titel: "Optimale Bestellmenge", sv: "Jahresbedarf 7.200 Stück, 50 € je Bestellung, Einstandspreis 10 €, Lagerhaltungssatz 20 %.", schritte: [
          ["Einsetzen:", R`x_{opt} = \sqrt{\frac{200 \cdot 7\,200 \cdot 50}{10 \cdot 20}} = \sqrt{360\,000} = 600\ \text{Stück}`],
          ["Bestellungen pro Jahr:", R`\frac{7\,200}{600} = 12`],
          ["Bestellkosten:", R`12 \cdot 50 = 600\ €`],
          ["Lagerkosten: Im Schnitt liegt die halbe Bestellmenge im Lager.", R`\frac{600}{2} \cdot 10 \cdot 0{,}20 = 600\ €`],
          ["Beide Kosten sind gleich. Die Rechnung stimmt."],
        ] } },
        { merke: "Schnelle Probe: Im Optimum sind Bestell- und Lagerkosten gleich." },
      ] },
      { h: "Annahmen des Modells", b: [
        { liste: ["Bedarf ist bekannt und gleichmäßig", "Preis ist fest, keine Mengenrabatte", "Lieferung sofort und vollständig, keine Fehlmengen", "Lager und Kapital sind unbegrenzt"] },
        { frage: "Der Jahresbedarf vervierfacht sich. Was passiert mit der optimalen Bestellmenge?", antwort: "Sie **verdoppelt** sich nur, weil der Bedarf unter der Wurzel steht." },
      ] },
      { h: "ABC-Analyse", b: [
        { p: "Nicht jedes Teil verdient denselben Aufwand. **A-Güter** machen einen kleinen Teil der Menge, aber den Großteil des Werts aus (Richtwert: rund 80 % des Werts). **C-Güter** sind umgekehrt viele billige Teile." },
        { schema: [
          ["Jahreswert je Artikel", "Menge · Preis"],
          ["Sortieren", "nach Wert absteigend"],
          ["Anteile aufsummieren", "in Prozent des Gesamtwerts"],
          ["Einteilen", "A genau disponieren, C einfach und in großen Mengen"],
        ] },
        { p: "Die **XYZ-Analyse** ordnet dagegen nach der **Vorhersagbarkeit** des Verbrauchs: X gleichmäßig, Y schwankend, Z unregelmäßig." },
      ] },
      { h: "Lagerkennzahlen", b: [
        { formel: R`\varnothing\ \text{Lagerbestand} = \frac{\text{Anfangsbestand} + \text{Endbestand}}{2}`, text: "bzw. halbe Bestellmenge + Sicherheitsbestand" },
        { formel: R`\text{Umschlagshäufigkeit} = \frac{\text{Verbrauch pro Jahr}}{\varnothing\ \text{Lagerbestand}}`, text: "Je öfter umgeschlagen wird, desto weniger Kapital ist gebunden." },
        { formel: R`\varnothing\ \text{Lagerdauer} = \frac{360}{\text{Umschlagshäufigkeit}}`, text: "So viele Tage liegt die Ware im Schnitt." },
        { formel: R`\text{Meldebestand} = \text{Tagesverbrauch} \cdot \text{Lieferzeit} + \text{Sicherheitsbestand}`, text: "Bei diesem Bestand wird bestellt." },
      ] },
    ],
    fallen: ["Lagerkosten auf die volle statt auf die halbe Bestellmenge gerechnet.", "Faktor 200 benutzt, obwohl der Satz schon als 0,20 eingesetzt wurde.", "Zeiträume gemischt: Bedarf pro Monat, Lagersatz pro Jahr."],
    abfrage: [
      ["Welche zwei Kostenarten gleicht die optimale Bestellmenge aus?", "Bestellfixe Kosten und Lagerhaltungskosten."],
      ["Was gilt im Optimum für diese beiden Kosten?", "Sie sind gleich hoch."],
      ["Wonach ordnet die ABC-, wonach die XYZ-Analyse?", "ABC nach dem Wertanteil, XYZ nach der Vorhersagbarkeit des Verbrauchs."],
      ["Tagesverbrauch 40, Lieferzeit 5 Tage, Sicherheitsbestand 60: Meldebestand?", "40 · 5 + 60 = 260 Stück."],
      ["Nenne drei Annahmen des Andler-Modells.", "Zum Beispiel konstanter bekannter Bedarf, fester Preis ohne Rabatte, sofortige Lieferung ohne Fehlmengen."],
    ],
  },

  produktion: {
    leitfrage: "Ab wie vielen Stück lohnt sich ein Produkt überhaupt?",
    kern: "Jedes verkaufte Stück bringt einen **Deckungsbeitrag** = Preis − variable Stückkosten. Sind damit die Fixkosten gedeckt, ist die **Gewinnschwelle** erreicht. Jedes weitere Stück ist Gewinn.",
    quelle: "katalog",
    abschnitte: [
      { h: "Produktionsfaktoren", b: [
        { p: "Nach Gutenberg besteht die Produktion aus drei **Elementarfaktoren**: ausführende Arbeit, Betriebsmittel (Maschinen, Gebäude) und Werkstoffe. Der **dispositive Faktor**, also Leitung, Planung und Organisation, verbindet sie." },
      ] },
      { h: "Gewinnschwelle (Break-even)", b: [
        { grafik: "breakeven" },
        { formel: R`x_{BE} = \frac{K_f}{p - k_v}`, text: "Fixkosten geteilt durch den Deckungsbeitrag je Stück" },
        { beispiel: { titel: "Gewinnschwelle", sv: "Fixkosten 24.000 €, Preis 50 €, variable Stückkosten 30 €. Verkauft werden 1.500 Stück.", schritte: [
          ["Deckungsbeitrag je Stück:", R`50 - 30 = 20\ €`],
          ["Gewinnschwelle:", R`\frac{24\,000}{20} = 1\,200\ \text{Stück}`],
          ["Gewinn bei 1.500 Stück: 300 Stück über der Schwelle.", R`300 \cdot 20 = 6\,000\ €`],
        ] } },
        { frage: "Freie Kapazität, Zusatzauftrag zu 35 € je Stück, volle Stückkosten 46 €, variable 30 €. Annehmen?", antwort: "Ja, kurzfristig. Jedes Stück bringt **5 € Deckungsbeitrag**. Die Fixkosten fallen ohnehin an." },
      ] },
      { h: "Fertigungstypen und -organisation", b: [
        { tab: { kopf: ["Einteilung", "Formen"], zeilen: [
          ["nach Menge", "Einzel-, Serien-, Sorten-, Massenfertigung"],
          ["nach Anordnung", "Werkstattfertigung (gleiche Maschinen zusammen), Fließfertigung (Reihenfolge der Arbeitsschritte), Gruppenfertigung"],
        ] } },
        { p: "Werkstattfertigung ist flexibel, hat aber lange Wege. Fließfertigung ist schnell und billig je Stück, aber starr." },
      ] },
      { h: "Knappe Kapazität", b: [
        { p: "Reicht eine Maschine nicht für alle Produkte, entscheidet nicht der Deckungsbeitrag je Stück, sondern der **relative Deckungsbeitrag** je Einheit des Engpasses." },
        { beispiel: { titel: "Welches Produkt zuerst?", sv: "Produkt A: DB 30 €, 6 Minuten. Produkt B: DB 24 €, 3 Minuten. Engpass ist die Maschinenzeit.", schritte: [
          ["A:", R`\frac{30}{6} = 5\ €\ \text{je Minute}`],
          ["B:", R`\frac{24}{3} = 8\ €\ \text{je Minute}`],
          ["B wird zuerst produziert, obwohl A je Stück mehr bringt."],
        ] } },
      ] },
    ],
    fallen: ["Bei Zusatzaufträgen mit Vollkosten gerechnet.", "Bei einem Engpass nach absolutem Deckungsbeitrag sortiert.", "Fixkosten in den Deckungsbeitrag je Stück eingerechnet."],
    abfrage: [
      ["Formel der Gewinnschwelle?", "Fixkosten / (Preis − variable Stückkosten)."],
      ["Nenne die Elementarfaktoren nach Gutenberg.", "Ausführende Arbeit, Betriebsmittel, Werkstoffe."],
      ["Wonach entscheidest du bei einem Engpass?", "Nach dem relativen Deckungsbeitrag: Deckungsbeitrag je Engpasseinheit."],
      ["Kurzfristige Preisuntergrenze?", "Die variablen Stückkosten. Langfristig müssen die gesamten Stückkosten gedeckt sein."],
    ],
  },

  marketing: {
    leitfrage: "Ist Marketing dasselbe wie Werbung?",
    kern: "Nein. Marketing heißt, das ganze Unternehmen **vom Markt her** zu denken. Werbung ist nur ein Teil eines der vier Instrumente: **Product, Price, Place, Promotion**.",
    quelle: "katalog",
    abschnitte: [
      { h: "Vom Markt zur Maßnahme", b: [
        { schema: [
          ["Analyse", "Marktforschung: Kunden, Konkurrenz, Trends"],
          ["Ziele", "z. B. Marktanteil von 8 auf 10 % in zwei Jahren"],
          ["Strategie", "Segmentieren, Zielgruppe wählen, positionieren"],
          ["Instrumente", "Marketing-Mix der vier P"],
          ["Kontrolle", "Ziel erreicht?"],
        ] },
        { p: "**Primärforschung** erhebt neue Daten (Befragung, Beobachtung, Experiment). **Sekundärforschung** wertet vorhandene aus und ist billiger. Man beginnt deshalb mit ihr." },
      ] },
      { h: "Marketing-Mix", b: [
        { tab: { kopf: ["Instrument", "Fragen", "Beispiel Girokonto"], zeilen: [
          ["Product (Produktpolitik)", "Qualität, Marke, Service, Sortiment", "App, Karte, Beratung"],
          ["Price (Preispolitik)", "Preis, Rabatt, Zahlungsbedingungen", "Kontoführung ab 700 € Eingang kostenlos"],
          ["Place (Distribution)", "Absatzwege, Standort, Logistik", "Filiale, Online, Vermittler"],
          ["Promotion (Kommunikation)", "Werbung, Verkaufsförderung, PR, Sponsoring", "Kampagne für Studierende"],
        ] } },
        { p: "Für Dienstleistungen kommen oft drei P hinzu: **People, Process, Physical Evidence**." },
      ] },
      { h: "Preise finden", b: [
        { tab: { kopf: ["Orientierung", "Frage"], zeilen: [
          ["Kosten", "Was kostet es uns plus Gewinn?"],
          ["Nachfrage", "Was sind Kunden bereit zu zahlen?"],
          ["Wettbewerb", "Was nehmen die anderen?"],
        ] } },
        { p: "**Skimming:** hoch starten, später senken. **Penetration:** niedrig starten, schnell Marktanteile gewinnen. **Preisdifferenzierung:** gleiche Leistung zu verschiedenen Preisen, z. B. Studententarif." },
        { frage: "Ein neues Smartphone kommt für 1.200 € auf den Markt und kostet nach einem Jahr 800 €. Welche Strategie?", antwort: "Skimming (Abschöpfungsstrategie): zuerst Kunden mit hoher Zahlungsbereitschaft, dann breitere Gruppen." },
      ] },
      { h: "Produktlebenszyklus", b: [
        { p: "Einführung (Verlust), Wachstum (Gewinnschwelle erreicht), Reife (Umsatz wächst langsamer, Gewinne sind hoch), Sättigung (Umsatz erreicht sein Maximum), Rückgang. Ein Unternehmen braucht deshalb Produkte in verschiedenen Phasen; das ist die Verbindung zum Portfolio." },
      ] },
    ],
    fallen: ["Marketing auf Werbung verkürzt.", "Place als Ort übersetzt. Gemeint ist der gesamte Vertriebsweg.", "Marktsegmentierung mit Marktanteil verwechselt."],
    abfrage: [
      ["Nenne die vier P mit deutscher Bezeichnung.", "Product (Produktpolitik), Price (Preispolitik), Place (Distributionspolitik), Promotion (Kommunikationspolitik)."],
      ["Primär- oder Sekundärforschung: Daten des Statistischen Bundesamts?", "Sekundärforschung, denn die Daten sind schon vorhanden."],
      ["Was ist Penetrationspreispolitik?", "Mit niedrigem Einstiegspreis schnell hohe Marktanteile gewinnen."],
      ["Phasen des Produktlebenszyklus?", "Einführung, Wachstum, Reife, Sättigung, Rückgang."],
    ],
  },
};
