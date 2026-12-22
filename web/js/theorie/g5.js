// G5 – Principles of Economics. Deutsch mit englischen Fachbegriffen (Vorlesung teils Englisch; Lehrbuchstandard Mankiw/Taylor).
const R = String.raw;

export default {
  "vwl-grundlagen": {
    leitfrage: "Was kostet dich ein Studium, wenn es keine Gebühren gibt?",
    kern: "Weil Mittel **knapp** sind, kostet jede Entscheidung das, worauf du dafür verzichtest: die **Opportunitätskosten**. Beim Studium ist das vor allem der entgangene Lohn.",
    quelle: "katalog",
    abschnitte: [
      { h: "Grundbegriffe", b: [
        { begriffe: [
          ["Knappheit", "scarcity", "Die Bedürfnisse sind größer als die vorhandenen Mittel. Deshalb muss man wählen."],
          ["Opportunitätskosten", "opportunity cost", "Wert der besten Alternative, auf die man verzichtet."],
          ["Grenzbetrachtung", "marginal analysis", "Lohnt sich **eine Einheit mehr**? Ja, solange der Grenznutzen über den Grenzkosten liegt."],
          ["Anreiz", "incentive", "Etwas, das Menschen dazu bringt, ihr Verhalten zu ändern, z. B. ein höherer Preis."],
          ["ceteris paribus", "ceteris paribus", "Nur eine Größe ändert sich, alles andere bleibt gleich."],
        ] },
        { p: "**Produktionsfaktoren** der VWL sind Arbeit, Boden (Natur) und Kapital, oft ergänzt um Wissen." },
      ] },
      { h: "Mikro und Makro, positiv und normativ", b: [
        { tab: { kopf: ["Paar", "Bedeutung", "Beispiel"], zeilen: [
          ["Mikroökonomik", "einzelne Haushalte, Unternehmen, Märkte", "Preis von Kaffee"],
          ["Makroökonomik", "Volkswirtschaft als Ganzes", "Inflation, Wachstum"],
          ["positive Aussage", "beschreibt, was **ist**; überprüfbar", "Ein höherer Leitzins senkt die Investitionen."],
          ["normative Aussage", "bewertet, was sein **soll**", "Die EZB sollte die Zinsen senken."],
        ] } },
      ] },
      { h: "Produktionsmöglichkeitenkurve", b: [
        { p: "Sie zeigt alle Güterkombinationen, die eine Volkswirtschaft bei **voller Auslastung** herstellen kann. Punkte **innen** sind ineffizient, Punkte **außen** heute nicht erreichbar. Wachstum verschiebt die Kurve nach außen." },
      ] },
      { h: "Komparativer Vorteil", b: [
        { p: "Handel lohnt sich auch für den, der alles besser kann. Es zählt nicht, wer **absolut** produktiver ist, sondern wer die **geringeren Opportunitätskosten** hat (David Ricardo)." },
        { beispiel: { titel: "Wer soll was herstellen?", sv: "Pro Tag schafft Land A 10 Tuch oder 20 Wein, Land B 4 Tuch oder 16 Wein.", schritte: [
          ["A ist bei beidem absolut besser: 10 > 4 und 20 > 16."],
          ["Opportunitätskosten für 1 Tuch in A:", R`\frac{20}{10} = 2\ \text{Wein}`],
          ["Opportunitätskosten für 1 Tuch in B:", R`\frac{16}{4} = 4\ \text{Wein}`],
          ["A hat den komparativen Vorteil bei Tuch, B bei Wein. 1 Wein kostet B nur 1/4 Tuch, A dagegen 1/2 Tuch."],
          ["Beide gewinnen, wenn 1 Tuch zu einem Preis zwischen 2 und 4 Wein getauscht wird."],
        ] } },
        { frage: "Kann ein Land bei beiden Gütern den komparativen Vorteil haben?", antwort: "Nein. Ist man bei einem Gut im Verzicht günstiger, ist man beim anderen zwangsläufig teurer." },
      ] },
    ],
    fallen: ["Bei Opportunitätskosten alle Alternativen addiert. Es zählt nur die **beste**.", "Versunkene Kosten (sunk costs) in die Entscheidung einbezogen.", "Absoluten und komparativen Vorteil verwechselt."],
    abfrage: [
      ["Was sind Opportunitätskosten?", "Der Wert der besten nicht gewählten Alternative."],
      ["Positiv oder normativ: „Der Mindestlohn sollte steigen“?", "Normativ, es ist eine Wertung."],
      ["Was bedeutet ein Punkt innerhalb der Produktionsmöglichkeitenkurve?", "Ineffizienz: Ressourcen sind nicht ausgelastet oder schlecht eingesetzt."],
      ["Wovon hängt der komparative Vorteil ab?", "Von den niedrigeren Opportunitätskosten."],
      ["Bis wann lohnt sich eine weitere Einheit?", "Solange der Grenznutzen mindestens so hoch ist wie die Grenzkosten."],
    ],
  },

  markt: {
    leitfrage: "Warum steigt der Preis für Erdbeeren, wenn es im Mai friert?",
    kern: "Der Preis bringt Angebot und Nachfrage zum Ausgleich. Friert die Ernte weg, verschiebt sich die **Angebotskurve** nach links: Der Preis steigt, die Menge sinkt.",
    quelle: "katalog",
    abschnitte: [
      { h: "Zwei Kurven", b: [
        { p: "**Nachfrage** (demand): Je höher der Preis, desto weniger wird nachgefragt; die Kurve fällt. **Angebot** (supply): Je höher der Preis, desto mehr wird angeboten; die Kurve steigt. Der Schnittpunkt ist das **Marktgleichgewicht**." },
        { grafik: "markt" },
        { merke: "Ändert sich der **Preis des Gutes selbst**, bewegst du dich **auf** der Kurve. Ändert sich **etwas anderes**, verschiebt sich die **ganze Kurve**." },
      ] },
      { h: "Was verschiebt welche Kurve?", b: [
        { tab: { paar: 1, kopf: ["Nachfrage steigt, wenn …", "Angebot steigt, wenn …"], zeilen: [
          ["Einkommen steigt (normales Gut)", "Inputpreise sinken"],
          ["Preis eines **Substituts** steigt (Butter → Margarine)", "Technik besser wird"],
          ["Preis eines **Komplements** sinkt (Drucker → Patronen)", "mehr Anbieter in den Markt kommen"],
          ["Vorlieben oder Erwartungen sich ändern, mehr Käufer", "Erwartungen, Wetter, Subventionen"],
        ] } },
        { p: "Bei **inferioren** Gütern sinkt die Nachfrage mit steigendem Einkommen, z. B. bei Billignudeln." },
      ] },
      { h: "In drei Schritten zur Antwort", b: [
        { schema: [
          ["Welche Kurve?", "Betrifft das Ereignis Käufer oder Verkäufer?"],
          ["Welche Richtung?", "rechts = mehr, links = weniger"],
          ["Neues Gleichgewicht", "Preis und Menge ablesen"],
        ] },
        { tab: { kopf: ["", "Preis", "Menge"], zeilen: [
          ["Nachfrage ↑", "↑", "↑"], ["Nachfrage ↓", "↓", "↓"], ["Angebot ↑", "↓", "↑"], ["Angebot ↓", "↑", "↓"],
        ] } },
        { frage: "Nachfrage und Angebot steigen gleichzeitig. Was weißt du sicher?", antwort: "Die **Menge** steigt. Beim Preis hängt es davon ab, welche Verschiebung stärker ist; er ist **unbestimmt**." },
      ] },
      { h: "Gleichgewicht berechnen", b: [
        { beispiel: { titel: "Gleichgewicht", sv: "Nachfrage: x = 120 − 2p. Angebot: x = −30 + 3p.", schritte: [
          ["Gleichsetzen:", R`120 - 2p = -30 + 3p`],
          ["Nach p auflösen:", R`150 = 5p \quad\Rightarrow\quad p^* = 30`],
          ["Menge einsetzen:", R`x^* = 120 - 2 \cdot 30 = 60`],
        ] } },
      ] },
      { h: "Eingriffe in den Preis", b: [
        { tab: { kopf: ["Eingriff", "Wirkt nur, wenn …", "Folge"], zeilen: [
          ["Höchstpreis (Mietpreisgrenze)", "er **unter** dem Gleichgewicht liegt", "Nachfrageüberhang, Schlangen, Schwarzmarkt"],
          ["Mindestpreis (Agrarpreis)", "er **über** dem Gleichgewicht liegt", "Angebotsüberhang"],
        ] } },
        { p: "Im Beispiel oben: Bei einem Höchstpreis von 20 werden 80 nachgefragt, aber nur 30 angeboten. Es fehlen **50** Einheiten." },
      ] },
    ],
    fallen: ["Bei einer Preisänderung die Nachfragekurve verschoben.", "Höchstpreis über das Gleichgewicht gelegt und eine Wirkung behauptet.", "Achsen vertauscht: Der Preis steht oben, die Menge rechts."],
    abfrage: [
      ["Bewegung auf der Kurve oder Verschiebung: Kaffee wird teurer, was macht die Kaffeenachfrage?", "Bewegung auf der Kurve. Nur der eigene Preis hat sich geändert."],
      ["Kaffee wird teurer. Was passiert mit der Nachfrage nach Tee?", "Sie steigt (Kurve nach rechts), denn Tee ist ein Substitut."],
      ["Angebot sinkt: Preis und Menge?", "Preis steigt, Menge sinkt."],
      ["Wann wirkt ein Mindestpreis?", "Nur, wenn er über dem Gleichgewichtspreis liegt."],
      ["Nachfrage x = 100 − p, Angebot x = p. Gleichgewicht?", "p = 50, x = 50."],
    ],
  },

  elastizitaet: {
    leitfrage: "Warum macht eine schlechte Ernte Bauern manchmal reicher?",
    kern: "Weil Kunden bei Lebensmitteln kaum auf den Preis reagieren. Die **Elastizität** misst, um wie viel Prozent sich die Menge ändert, wenn sich der Preis um 1 % ändert.",
    quelle: "standard",
    abschnitte: [
      { h: "Preiselastizität der Nachfrage", b: [
        { formel: R`\varepsilon = \frac{\Delta x / x}{\Delta p / p} = \frac{\text{Mengenänderung in \%}}{\text{Preisänderung in \%}}`, text: "Das Ergebnis ist bei der Nachfrage normalerweise negativ. Man vergleicht den Betrag mit 1." },
        { tab: { kopf: ["Betrag", "Name", "Preiserhöhung: Umsatz …", "Beispiel"], zeilen: [
          ["größer 1", "elastisch", "**sinkt**", "Urlaubsreise"],
          ["gleich 1", "einheitselastisch", "bleibt gleich", "–"],
          ["kleiner 1", "unelastisch", "**steigt**", "Insulin, Benzin"],
          ["0", "vollkommen unelastisch", "steigt voll", "senkrechte Kurve"],
        ] } },
        { beispiel: { titel: "Elastizität berechnen", sv: "Der Preis steigt von 10 € auf 11 €. Die verkaufte Menge fällt von 200 auf 190.", schritte: [
          ["Mengenänderung:", R`\frac{190 - 200}{200} = -5\,\%`],
          ["Preisänderung:", R`\frac{11 - 10}{10} = +10\,\%`],
          ["Elastizität:", R`\varepsilon = \frac{-5\,\%}{10\,\%} = -0{,}5`],
          ["Betrag 0,5 < 1: unelastisch. Probe über den Umsatz: vorher 2.000 €, nachher 2.090 €. Er steigt."],
        ] } },
      ] },
      { h: "Wovon hängt sie ab?", b: [
        { liste: ["**Ersatzgüter:** je mehr, desto elastischer", "**Notwendigkeit:** Grundbedarf ist unelastisch", "**Marktabgrenzung:** „Erdbeerjoghurt“ ist elastischer als „Lebensmittel“", "**Zeit:** langfristig elastischer, weil man sich umstellen kann", "**Anteil am Einkommen:** Streichhölzer unelastisch, Autos elastischer"] },
      ] },
      { h: "Weitere Elastizitäten", b: [
        { tab: { kopf: ["Art", "Vorzeichen sagt"], zeilen: [
          ["Einkommenselastizität", "positiv: normales Gut; über 1: Luxusgut; negativ: inferiores Gut"],
          ["Kreuzpreiselastizität", "positiv: Substitute; negativ: Komplemente"],
          ["Angebotselastizität", "wie stark Anbieter auf den Preis reagieren"],
        ] } },
        { frage: "Der Preis von Gut A steigt um 10 %, die Nachfrage nach Gut B sinkt um 4 %. Beziehung?", antwort: "Kreuzpreiselastizität −0,4, also **Komplemente**: Sie werden zusammen gebraucht." },
      ] },
      { h: "Renten und Wohlfahrt", b: [
        { grafik: "wohlfahrt" },
        { begriffe: [
          ["Konsumentenrente", "consumer surplus", "Zahlungsbereitschaft minus gezahlter Preis: Fläche unter der Nachfrage, über dem Preis"],
          ["Produzentenrente", "producer surplus", "Preis minus Grenzkosten: Fläche über dem Angebot, unter dem Preis"],
          ["Wohlfahrtsverlust", "deadweight loss", "Handel, der sich gelohnt hätte, aber z. B. wegen einer Steuer nicht stattfindet"],
        ] },
        { merke: "Eine Steuer trägt vor allem die Marktseite, die **weniger elastisch** reagiert. Wer die Steuer ans Finanzamt überweist, ist dafür egal." },
      ] },
    ],
    fallen: ["Absolute statt prozentuale Änderungen eingesetzt.", "Steigung und Elastizität gleichgesetzt. Auf einer Geraden ist die Elastizität in jedem Punkt anders.", "Zähler und Nenner vertauscht: Menge steht oben."],
    abfrage: [
      ["Formel der Preiselastizität?", "Prozentuale Mengenänderung geteilt durch prozentuale Preisänderung."],
      ["Preis +5 %, Menge −10 %: elastisch? Was macht der Umsatz?", "ε = −2, elastisch. Der Umsatz sinkt."],
      ["Kreuzpreiselastizität positiv: Substitute oder Komplemente?", "Substitute."],
      ["Wer trägt den größeren Teil einer Steuer?", "Die weniger elastische Marktseite."],
      ["Was ist die Konsumentenrente?", "Die Differenz zwischen Zahlungsbereitschaft und tatsächlichem Preis."],
    ],
  },

  haushalt: {
    leitfrage: "Wie teilst du 60 € am besten auf Kino und Pizza auf?",
    kern: "Du gibst jeden Euro dort aus, wo er **den meisten zusätzlichen Nutzen** bringt. Im Optimum bringt der letzte Euro bei beiden Gütern gleich viel.",
    quelle: "katalog",
    abschnitte: [
      { h: "Was kannst du dir leisten? Die Budgetgerade", b: [
        { formel: R`p_1 x_1 + p_2 x_2 = E`, text: "Steigung: $-\\frac{p_1}{p_2}$. Steigt das Einkommen, verschiebt sie sich parallel nach außen. Ändert sich ein Preis, **dreht** sie sich." },
      ] },
      { h: "Was willst du? Indifferenzkurven", b: [
        { p: "Auf einer **Indifferenzkurve** liegen alle Kombinationen, die gleich zufrieden machen. Sie fallen, schneiden sich nie, sind zum Ursprung gekrümmt, und weiter außen heißt besser." },
        { p: "Ihre Steigung ist die **Grenzrate der Substitution** (marginal rate of substitution): Wie viel von Gut 2 gibst du für eine Einheit Gut 1 her?" },
        { p: "**1. Gossensches Gesetz:** Jede weitere Einheit bringt weniger zusätzlichen Nutzen (abnehmender Grenznutzen)." },
      ] },
      { h: "Das Haushaltsoptimum", b: [
        { grafik: "haushalt" },
        { formel: R`\frac{GU_1}{GU_2} = \frac{p_1}{p_2} \quad\Leftrightarrow\quad \frac{GU_1}{p_1} = \frac{GU_2}{p_2}`, text: "2. Gossensches Gesetz: Der Grenznutzen je Euro ist bei allen Gütern gleich. Grafisch **berührt** die Budgetgerade die höchste erreichbare Indifferenzkurve." },
        { beispiel: { titel: "Optimum mit Nutzenfunktion", sv: "Nutzen U = x₁ · x₂, Einkommen 60 €, Preise p₁ = 10 € (Kino) und p₂ = 5 € (Pizza).", schritte: [
          ["Grenznutzen:", R`GU_1 = x_2, \quad GU_2 = x_1`],
          ["Optimalbedingung:", R`\frac{x_2}{x_1} = \frac{10}{5} = 2 \quad\Rightarrow\quad x_2 = 2x_1`],
          ["In die Budgetgerade einsetzen:", R`10x_1 + 5 \cdot 2x_1 = 60 \quad\Rightarrow\quad x_1 = 3`],
          ["Ergebnis: 3-mal Kino, 6 Pizzen. Probe:", R`3 \cdot 10 + 6 \cdot 5 = 60\ \checkmark`],
        ] } },
        { frage: "Kino bringt je Euro einen Grenznutzen von 4, Pizza von 6. Was solltest du ändern?", antwort: "Mehr Pizza, weniger Kino. Dadurch sinkt der Grenznutzen der Pizza und steigt der des Kinos, bis beide je Euro gleich sind." },
      ] },
      { h: "Einkommens- und Substitutionseffekt", b: [
        { p: "Wird ein Gut teurer, passieren zwei Dinge: Es wird **relativ** teurer, also weichst du aus (**Substitutionseffekt**). Und du bist real ärmer (**Einkommenseffekt**). Bei normalen Gütern wirken beide in dieselbe Richtung." },
      ] },
    ],
    fallen: ["Grenznutzen statt Grenznutzen **je Euro** verglichen.", "Bei einer Preisänderung die Budgetgerade parallel verschoben.", "Schnittpunkt statt Berührpunkt als Optimum markiert."],
    abfrage: [
      ["Wie lautet die Optimalbedingung des Haushalts?", "Verhältnis der Grenznutzen = Verhältnis der Preise; der Grenznutzen je Euro ist überall gleich."],
      ["Was passiert mit der Budgetgeraden, wenn nur p₁ steigt?", "Sie dreht sich nach innen: Der Achsenabschnitt von Gut 1 wird kleiner, der von Gut 2 bleibt."],
      ["Warum schneiden sich Indifferenzkurven nicht?", "Sonst hätte derselbe Punkt zwei verschiedene Nutzenniveaus."],
      ["Was besagt das 1. Gossensche Gesetz?", "Der Grenznutzen nimmt mit zunehmender Menge ab."],
    ],
  },

  marktformen: {
    leitfrage: "Warum ist ein Monopolist teurer als viele Anbieter, obwohl er dieselbe Fabrik hat?",
    kern: "Jedes Unternehmen produziert bis **Grenzerlös = Grenzkosten**. Im Wettbewerb ist der Grenzerlös gleich dem Preis. Der Monopolist drückt mit jeder zusätzlichen Einheit den Preis und bietet deshalb **weniger zu höherem Preis** an.",
    quelle: "standard",
    abschnitte: [
      { h: "Marktformen", b: [
        { tab: { kopf: ["Anbieter", "Marktform", "Einfluss auf den Preis", "Beispiel"], zeilen: [
          ["viele", "Polypol (vollkommener Wettbewerb)", "keiner: **Preisnehmer**", "Weizen"],
          ["wenige", "Oligopol", "abhängig von den anderen", "Mobilfunk, Tankstellen"],
          ["einer", "Monopol", "setzt den Preis (**Preissetzer**)", "Schienennetz"],
        ] } },
        { p: "**Vollkommener Markt:** gleichartige Güter, viele Teilnehmer, vollständige Information, keine Vorlieben für bestimmte Anbieter, unendlich schnelle Reaktion." },
      ] },
      { h: "Kosten und Gewinn", b: [
        { p: "**Grenzkosten** (marginal cost) sind die Kosten der nächsten Einheit. **Grenzerlös** (marginal revenue) ist der zusätzliche Umsatz. Solange der Grenzerlös höher ist, lohnt sich die Einheit." },
        { tab: { kopf: ["", "Wettbewerb", "Monopol"], zeilen: [
          ["Gewinnmaximum", "p = GK", "GE = GK"],
          ["Preis", "gleich Grenzkosten", "**über** den Grenzkosten"],
          ["Langfristiger Gewinn", "null, weil Anbieter eintreten", "möglich, wegen **Marktzutrittsschranken**"],
          ["Wohlfahrt", "maximal", "Wohlfahrtsverlust"],
        ] } },
      ] },
      { h: "Monopolpreis berechnen", b: [
        { grafik: "monopol" },
        { beispiel: { titel: "Monopol und Wettbewerb vergleichen", sv: "Nachfrage p = 100 − x, Grenzkosten konstant 20.", schritte: [
          ["Erlös und Grenzerlös: Der Grenzerlös fällt doppelt so schnell wie der Preis.", R`E = 100x - x^2 \quad\Rightarrow\quad GE = 100 - 2x`],
          ["GE = GK:", R`100 - 2x = 20 \quad\Rightarrow\quad x_M = 40`],
          ["Preis von der **Nachfragekurve** ablesen:", R`p_M = 100 - 40 = 60`],
          ["Wettbewerb: p = GK", R`100 - x = 20 \quad\Rightarrow\quad x_W = 80,\ p_W = 20`],
          ["Wohlfahrtsverlust, ein Dreieck:", R`\frac{1}{2} \cdot (60 - 20) \cdot (80 - 40) = 800`],
        ] } },
      ] },
      { h: "Marktversagen", b: [
        { tab: { kopf: ["Grund", "Problem", "Lösung"], zeilen: [
          ["Externe Effekte (Umwelt)", "Kosten für Unbeteiligte fehlen im Preis", "Steuer (Pigou), Zertifikate"],
          ["Öffentliche Güter (Deich)", "niemand ausschließbar, keine Rivalität: Trittbrettfahrer", "Staat stellt bereit"],
          ["Marktmacht", "Preis zu hoch", "Kartellrecht, Regulierung"],
          ["Asymmetrische Information", "ein Partner weiß mehr", "Prüfpflichten, Garantien"],
        ] } },
        { frage: "Ein Fluss wird überfischt. Kein öffentliches Gut, warum?", antwort: "Es besteht **Rivalität**: Jeder gefangene Fisch fehlt den anderen. Das ist ein **Allmendegut** (nicht ausschließbar, aber rival)." },
      ] },
    ],
    fallen: ["Monopolpreis an der Grenzerlöskurve abgelesen. Er steht auf der Nachfragekurve.", "Monopolist setze einen beliebig hohen Preis. Er ist an die Nachfrage gebunden.", "Öffentliche Güter mit staatlich angebotenen Gütern gleichgesetzt."],
    abfrage: [
      ["Gewinnmaximierungsregel für jedes Unternehmen?", "Grenzerlös = Grenzkosten."],
      ["Wie unterscheiden sich Preis und Menge im Monopol vom Wettbewerb?", "Der Preis ist höher, die Menge kleiner."],
      ["Welche zwei Merkmale hat ein öffentliches Gut?", "Nicht-Ausschließbarkeit und Nicht-Rivalität."],
      ["Nachfrage p = 80 − x, Grenzkosten 20: Monopolmenge und -preis?", "GE = 80 − 2x = 20, also x = 30 und p = 50."],
      ["Warum ist der langfristige Gewinn im Polypol null?", "Gewinne locken neue Anbieter an, das Angebot steigt und der Preis fällt."],
    ],
  },

  vgr: {
    leitfrage: "Steigt das BIP, wenn du deinen Babysitter heiratest?",
    kern: "Nein, es sinkt: Bezahlte Arbeit zählt, unbezahlte nicht. Das **BIP** misst den Wert aller Waren und Dienstleistungen, die in einem Jahr **im Inland** für die **Endverwendung** hergestellt werden.",
    quelle: "katalog",
    abschnitte: [
      { h: "Das BIP auf drei Wegen", b: [
        { schema: [
          ["Entstehung", "Bruttowertschöpfung aller Bereiche (Produktionswert − Vorleistungen) + Gütersteuern − Gütersubventionen"],
          ["Verwendung", "Konsum + Investitionen + Staatskonsum + (Exporte − Importe)"],
          ["Verteilung", "Arbeitnehmerentgelt + Unternehmens- und Vermögenseinkommen (Volkseinkommen) und weitere Posten"],
        ] },
        { formel: R`Y = C + I + G + (X - M)`, text: "Verwendungsseite. C Konsum, I Bruttoinvestitionen, G Staatsausgaben für Güter, X − M Außenbeitrag" },
        { beispiel: { titel: "Vorleistungen nicht doppelt zählen", sv: "Bauer verkauft Weizen für 100 €, Müller Mehl für 180 €, Bäcker Brot für 300 € an Haushalte.", schritte: [
          ["Wertschöpfung Bauer 100, Müller 180 − 100 = 80, Bäcker 300 − 180 = 120."],
          ["Summe:", R`100 + 80 + 120 = 300`],
          ["Das ist genau der Wert des **Endprodukts**. Wer alle Verkäufe addiert (580), zählt Vorleistungen mehrfach."],
        ] } },
      ] },
      { h: "Vom BIP zum Volkseinkommen", b: [
        { stufen: [
          ["", "Bruttoinlandsprodukt", "4.000", "Inlandskonzept"],
          ["+", "Saldo der Primäreinkommen aus der übrigen Welt", "150", "z. B. Zinsen aus dem Ausland"],
          ["=", "Bruttonationaleinkommen", "4.150", "Inländerkonzept"],
          ["−", "Abschreibungen", "800", "Verschleiß"],
          ["=", "Nettonationaleinkommen", "3.350", "zu Marktpreisen"],
          ["−", "Produktions- und Importabgaben abzüglich Subventionen", "350", ""],
          ["=", "Volkseinkommen", "3.000", "Löhne + Gewinne + Vermögenseinkommen"],
        ] },
        { p: "Zahlen als Beispiel in Mrd. €." },
        { frage: "Ein Pendler aus Polen arbeitet in Frankfurt (Oder). Zählt sein Lohn zum deutschen BIP oder zum deutschen BNE?", antwort: "Zum deutschen **BIP**, weil die Leistung im Inland entsteht. Zum **BNE** Polens, weil er dort wohnt." },
      ] },
      { h: "Nominal und real", b: [
        { p: "Das **nominale** BIP rechnet mit aktuellen Preisen, das **reale** mit konstanten. Nur das reale zeigt, ob wirklich mehr hergestellt wurde." },
        { formel: R`\text{BIP-Deflator} = \frac{\text{nominales BIP}}{\text{reales BIP}} \cdot 100`, text: "Misst das Preisniveau aller im Inland produzierten Güter." },
        { formel: R`g_{real} \approx g_{nominal} - \pi`, text: "Faustregel: reales Wachstum ≈ nominales Wachstum minus Inflationsrate." },
      ] },
      { h: "Was das BIP nicht zeigt", b: [
        { liste: ["unbezahlte Arbeit und Schwarzarbeit (nur geschätzt)", "Verteilung des Einkommens", "Umweltschäden; ihre Beseitigung erhöht das BIP sogar", "Freizeit und Lebensqualität"] },
      ] },
      { h: "Inflation messen", b: [
        { p: "Der **Verbraucherpreisindex** (CPI) misst die Preise eines festen **Warenkorbs**. Er kann die Teuerung überzeichnen, weil Menschen auf billigere Güter ausweichen (Substitutionsverzerrung)." },
        { formel: R`\pi = \frac{\text{Index}_t - \text{Index}_{t-1}}{\text{Index}_{t-1}} \cdot 100`, text: "Von 120 auf 123 sind es 2,5 %, nicht 3 %." },
      ] },
    ],
    fallen: ["Transferzahlungen wie Renten zu G gezählt. Sie sind keine Käufe von Gütern.", "Aktienkäufe als Investition gezählt. In der VGR heißt Investition: neue Anlagen, Bauten, Vorräte.", "Indexpunkte mit Prozent verwechselt."],
    abfrage: [
      ["Wie lautet die Verwendungsgleichung?", "Y = C + I + G + (X − M)."],
      ["Was unterscheidet BIP und BNE?", "BIP: im Inland entstanden (Inlandskonzept). BNE: von Inländern verdient (Inländerkonzept)."],
      ["Warum werden Vorleistungen abgezogen?", "Damit sie nicht doppelt gezählt werden."],
      ["Nominal +5 %, Inflation 3 %: reales Wachstum ungefähr?", "Rund 2 %."],
      ["Index steigt von 125 auf 130: Inflationsrate?", "5 / 125 = 4 %."],
      ["Zählt der Kauf einer gebrauchten Maschine zum BIP?", "Nein, nur neu Hergestelltes. Eine Vermittlungsprovision würde zählen."],
    ],
  },

  "islm": {
    leitfrage: "Warum kann der Staat mit 10 Milliarden Ausgaben mehr als 10 Milliarden Einkommen schaffen, aber oft weniger als erhofft?",
    kern: "Jede Ausgabe ist das Einkommen eines anderen, der wieder ausgibt (**Multiplikator**). Zugleich steigen die Zinsen und verdrängen private Investitionen (**Crowding-out**). Das IS-LM-Modell zeigt beides.",
    quelle: "standard",
    abschnitte: [
      { h: "Der Multiplikator", b: [
        { p: "Haushalte geben von jedem zusätzlichen Euro einen Teil c aus, die **marginale Konsumquote**. Bei c = 0,8 werden aus 1 € erst 0,80 €, dann 0,64 € und so weiter." },
        { formel: R`\Delta Y = \frac{1}{1 - c} \cdot \Delta G`, text: "Einfacher Ausgabenmultiplikator ohne Steuern und Außenhandel" },
        { beispiel: { titel: "Multiplikator", sv: "Der Staat gibt 10 Mrd. € mehr aus, marginale Konsumquote 0,75.", schritte: [
          ["Multiplikator:", R`\frac{1}{1 - 0{,}75} = 4`],
          ["Zusätzliches Einkommen:", R`4 \cdot 10 = 40\ \text{Mrd. €}`],
          ["Bei einer Steuersenkung um 10 Mrd. € wären es nur 0,75 / 0,25 · 10 = 30 Mrd. €, weil ein Teil sofort gespart wird."],
        ] } },
      ] },
      { h: "Zwei Kurven im Zins-Einkommens-Diagramm", b: [
        { grafik: "islm" },
        { tab: { kopf: ["Kurve", "Gleichgewicht auf dem", "Verlauf", "Verschiebung nach rechts durch"], zeilen: [
          ["IS (Investment = Saving)", "**Gütermarkt**", "fallend: niedriger Zins → mehr Investition → mehr Einkommen", "mehr Staatsausgaben, weniger Steuern, mehr Zuversicht"],
          ["LM (Liquidity = Money)", "**Geldmarkt**", "steigend: mehr Einkommen → mehr Geldnachfrage → höherer Zins", "größere reale Geldmenge"],
        ] } },
      ] },
      { h: "Politik im Modell", b: [
        { tab: { kopf: ["Maßnahme", "Kurve", "Einkommen", "Zins"], zeilen: [
          ["Staatsausgaben ↑ (expansive Fiskalpolitik)", "IS →", "↑", "↑ (**Crowding-out**)"],
          ["Steuern ↑", "IS ←", "↓", "↓"],
          ["Geldmenge ↑ (expansive Geldpolitik)", "LM →", "↑", "↓"],
          ["Geldmenge ↓", "LM ←", "↓", "↑"],
        ] } },
        { frage: "Fiskal- und Geldpolitik sind gleichzeitig expansiv. Was passiert mit Einkommen und Zins?", antwort: "Das Einkommen steigt sicher. Der Zins ist **unbestimmt**, weil IS ihn erhöht und LM ihn senkt." },
        { merke: "**Liquiditätsfalle:** Ist der Zins schon ganz unten, ist die LM-Kurve waagerecht. Mehr Geld senkt den Zins nicht weiter; Geldpolitik verpufft, Fiskalpolitik wirkt voll." },
      ] },
      { h: "Was das Modell nicht kann", b: [
        { p: "IS-LM gilt **kurzfristig bei festen Preisen**. Moderne Zentralbanken steuern außerdem den **Zins** statt der Geldmenge. Lehrbücher ersetzen die LM-Kurve deshalb oft durch eine waagerechte Zinslinie der Zentralbank." },
      ] },
    ],
    fallen: ["IS dem Geldmarkt zugeordnet.", "Bei einer Zinsänderung durch Geldpolitik die IS-Kurve verschoben. Man bewegt sich auf ihr.", "Multiplikator mit Sparquote im Zähler gerechnet."],
    abfrage: [
      ["Welcher Markt steht hinter IS, welcher hinter LM?", "IS: Gütermarkt. LM: Geldmarkt."],
      ["Marginale Konsumquote 0,8: Wie groß ist der Ausgabenmultiplikator?", "1 / (1 − 0,8) = 5."],
      ["Was ist Crowding-out?", "Höhere Staatsausgaben erhöhen den Zins und verdrängen dadurch private Investitionen."],
      ["Expansive Geldpolitik: Einkommen und Zins?", "Einkommen steigt, Zins sinkt."],
      ["Was passiert in der Liquiditätsfalle?", "Geldpolitik ist wirkungslos, weil der Zins nicht weiter sinken kann."],
    ],
  },

  asad: {
    leitfrage: "Wie können Preise steigen, obwohl die Wirtschaft schrumpft?",
    kern: "Durch einen **Angebotsschock**: Energie wird teuer, Unternehmen bieten zu jedem Preis weniger an. Preise steigen und Produktion fällt gleichzeitig: **Stagflation**.",
    quelle: "katalog",
    abschnitte: [
      { h: "Gesamtnachfrage und Gesamtangebot", b: [
        { grafik: "asad" },
        { tab: { kopf: ["Kurve", "Verlauf", "Warum?"], zeilen: [
          ["AD (aggregate demand)", "fallend", "niedrigeres Preisniveau → mehr reales Vermögen, niedrigere Zinsen, mehr Exporte"],
          ["SRAS (kurzfristiges Angebot)", "steigend", "Löhne und manche Preise sind kurzfristig **starr**"],
          ["LRAS (langfristiges Angebot)", "**senkrecht**", "hängt nur von Arbeit, Kapital und Technik ab, nicht vom Preisniveau"],
        ] } },
      ] },
      { h: "Schocks durchdenken", b: [
        { tab: { kopf: ["Schock", "Kurve", "Produktion", "Preisniveau"], zeilen: [
          ["Konsumlaune bricht ein", "AD ←", "↓", "↓"],
          ["Staat gibt mehr aus", "AD →", "↑", "↑"],
          ["Ölpreis steigt stark", "SRAS ←", "↓", "↑"],
          ["Energie wird billiger", "SRAS →", "↑", "↓"],
        ] } },
        { p: "**Langfristig** passen sich Löhne und Erwartungen an. Die Wirtschaft kehrt zum **Produktionspotenzial** zurück; ein Nachfrageschub hinterlässt dann nur höhere Preise." },
        { frage: "Warum ist ein Angebotsschock für eine Zentralbank unangenehmer als ein Nachfrageschock?", antwort: "Beim Nachfrageeinbruch helfen niedrigere Zinsen gegen beide Probleme. Beim Angebotsschock bekämpft ein höherer Zins die Inflation, verstärkt aber den Rückgang der Produktion: ein **Zielkonflikt**." },
      ] },
      { h: "Konjunktur", b: [
        { schema: [
          ["Aufschwung (expansion)", "Aufträge, Investitionen und Beschäftigung steigen"],
          ["Hochkonjunktur (boom)", "Kapazitäten ausgelastet, Preise ziehen an"],
          ["Abschwung (recession)", "Aufträge gehen zurück"],
          ["Tiefphase (trough)", "Unterauslastung, hohe Arbeitslosigkeit"],
        ] },
        { p: "Die **Konjunktur** schwankt um den langfristigen **Trend**. **Technische Rezession** heißt als Faustregel: zwei Quartale nacheinander schrumpft das reale BIP." },
        { tab: { kopf: ["Indikator", "Beispiele"], zeilen: [
          ["Frühindikator", "Auftragseingang, ifo-Geschäftsklima, Baugenehmigungen"],
          ["Präsenzindikator", "BIP, Produktion, Kapazitätsauslastung"],
          ["Spätindikator", "Arbeitslosenquote, oft auch die Preise"],
        ] } },
      ] },
      { h: "Arbeitslosigkeit und Phillips-Kurve", b: [
        { p: "**Arbeitslosigkeit** kann friktionell (Suche), saisonal, strukturell (Qualifikation passt nicht) oder konjunkturell sein. Nur die konjunkturelle verschwindet mit dem Aufschwung." },
        { p: "Die **Phillips-Kurve** zeigt kurzfristig: weniger Arbeitslosigkeit gegen mehr Inflation. **Langfristig** gibt es diesen Tausch nicht, weil sich die Inflationserwartungen anpassen." },
      ] },
    ],
    fallen: ["Gründe für die fallende Einzelnachfrage auf AD übertragen.", "Inflation (Preise steigen) mit hohem Preisniveau verwechselt.", "Desinflation (Rate sinkt) und Deflation (Preise sinken) verwechselt."],
    abfrage: [
      ["Was ist Stagflation und wodurch entsteht sie?", "Stagnation oder Rückgang der Produktion bei Inflation, meist durch einen negativen Angebotsschock."],
      ["Warum ist die langfristige Angebotskurve senkrecht?", "Die Produktion hängt langfristig von Faktoren und Technik ab, nicht vom Preisniveau."],
      ["Nenne die vier Konjunkturphasen.", "Aufschwung, Hochkonjunktur, Abschwung, Tiefphase."],
      ["Früh- oder Spätindikator: Arbeitslosenquote?", "Spätindikator."],
      ["Was sagt die Phillips-Kurve langfristig?", "Kein dauerhafter Tausch zwischen Inflation und Arbeitslosigkeit."],
    ],
  },

  wachstum: {
    leitfrage: "Warum ist ein Land mit 2 % Wachstum nach 70 Jahren viermal so reich?",
    kern: "Weil Wachstum sich **verzinst**. Dauerhaft wächst der Wohlstand pro Kopf aber nur durch **technischen Fortschritt**, denn mehr Kapital allein bringt immer weniger zusätzlich.",
    quelle: "katalog",
    abschnitte: [
      { h: "Die 70er-Regel", b: [
        { formel: R`\text{Verdopplungszeit} \approx \frac{70}{\text{Wachstumsrate in \%}}`, text: "Bei 2 % sind es 35 Jahre, in 70 Jahren also zwei Verdopplungen." },
        { frage: "Land A wächst mit 1 %, Land B mit 3,5 %. Nach wie vielen Jahren hat sich das BIP jeweils verdoppelt?", antwort: "A nach etwa 70 Jahren, B nach etwa 20 Jahren." },
      ] },
      { h: "Woher kommt Wachstum?", b: [
        { formel: R`Y = A \cdot F(K, L)`, text: "A = Technik und Wissen, K = Kapital, L = Arbeit" },
        { tab: { kopf: ["Quelle", "Politik, die hilft"], zeilen: [
          ["Sachkapital", "Sparen und Investieren erleichtern"],
          ["Humankapital", "Bildung, Gesundheit"],
          ["Technischer Fortschritt", "Forschung, Patente, Wettbewerb"],
          ["Institutionen", "Rechtssicherheit, Eigentumsrechte, stabile Preise"],
        ] } },
      ] },
      { h: "Das Solow-Modell in Kürze", b: [
        { schema: [
          ["Mehr Kapital je Kopf", "erhöht die Produktion, aber immer schwächer (**abnehmende Grenzerträge**)"],
          ["Abschreibungen", "wachsen mit dem Kapitalbestand mit"],
          ["Steady State", "Investitionen gleichen genau Abschreibungen (und Bevölkerungswachstum) aus: kein weiteres Wachstum je Kopf"],
          ["Höhere Sparquote", "hebt das **Niveau**, aber nicht die dauerhafte **Wachstumsrate**"],
          ["Technischer Fortschritt", "die einzige Quelle dauerhaften Wachstums je Kopf"],
        ] },
        { p: "Folge: Arme Länder mit wenig Kapital können schneller wachsen als reiche (**Konvergenz**, catch-up effect), wenn Institutionen und Bildung stimmen." },
      ] },
      { h: "Der Staat in der Wirtschaft", b: [
        { p: "Nach Musgrave hat der Staat drei Aufgaben:" },
        { tab: { kopf: ["Funktion", "Ziel", "Beispiel"], zeilen: [
          ["Allokation", "Marktversagen beheben", "Straßen, Umweltauflagen"],
          ["Distribution", "Einkommen gerechter verteilen", "progressive Einkommensteuer"],
          ["Stabilisierung", "Konjunktur glätten", "Konjunkturprogramme"],
        ] } },
        { p: "**Automatische Stabilisatoren** wirken ohne neuen Beschluss: In der Krise sinken die Steuern und steigt das Arbeitslosengeld. Das **Haushaltsdefizit** entsteht in einem Jahr, die **Staatsverschuldung** ist die Summe über die Jahre. Die EU-Regeln nennen Referenzwerte von **3 %** (Defizit) und **60 %** (Schuldenstand) des BIP." },
      ] },
      { h: "Magisches Viereck", b: [
        { p: "Das Stabilitätsgesetz (1967) nennt vier Ziele: **stabiles Preisniveau, hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht, stetiges und angemessenes Wirtschaftswachstum**. „Magisch“, weil sich nicht alle zugleich vollständig erreichen lassen." },
      ] },
    ],
    fallen: ["Höhere Sparquote mit dauerhaft höherem Wachstum gleichgesetzt.", "Prozent und Prozentpunkte verwechselt.", "Defizit (pro Jahr) und Schuldenstand (gesamt) verwechselt."],
    abfrage: [
      ["Wie lange dauert eine Verdopplung bei 2,5 % Wachstum?", "Etwa 70 / 2,5 = 28 Jahre."],
      ["Was ist im Solow-Modell die Quelle dauerhaften Wachstums je Kopf?", "Technischer Fortschritt."],
      ["Was ist der Steady State?", "Zustand, in dem die Investitionen genau die Abschreibungen (und das Bevölkerungswachstum) ausgleichen und das Kapital je Kopf konstant bleibt."],
      ["Drei Staatsfunktionen nach Musgrave?", "Allokation, Distribution, Stabilisierung."],
      ["Nenne die vier Ziele des magischen Vierecks.", "Preisniveaustabilität, hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht, stetiges und angemessenes Wachstum."],
      ["Was sind automatische Stabilisatoren?", "Steuern und Transfers, die ohne neuen Beschluss gegen die Konjunktur wirken."],
    ],
  },
};
