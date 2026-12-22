// G1 – Methodische Grundlagen & digitale Kompetenzen (ohne Finanzmathematik/Statistik, die stehen in inhalte/lesen.js).
// Blockarten: siehe CLAUDE.md, Abschnitt „Theorie“.
const R = String.raw;

export default {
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
          ["B2", "Zeile und Spalte wandern mit", "Wert in jeder Zeile neu"],
          ["$B$2", "bleibt fest", "Zinssatz, der für alle gilt"],
          ["$B2 / B$2", "nur Spalte bzw. nur Zeile fest", "Tabellen in zwei Richtungen"],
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
          ["=XVERWEIS(Suche;Spalte;Ergebnisspalte)", "Wert nachschlagen, in beide Richtungen"],
          ["=SVERWEIS(Suche;Bereich;Nr;FALSCH)", "älterer Verweis; Suchspalte muss links stehen, FALSCH = exakte Suche"],
          ["=SUMMEWENNS(Summe;Bereich;Kriterium)", "bedingte Summe"],
          ["=WENN(Bedingung;dann;sonst)", "Fallunterscheidung"],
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
      ["Was bewirkt $B$2?", "Ein absoluter Bezug: Beim Kopieren bleibt er auf Zelle B2 fest."],
      ["Welche Funktion liefert die Annuität eines Darlehens?", "RMZ(Zinssatz; Anzahl Perioden; Darlehensbetrag)."],
      ["Welche Funktion liefert den internen Zinsfuß?", "IKV mit der gesamten Zahlungsreihe einschließlich der Auszahlung in t₀."],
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
      { h: "Lernen, das wirkt", b: [
        { p: "Die Lernforschung findet zwei Techniken besonders wirksam: **aktives Abrufen** (sich abfragen statt noch einmal lesen) und **verteiltes Lernen** (mehrere kurze Einheiten über Tage). Markieren und Wiederlesen fühlen sich gut an, bringen aber wenig." },
      ] },
    ],
    fallen: ["Zitat aus zweiter Hand als Original ausgegeben. Richtig: „zitiert nach …“.", "Nicht zitierfähige Quellen genutzt, etwa anonyme Webseiten.", "Literaturverzeichnis mit Titeln, die im Text nie vorkommen."],
    abfrage: [
      ["Nenne die drei Gütekriterien.", "Objektivität, Reliabilität, Validität."],
      ["Reliabel, aber nicht valide: ein Beispiel?", "Eine Waage, die immer gleich viel zu viel anzeigt: wiederholbar, aber falsch."],
      ["Muss ein indirektes Zitat belegt werden?", "Ja. Ohne Beleg ist auch ein umformulierter fremder Gedanke ein Plagiat."],
      ["Welche zwei Lerntechniken sind besonders wirksam?", "Aktives Abrufen und verteiltes Lernen."],
    ],
  },
};
