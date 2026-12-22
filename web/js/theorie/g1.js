// G1 – Methodische Grundlagen & digitale Kompetenzen (ohne Finanzmathematik/Statistik, die stehen in inhalte/lesen.js).
// Blockarten: siehe CLAUDE.md, Abschnitt „Theorie“.
const R = String.raw;

export default {
  projekt: {
    leitfrage: "Warum scheitern Projekte, obwohl alle fleißig sind?",
    kern: "Weil Ziel, Zeit und Kosten **zusammenhängen**. Wer an einem zieht, bewegt die anderen. Projektmanagement macht diesen Zusammenhang sichtbar und klärt, **wer was bis wann** entscheidet.",
    quelle: "katalog",
    abschnitte: [
      { h: "Was ein Projekt ist", b: [
        { p: "Ein Projekt ist ein Vorhaben, das in seinen Bedingungen **einmalig** ist: Es hat ein klares Ziel, einen Anfang und ein Ende, begrenzte Mittel und eine eigene Organisation (nach DIN 69901). Die jährliche Inventur ist kein Projekt, die Einführung einer neuen Kassensoftware schon." },
        { p: "Das **magische Dreieck** besteht aus **Leistung, Zeit und Kosten**. Kommt eine neue Funktion hinzu, dauert es länger oder wird teurer. Bleiben beide fest, leidet die Qualität." },
        { frage: "Der Auftraggeber will zwei Monate früher fertig werden, das Budget bleibt. Was musst du ansprechen?", antwort: "Den **Leistungsumfang**. Wenn Zeit und Kosten feststehen, bleibt nur, weniger zu liefern." },
      ] },
      { h: "Fünf Phasen", b: [
        { schema: [
          ["Initialisierung", "Idee prüfen, Verantwortliche benennen"],
          ["Definition", "Ziele, Umfang und Nutzen festlegen, Projektauftrag erteilen"],
          ["Planung", "Arbeit zerlegen, Termine, Kosten und Risiken planen"],
          ["Steuerung", "Ist mit Plan vergleichen und gegensteuern"],
          ["Abschluss", "Ergebnis abnehmen lassen, Erfahrungen festhalten"],
        ] },
        { begriffe: [
          ["Projektstrukturplan", "work breakdown structure", "zerlegt das Projekt in Teilaufgaben und **Arbeitspakete**. Erst danach lassen sich Dauer und Kosten schätzen."],
          ["Meilenstein", "milestone", "ein Zeitpunkt mit überprüfbarem Ergebnis. Er hat keine Dauer."],
          ["Kritischer Pfad", "critical path", "die längste Kette voneinander abhängiger Vorgänge. Verzögert sich hier etwas, verschiebt sich das Projektende."],
          ["Puffer", "float", "Zeit, um die sich ein Vorgang verschieben darf, ohne das Projektende zu verschieben."],
        ] },
      ] },
      { h: "Den kritischen Pfad finden", b: [
        { beispiel: { titel: "Vier Vorgänge", sv: "A dauert 3 Tage. B (5 Tage) und C (2 Tage) können erst nach A beginnen. D (4 Tage) braucht B und C.", schritte: [
          ["Weg über B:", "3 + 5 + 4 = 12"],
          ["Weg über C:", "3 + 2 + 4 = 9"],
          ["Der längste Weg bestimmt das Ende: A, B und D sind kritisch, das Projekt dauert 12 Tage."],
          ["C hat Luft. Puffer in Tagen:", "12 - 9 = 3"],
        ] } },
      ] },
      { h: "Vorgehensmodelle", b: [
        { tab: { kopf: ["Modell", "Idee", "Passt bei"], zeilen: [
          ["Wasserfall", "Phasen nacheinander, jede wird abgeschlossen", "stabilen Anforderungen"],
          ["V-Modell", "zu jeder Entwurfsstufe gehört eine Teststufe", "hohen Anforderungen an Nachweis und Qualität"],
          ["Agil", "kurze Runden mit nutzbaren Zwischenergebnissen", "unklaren, wechselnden Anforderungen"],
          ["Hybrid", "fester Rahmen, agile Umsetzung", "großen Organisationen mit Berichtspflichten"],
        ] } },
      ] },
      { h: "Projektorganisation", b: [
        { tab: { kopf: ["Form", "Wer weist an?", "Vorteil", "Nachteil"], zeilen: [
          ["Stabsorganisation (Einflussorganisation)", "die Linie; die Projektleitung koordiniert nur", "wenig Umstellung", "Projektleitung ohne Macht"],
          ["Matrixorganisation", "Linie und Projektleitung teilen sich die Weisung", "Fachleute flexibel eingesetzt", "Konflikte durch zwei Vorgesetzte"],
          ["Reine Projektorganisation", "die Projektleitung allein", "schnell, klare Verantwortung", "Rückkehr in die Linie schwierig, teuer"],
        ] } },
      ] },
      { h: "Stakeholder und Risiken", b: [
        { matrix: { x: ["viel Interesse", "wenig Interesse"], y: ["viel Einfluss", "wenig Einfluss"], felder: [
          ["eng einbinden", "früh fragen, mitentscheiden lassen"],
          ["zufriedenstellen", "auf dem Laufenden halten, nicht überfrachten"],
          ["informieren", "regelmäßig berichten"],
          ["beobachten", "geringer Aufwand"],
        ] } },
        { p: "Ein **Risiko** bewertest du mit **Eintrittswahrscheinlichkeit mal Schadenshöhe**. Bei 20 % und 50.000 € sind das 10.000 €. Darauf kannst du auf vier Arten reagieren: **vermeiden, vermindern, übertragen** (z. B. versichern) oder **akzeptieren**. Eine **Chance** ist das Gegenstück: eine Abweichung, die dem Projekt nützt." },
      ] },
    ],
    fallen: ["Meilenstein als Arbeitspaket behandelt. Er hat keine Dauer.", "Den kürzesten statt des längsten Wegs als kritischen Pfad genommen.", "Stakeholder mit Shareholder verwechselt. Stakeholder sind alle, die das Projekt betrifft oder die es beeinflussen."],
    abfrage: [
      ["Welche drei Größen bilden das magische Dreieck?", "Leistung (Umfang und Qualität), Zeit, Kosten."],
      ["Welche fünf Projektphasen nennt die DIN 69901?", "Initialisierung, Definition, Planung, Steuerung, Abschluss."],
      ["Was ist der kritische Pfad?", "Die längste Kette abhängiger Vorgänge. Ihr Puffer ist null, sie bestimmt das Projektende."],
      ["Welcher Nachteil ist typisch für die Matrixorganisation?", "Mitarbeitende haben zwei Vorgesetzte, daraus entstehen Konflikte."],
      ["Stakeholder mit viel Einfluss und wenig Interesse: Was tun?", "Zufriedenstellen, aber nicht mit Details überfrachten."],
      ["Welche vier Reaktionen auf Risiken gibt es?", "Vermeiden, vermindern, übertragen, akzeptieren."],
    ],
  },
  daten: {
    leitfrage: "Eine Bank will wissen, welche Kunden bald kündigen. Womit fängt sie an?",
    kern: "Nicht mit den Daten, sondern mit der **Frage**. Das Standardverfahren **CRISP-DM** beginnt beim fachlichen Ziel, und der größte Teil der Arbeit steckt danach im **Aufbereiten der Daten**.",
    quelle: "katalog",
    abschnitte: [
      { h: "CRISP-DM: sechs Phasen", b: [
        { schema: [
          ["Business Understanding", "Was soll entschieden werden, woran erkennt man den Erfolg?"],
          ["Data Understanding", "Welche Daten gibt es, wie gut sind sie?"],
          ["Data Preparation", "auswählen, bereinigen, zusammenführen"],
          ["Modeling", "Verfahren auswählen und anwenden"],
          ["Evaluation", "Beantwortet das Ergebnis die Frage vom Anfang?"],
          ["Deployment", "in den Alltag übernehmen und überwachen"],
        ] },
        { p: "Der Ablauf ist ein **Kreislauf**: Zeigt die Evaluation, dass die Frage falsch gestellt war, beginnt er von vorn." },
      ] },
      { h: "Vier Stufen der Analyse", b: [
        { tab: { kopf: ["Stufe", "Frage", "Beispiel Kündigungen"], zeilen: [
          ["deskriptiv", "Was ist passiert?", "4 % haben im letzten Jahr gekündigt"],
          ["diagnostisch", "Warum ist es passiert?", "meist nach einer Gebührenerhöhung"],
          ["prädiktiv", "Was wird passieren?", "diese 300 Kunden sind gefährdet"],
          ["präskriptiv", "Was sollen wir tun?", "ihnen ein günstigeres Kontomodell anbieten"],
        ] } },
        { p: "**Business Intelligence** blickt vor allem zurück und berichtet. **Business Analytics** schließt Vorhersage und Empfehlung ein." },
        { frage: "Ein Diagramm zeigt die Barabhebungen der letzten zwölf Monate. Welche Stufe ist das?", antwort: "**Deskriptiv**. Es beschreibt, was war, erklärt aber nichts und sagt nichts voraus." },
      ] },
      { h: "Datenqualität", b: [
        { tab: { kopf: ["Merkmal", "Fehlt es, passiert das"], zeilen: [
          ["Vollständigkeit", "Bei manchen Kunden fehlt das Geburtsdatum."],
          ["Korrektheit", "Ein Betrag steht in Cent statt in Euro."],
          ["Konsistenz", "Der Kunde heißt in zwei Systemen verschieden."],
          ["Aktualität", "Die Adresse ist drei Jahre alt."],
          ["Eindeutigkeit", "Derselbe Kunde ist doppelt erfasst."],
        ] } },
        { p: "Werden Daten aus mehreren Systemen zusammengeführt, heißt der Weg **ETL**: extrahieren, transformieren, laden. Das Ziel ist oft ein **Data Warehouse**, eine eigene Datenbank nur für Auswertungen." },
        { merke: "Korrelation ist keine Kausalität. Zwei Größen können zusammen steigen, weil eine dritte beide antreibt." },
      ] },
    ],
    fallen: ["Mit dem Modell begonnen, bevor die fachliche Frage geklärt war.", "Aus einem Zusammenhang auf eine Ursache geschlossen.", "Prädiktiv (Was wird?) und präskriptiv (Was tun?) vertauscht."],
    abfrage: [
      ["Nenne die sechs Phasen von CRISP-DM.", "Business Understanding, Data Understanding, Data Preparation, Modeling, Evaluation, Deployment."],
      ["Welche vier Stufen der Datenanalyse gibt es?", "Deskriptiv, diagnostisch, prädiktiv, präskriptiv."],
      ["Wofür steht ETL?", "Extrahieren, transformieren, laden: Daten aus Quellsystemen für Auswertungen zusammenführen."],
      ["Nenne drei Merkmale guter Datenqualität.", "Zum Beispiel Vollständigkeit, Korrektheit, Konsistenz, Aktualität, Eindeutigkeit."],
      ["Mehr Eisverkauf, mehr Badeunfälle: Was folgt daraus?", "Keine Ursache. Beide steigen mit einer dritten Größe, der Hitze."],
    ],
  },
  "db-modell": {
    leitfrage: "Warum speichert eine Bank ihre Kunden nicht einfach in einer großen Excel-Tabelle?",
    kern: "Eine relationale Datenbank speichert jede Information **genau einmal** in der passenden Tabelle und verbindet die Tabellen über **Schlüssel**. So entstehen keine Widersprüche, wenn sich etwas ändert.",
    quelle: "katalog",
    abschnitte: [
      { h: "Grundbegriffe", b: [
        { p: "Eine **Relation** ist eine Tabelle. Jede Zeile (ein **Tupel** oder Datensatz) beschreibt ein Objekt, jede Spalte (ein **Attribut**) eine Eigenschaft." },
        { begriffe: [
          ["Primärschlüssel", "primary key", "Attribut (oder Kombination), das jede Zeile eindeutig bestimmt, z. B. KundenNr. Darf nie leer sein."],
          ["Fremdschlüssel", "foreign key", "Attribut, das auf den Primärschlüssel einer anderen Tabelle zeigt, z. B. KundenNr in der Tabelle Konto."],
          ["Referenzielle Integrität", "referential integrity", "Zu jedem Wert eines Fremdschlüssels muss es den passenden Primärschlüssel geben. Kein Konto ohne Kunden."],
          ["Redundanz", "redundancy", "Dieselbe Information steht mehrfach da. Folge: Beim Ändern vergisst man eine Stelle."],
        ] },
      ] },
      { h: "Das ER-Modell", b: [
        { p: "Bevor man Tabellen anlegt, zeichnet man das **Entity-Relationship-Modell**: Rechtecke sind Entitätstypen (Dinge), Rauten sind Beziehungen, Ovale sind Attribute. Der Primärschlüssel wird unterstrichen." },
        { grafik: "er" },
        { p: "Die **Kardinalität** sagt, wie viele Objekte beteiligt sind. Lies sie immer in beide Richtungen: „Ein Kunde hat mehrere Konten; ein Konto gehört zu genau einem Kunden“ ergibt 1:n." },
        { frage: "Ein Kunde kann mehrere Bankprodukte nutzen, ein Produkt wird von vielen Kunden genutzt. Welche Kardinalität ist das, und wie viele Tabellen brauchst du dafür?", antwort: "n:m. Du brauchst **drei** Tabellen: Kunde, Produkt und eine **Zwischentabelle**, die beide Primärschlüssel als Fremdschlüssel enthält." },
      ] },
      { h: "Vom ER-Modell zur Tabelle", b: [
        { tab: { kopf: ["Beziehung", "Umsetzung", "Beispiel"], zeilen: [
          ["1:1", "Fremdschlüssel in einer der beiden Tabellen", "Mitarbeiter – Dienstausweis"],
          ["1:n", "Fremdschlüssel auf der **n-Seite**", "Kunde – Konto: KundenNr steht in Konto"],
          ["n:m", "eigene Zwischentabelle mit beiden Schlüsseln", "Kunde – Produkt: Tabelle Nutzung"],
        ] } },
        { merke: "Der Fremdschlüssel steht immer dort, wo „viele“ sind." },
      ] },
      { h: "Normalisierung in drei Schritten", b: [
        { p: "Normalisieren heißt: eine unsaubere Tabelle so lange aufteilen, bis jede Information nur noch einmal vorkommt." },
        { schema: [
          ["1. Normalform", "Jedes Feld enthält genau **einen** Wert (atomar). Nicht „Girokonto, Tagesgeld“ in einer Zelle, sondern zwei Zeilen."],
          ["2. Normalform", "1. NF, und jedes Nichtschlüsselattribut hängt vom **ganzen** Primärschlüssel ab, nicht nur von einem Teil. Betrifft nur zusammengesetzte Schlüssel."],
          ["3. Normalform", "2. NF, und kein Nichtschlüsselattribut hängt von einem **anderen Nichtschlüsselattribut** ab. PLZ → Ort gehört deshalb in eine eigene Tabelle."],
        ] },
        { beispiel: { titel: "Kontenliste normalisieren", sv: "Tabelle Umsatz(KontoNr, BuchungsNr, Betrag, KundenNr, Kundenname). Primärschlüssel ist (KontoNr, BuchungsNr).", schritte: [
          ["1. NF: Steht in jeder Zelle nur ein Wert? Ja, die 1. NF ist erfüllt."],
          ["2. NF: KundenNr hängt nur von KontoNr ab, also nur von einem **Teil** des Schlüssels. Auslagern: Konto(KontoNr, KundenNr, Kundenname) und Umsatz(KontoNr, BuchungsNr, Betrag)."],
          ["3. NF: In Konto hängt Kundenname von KundenNr ab, nicht direkt von KontoNr. Auslagern: Kunde(KundenNr, Kundenname) und Konto(KontoNr, KundenNr)."],
          ["Ergebnis: drei Tabellen Kunde, Konto, Umsatz. Der Name steht nur noch einmal in der Datenbank."],
        ] } },
      ] },
    ],
    fallen: ["Fremdschlüssel auf die 1-Seite gesetzt.", "n:m ohne Zwischentabelle umgesetzt.", "2. NF geprüft, obwohl der Primärschlüssel nur aus einem Attribut besteht (dann ist sie automatisch erfüllt)."],
    abfrage: [
      ["Was unterscheidet Primär- und Fremdschlüssel?", "Der Primärschlüssel bestimmt eine Zeile der eigenen Tabelle eindeutig. Der Fremdschlüssel verweist auf den Primärschlüssel einer anderen Tabelle."],
      ["Wohin kommt bei einer 1:n-Beziehung der Fremdschlüssel?", "In die Tabelle auf der n-Seite."],
      ["Wie wird eine n:m-Beziehung in Tabellen umgesetzt?", "Mit einer Zwischentabelle, die die Primärschlüssel beider Seiten als Fremdschlüssel enthält."],
      ["Was verlangt die 3. Normalform zusätzlich zur 2.?", "Kein Nichtschlüsselattribut darf von einem anderen Nichtschlüsselattribut abhängen (keine transitive Abhängigkeit)."],
      ["Was bedeutet referenzielle Integrität?", "Zu jedem Fremdschlüsselwert existiert der passende Primärschlüsselwert in der anderen Tabelle."],
    ],
  },

  sql: {
    leitfrage: "Wie fragst du eine Datenbank: „Welche Kunden haben zusammen mehr als 100.000 € bei uns?“",
    kern: "Eine SQL-Abfrage beschreibt, **was** du sehen willst, nicht wie der Rechner es sucht. Fast alles lässt sich mit sechs Bausteinen in fester Reihenfolge schreiben.",
    quelle: "katalog",
    abschnitte: [
      { h: "Der Bauplan einer Abfrage", b: [
        { schema: [
          ["SELECT", "Welche Spalten will ich sehen?"],
          ["FROM … JOIN", "Aus welchen Tabellen, und wie sind sie verbunden?"],
          ["WHERE", "Welche **Zeilen** kommen in Frage?"],
          ["GROUP BY", "Wonach fasse ich zusammen?"],
          ["HAVING", "Welche **Gruppen** bleiben übrig?"],
          ["ORDER BY", "Wie wird sortiert? (ASC aufsteigend, DESC absteigend)"],
        ] },
        { code: "SELECT name, ort\nFROM kunde\nWHERE ort = 'Hachenburg'\nORDER BY name ASC;" },
        { merke: "WHERE filtert **vor** dem Gruppieren, HAVING **danach**. Eine Bedingung mit SUM oder COUNT gehört deshalb in HAVING." },
      ] },
      { h: "Tabellen verbinden mit JOIN", b: [
        { p: "Der JOIN setzt Zeilen zusammen, bei denen Fremd- und Primärschlüssel übereinstimmen." },
        { code: "SELECT kunde.name, konto.saldo\nFROM kunde\nINNER JOIN konto ON konto.kundennr = kunde.kundennr;" },
        { tab: { kopf: ["Art", "Ergebnis"], zeilen: [
          ["INNER JOIN", "nur Zeilen mit Treffer in **beiden** Tabellen"],
          ["LEFT JOIN", "**alle** Zeilen der linken Tabelle; ohne Treffer steht rechts NULL"],
        ] } },
        { frage: "Du willst auch Kunden sehen, die noch kein Konto haben. Welcher JOIN?", antwort: "LEFT JOIN mit kunde als linker Tabelle. Mit INNER JOIN würden Kunden ohne Konto verschwinden." },
      ] },
      { h: "Zusammenfassen", b: [
        { p: "**Aggregatfunktionen** machen aus vielen Zeilen einen Wert: COUNT (Anzahl), SUM (Summe), AVG (Durchschnitt), MIN und MAX." },
        { beispiel: { titel: "Kunden mit mehr als 100.000 € Gesamtsaldo", sv: "Tabelle kunde(kundennr, name), Tabelle konto(kontonr, kundennr, saldo). Kunde Alt hat Konten mit 60.000 € und 55.000 €, Kundin Berg eines mit 90.000 €.", schritte: [
          ["Beide Tabellen über kundennr verbinden: FROM kunde JOIN konto ON …"],
          ["Je Kunde eine Gruppe bilden: GROUP BY kunde.kundennr, kunde.name"],
          ["Salden der Gruppe addieren: SUM(saldo). Alt hat 115.000, Berg 90.000."],
          ["Gruppen filtern: HAVING SUM(saldo) > 100000. Übrig bleibt nur Alt."],
        ] } },
        { code: "SELECT kunde.name, SUM(konto.saldo) AS gesamt\nFROM kunde\nJOIN konto ON konto.kundennr = kunde.kundennr\nGROUP BY kunde.kundennr, kunde.name\nHAVING SUM(konto.saldo) > 100000\nORDER BY gesamt DESC;" },
      ] },
      { h: "Daten verändern", b: [
        { code: "INSERT INTO kunde (kundennr, name) VALUES (17, 'Celik');\nUPDATE konto SET saldo = 0 WHERE kontonr = 4711;\nDELETE FROM konto WHERE kontonr = 4711;" },
        { merke: "UPDATE und DELETE ohne WHERE treffen **alle** Zeilen der Tabelle." },
      ] },
    ],
    fallen: ["Text ohne Hochkommas geschrieben: richtig ist ort = 'Mainz'.", "Auf leere Felder mit = NULL geprüft. Richtig ist IS NULL.", "Eine Spalte im SELECT, die weder gruppiert noch aggregiert ist."],
    abfrage: [
      ["In welcher Reihenfolge stehen die sechs Bausteine einer SQL-Abfrage?", "SELECT, FROM (mit JOIN), WHERE, GROUP BY, HAVING, ORDER BY."],
      ["Worin unterscheiden sich WHERE und HAVING?", "WHERE filtert einzelne Zeilen vor dem Gruppieren, HAVING filtert Gruppen danach."],
      ["Was liefert ein LEFT JOIN, was ein INNER JOIN nicht liefert?", "Auch die Zeilen der linken Tabelle ohne passenden Treffer. Die Spalten der rechten Tabelle sind dort NULL."],
      ["Wie zählst du alle Konten?", "SELECT COUNT(*) FROM konto;"],
      ["Wie prüfst du auf ein leeres Feld?", "Mit IS NULL, nicht mit = NULL."],
    ],
  },

  bpmn: {
    leitfrage: "Wie zeichnest du einen Kreditantrag so auf, dass Fachabteilung und IT dasselbe verstehen?",
    kern: "BPMN 2.0 ist eine genormte Zeichensprache für Geschäftsprozesse. **Kreis** heißt: etwas passiert. **Abgerundetes Rechteck** heißt: jemand tut etwas. **Raute** heißt: der Weg verzweigt sich.",
    quelle: "katalog",
    abschnitte: [
      { h: "Die Zeichen", b: [
        { grafik: "bpmn" },
        { tab: { kopf: ["Element", "Zeichen", "Bedeutung"], zeilen: [
          ["Startereignis", "Kreis, dünner Rand", "löst den Prozess aus"],
          ["Zwischenereignis", "Kreis, doppelter Rand", "etwas geschieht unterwegs, z. B. Unterlagen treffen ein"],
          ["Endereignis", "Kreis, dicker Rand", "beendet den Pfad"],
          ["Aufgabe", "Rechteck, runde Ecken", "Tätigkeit: „Bonität prüfen“ (Substantiv + Verb)"],
          ["Sequenzfluss", "durchgezogener Pfeil", "Reihenfolge **innerhalb** eines Pools"],
          ["Nachrichtenfluss", "gestrichelter Pfeil", "Kommunikation **zwischen** Pools"],
        ] } },
      ] },
      { h: "Gateways: drei Arten von Verzweigung", b: [
        { tab: { kopf: ["Gateway", "Symbol", "Wie viele Wege?"], zeilen: [
          ["exklusiv (XOR)", "leer oder ×", "genau **einer**"],
          ["parallel (AND)", "+", "**alle** gleichzeitig; beim Zusammenführen wird auf alle gewartet"],
          ["inklusiv (OR)", "○", "einer oder mehrere"],
        ] } },
        { frage: "Nach der Kreditzusage werden Vertrag und Kontoeröffnung zur selben Zeit vorbereitet. Welches Gateway?", antwort: "Paralleles Gateway (+). Beide Wege laufen immer, und ein zweites paralleles Gateway führt sie wieder zusammen." },
      ] },
      { h: "Wer macht was: Pool und Lane", b: [
        { p: "Ein **Pool** ist ein Beteiligter mit eigenem Prozess, etwa die Bank oder der Kunde. **Lanes** teilen einen Pool in Zuständigkeiten auf, etwa Beratung und Marktfolge." },
        { merke: "Durchgezogene Pfeile dürfen eine Poolgrenze nie überschreiten. Zwischen Pools gibt es nur gestrichelte Nachrichtenflüsse." },
      ] },
      { h: "Einen Text in BPMN übersetzen", b: [
        { schema: [
          ["Beteiligte markieren", "Daraus werden Pools und Lanes."],
          ["Verben markieren", "Daraus werden Aufgaben."],
          ["„Wenn“, „falls“, „gleichzeitig“ markieren", "Daraus werden Gateways."],
          ["Auslöser und Ergebnisse suchen", "Daraus werden Start- und Endereignisse. Jeder Pfad braucht ein Ende."],
        ] },
      ] },
    ],
    fallen: ["Verzweigung mit XOR geöffnet und mit AND geschlossen: Der Prozess wartet ewig.", "Bedingungen an den Pfeilen eines XOR-Gateways vergessen.", "Gateway als Tätigkeit beschriftet. Die Prüfung ist eine Aufgabe **vor** dem Gateway, das Gateway stellt nur die Frage."],
    abfrage: [
      ["Welche drei Kreis-Ereignisse gibt es, und wie erkennt man sie?", "Start (dünner Rand), Zwischenereignis (doppelter Rand), Ende (dicker Rand)."],
      ["Was ist der Unterschied zwischen XOR- und AND-Gateway?", "XOR: genau ein Weg wird gewählt. AND: alle Wege laufen parallel."],
      ["Wann nimmst du einen Nachrichtenfluss?", "Bei Kommunikation zwischen zwei Pools. Er ist gestrichelt."],
      ["Pool oder Lane: Was steht für eine Abteilung der Bank?", "Eine Lane. Der Pool ist die Bank."],
    ],
  },

  excel: {
    leitfrage: "Welche Excel-Funktionen brauchst du für Finanzmathematik und Datenanalyse wirklich?",
    kern: "Excel rechnet Barwerte, Raten und interne Zinsfüße mit fertigen Funktionen. Fehler entstehen fast immer an drei Stellen: **Vorzeichen**, **Zeitpunkt der ersten Zahlung** und **Zellbezüge**.",
    quelle: "katalog",
    abschnitte: [
      { h: "Zellbezüge", b: [
        { tab: { kopf: ["Schreibweise", "Beim Kopieren", "Typische Verwendung"], zeilen: [
          ["`B2`", "Zeile und Spalte wandern mit", "Wert in jeder Zeile neu"],
          ["`$B$2`", "bleibt fest", "Zinssatz, der für alle gilt"],
          ["`$B2` / `B$2`", "nur Spalte bzw. nur Zeile fest", "Tabellen in zwei Richtungen"],
        ] } },
        { p: "Die Taste F4 schaltet durch die vier Varianten." },
      ] },
      { h: "Finanzfunktionen", b: [
        { tab: { kopf: ["Funktion", "Berechnet", "Achtung"], zeilen: [
          ["=BW(i;n;R)", "Barwert gleich hoher Zahlungen", "Ergebnis hat das umgekehrte Vorzeichen der Zahlung"],
          ["=ZW(i;n;R;BW)", "Endwert", "Einzahlungen negativ eingeben"],
          ["=RMZ(i;n;BW)", "Annuität (Rate)", "Kredit positiv → Rate negativ"],
          ["=ZINSZ / =KAPZ", "Zins- bzw. Tilgungsanteil einer Rate", "zusammen ergeben sie RMZ"],
          ["=NBW(i;Z1;Z2;…)", "Barwert einer Zahlungsreihe", "zinst schon die **erste** Zahlung ab"],
          ["=IKV(Bereich)", "interner Zinsfuß", "Bereich beginnt mit der Auszahlung in t₀"],
        ] } },
        { beispiel: { titel: "Kapitalwert mit NBW", sv: "Auszahlung heute 10.000 €, Rückflüsse 6.000 € und 6.050 €, Zinssatz 10 %.", schritte: [
          ["NBW darf nur die Zahlungen **ab Jahr 1** bekommen. Die Auszahlung kommt separat dazu.", R`-10\,000 + \mathrm{NBW}(10\,\%;\,6\,000;\,6\,050)`],
          ["Ausgerechnet:", R`-10\,000 + \frac{6\,000}{1{,}1} + \frac{6\,050}{1{,}1^2} = -10\,000 + 5\,454{,}55 + 5\,000 = 454{,}55\ €`],
        ] } },
        { merke: "Steht die Anschaffungsauszahlung mit in NBW, wird sie fälschlich ein Jahr abgezinst." },
      ] },
      { h: "Auswerten", b: [
        { tab: { kopf: ["Funktion", "Wofür"], zeilen: [
          ["`=XVERWEIS(Suche;Spalte;Ergebnisspalte)`", "Wert nachschlagen, in beide Richtungen"],
          ["`=SVERWEIS(Suche;Bereich;Nr;FALSCH)`", "älterer Verweis; Suchspalte muss links stehen, FALSCH = exakte Suche"],
          ["`=SUMMEWENNS(Summe;Bereich;Kriterium)`", "bedingte Summe"],
          ["`=WENN(Bedingung;dann;sonst)`", "Fallunterscheidung"],
          ["PivotTable", "große Listen ohne Formeln nach Merkmalen zusammenfassen"],
        ] } },
      ] },
      { h: "Welches Diagramm?", b: [
        { liste: ["**Säulen oder Balken:** Größen vergleichen.", "**Linie:** Entwicklung über die Zeit.", "**Streudiagramm:** Zusammenhang zweier Merkmale.", "**Histogramm:** Verteilung eines Merkmals in Klassen.", "**Kreis:** höchstens wenige Anteile, die zusammen 100 % ergeben."] },
        { frage: "Du willst zeigen, wie sich der Leitzins seit 2022 entwickelt hat. Welches Diagramm?", antwort: "Linien- oder besser Treppendiagramm, weil der Satz zwischen zwei Beschlüssen konstant bleibt." },
      ] },
    ],
    fallen: ["Zinssatz pro Jahr, aber Laufzeit in Monaten: Beides muss zur selben Periode gehören.", "SVERWEIS ohne FALSCH liefert bei unsortierten Daten falsche Treffer.", "Säulendiagramm mit abgeschnittener Achse übertreibt Unterschiede."],
    abfrage: [
      ["Warum darf die Anschaffungsauszahlung nicht in NBW stehen?", "NBW zinst schon den ersten Wert um eine Periode ab. Die Zahlung in t₀ muss außerhalb addiert werden."],
      ["Was bewirkt `$B$2`?", "Ein absoluter Bezug: Beim Kopieren bleibt er auf Zelle B2 fest."],
      ["Welche Funktion liefert die Annuität eines Darlehens?", "RMZ(Zinssatz; Anzahl Perioden; Darlehensbetrag)."],
      ["Welche Funktion liefert den internen Zinsfuß?", "IKV mit der gesamten Zahlungsreihe einschließlich der Auszahlung in t₀."],
    ],
  },

  innovation: {
    leitfrage: "Warum setzt sich eine gute Idee in einer Behörde oft nicht durch?",
    kern: "Weil eine Idee erst dann eine **Innovation** ist, wenn sie **umgesetzt und genutzt** wird. Dazwischen stehen Menschen, die nicht können oder nicht wollen, und **Promotoren**, die beides überwinden.",
    quelle: "katalog",
    abschnitte: [
      { h: "Drei Begriffe, die oft verwechselt werden", b: [
        { begriffe: [
          ["Invention", "invention", "die Erfindung, also die neue Idee oder Technik."],
          ["Innovation", "innovation", "die Idee ist umgesetzt und wird genutzt oder verkauft."],
          ["Diffusion", "diffusion", "die Neuerung verbreitet sich im Markt oder in der Organisation."],
        ] },
        { p: "Neu sein kann ein **Produkt**, ein **Prozess** oder das ganze **Geschäftsmodell**. **Inkrementelle** Innovationen verbessern Bestehendes in kleinen Schritten. **Radikale** brechen mit dem Bisherigen. **Disruptiv** heißt eine Neuerung, die etablierte Anbieter verdrängt." },
      ] },
      { h: "Digitalisierung und digitale Transformation", b: [
        { tab: { paar: 1, kopf: ["Digitalisierung", "Digitale Transformation"], zeilen: [
          ["Vorhandenes wird digital abgebildet", "Prozesse, Organisation und Geschäftsmodell ändern sich"],
          ["Papierantrag wird zum PDF", "Der Antrag entfällt, weil die Daten schon vorliegen"],
          ["Aufgabe der IT", "Aufgabe der Führung"],
        ] } },
      ] },
      { h: "Der Innovationsprozess", b: [
        { schema: [
          ["Ideen sammeln", "aus dem Team, von Kunden, aus der Forschung"],
          ["Bewerten und auswählen", "nach Nutzen, Aufwand und Risiko"],
          ["Entwickeln und testen", "Prototyp, Pilotbetrieb"],
          ["Einführen", "schulen, ausrollen, Wirkung messen"],
        ] },
        { p: "Zwischen den Phasen liegt jeweils eine Entscheidung: weitermachen, ändern oder abbrechen. So wird Geld nur schrittweise freigegeben (**Stage-Gate-Modell**)." },
        { p: "**Open Innovation** öffnet diesen Prozess nach außen. **Outside-in** holt Ideen herein, etwa von Hochschulen oder Start-ups. **Inside-out** gibt eigenes Wissen nach außen, etwa über Lizenzen." },
      ] },
      { h: "Widerstände und Promotoren", b: [
        { p: "Widerstand hat zwei Grundformen: Menschen **können nicht** (es fehlt Wissen) oder **wollen nicht** (sie fürchten Nachteile). Beides braucht eine andere Antwort." },
        { tab: { kopf: ["Promotor", "Überwindet", "Womit"], zeilen: [
          ["Fachpromotor", "Barrieren des Nichtwissens", "Fachwissen"],
          ["Machtpromotor", "Barrieren des Nichtwollens", "Position und Entscheidungsmacht"],
          ["Prozesspromotor", "Barrieren zwischen Abteilungen", "Kenntnis der Organisation, Vermittlung"],
        ] } },
        { p: "Eine gute **Innovationskultur** erlaubt Fehler im Kleinen, gibt Zeit zum Ausprobieren und lässt Ideen von unten zu." },
        { frage: "Ein Abteilungsleiter blockiert ein neues Verfahren, obwohl er es versteht. Welcher Promotor hilft?", antwort: "Der **Machtpromotor**. Es fehlt nicht am Wissen, sondern am Wollen." },
      ] },
      { h: "Ideen finden und bewerten", b: [
        { p: "**Brainstorming** sammelt Ideen laut in der Gruppe, ohne Kritik. Beim **Brainwriting 6-3-5** schreiben sechs Personen je drei Ideen auf und reichen ihr Blatt fünfmal weiter. So entstehen bis zu 6 · 3 · 6 = 108 Ideen." },
        { beispiel: { titel: "Nutzwertanalyse", sv: "Zwei Ideen, Punkte von 1 bis 10. Gewichte: Nutzen 50 %, Aufwand 30 %, Risiko 20 %. Idee A: 8, 4, 6. Idee B: 6, 9, 7. Viele Punkte bedeuten gut.", schritte: [
          ["Idee A:", R`0{,}5 \cdot 8 + 0{,}3 \cdot 4 + 0{,}2 \cdot 6 = 4 + 1{,}2 + 1{,}2 = 6{,}4`],
          ["Idee B:", R`0{,}5 \cdot 6 + 0{,}3 \cdot 9 + 0{,}2 \cdot 7 = 3 + 2{,}7 + 1{,}4 = 7{,}1`],
          ["B hat den höheren Nutzwert. Das Ergebnis hängt von den Gewichten ab, deshalb legst du sie **vor** der Bewertung fest."],
        ] } },
      ] },
    ],
    fallen: ["Erfindung und Innovation gleichgesetzt.", "Digitale Transformation auf neue Software verkürzt.", "Fach- und Machtpromotor vertauscht."],
    abfrage: [
      ["Was unterscheidet Invention und Innovation?", "Die Invention ist die Idee oder Erfindung. Zur Innovation wird sie erst durch Umsetzung und Nutzung."],
      ["Was unterscheidet Digitalisierung und digitale Transformation?", "Digitalisierung bildet Vorhandenes digital ab. Die Transformation verändert Prozesse, Organisation und Geschäftsmodell."],
      ["Welche Barriere überwindet der Machtpromotor?", "Das Nichtwollen, mit Position und Entscheidungsmacht."],
      ["Welche Barriere überwindet der Fachpromotor?", "Das Nichtwissen, mit Fachwissen."],
      ["Outside-in oder inside-out: Eine Bank arbeitet mit einem Start-up an einer Idee des Start-ups.", "Outside-in: Wissen kommt von außen herein."],
      ["Wie viele Ideen liefert die Methode 6-3-5 höchstens?", "108: sechs Blätter mit je sechs Zeilen zu drei Ideen."],
    ],
  },
  agil: {
    leitfrage: "Warum plant man ein Softwareprojekt nicht einfach von Anfang bis Ende durch?",
    kern: "Agile Methoden liefern **früh kleine nutzbare Ergebnisse** und passen den Plan nach jeder Rückmeldung an. Design Thinking setzt davor an und klärt, **welches Problem** überhaupt gelöst werden soll.",
    quelle: "katalog",
    abschnitte: [
      { h: "Klassisch oder agil", b: [
        { tab: { kopf: ["", "Klassisch (Wasserfall)", "Agil"], zeilen: [
          ["Umfang", "am Anfang fest", "wächst mit der Erkenntnis"],
          ["Ablauf", "Phasen nacheinander", "kurze Iterationen"],
          ["Ergebnis", "am Ende", "nach jeder Iteration"],
          ["passt bei", "klaren, stabilen Anforderungen", "Unsicherheit und schnellem Wandel"],
        ] } },
        { p: "Das **Agile Manifest** (2001) stellt Individuen und Interaktionen, funktionierende Software, Zusammenarbeit mit dem Kunden und das Reagieren auf Veränderung in den Vordergrund." },
      ] },
      { h: "Scrum: 3 – 5 – 3", b: [
        { p: "Scrum besteht aus drei Verantwortlichkeiten, fünf Ereignissen und drei Artefakten." },
        { tab: { kopf: ["Verantwortlichkeiten", "Ereignisse", "Artefakte"], zeilen: [
          ["Product Owner: entscheidet, **was** wichtig ist", "Sprint (höchstens ein Monat)", "Product Backlog"],
          ["Scrum Master: sorgt dafür, dass Scrum funktioniert", "Sprint Planning, Daily Scrum (15 Minuten)", "Sprint Backlog"],
          ["Developers: entscheiden, **wie** es umgesetzt wird", "Sprint Review, Sprint Retrospective", "Increment"],
        ] } },
        { frage: "Review oder Retrospektive: In welchem Termin zeigt das Team das Ergebnis den Stakeholdern?", antwort: "Im Sprint **Review** geht es um das Produkt. In der **Retrospektive** geht es um die Zusammenarbeit im Team." },
      ] },
      { h: "Kanban", b: [
        { p: "Kanban macht Arbeit auf einem Board sichtbar (offen, in Arbeit, erledigt) und begrenzt, wie viel gleichzeitig läuft (**WIP-Limit**, work in progress). Es gibt keine Sprints: Neue Arbeit wird gezogen, sobald Platz ist." },
      ] },
      { h: "Design Thinking", b: [
        { schema: [
          ["Verstehen", "Aufgabe und Umfeld klären"],
          ["Beobachten", "mit Nutzerinnen und Nutzern sprechen"],
          ["Sichtweise definieren", "das eigentliche Problem in einem Satz"],
          ["Ideen finden", "viele Ideen, noch keine Bewertung"],
          ["Prototyp bauen", "schnell und einfach"],
          ["Testen", "Rückmeldung holen, notfalls zurückspringen"],
        ] },
        { merke: "Die ersten drei Schritte gehören zum Problem, die letzten drei zur Lösung. Zurückspringen ist ausdrücklich erlaubt." },
      ] },
    ],
    fallen: ["Scrum Master als Projektleiter beschrieben. Er weist keine Aufgaben zu.", "Agil mit planlos verwechselt.", "Design-Thinking-Phasen als strenge Einbahnstraße dargestellt."],
    abfrage: [
      ["Welche drei Verantwortlichkeiten gibt es in Scrum?", "Product Owner, Scrum Master, Developers."],
      ["Welche drei Artefakte kennt Scrum?", "Product Backlog, Sprint Backlog, Increment."],
      ["Was ist ein WIP-Limit?", "Eine Obergrenze dafür, wie viele Aufgaben gleichzeitig in Arbeit sein dürfen (Kanban)."],
      ["Nenne die sechs Phasen des Design Thinking.", "Verstehen, Beobachten, Sichtweise definieren, Ideen finden, Prototyp bauen, Testen."],
      ["Wann ist klassisches Vorgehen sinnvoller als agiles?", "Wenn die Anforderungen von Anfang an klar und stabil sind."],
    ],
  },

  "st-begriffe": {
    leitfrage: "Warum darfst du aus Schulnoten streng genommen keinen Durchschnitt bilden?",
    kern: "Weil der Abstand zwischen 1 und 2 nicht nachweislich so groß ist wie der zwischen 4 und 5. Die **Skala** eines Merkmals entscheidet, was du damit rechnen darfst.",
    quelle: "katalog",
    abschnitte: [
      { h: "Wer wird untersucht, was wird gemessen?", b: [
        { begriffe: [
          ["Grundgesamtheit", "population", "alle, über die du etwas wissen willst, z. B. alle Kunden einer Bank."],
          ["Stichprobe", "sample", "der Teil davon, den du wirklich untersuchst."],
          ["Merkmalsträger", "statistical unit", "eine einzelne untersuchte Einheit, z. B. eine Kundin."],
          ["Merkmal", "variable", "die Eigenschaft, die dich interessiert, z. B. das Alter."],
          ["Ausprägung", "value", "der konkrete Wert, z. B. 34 Jahre."],
        ] },
        { p: "Die **deskriptive** Statistik beschreibt die vorliegenden Daten. Die **induktive** Statistik schließt von der Stichprobe auf die Grundgesamtheit." },
      ] },
      { h: "Drei Skalen", b: [
        { tab: { kopf: ["Skala", "Was gilt", "Beispiel", "Erlaubtes Lagemaß"], zeilen: [
          ["nominal", "nur gleich oder verschieden", "Branche, Kontonummer", "Modus"],
          ["ordinal", "zusätzlich eine Rangfolge", "Rating, Schulnote", "Modus, Median"],
          ["kardinal (metrisch)", "zusätzlich messbare Abstände", "Alter, Umsatz", "Modus, Median, Mittelwert"],
        ] } },
        { p: "Kardinale Merkmale teilen sich weiter auf. Bei der **Verhältnisskala** gibt es einen natürlichen Nullpunkt: 20 € sind doppelt so viel wie 10 €. Bei der **Intervallskala** fehlt er: 20 °C sind nicht doppelt so warm wie 10 °C." },
        { p: "**Diskret** ist ein Merkmal, dessen Werte du abzählen kannst (Anzahl Konten). **Stetig** ist es, wenn jeder Zwischenwert möglich ist (Dauer eines Gesprächs)." },
        { frage: "Eine Postleitzahl besteht aus Ziffern. Welche Skala hat sie?", antwort: "**Nominal**. Die Ziffern sind nur Namen, ein Durchschnitt wäre sinnlos." },
      ] },
      { h: "Häufigkeiten", b: [
        { p: "20 Filialen melden, wie viele Automaten sie haben:" },
        { tab: { kopf: ["Automaten", "absolut", "relativ", "kumuliert"], zeilen: [
          ["1", "4", "20 %", "20 %"],
          ["2", "10", "50 %", "70 %"],
          ["3", "5", "25 %", "95 %"],
          ["4", "1", "5 %", "100 %"],
        ] } },
        { p: "Die kumulierte Häufigkeit liest du so: 70 % der Filialen haben **höchstens** zwei Automaten. Diese Zahlen bilden die **empirische Verteilungsfunktion**." },
      ] },
      { h: "Das Histogramm", b: [
        { p: "Stetige Merkmale fasst du in **Klassen** zusammen. Im Histogramm steht die **Fläche** eines Balkens für die Häufigkeit, nicht die Höhe. Bei ungleich breiten Klassen musst du deshalb umrechnen:" },
        { formel: R`\text{Höhe} = \frac{\text{relative Häufigkeit}}{\text{Klassenbreite}}`, text: "Diese Höhe heißt Häufigkeitsdichte." },
        { beispiel: { titel: "Zwei verschieden breite Klassen", sv: "30 % der Kredite liegen zwischen 0 und 10 T€, 40 % zwischen 10 und 50 T€.", schritte: [
          ["Erste Klasse, Breite 10:", R`\frac{0{,}30}{10} = 0{,}03`],
          ["Zweite Klasse, Breite 40:", R`\frac{0{,}40}{40} = 0{,}01`],
          ["Die zweite Klasse enthält mehr Kredite, ihr Balken ist aber nur ein Drittel so hoch."],
        ] } },
      ] },
    ],
    fallen: ["Aus nominalen Merkmalen einen Mittelwert gebildet.", "Ziffern automatisch für kardinal gehalten.", "Im Histogramm bei ungleichen Klassen die Häufigkeit als Höhe gezeichnet."],
    abfrage: [
      ["Welche Lagemaße sind bei ordinalen Merkmalen erlaubt?", "Modus und Median, streng genommen kein arithmetisches Mittel."],
      ["Rating AAA, AA, A: Welche Skala?", "Ordinal. Es gibt eine Rangfolge, aber keine messbaren Abstände."],
      ["Was unterscheidet deskriptive und induktive Statistik?", "Deskriptiv beschreibt die vorliegenden Daten, induktiv schließt von der Stichprobe auf die Grundgesamtheit."],
      ["Diskret oder stetig: die Wartezeit am Schalter?", "Stetig, denn jeder Zwischenwert ist möglich."],
      ["Wofür steht im Histogramm die Fläche eines Balkens?", "Für die Häufigkeit. Die Höhe ist Häufigkeit geteilt durch Klassenbreite."],
    ],
  },
  wa: {
    leitfrage: "Woran erkennt man eine wissenschaftliche Arbeit?",
    kern: "Jede Aussage ist **nachprüfbar**: Entweder ist sie selbst hergeleitet oder sie trägt eine **Quelle**. Alles andere (Gliederung, Zitierstil, Verzeichnisse) dient diesem Zweck.",
    quelle: "katalog",
    abschnitte: [
      { h: "Gütekriterien", b: [
        { tab: { kopf: ["Kriterium", "Frage dahinter"], zeilen: [
          ["Objektivität", "Käme eine andere Person zum selben Ergebnis?"],
          ["Reliabilität", "Käme bei einer Wiederholung dasselbe heraus?"],
          ["Validität", "Wird wirklich gemessen, was gemessen werden soll?"],
        ] } },
        { p: "Eselsbrücke: Eine Waage, die immer genau 2 kg zu viel anzeigt, ist **reliabel, aber nicht valide**." },
      ] },
      { h: "Der Weg zur Arbeit", b: [
        { schema: [
          ["Thema eingrenzen", "lieber eng und tief als breit und flach"],
          ["Forschungsfrage formulieren", "eine Frage, die sich beantworten lässt"],
          ["Literatur suchen und bewerten", "wissenschaftlich, aktuell, zitierfähig"],
          ["Gliedern", "Einleitung, Hauptteil, Schluss; der Schluss beantwortet die Frage"],
          ["Schreiben und belegen", "Quelle sofort notieren, nicht hinterher suchen"],
          ["Überarbeiten", "Inhalt, dann Sprache, dann Form"],
        ] },
      ] },
      { h: "Zitieren", b: [
        { tab: { kopf: ["", "Direktes Zitat", "Indirektes Zitat"], zeilen: [
          ["Inhalt", "Wortlaut übernommen", "Gedanke in eigenen Worten"],
          ["Kennzeichen", "Anführungszeichen", "keine; Beleg oft mit „Vgl.“"],
          ["Beleg nötig?", "ja, mit Seite", "ja, mit Seite"],
        ] } },
        { p: "Auslassungen stehen als [...] im Zitat, eigene Ergänzungen in eckigen Klammern. **Ein Plagiat liegt auch vor, wenn ein fremder Gedanke umformuliert und nicht belegt wird.**" },
        { frage: "Muss allgemein bekanntes Wissen belegt werden, etwa dass Frankfurt am Main liegt?", antwort: "Nein. Belegt wird, was nicht allgemein bekannt oder nicht selbst hergeleitet ist." },
      ] },
      { h: "Word: ein Dokument, das sich selbst nummeriert", b: [
        { tab: { kopf: ["Funktion", "Wofür"], zeilen: [
          ["Formatvorlagen", "Überschriften und Text einheitlich gestalten; Grundlage für das Inhaltsverzeichnis"],
          ["Dokumentvorlage (.dotx)", "Ränder, Schriften und Formatvorlagen für neue Dokumente mitgeben"],
          ["Feldfunktionen", "Inhalte, die Word selbst einsetzt: Seitenzahl, Inhaltsverzeichnis, Querverweis, Datum"],
          ["Fußnoten", "Belege und Anmerkungen am Seitenende, automatisch nummeriert"],
          ["Abschnittswechsel", "römische Seitenzahlen im Verzeichnis, arabische im Text"],
        ] } },
        { p: "Felder aktualisieren sich nicht immer von allein. Alles markieren mit **Strg + A**, dann **F9** drücken." },
        { frage: "Das Inhaltsverzeichnis bleibt leer, obwohl die Überschriften groß und fett sind. Woran liegt es?", antwort: "Sie sind nur von Hand formatiert. Word erkennt Überschriften an der **Formatvorlage** (Überschrift 1, 2, 3)." },
      ] },
      { h: "Lernen, das wirkt", b: [
        { tab: { kopf: ["Strategie", "Was sie steuert", "Beispiel"], zeilen: [
          ["kognitiv", "die Verarbeitung des Stoffs", "zusammenfassen, verknüpfen, üben"],
          ["metakognitiv", "das eigene Lernen", "planen, sich prüfen, Vorgehen anpassen"],
          ["Ressourcenstrategien", "die Bedingungen", "Zeit, Arbeitsplatz, Lerngruppe"],
        ] } },
        { p: "Die Lernforschung findet zwei Techniken besonders wirksam: **aktives Abrufen** (sich abfragen statt noch einmal lesen) und **verteiltes Lernen** (mehrere kurze Einheiten über Tage). Markieren und Wiederlesen fühlen sich gut an, bringen aber wenig." },
      ] },
    ],
    fallen: ["Zitat aus zweiter Hand als Original ausgegeben. Richtig: „zitiert nach …“.", "Nicht zitierfähige Quellen genutzt, etwa anonyme Webseiten.", "Literaturverzeichnis mit Titeln, die im Text nie vorkommen."],
    abfrage: [
      ["Nenne die drei Gütekriterien.", "Objektivität, Reliabilität, Validität."],
      ["Reliabel, aber nicht valide: ein Beispiel?", "Eine Waage, die immer gleich viel zu viel anzeigt: wiederholbar, aber falsch."],
      ["Muss ein indirektes Zitat belegt werden?", "Ja. Ohne Beleg ist auch ein umformulierter fremder Gedanke ein Plagiat."],
      ["Welche drei Arten von Lernstrategien gibt es?", "Kognitive (Stoff verarbeiten), metakognitive (eigenes Lernen steuern) und Ressourcenstrategien (Zeit, Ort, Hilfe)."],
      ["Wozu dienen Formatvorlagen in Word?", "Sie gestalten Text einheitlich und sagen Word, was eine Überschrift ist. Daraus entsteht das Inhaltsverzeichnis."],
      ["Welche zwei Lerntechniken sind besonders wirksam?", "Aktives Abrufen und verteiltes Lernen."],
    ],
  },
};
