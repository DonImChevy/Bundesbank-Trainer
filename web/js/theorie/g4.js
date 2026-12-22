// G4 – Grundlagen der Rechtsordnung (GG, Verwaltung, BGB, HGB). Rechtsstand Dezember 2026.

export default {
  rechtsordnung: {
    leitfrage: "Was gilt, wenn ein Landesgesetz etwas erlaubt und ein Bundesgesetz es verbietet?",
    kern: "Rechtsnormen stehen in einer **Rangordnung**. Die höhere Norm geht vor: EU-Recht, Grundgesetz, Bundesgesetz, Rechtsverordnung, Satzung, und Bundesrecht bricht Landesrecht (Art. 31 GG).",
    quelle: "katalog",
    abschnitte: [
      { h: "Rechtsquellen und ihr Rang", b: [
        { tab: { kopf: ["Rang", "Quelle", "Wer erlässt sie?", "Beispiel"], zeilen: [
          ["1", "EU-Recht (Anwendungsvorrang)", "EU-Mitgliedstaaten, EU-Organe", "AEUV, CRR"],
          ["2", "Grundgesetz", "verfassungsgebende Gewalt", "Art. 14 GG"],
          ["3", "formelles Bundesgesetz", "Bundestag mit Bundesrat", "BGB, KWG"],
          ["4", "Rechtsverordnung", "Regierung, Ministerium (Art. 80 GG)", "RechKredV"],
          ["5", "Satzung", "Selbstverwaltungskörperschaft", "Gebührensatzung einer Stadt"],
        ] } },
        { p: "Verwaltungsvorschriften binden nur **innerhalb der Verwaltung**. Sie sind keine Gesetze im materiellen Sinn." },
        { p: "Bei Normen gleichen Rangs gilt: Das **speziellere** Gesetz verdrängt das allgemeinere, das **jüngere** das ältere." },
        { frage: "EU-Verordnung oder EU-Richtlinie: Welche gilt für Banken unmittelbar?", antwort: "Die **Verordnung** (z. B. CRR) gilt unmittelbar in allen Mitgliedstaaten. Die **Richtlinie** (z. B. CRD) muss erst in nationales Recht umgesetzt werden (Art. 288 AEUV)." },
      ] },
      { h: "Öffentliches Recht und Privatrecht", b: [
        { tab: { kopf: ["", "Öffentliches Recht", "Privatrecht"], zeilen: [
          ["Verhältnis", "Staat – Bürger: Über- und Unterordnung", "Bürger – Bürger: Gleichordnung"],
          ["Mittel", "einseitig, z. B. Verwaltungsakt", "Vertrag"],
          ["Beispiele", "Staats-, Verwaltungs-, Steuer-, Strafrecht", "BGB, HGB, Arbeitsvertragsrecht"],
        ] } },
        { p: "Handelt der Staat wie ein Privater, etwa beim Kauf von Büromaterial, gilt grundsätzlich Privatrecht." },
      ] },
      { h: "Was ist ein Staat?", b: [
        { p: "Nach der **Drei-Elemente-Lehre** (Georg Jellinek) braucht ein Staat **Staatsgebiet, Staatsvolk und Staatsgewalt**." },
      ] },
      { h: "Fünf Strukturprinzipien (Art. 20 GG)", b: [
        { tab: { kopf: ["Prinzip", "Kerninhalt"], zeilen: [
          ["Demokratie", "Alle Staatsgewalt geht vom Volk aus; Wahlen, Mehrheit, Minderheitenschutz"],
          ["Republik", "gewähltes Staatsoberhaupt auf Zeit"],
          ["Bundesstaat", "Bund und Länder haben eigene Staatsgewalt"],
          ["Rechtsstaat", "Gewaltenteilung, Bindung an Gesetz und Recht, Rechtsschutz, Verhältnismäßigkeit"],
          ["Sozialstaat", "sozialer Ausgleich, Existenzminimum"],
        ] } },
        { p: "Der **Vorrang des Gesetzes** heißt: kein Handeln gegen das Gesetz. Der **Vorbehalt des Gesetzes** heißt: kein Eingriff ohne Gesetz." },
        { merke: "**Ewigkeitsgarantie** (Art. 79 Abs. 3 GG): Die Grundsätze der Art. 1 und 20 GG, die Gliederung in Länder und ihre grundsätzliche Mitwirkung bei der Gesetzgebung sind unabänderlich." },
      ] },
    ],
    fallen: ["Grundrechte insgesamt zur Ewigkeitsgarantie gezählt. Geschützt sind die in Art. 1 und 20 niedergelegten **Grundsätze**.", "Vorrang und Vorbehalt des Gesetzes vertauscht.", "Verwaltungsvorschrift mit Rechtsverordnung verwechselt."],
    abfrage: [
      ["Ordne nach Rang: Satzung, Grundgesetz, Rechtsverordnung, Bundesgesetz.", "Grundgesetz, Bundesgesetz, Rechtsverordnung, Satzung."],
      ["Nenne die fünf Strukturprinzipien.", "Demokratie, Republik, Bundesstaat, Rechtsstaat, Sozialstaat."],
      ["Was bedeutet Vorbehalt des Gesetzes?", "Eingriffe in Rechte der Bürger brauchen eine gesetzliche Grundlage."],
      ["Was schützt Art. 79 Abs. 3 GG?", "Gliederung in Länder, grundsätzliche Mitwirkung der Länder an der Gesetzgebung und die Grundsätze der Art. 1 und 20 GG."],
      ["Welche drei Elemente machen einen Staat aus?", "Staatsgebiet, Staatsvolk, Staatsgewalt."],
    ],
  },

  grundrechte: {
    leitfrage: "Darf der Staat deinen Laden schließen, wenn dir das Grundgesetz Berufsfreiheit garantiert?",
    kern: "Ein Eingriff in ein Grundrecht ist nicht automatisch verboten. Er muss **gerechtfertigt** sein. Geprüft wird immer in drei Schritten: **Schutzbereich, Eingriff, Rechtfertigung**.",
    quelle: "katalog",
    abschnitte: [
      { h: "Wofür Grundrechte da sind", b: [
        { p: "Grundrechte sind zuerst **Abwehrrechte** gegen den Staat. Sie binden Gesetzgebung, vollziehende Gewalt und Rechtsprechung als unmittelbar geltendes Recht (Art. 1 Abs. 3 GG). Zwischen Privaten wirken sie nur mittelbar, zum Beispiel über Generalklauseln wie § 242 BGB." },
        { tab: { kopf: ["Einteilung", "Beispiele"], zeilen: [
          ["Menschenrechte (jeder)", "Art. 1, 2, 3, 4, 5 GG"],
          ["Deutschengrundrechte", "Art. 8, 9 Abs. 1, 11, 12 GG"],
          ["Freiheitsrechte", "Art. 2, 4, 5, 12, 14 GG"],
          ["Gleichheitsrechte", "Art. 3 GG"],
        ] } },
      ] },
      { h: "Prüfung eines Freiheitsrechts", b: [
        { schema: [
          ["Schutzbereich", "**sachlich:** Welches Verhalten ist geschützt? **persönlich:** Wer ist geschützt?"],
          ["Eingriff", "jedes staatliche Handeln, das geschütztes Verhalten ganz oder teilweise unmöglich macht"],
          ["Rechtfertigung: Schranke", "Erlaubt das Grundrecht eine Einschränkung, z. B. durch Gesetz?"],
          ["Rechtfertigung: formelle Verfassungsmäßigkeit", "Zuständigkeit, Verfahren, Form"],
          ["Rechtfertigung: materielle Verfassungsmäßigkeit", "vor allem **Verhältnismäßigkeit**"],
        ] },
      ] },
      { h: "Verhältnismäßigkeit in vier Schritten", b: [
        { schema: [
          ["Legitimer Zweck", "Verfolgt der Staat ein erlaubtes Ziel?"],
          ["Geeignet", "Fördert das Mittel das Ziel überhaupt?"],
          ["Erforderlich", "Gibt es kein milderes, gleich wirksames Mittel?"],
          ["Angemessen", "Steht der Nachteil in vernünftigem Verhältnis zum Nutzen?"],
        ] },
        { beispiel: { titel: "Verbot von Flaschen auf einem Volksfest", sv: "Nach mehreren Verletzungen verbietet die Stadt Glasflaschen auf dem Festplatz.", schritte: [
          ["Legitimer Zweck: Schutz von Leben und Gesundheit (Art. 2 Abs. 2 GG)."],
          ["Geeignet: Ohne Glas gibt es weniger Schnittverletzungen."],
          ["Erforderlich: Bitten und Schilder wären milder, aber nicht gleich wirksam."],
          ["Angemessen: Die Einschränkung ist klein, Getränke in Plastikbechern bleiben erlaubt. Das Verbot ist verhältnismäßig."],
        ] } },
        { frage: "Es gibt ein milderes Mittel, das aber nur halb so gut wirkt. Ist die Maßnahme trotzdem erforderlich?", antwort: "Ja. Nur ein milderes **und gleich wirksames** Mittel lässt die Erforderlichkeit entfallen." },
      ] },
      { h: "Gleichheit und Menschenwürde", b: [
        { p: "Bei **Art. 3 Abs. 1 GG** gibt es keinen Schutzbereich. Geprüft wird: Wird **wesentlich Gleiches ungleich** behandelt, und gibt es dafür einen **sachlichen Grund**?" },
        { p: "Die **Menschenwürde** (Art. 1 Abs. 1 GG) ist unantastbar. Ein Eingriff lässt sich **nie** rechtfertigen. Wer sich in Grundrechten verletzt sieht, kann nach Erschöpfung des Rechtswegs **Verfassungsbeschwerde** erheben (Art. 94 Abs. 1 Nr. 4a GG)." },
      ] },
    ],
    fallen: ["Verhältnismäßigkeit schon beim Eingriff geprüft.", "Erforderlichkeit und Angemessenheit vermischt.", "Einen Eingriff in die Menschenwürde gerechtfertigt."],
    abfrage: [
      ["In welchen drei Schritten prüfst du ein Freiheitsgrundrecht?", "Schutzbereich, Eingriff, verfassungsrechtliche Rechtfertigung."],
      ["Nenne die vier Schritte der Verhältnismäßigkeit.", "Legitimer Zweck, Geeignetheit, Erforderlichkeit, Angemessenheit."],
      ["Wen binden die Grundrechte unmittelbar?", "Gesetzgebung, vollziehende Gewalt und Rechtsprechung (Art. 1 Abs. 3 GG)."],
      ["Ist die Berufsfreiheit ein Menschen- oder ein Deutschengrundrecht?", "Ein Deutschengrundrecht (Art. 12 Abs. 1 GG)."],
      ["Wie prüfst du Art. 3 Abs. 1 GG?", "Ungleichbehandlung von wesentlich Gleichem, dann sachlicher Grund als Rechtfertigung."],
    ],
  },

  staatsorganisation: {
    leitfrage: "Wie wird aus einer Idee ein Bundesgesetz?",
    kern: "Der **Bundestag beschließt**, der **Bundesrat wirkt mit**, der **Bundespräsident fertigt aus**. Entscheidend ist die Frage, ob der Bundesrat zustimmen **muss** oder nur Einspruch erheben **kann**.",
    quelle: "katalog",
    abschnitte: [
      { h: "Fünf Verfassungsorgane", b: [
        { tab: { kopf: ["Organ", "Wie besetzt?", "Hauptaufgabe"], zeilen: [
          ["Bundestag", "Wahl durch das Volk, 4 Jahre (Art. 38, 39 GG)", "Gesetze, Kanzlerwahl, Kontrolle, Haushalt"],
          ["Bundesrat", "Mitglieder der **Landesregierungen**, 3 bis 6 Stimmen je Land (Art. 51 GG)", "Mitwirkung der Länder"],
          ["Bundesregierung", "Kanzler und Minister (Art. 62 GG)", "Regieren, Gesetze ausführen"],
          ["Bundespräsident", "Bundesversammlung, 5 Jahre, einmalige Wiederwahl (Art. 54 GG)", "Repräsentation, Ausfertigung, Ernennungen"],
          ["Bundesverfassungsgericht", "je zur Hälfte Bundestag und Bundesrat, 12 Jahre (Art. 93 GG)", "Hüter der Verfassung"],
        ] } },
        { p: "Die Stimmen eines Landes im Bundesrat können nur **einheitlich** abgegeben werden (Art. 51 Abs. 3 GG)." },
      ] },
      { h: "Gewaltenteilung", b: [
        { p: "**Horizontal:** Legislative, Exekutive, Judikative kontrollieren sich gegenseitig. **Vertikal:** Bund und Länder teilen sich die Macht. In Deutschland sind die Gewalten **verschränkt**: Der Bundestag wählt den Kanzler, und Minister dürfen Abgeordnete sein." },
      ] },
      { h: "Das Gesetzgebungsverfahren", b: [
        { grafik: "gesetz" },
        { schema: [
          ["Initiative", "Bundesregierung, Bundesrat oder aus der Mitte des Bundestages (Art. 76 Abs. 1 GG)"],
          ["Beratung und Beschluss", "drei Lesungen, einfache Mehrheit (Art. 77 Abs. 1, Art. 42 Abs. 2 GG)"],
          ["Bundesrat", "**Zustimmungsgesetz:** muss zustimmen. **Einspruchsgesetz:** kann nach dem Vermittlungsverfahren Einspruch einlegen, den der Bundestag überstimmen kann (Art. 77 GG)"],
          ["Gegenzeichnung und Ausfertigung", "Regierung zeichnet gegen, Bundespräsident unterschreibt (Art. 82 Abs. 1 GG)"],
          ["Verkündung", "im Bundesgesetzblatt"],
        ] },
        { p: "Ob ein Gesetz zustimmungsbedürftig ist, steht im Grundgesetz. Steht dort nichts, ist es ein Einspruchsgesetz." },
        { frage: "Der Bundesrat lehnt ein Einspruchsgesetz mit der Mehrheit seiner Stimmen ab. Ist das Gesetz gescheitert?", antwort: "Nein. Der Bundestag kann den Einspruch mit der **Mehrheit seiner Mitglieder** zurückweisen (Art. 77 Abs. 4 GG)." },
      ] },
      { h: "Wer darf was regeln?", b: [
        { p: "**Grundsatz:** Die Länder sind zuständig, soweit das Grundgesetz nicht dem Bund Befugnisse gibt (Art. 70 GG)." },
        { tab: { kopf: ["Zuständigkeit", "Bedeutet", "Beispiel"], zeilen: [
          ["ausschließliche Gesetzgebung des Bundes", "Länder nur bei ausdrücklicher Ermächtigung (Art. 71 GG)", "Währungs-, Geld- und Münzwesen (Art. 73 Abs. 1 Nr. 4 GG)"],
          ["konkurrierende Gesetzgebung", "Länder, solange und soweit der Bund nicht handelt (Art. 72 GG)", "Bürgerliches Recht, Bank- und Börsenwesen (Art. 74 Abs. 1 Nr. 1, 11 GG)"],
          ["Länder", "alles Übrige", "Schule, Polizei"],
        ] } },
      ] },
      { h: "Der Kanzler", b: [
        { p: "Der Bundestag wählt ihn mit der Mehrheit seiner Mitglieder (Art. 63 GG). Er bestimmt die **Richtlinien der Politik** (Art. 65 GG). Gestürzt wird er nur durch ein **konstruktives Misstrauensvotum**: Der Bundestag muss zugleich einen Nachfolger wählen (Art. 67 GG)." },
      ] },
    ],
    fallen: ["Bundesrat als vom Volk gewählt beschrieben.", "Bundesrat und Bundesversammlung verwechselt.", "Misstrauensvotum (Art. 67) und Vertrauensfrage (Art. 68) vertauscht."],
    abfrage: [
      ["Wer hat das Recht zur Gesetzesinitiative?", "Bundesregierung, Bundesrat, Mitte des Bundestages (Art. 76 Abs. 1 GG)."],
      ["Was unterscheidet Zustimmungs- und Einspruchsgesetz?", "Beim Zustimmungsgesetz scheitert das Gesetz ohne Zustimmung des Bundesrats, beim Einspruchsgesetz kann der Bundestag den Einspruch zurückweisen."],
      ["Wer fertigt Gesetze aus?", "Der Bundespräsident nach Gegenzeichnung (Art. 82 Abs. 1 GG)."],
      ["Wie wird ein Bundeskanzler abgewählt?", "Durch konstruktives Misstrauensvotum, also Wahl eines Nachfolgers (Art. 67 GG)."],
      ["Welche Mehrheit braucht eine Grundgesetzänderung?", "Zwei Drittel der Mitglieder des Bundestages und zwei Drittel der Stimmen des Bundesrates (Art. 79 Abs. 2 GG)."],
      ["Wer regelt das Geld- und Münzwesen?", "Der Bund ausschließlich (Art. 73 Abs. 1 Nr. 4 GG)."],
    ],
  },

  verwaltung: {
    leitfrage: "Was ist der Unterschied zwischen einem Brief der Behörde und einem Bescheid?",
    kern: "Ein Bescheid ist ein **Verwaltungsakt**: Er regelt deinen Einzelfall verbindlich. Greifst du ihn nicht rechtzeitig an, gilt er auch dann, wenn er rechtswidrig ist.",
    quelle: "katalog",
    abschnitte: [
      { h: "Merkmale des Verwaltungsakts (§ 35 Satz 1 VwVfG)", b: [
        { schema: [
          ["Behörde", "Stelle, die Aufgaben der öffentlichen Verwaltung wahrnimmt"],
          ["Hoheitliche Maßnahme", "auf dem Gebiet des **öffentlichen Rechts**, also kein Kaufvertrag"],
          ["Regelung", "ordnet eine Rechtsfolge an, informiert nicht nur"],
          ["Einzelfall", "konkret und individuell, nicht für jedermann wie ein Gesetz"],
          ["Außenwirkung", "gegenüber Bürger oder Unternehmen, nicht nur intern"],
        ] },
        { frage: "Die BaFin schickt allen Banken ein Merkblatt mit Hinweisen. Verwaltungsakt?", antwort: "Nein. Es fehlt die **Regelung**: Das Merkblatt informiert, ordnet aber keine Rechtsfolge an." },
      ] },
      { h: "Rechtmäßig handeln", b: [
        { tab: { paar: 1, kopf: ["Formell", "Materiell"], zeilen: [
          ["Zuständigkeit", "Ermächtigungsgrundlage vorhanden (Vorbehalt des Gesetzes)"],
          ["Verfahren, vor allem **Anhörung** (§ 28 VwVfG)", "Tatbestand erfüllt"],
          ["Form und **Begründung** (§ 39 VwVfG)", "Rechtsfolge richtig, Ermessen fehlerfrei, verhältnismäßig"],
        ] } },
      ] },
      { h: "Gebunden oder Ermessen?", b: [
        { p: "Das Wort im Gesetz entscheidet: **„ist“, „hat zu“** bedeutet gebundene Entscheidung. **„Kann“, „darf“** gibt Ermessen. **„Soll“** heißt: im Regelfall muss die Behörde, in untypischen Fällen darf sie abweichen." },
        { tab: { kopf: ["Ermessensfehler (§ 40 VwVfG)", "Bedeutung"], zeilen: [
          ["Nichtgebrauch", "Behörde merkt nicht, dass sie Ermessen hat"],
          ["Überschreitung", "Rechtsfolge ist im Gesetz nicht vorgesehen"],
          ["Fehlgebrauch", "sachfremde Gründe"],
        ] } },
      ] },
      { h: "Wirksamkeit und Rechtsschutz", b: [
        { p: "Ein Verwaltungsakt wird mit der **Bekanntgabe** wirksam (§ 43 VwVfG), auch wenn er rechtswidrig ist. Nur bei besonders schweren und offensichtlichen Fehlern ist er **nichtig** (§ 44 VwVfG). Widerspruch und Klage sind grundsätzlich innerhalb **eines Monats** einzulegen (§§ 70, 74 VwGO)." },
      ] },
    ],
    fallen: ["Rechtswidrig mit nichtig gleichgesetzt.", "Allgemeinverfügung (§ 35 Satz 2 VwVfG) mit Rechtsnorm verwechselt.", "Ermessen als freie Willkür verstanden."],
    abfrage: [
      ["Nenne die fünf Merkmale des Verwaltungsakts.", "Behörde, hoheitliche Maßnahme im öffentlichen Recht, Regelung, Einzelfall, Außenwirkung."],
      ["Welche Ermessensfehler gibt es?", "Ermessensnichtgebrauch, -überschreitung, -fehlgebrauch."],
      ["Gilt ein rechtswidriger Verwaltungsakt?", "Ja, er ist wirksam, bis er aufgehoben wird. Nur ein nichtiger ist unwirksam."],
      ["Wann muss die Behörde anhören?", "Vor einem Verwaltungsakt, der in Rechte eines Beteiligten eingreift (§ 28 Abs. 1 VwVfG)."],
    ],
  },

  gutachten: {
    leitfrage: "Warum darfst du in der Klausur nicht einfach schreiben: „K muss zahlen, weil er gekauft hat“?",
    kern: "Weil der Weg zählt, nicht nur das Ergebnis. Im **Gutachtenstil** stellst du eine Frage, nennst die Voraussetzungen, prüfst sie am Fall und antwortest **erst am Ende**.",
    quelle: "standard",
    abschnitte: [
      { h: "Die Ausgangsfrage", b: [
        { merke: "**Wer** will **was** von **wem** **woraus**?" },
        { p: "Wer = Anspruchsteller, was = Ziel (Geld, Sache, Schadensersatz), von wem = Anspruchsgegner, woraus = **Anspruchsgrundlage**. Das ist eine Norm, deren Rechtsfolge genau das Gewünschte gibt." },
      ] },
      { h: "Vier Schritte", b: [
        { schema: [
          ["Obersatz", "„K könnte gegen V einen Anspruch auf Übereignung aus § 433 Abs. 1 Satz 1 BGB haben.“"],
          ["Definition", "„Ein Kaufvertrag kommt durch zwei übereinstimmende Willenserklärungen zustande, Angebot und Annahme.“"],
          ["Subsumtion", "„V hat das Rad für 300 € angeboten. K hat noch am selben Tag zugestimmt.“"],
          ["Ergebnis", "„Damit liegt ein Kaufvertrag vor.“"],
        ] },
        { p: "Unproblematisches darf knapp im **Urteilsstil** stehen: erst das Ergebnis, dann der Grund („…, denn …“)." },
      ] },
      { h: "Aufbau eines Anspruchs", b: [
        { schema: [
          ["Anspruch entstanden", "Sind alle Voraussetzungen erfüllt, und gibt es keine rechtshindernden Einwendungen (z. B. Geschäftsunfähigkeit, Formmangel)?"],
          ["Anspruch nicht erloschen", "Rechtsvernichtende Einwendungen: Erfüllung, Aufrechnung, Anfechtung, Rücktritt, Unmöglichkeit"],
          ["Anspruch durchsetzbar", "Einreden: Verjährung, Zurückbehaltungsrecht"],
        ] },
        { frage: "K hat die Rechnung schon bezahlt. An welcher Stelle prüfst du das?", antwort: "Bei „Anspruch **erloschen**“: Erfüllung nach § 362 Abs. 1 BGB." },
      ] },
      { h: "Reihenfolge der Anspruchsgrundlagen", b: [
        { schema: [
          ["Vertrag", "§ 433, § 280 BGB"],
          ["Vertragsähnlich", "§ 311 Abs. 2, § 179, §§ 677 ff. BGB"],
          ["Dinglich", "§ 985 BGB"],
          ["Delikt", "§ 823 BGB"],
          ["Bereicherung", "§ 812 BGB"],
        ] },
      ] },
    ],
    fallen: ["Ergebnis vorweggenommen („Da K gekauft hat …“).", "Definition und Subsumtion vermischt.", "Auf eine Norm gestützt, die keine Anspruchsgrundlage ist, z. B. § 145 BGB."],
    abfrage: [
      ["Nenne die vier Schritte des Gutachtenstils.", "Obersatz, Definition, Subsumtion, Ergebnis."],
      ["Wie lautet die Ausgangsfrage im Zivilrecht?", "Wer will was von wem woraus?"],
      ["In welchen drei Stufen prüfst du einen Anspruch?", "Entstanden, nicht erloschen, durchsetzbar."],
      ["Reihenfolge der Anspruchsgrundlagen?", "Vertrag, vertragsähnlich, dinglich, Delikt, Bereicherung."],
      ["Wo prüfst du Verjährung?", "Bei der Durchsetzbarkeit. Sie ist eine Einrede (§ 214 Abs. 1 BGB)."],
    ],
  },

  vertrag: {
    leitfrage: "Im Schaufenster steht ein falscher Preis. Musst du die Ware dafür bekommen?",
    kern: "Ein Vertrag entsteht durch **Angebot und Annahme**, also zwei übereinstimmende Willenserklärungen. Ein Schaufenster ist noch kein Angebot, sondern nur eine Einladung, selbst eines zu machen.",
    quelle: "katalog",
    abschnitte: [
      { h: "Willenserklärung", b: [
        { p: "Eine Willenserklärung ist die Äußerung eines Willens, der auf eine **Rechtsfolge** gerichtet ist. Unter Abwesenden wird sie wirksam, wenn sie **zugeht** (§ 130 Abs. 1 BGB): Sie ist so in den Machtbereich des Empfängers gelangt, dass dieser unter normalen Umständen davon Kenntnis nehmen kann." },
        { frage: "Ein Brief wird am Samstag um 23 Uhr in den Briefkasten geworfen. Wann geht er zu?", antwort: "Erst, wenn üblicherweise mit der **Leerung** zu rechnen ist, also in der Regel am nächsten Werktag, hier am Montag." },
      ] },
      { h: "Angebot und Annahme", b: [
        { tab: { kopf: ["Prüfpunkt", "Regel", "BGB"], zeilen: [
          ["Angebot", "muss alle wesentlichen Punkte enthalten: Kaufsache, Preis, Parteien", "§ 145"],
          ["Einladung (invitatio ad offerendum)", "Schaufenster, Katalog, Webshop: kein Rechtsbindungswille", "–"],
          ["Annahme unter Anwesenden", "nur **sofort**", "§ 147 Abs. 1"],
          ["Annahme unter Abwesenden", "bis eine Antwort unter regelmäßigen Umständen zu erwarten ist", "§ 147 Abs. 2"],
          ["Verspätet oder geändert", "gilt als **neues Angebot**", "§ 150"],
        ] } },
        { p: "**Schweigen** ist grundsätzlich keine Willenserklärung. Unter Kaufleuten gibt es Ausnahmen (§ 362 HGB, kaufmännisches Bestätigungsschreiben)." },
      ] },
      { h: "Geschäftsfähigkeit", b: [
        { tab: { kopf: ["Alter", "Stufe", "Folge"], zeilen: [
          ["unter 7", "geschäftsunfähig (§ 104 Nr. 1 BGB)", "Erklärung ist **nichtig** (§ 105 Abs. 1 BGB)"],
          ["7 bis 17", "beschränkt geschäftsfähig (§ 106 BGB)", "wirksam nur mit Einwilligung, bei lediglich rechtlichem Vorteil (§ 107 BGB) oder mit Taschengeld bewirkt (§ 110 BGB); sonst **schwebend unwirksam** (§ 108 BGB)"],
          ["ab 18", "voll geschäftsfähig", "wirksam"],
        ] } },
        { beispiel: { titel: "Der Ratenkauf", sv: "Die 16-jährige M kauft ohne Wissen der Eltern ein Handy für 480 €, zahlbar in 12 Raten zu 40 € aus ihrem Taschengeld.", schritte: [
          ["Einwilligung: liegt nicht vor."],
          ["Rechtlich lediglich vorteilhaft? Nein, M muss den Kaufpreis zahlen."],
          ["Taschengeldparagraf (§ 110 BGB)? Er verlangt, dass die Leistung vollständig **bewirkt** ist. Vor der letzten Rate ist sie das nicht."],
          ["Ergebnis: Der Vertrag ist schwebend unwirksam, bis die Eltern ihn genehmigen oder verweigern (§ 108 Abs. 1 BGB)."],
        ] } },
      ] },
      { h: "Stellvertretung (§ 164 BGB)", b: [
        { schema: [
          ["Eigene Willenserklärung", "Der Vertreter entscheidet selbst; ein **Bote** überbringt nur"],
          ["In fremdem Namen", "erkennbar für einen anderen (Offenkundigkeit)"],
          ["Mit Vertretungsmacht", "Gesetz (Eltern), Organ (Geschäftsführer) oder Vollmacht (§ 167 BGB)"],
        ] },
        { p: "Fehlt die Vertretungsmacht, ist der Vertrag **schwebend unwirksam** (§ 177 BGB). Verweigert der Vertretene die Genehmigung, haftet der Vertreter selbst (§ 179 BGB)." },
      ] },
      { h: "Anfechtung", b: [
        { tab: { kopf: ["Grund", "Beispiel", "Frist"], zeilen: [
          ["Inhalts- oder Erklärungsirrtum (§ 119 Abs. 1 BGB)", "vertippt: 100 € statt 1.000 €", "unverzüglich (§ 121 BGB)"],
          ["Eigenschaftsirrtum (§ 119 Abs. 2 BGB)", "Gemälde ist eine Kopie", "unverzüglich"],
          ["Täuschung oder Drohung (§ 123 BGB)", "Unfallwagen verschwiegen", "ein Jahr (§ 124 BGB)"],
        ] } },
        { p: "**Folge:** Das Geschäft ist von Anfang an nichtig (§ 142 Abs. 1 BGB). Wer nach § 119 BGB anficht, muss den **Vertrauensschaden** ersetzen (§ 122 BGB). Ein bloßer **Motivirrtum** berechtigt nicht zur Anfechtung." },
      ] },
    ],
    fallen: ["Preisschild als Angebot gewertet.", "Schwebend unwirksam und nichtig verwechselt.", "Anfechtung ohne Anfechtungserklärung angenommen (§ 143 BGB)."],
    abfrage: [
      ["Wodurch kommt ein Vertrag zustande?", "Durch zwei übereinstimmende Willenserklärungen, Angebot und Annahme (§§ 145 ff. BGB)."],
      ["Wann geht eine Willenserklärung unter Abwesenden zu?", "Wenn sie so in den Machtbereich des Empfängers gelangt, dass mit Kenntnisnahme unter normalen Umständen zu rechnen ist."],
      ["Was gilt für Verträge beschränkt Geschäftsfähiger ohne Einwilligung?", "Sie sind schwebend unwirksam bis zur Genehmigung (§ 108 Abs. 1 BGB), außer bei lediglich rechtlichem Vorteil oder § 110 BGB."],
      ["Drei Voraussetzungen der Stellvertretung?", "Eigene Willenserklärung, in fremdem Namen, mit Vertretungsmacht (§ 164 Abs. 1 BGB)."],
      ["Welche Rechtsfolge hat die Anfechtung?", "Das Rechtsgeschäft ist von Anfang an nichtig (§ 142 Abs. 1 BGB)."],
      ["Was ist eine geänderte Annahme?", "Eine Ablehnung verbunden mit einem neuen Angebot (§ 150 Abs. 2 BGB)."],
    ],
  },

  schuldverhaeltnisse: {
    leitfrage: "Die gekaufte Waschmaschine ist nach zwei Wochen kaputt. Bekommst du dein Geld zurück?",
    kern: "Nicht sofort. Bei einem Mangel gilt: erst **Nacherfüllung**, dann Rücktritt oder Minderung und eventuell Schadensersatz. Pflichten entstehen aber auch **ohne Vertrag**, etwa durch unerlaubte Handlung.",
    quelle: "katalog",
    abschnitte: [
      { h: "Der Kaufvertrag", b: [
        { p: "Der Verkäufer muss die Sache **übergeben, übereignen** und frei von Mängeln verschaffen (§ 433 Abs. 1 BGB). Der Käufer muss **zahlen und abnehmen** (§ 433 Abs. 2 BGB)." },
        { schema: [
          ["Mangel", "Die Sache weicht von den subjektiven, objektiven oder Montageanforderungen ab (§ 434 BGB)."],
          ["bei Gefahrübergang", "in der Regel bei Übergabe (§ 446 BGB)"],
          ["Vorrang: Nacherfüllung", "Käufer wählt Reparatur oder neue Sache (§ 439 BGB)"],
          ["Dann: Rücktritt oder Minderung", "grundsätzlich nach erfolgloser **angemessener Frist** (§§ 323, 441 BGB)"],
          ["Daneben: Schadensersatz", "nur bei Vertretenmüssen (§§ 280, 281 BGB)"],
        ] },
        { p: "Mängelansprüche verjähren bei beweglichen Sachen in **zwei Jahren** ab Ablieferung (§ 438 BGB). Kauft ein Verbraucher von einem Unternehmer, wird **ein Jahr** lang vermutet, dass der Mangel schon bei Übergabe da war (§ 477 BGB)." },
      ] },
      { h: "Pflichtverletzung: die zentrale Norm", b: [
        { schema: [
          ["Schuldverhältnis", "meist Vertrag, auch vorvertraglich (§ 311 Abs. 2 BGB)"],
          ["Pflichtverletzung", "nicht, zu spät oder schlecht geleistet, Rücksicht verletzt"],
          ["Vertretenmüssen", "Vorsatz oder Fahrlässigkeit (§ 276 BGB); wird **vermutet** (§ 280 Abs. 1 Satz 2 BGB)"],
          ["Schaden", "Ersatz nach §§ 249 ff. BGB"],
        ] },
        { p: "**Verzug** (§ 286 BGB): Leistung fällig, Mahnung oder kalendermäßig bestimmter Termin, Verschulden. Bei Entgeltforderungen spätestens **30 Tage** nach Fälligkeit und Zugang der Rechnung; Verbraucher müssen darauf hingewiesen worden sein." },
        { formel: String.raw`\text{Verzugszins} = \text{Basiszinssatz} + 5\ \text{bzw.}\ 9\ \text{Prozentpunkte}`, text: "5 Prozentpunkte bei Beteiligung eines Verbrauchers, 9 bei Entgeltforderungen zwischen Unternehmern (§ 288 BGB). Den Basiszinssatz gibt die **Bundesbank** bekannt (§ 247 BGB)." },
      ] },
      { h: "Unerlaubte Handlung (§ 823 Abs. 1 BGB)", b: [
        { schema: [
          ["Rechtsgut verletzt", "Leben, Körper, Gesundheit, Freiheit, Eigentum, sonstiges Recht"],
          ["Handlung", "Tun oder pflichtwidriges Unterlassen"],
          ["Ursache", "Die Handlung hat die Verletzung verursacht (haftungsbegründende Kausalität)"],
          ["Rechtswidrig", "in der Regel gegeben, außer es gibt einen Rechtfertigungsgrund"],
          ["Verschulden", "Vorsatz oder Fahrlässigkeit"],
          ["Schaden", "durch die Verletzung verursacht (haftungsausfüllende Kausalität)"],
        ] },
        { frage: "Jemand verliert durch einen falschen Tipp Geld an der Börse. Hilft § 823 Abs. 1 BGB?", antwort: "Nein. **Reines Vermögen** ist dort nicht geschützt. In Frage kommt eine vertragliche Haftung, etwa aus einem Beratungsvertrag." },
      ] },
      { h: "Ungerechtfertigte Bereicherung und GoA", b: [
        { p: "**§ 812 Abs. 1 Satz 1 Alt. 1 BGB:** Jemand hat **etwas erlangt**, **durch Leistung** eines anderen, **ohne rechtlichen Grund**. Dann muss er es herausgeben. Beispiel: Überweisung an den falschen Empfänger oder ein Kaufvertrag war nichtig." },
        { p: "**Geschäftsführung ohne Auftrag** (§§ 677, 683, 670 BGB): Wer ein fremdes Geschäft im Interesse und nach dem mutmaßlichen Willen des anderen führt, bekommt seine Aufwendungen ersetzt." },
      ] },
      { h: "Verjährung", b: [
        { p: "Regelmäßig **drei Jahre** (§ 195 BGB). Die Frist beginnt mit dem **Schluss des Jahres**, in dem der Anspruch entstanden ist und der Gläubiger davon Kenntnis hatte oder haben musste (§ 199 Abs. 1 BGB)." },
        { beispiel: { titel: "Verjährung berechnen", sv: "Eine Forderung wird am 12. Mai 2027 fällig. Der Gläubiger kennt den Schuldner.", schritte: [
          ["Beginn: mit Ablauf des 31.12.2027."],
          ["Drei Jahre später endet die Frist mit Ablauf des 31.12.2030."],
          ["Ab dem 1.1.2031 kann der Schuldner die Leistung verweigern (§ 214 BGB)."],
        ] } },
      ] },
    ],
    fallen: ["Sofort zurückgetreten, ohne eine Frist zur Nacherfüllung zu setzen.", "Verschulden beim Rücktritt geprüft. Es ist nur für Schadensersatz nötig.", "Verjährung ab Fälligkeit statt ab Jahresende gerechnet."],
    abfrage: [
      ["Welches Recht hat der Käufer bei einem Mangel zuerst?", "Nacherfüllung: nach seiner Wahl Nachbesserung oder Nachlieferung (§ 439 Abs. 1 BGB)."],
      ["Voraussetzungen des § 280 Abs. 1 BGB?", "Schuldverhältnis, Pflichtverletzung, Vertretenmüssen (vermutet), Schaden."],
      ["Welche Rechtsgüter schützt § 823 Abs. 1 BGB?", "Leben, Körper, Gesundheit, Freiheit, Eigentum, sonstige Rechte."],
      ["Drei Voraussetzungen der Leistungskondiktion?", "Etwas erlangt, durch Leistung, ohne rechtlichen Grund."],
      ["Wann beginnt die regelmäßige Verjährung?", "Mit dem Schluss des Jahres, in dem der Anspruch entstanden ist und Kenntnis bestand oder grob fahrlässig fehlte (§ 199 Abs. 1 BGB)."],
      ["Verzugszins zwischen Unternehmern bei Entgeltforderungen?", "Neun Prozentpunkte über dem Basiszinssatz (§ 288 Abs. 2 BGB)."],
    ],
  },

  sachenrecht: {
    leitfrage: "Du kaufst beim Bäcker ein Brötchen. Wie viele Verträge schließt du?",
    kern: "**Drei:** den Kaufvertrag, die Übereignung des Brötchens und die Übereignung des Geldes. Verpflichtung und Verfügung sind in Deutschland getrennt (**Trennungsprinzip**) und unabhängig voneinander (**Abstraktionsprinzip**).",
    quelle: "katalog",
    abschnitte: [
      { h: "Besitz und Eigentum", b: [
        { begriffe: [
          ["Besitz", "possession", "**tatsächliche** Herrschaft über eine Sache (§ 854 BGB). Die Mieterin besitzt die Wohnung."],
          ["Eigentum", "ownership", "**rechtliche** Herrschaft (§ 903 BGB). Der Vermieter bleibt Eigentümer."],
        ] },
      ] },
      { h: "Trennung und Abstraktion", b: [
        { tab: { kopf: ["", "Verpflichtungsgeschäft", "Verfügungsgeschäft"], zeilen: [
          ["Wirkung", "schafft eine **Pflicht**", "ändert ein **Recht** unmittelbar"],
          ["Beispiel", "Kaufvertrag, § 433 BGB", "Übereignung, § 929 BGB"],
          ["Ist es unwirksam …", "… bleibt die Übereignung wirksam", "… bleibt der Kaufvertrag wirksam"],
        ] } },
        { frage: "Der Kaufvertrag wird wirksam angefochten, die Übereignung nicht. Wer ist Eigentümer?", antwort: "Der **Käufer** bleibt Eigentümer (Abstraktion). Er muss die Sache aber nach § 812 BGB zurückgeben, weil der Rechtsgrund weggefallen ist." },
      ] },
      { h: "Übereignung beweglicher Sachen (§ 929 Satz 1 BGB)", b: [
        { schema: [
          ["Einigung", "dass das Eigentum übergehen soll"],
          ["Übergabe", "oder Ersatz: Besitzkonstitut (§ 930 BGB), Abtretung des Herausgabeanspruchs (§ 931 BGB)"],
          ["Einigsein", "noch im Zeitpunkt der Übergabe"],
          ["Berechtigung", "Eigentümer oder von ihm ermächtigt (§ 185 BGB)"],
        ] },
      ] },
      { h: "Gutgläubiger Erwerb", b: [
        { p: "Gehört die Sache dem Verkäufer nicht, kann der Käufer trotzdem Eigentümer werden, wenn er **gutgläubig** ist (§ 932 BGB). Gutgläubig ist nicht, wer weiß oder **grob fahrlässig** nicht weiß, dass der Verkäufer nicht Eigentümer ist." },
        { p: "**Ausnahme § 935 BGB:** Bei gestohlenen, verlorenen oder sonst **abhandengekommenen** Sachen geht das nicht. **Rückausnahme:** Bei **Geld**, Inhaberpapieren und öffentlich versteigerten Sachen geht es doch." },
        { beispiel: { titel: "Das verliehene Fahrrad", sv: "E verleiht sein Rad an F. F verkauft es an die ahnungslose K und übergibt es.", schritte: [
          ["Einigung und Übergabe zwischen F und K liegen vor."],
          ["F war nicht Eigentümer und nicht ermächtigt."],
          ["K war gutgläubig (§ 932 BGB): Der Besitz des F sprach für sein Eigentum."],
          ["Abhandengekommen? Nein, E hat den Besitz **freiwillig** aufgegeben."],
          ["K ist Eigentümerin. E kann sich nur an F halten."],
        ] } },
      ] },
      { h: "Grundstücke", b: [
        { p: "Übereignet wird durch **Auflassung** (Einigung vor dem Notar, § 925 BGB) **und Eintragung im Grundbuch** (§ 873 BGB). Der Kaufvertrag braucht notarielle Beurkundung (§ 311b Abs. 1 BGB). Hypothek und Grundschuld stehen in **Abteilung III** des Grundbuchs." },
        { p: "Der Eigentümer kann die Sache vom Besitzer herausverlangen, wenn dieser kein Recht zum Besitz hat (§§ 985, 986 BGB)." },
      ] },
    ],
    fallen: ["Mit dem Kaufvertrag sei man schon Eigentümer.", "Gutgläubigen Erwerb bei gestohlenen Sachen bejaht.", "Besitz und Eigentum synonym benutzt."],
    abfrage: [
      ["Was besagt das Abstraktionsprinzip?", "Verpflichtungs- und Verfügungsgeschäft sind in ihrer Wirksamkeit voneinander unabhängig."],
      ["Voraussetzungen der Übereignung nach § 929 Satz 1 BGB?", "Einigung, Übergabe, Einigsein bei Übergabe, Berechtigung."],
      ["Kann man gestohlenes Bargeld gutgläubig erwerben?", "Ja, § 935 Abs. 2 BGB nimmt Geld aus."],
      ["Wie wird Eigentum an Grundstücken übertragen?", "Auflassung (§ 925 BGB) und Eintragung ins Grundbuch (§ 873 BGB)."],
      ["Besitz oder Eigentum: Was hat der Dieb?", "Nur Besitz."],
    ],
  },

  hgb: {
    leitfrage: "Ab wann ist ein Kiosk ein Kaufmann, und warum ist das gefährlich?",
    kern: "Wer Kaufmann ist, für den gilt das strengere **HGB**: Bücher führen, Mängel sofort rügen, mündliche Bürgschaften halten. Das Gesetz traut ihm zu, dass er sich selbst schützen kann.",
    quelle: "katalog",
    abschnitte: [
      { h: "Wer ist Kaufmann?", b: [
        { tab: { kopf: ["Art", "Voraussetzung", "Eintragung", "HGB"], zeilen: [
          ["Istkaufmann", "Handelsgewerbe, das einen in kaufmännischer Weise eingerichteten Geschäftsbetrieb erfordert", "nur **bestätigend** (deklaratorisch)", "§ 1"],
          ["Kannkaufmann", "kleines Gewerbe; Land- und Forstwirtschaft", "**begründend** (konstitutiv)", "§§ 2, 3"],
          ["Formkaufmann", "GmbH, AG, eG kraft Rechtsform", "die Gesellschaft entsteht als solche erst mit Eintragung", "§ 6"],
          ["Fiktivkaufmann", "im Register eingetragen, Gewerbe wird betrieben", "schützt den Rechtsverkehr", "§ 5"],
        ] } },
        { p: "**Kein Gewerbe** betreiben freie Berufe wie Ärztinnen, Anwälte oder Steuerberater." },
        { frage: "Eine Anwältin beschäftigt 40 Leute und macht 6 Mio. € Umsatz. Ist sie Kauffrau?", antwort: "Nein. Sie übt einen **freien Beruf** aus, kein Gewerbe. Die Größe spielt keine Rolle. Eine Anwalts-GmbH wäre dagegen Formkaufmann." },
      ] },
      { h: "Handelsregister und Publizität (§ 15 HGB)", b: [
        { tab: { kopf: ["Fall", "Folge"], zeilen: [
          ["**Negative** Publizität (Abs. 1): Tatsache müsste eingetragen sein, ist es aber nicht", "Sie kann einem Gutgläubigen nicht entgegengehalten werden"],
          ["Tatsache ist eingetragen und bekannt gemacht (Abs. 2)", "Dritte müssen sie gegen sich gelten lassen (Schonfrist 15 Tage)"],
          ["**Positive** Publizität (Abs. 3): Tatsache ist falsch eingetragen", "Gutgläubige dürfen sich auf die eingetragene Tatsache berufen"],
        ] } },
        { beispiel: { titel: "Der entlassene Prokurist", sv: "K widerruft die Prokura des P, lässt das aber nicht eintragen. P bestellt bei der ahnungslosen L Waren für 20.000 €.", schritte: [
          ["Die Prokura ist mit dem Widerruf erloschen (§ 52 Abs. 1 HGB)."],
          ["Das Erlöschen muss eingetragen werden (§ 53 Abs. 2 HGB). Das ist nicht geschehen."],
          ["L wusste nichts vom Widerruf. K kann sich ihr gegenüber nicht darauf berufen (§ 15 Abs. 1 HGB)."],
          ["Ergebnis: K muss zahlen."],
        ] } },
      ] },
      { h: "Prokura und Handlungsvollmacht", b: [
        { tab: { kopf: ["", "Prokura (§§ 48 bis 53 HGB)", "Handlungsvollmacht (§ 54 HGB)"], zeilen: [
          ["Erteilt durch", "Inhaber eines Handelsgeschäfts, **ausdrücklich**", "auch formlos oder stillschweigend"],
          ["Umfang", "alle Geschäfte, die der Betrieb **irgendeines** Handelsgewerbes mit sich bringt", "Geschäfte, die ein **derartiges** Handelsgewerbe gewöhnlich mit sich bringt"],
          ["Beschränkung", "gegenüber Dritten **unwirksam** (§ 50 Abs. 1 HGB)", "wirkt, wenn der Dritte sie kannte oder kennen musste"],
          ["Register", "ja (deklaratorisch)", "nein"],
          ["Unterschrift", "ppa.", "i. V."],
        ] } },
        { p: "**Auch die Prokura erlaubt nicht:** Grundstücke veräußern oder belasten ohne besondere Befugnis (§ 49 Abs. 2 HGB), den Jahresabschluss unterzeichnen, Prokura erteilen, das Geschäft verkaufen. Grundstücke **kaufen** darf der Prokurist." },
      ] },
      { h: "Besonderheiten bei Handelsgeschäften", b: [
        { tab: { kopf: ["Thema", "BGB", "HGB"], zeilen: [
          ["Bürgschaft", "schriftlich (§ 766 BGB)", "für Kaufleute **formfrei** (§ 350 HGB), keine Einrede der Vorausklage (§ 349 HGB)"],
          ["Mangel der Ware", "keine Untersuchungspflicht", "**unverzüglich untersuchen und rügen**, sonst gilt die Ware als genehmigt (§ 377 HGB)"],
          ["Guter Glaube", "an das Eigentum (§ 932 BGB)", "auch an die **Verfügungsbefugnis** (§ 366 HGB)"],
          ["Schweigen", "keine Erklärung", "kann Annahme sein (§ 362 HGB)"],
        ] } },
        { p: "§ 377 HGB gilt nur, wenn der Kauf für **beide Seiten** ein Handelsgeschäft ist." },
      ] },
    ],
    fallen: ["Prokura nach außen wirksam beschränkt, z. B. auf 10.000 €.", "Eintragung der Prokura für konstitutiv gehalten.", "§ 377 HGB auf Verbraucher angewandt."],
    abfrage: [
      ["Istkaufmann oder Kannkaufmann: Wessen Eintragung ist konstitutiv?", "Die des Kannkaufmanns (§ 2 HGB)."],
      ["Wirkt eine Beschränkung der Prokura gegenüber Dritten?", "Nein (§ 50 Abs. 1 HGB)."],
      ["Was darf ein Prokurist bei Grundstücken nicht ohne besondere Befugnis?", "Grundstücke veräußern und belasten (§ 49 Abs. 2 HGB)."],
      ["Was besagt die negative Publizität?", "Eine eintragungspflichtige, aber nicht eingetragene und bekannt gemachte Tatsache kann einem Gutgläubigen nicht entgegengehalten werden (§ 15 Abs. 1 HGB)."],
      ["Was muss ein Kaufmann bei Lieferung tun?", "Die Ware unverzüglich untersuchen und Mängel rügen (§ 377 Abs. 1 HGB)."],
      ["Wie unterschreiben Prokurist und Handlungsbevollmächtigter?", "ppa. und i. V."],
    ],
  },
};
