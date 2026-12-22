// G3 – Grundlagen der Kreditwirtschaft. G3-1 auf Deutsch, G3-2 (Introduction to Central Banking) auf Englisch wie die Vorlesung.
// `stand`-Blöcke enthalten Werte, die sich ändern (Zinssätze, Anzahl der Länder): regelmäßig prüfen.
const R = String.raw;

export default {
  bankfunktionen: {
    leitfrage: "Warum leihen Sparer ihr Geld nicht direkt den Häuslebauern?",
    kern: "Sparer wollen kleine Beträge, jederzeit verfügbar und sicher. Kreditnehmer wollen große Beträge, lange und mit Risiko. Banken bringen beide zusammen, indem sie **Losgröße, Frist und Risiko umwandeln**.",
    quelle: "katalog",
    abschnitte: [
      { h: "Die drei Transformationsfunktionen", b: [
        { tab: { kopf: ["Transformation", "Sparer geben", "Kreditnehmer bekommen", "Risiko für die Bank"], zeilen: [
          ["Losgröße", "viele kleine Einlagen", "einen großen Kredit", "gering"],
          ["Frist", "täglich fällig", "auf 10 oder 20 Jahre", "Liquiditäts- und Zinsänderungsrisiko"],
          ["Risiko", "sichere Einlage", "ausfallgefährdeten Kredit", "Kreditausfall"],
        ] } },
        { beispiel: { titel: "Alle drei auf einmal", sv: "1.000 Sparer haben je 500 € auf dem Girokonto. Die Bank vergibt einen Baukredit über 400.000 €, Laufzeit 15 Jahre.", schritte: [
          ["Losgröße: Aus 1.000 kleinen Beträgen (zusammen 500.000 €) wird ein großer Kredit."],
          ["Frist: Täglich fällige Einlagen finanzieren 15 Jahre. Das geht, weil nie alle gleichzeitig abheben (**Bodensatz**)."],
          ["Risiko: Fällt der Kredit aus, trägt das Eigenkapital der Bank den Verlust, nicht der einzelne Sparer."],
        ] } },
        { frage: "Die Zinsen steigen stark. Warum kann das eine Bank treffen, die lange Festzinskredite vergeben hat?", antwort: "Sie muss für Einlagen bald mehr zahlen, bekommt aus den alten Krediten aber weiter den niedrigen Zins. Das ist das **Zinsänderungsrisiko** aus der Fristentransformation." },
      ] },
      { h: "Warum es Banken braucht", b: [
        { p: "Beim Kredit weiß der Schuldner mehr als der Geldgeber (**asymmetrische Information**). Daraus folgen zwei Probleme:" },
        { begriffe: [
          ["Adverse Selektion", "adverse selection", "**vor** dem Vertrag: Besonders riskante Kunden fragen am ehesten nach Kredit."],
          ["Moralisches Risiko", "moral hazard", "**nach** dem Vertrag: Der Schuldner verhält sich riskanter als zugesagt."],
        ] },
        { p: "Banken lösen das günstiger als einzelne Sparer: Sie prüfen, überwachen und verlangen Sicherheiten. Man nennt das **delegierte Überwachung**. Dazu kommen Zahlungsverkehr und **Geldschöpfung**." },
      ] },
      { h: "Womit Banken Geld verdienen", b: [
        { tab: { kopf: ["Quelle", "Woraus", "Beispiel"], zeilen: [
          ["Zinsüberschuss", "Zinserträge − Zinsaufwendungen", "Kredit 5 %, Einlage 2 %"],
          ["Provisionsüberschuss", "Entgelte für Dienstleistungen", "Kontoführung, Wertpapierorder"],
          ["Handelsergebnis", "Eigenhandel", "Kursgewinne"],
        ] } },
        { formel: R`\text{Cost-Income-Ratio} = \frac{\text{Verwaltungsaufwand}}{\text{Erträge}} \cdot 100`, text: "Je kleiner, desto effizienter. 60 % heißt: Für 1 € Ertrag werden 60 Cent ausgegeben." },
      ] },
      { h: "Geschäftsmodelle", b: [
        { p: "**Universalbanken** bieten Einlagen, Kredite und Wertpapiergeschäft aus einer Hand; das ist in Deutschland typisch. **Spezialbanken** beschränken sich, z. B. Bausparkassen oder Pfandbriefbanken. In den USA waren Geschäfts- und Investmentbanken lange gesetzlich getrennt (**Trennbankensystem**, Glass-Steagall Act, 1933 bis 1999)." },
      ] },
    ],
    fallen: ["Adverse Selektion und Moral Hazard vertauscht. Merke: Selektion = Auswahl, also **vor** dem Vertrag.", "Fristentransformation umgekehrt beschrieben. Typisch ist: kurz leihen, lang verleihen."],
    abfrage: [
      ["Nenne die drei Transformationsfunktionen.", "Losgrößen-, Fristen- und Risikotransformation."],
      ["Welche Risiken entstehen aus der Fristentransformation?", "Liquiditätsrisiko und Zinsänderungsrisiko."],
      ["Adverse Selektion oder Moral Hazard: Ein Kunde spekuliert nach der Auszahlung mit dem Kreditgeld?", "Moral Hazard, denn es geschieht nach Vertragsschluss."],
      ["Woraus besteht der Zinsüberschuss?", "Zinserträge minus Zinsaufwendungen."],
      ["Was ist eine Universalbank?", "Eine Bank, die Einlagen-, Kredit- und Wertpapiergeschäft aus einer Hand anbietet."],
    ],
  },

  bankensystem: {
    leitfrage: "Warum gehört die Sparkasse nicht den Aktionären und die Volksbank ihren Kunden?",
    kern: "Das deutsche Bankensystem steht auf **drei Säulen**, die sich nach **Rechtsform und Auftrag** unterscheiden, nicht nach den Produkten: private, öffentlich-rechtliche und genossenschaftliche Banken.",
    quelle: "katalog",
    abschnitte: [
      { h: "Drei Säulen", b: [
        { grafik: "saeulen" },
        { tab: { kopf: ["", "Private Banken", "Öffentlich-rechtliche", "Genossenschaftsbanken"], zeilen: [
          ["Beispiele", "Großbanken, Regional- und Auslandsbanken, Privatbankiers", "Sparkassen, Landesbanken", "Volks- und Raiffeisenbanken, DZ Bank"],
          ["Rechtsform", "meist AG", "Anstalt des öffentlichen Rechts", "eG"],
          ["Träger", "Aktionäre", "Kommunen, Länder, Sparkassenverbände", "Mitglieder"],
          ["Hauptziel", "Gewinn", "öffentlicher Auftrag: Versorgung der Region", "Förderung der Mitglieder (§ 1 GenG)"],
          ["Gebiet", "bundesweit, international", "**Regionalprinzip**", "in der Regel regional"],
          ["Stimmrecht", "nach Aktien", "Verwaltungsrat", "**ein Mitglied, eine Stimme**"],
        ] } },
        { frage: "Eine Sparkasse macht Gewinn. Widerspricht das ihrem Auftrag?", antwort: "Nein. Gewinn ist nötig, um Eigenkapital aufzubauen, aber er ist nicht das **Hauptziel**. Dieses ist der öffentliche Auftrag." },
      ] },
      { h: "Neben den Säulen", b: [
        { p: "**Spezialbanken** passen in keine Säule: Realkreditinstitute (Pfandbriefbanken), Bausparkassen, Förderbanken wie die **KfW** und die Förderinstitute der Länder." },
      ] },
      { h: "Was ist rechtlich eine Bank?", b: [
        { p: "**Kreditinstitut** ist, wer **Bankgeschäfte gewerbsmäßig oder in einem Umfang betreibt, der einen in kaufmännischer Weise eingerichteten Geschäftsbetrieb erfordert** (§ 1 Abs. 1 Satz 1 KWG). Bankgeschäfte sind zum Beispiel Einlagen-, Kredit-, Depot- und Finanzkommissionsgeschäft." },
        { p: "Wer Bankgeschäfte betreiben will, braucht eine **schriftliche Erlaubnis** (§ 32 KWG). Für Einlagenkreditinstitute erteilt sie im Euroraum die **EZB**, vorbereitet von der BaFin." },
      ] },
      { h: "Vergleich mit anderen Ländern", b: [
        { tab: { kopf: ["", "Deutschland", "USA"], zeilen: [
          ["Finanzierung der Unternehmen", "eher **bankbasiert** (Hausbank)", "eher **marktbasiert** (Anleihen, Aktien)"],
          ["Struktur", "viele Institute, drei Säulen", "viele kleine Banken, wenige sehr große"],
          ["Filialdichte", "hoch, sinkend („overbanked“)", "geringer"],
        ] } },
        { merke: "Bankbasiert oder marktbasiert ist eine Tendenz, kein Entweder-oder. Die Kapitalmarktunion der EU soll die Finanzierung über Märkte stärken." },
      ] },
    ],
    fallen: ["Landesbanken zu den privaten Banken gezählt.", "Bundesbank als Teil einer der Säulen genannt. Sie ist Zentralbank, kein Wettbewerber.", "Genossenschaft: Stimmen nach Anteilen verteilt. Es gilt grundsätzlich eine Stimme je Mitglied."],
    abfrage: [
      ["Nenne die drei Säulen des deutschen Bankensystems.", "Private Banken, öffentlich-rechtliche Institute (Sparkassen, Landesbanken), Genossenschaftsbanken."],
      ["Was besagt das Regionalprinzip?", "Eine Sparkasse ist grundsätzlich auf das Gebiet ihres Trägers beschränkt."],
      ["Welchen Zweck hat eine Genossenschaftsbank?", "Die Förderung ihrer Mitglieder (§ 1 GenG)."],
      ["Wer erteilt im Euroraum die Banklizenz für Einlagenkreditinstitute?", "Die EZB. Die BaFin bereitet die Entscheidung vor."],
      ["Zu welcher Säule gehört die KfW?", "Zu keiner. Sie ist eine Förderbank und zählt zu den Spezialbanken."],
    ],
  },

  "aktiv-passiv": {
    leitfrage: "Woran erkennt eine Bank, ob du einen Kredit zurückzahlst?",
    kern: "Im **Passivgeschäft** beschafft sich die Bank Geld (Einlagen), im **Aktivgeschäft** verleiht sie es (Kredite). Vor jedem Kredit stehen zwei Fragen: **Kann** der Kunde zahlen und **darf** er den Vertrag schließen?",
    quelle: "katalog",
    abschnitte: [
      { h: "Passivgeschäft: Einlagen", b: [
        { tab: { kopf: ["Einlage", "Verfügbar", "Zweck"], zeilen: [
          ["Sichteinlage", "täglich", "Zahlungsverkehr"],
          ["Termineinlage", "nach fester Laufzeit oder Kündigung", "Geld anlegen"],
          ["Spareinlage", "Kündigungsfrist mindestens drei Monate; ohne Kündigung bis 2.000 € je Monat, wenn vereinbart (§ 21 Abs. 4 RechKredV)", "Vermögen bilden, nicht für Zahlungen"],
        ] } },
        { p: "Weitere Quellen sind eigene Schuldverschreibungen, Pfandbriefe, Kredite anderer Banken und Refinanzierung bei der Zentralbank." },
      ] },
      { h: "Aktivgeschäft: Kredite", b: [
        { tab: { kopf: ["Kredit", "Merkmal"], zeilen: [
          ["Kontokorrentkredit", "Überziehung bis zum Limit, flexibel und teuer"],
          ["Ratenkredit", "fester Betrag, feste Raten, meist Konsum"],
          ["Investitionsdarlehen", "langfristig; Laufzeit passend zur Nutzungsdauer"],
          ["Baufinanzierung", "langfristig, durch Grundschuld gesichert"],
          ["Avalkredit", "die Bank bürgt, es fließt zunächst kein Geld (**Kreditleihe**)"],
        ] } },
      ] },
      { h: "Ablauf einer Kreditvergabe", b: [
        { schema: [
          ["Antrag und Unterlagen", "Einkommen, Jahresabschlüsse"],
          ["Kreditfähigkeit prüfen", "Kann der Kunde rechtlich wirksam einen Vertrag schließen?"],
          ["Kreditwürdigkeit prüfen", "persönlich (Zuverlässigkeit, SCHUFA) und materiell (Einkommen, Kennzahlen)"],
          ["Sicherheiten bewerten", "Beleihungswert, nicht Marktpreis"],
          ["Entscheiden und Vertrag schließen", "Konditionen nach Risiko; bei Verbraucherkrediten Textform, mit Immobilie als Sicherheit Schriftform (§ 492 BGB), dazu ein Widerrufsrecht"],
          ["Auszahlen und überwachen", "Kreditakte, Rating jährlich"],
        ] },
        { p: "Ab **750.000 €** Gesamtkredit (oder 10 % des Kernkapitals der Bank) muss sich die Bank die wirtschaftlichen Verhältnisse, vor allem Jahresabschlüsse, offenlegen lassen (§ 18 KWG)." },
      ] },
      { h: "Kreditsicherheiten", b: [
        { p: "Zwei Einteilungen musst du auseinanderhalten: **Personen- oder Sachsicherheit** und **akzessorisch oder fiduziarisch**." },
        { tab: { kopf: ["Sicherheit", "Art", "Hängt an der Forderung?", "Norm"], zeilen: [
          ["Bürgschaft", "Person", "akzessorisch", "§§ 765, 767 BGB"],
          ["Garantie", "Person", "abstrakt", "nicht geregelt"],
          ["Pfandrecht", "Sache", "akzessorisch", "§§ 1204, 1252 BGB"],
          ["Hypothek", "Grundstück", "akzessorisch", "§§ 1113, 1153 BGB"],
          ["Grundschuld", "Grundstück", "**nicht** akzessorisch", "§§ 1191, 1192 BGB"],
          ["Sicherungsübereignung", "Sache", "fiduziarisch", "§§ 929, 930 BGB"],
          ["Sicherungsabtretung (Zession)", "Forderung", "fiduziarisch", "§ 398 BGB"],
        ] } },
        { begriffe: [
          ["akzessorisch", "accessory", "Die Sicherheit steht und fällt mit der Forderung. Ist der Kredit zurückgezahlt, erlischt sie bzw. geht über."],
          ["fiduziarisch", "fiduciary", "Die Bank bekommt nach außen das volle Recht, darf es nach innen aber nur nach dem Sicherungsvertrag nutzen."],
        ] },
        { frage: "Warum nehmen Banken bei Lkws die Sicherungsübereignung statt eines Pfandrechts?", antwort: "Beim Pfandrecht müsste die Bank den Lkw **in Besitz nehmen** (§ 1205 BGB). Bei der Sicherungsübereignung bleibt er beim Kunden, der damit das Geld für die Raten verdient." },
      ] },
    ],
    fallen: ["Kreditfähigkeit (rechtlich) und Kreditwürdigkeit (wirtschaftlich) verwechselt.", "Grundschuld als akzessorisch bezeichnet.", "Aktivgeschäft als „aktives Verkaufen“ verstanden. Gemeint ist die Aktivseite der Bilanz."],
    abfrage: [
      ["Was unterscheidet Aktiv- und Passivgeschäft?", "Aktivgeschäft: Geld verleihen (Forderungen). Passivgeschäft: Geld beschaffen (Verbindlichkeiten)."],
      ["Kreditfähigkeit oder Kreditwürdigkeit: Der Antragsteller ist 16 Jahre alt?", "Es fehlt an der Kreditfähigkeit, weil er nur beschränkt geschäftsfähig ist."],
      ["Nenne drei akzessorische Sicherheiten.", "Bürgschaft, Pfandrecht, Hypothek."],
      ["Warum ist die Grundschuld für Banken praktischer als die Hypothek?", "Sie ist nicht akzessorisch und kann nach der Rückzahlung für neue Kredite weiterverwendet werden."],
      ["Was ist ein Avalkredit?", "Die Bank übernimmt eine Bürgschaft oder Garantie für den Kunden. Sie verleiht ihre Kreditwürdigkeit, kein Geld."],
    ],
  },

  aufsicht: {
    leitfrage: "Warum darf eine Bank nicht einfach so viele Kredite vergeben, wie sie will?",
    kern: "Banken arbeiten fast nur mit fremdem Geld, und eine Pleite kann andere mitreißen. Darum verlangt die Aufsicht **genug Eigenkapital**, **genug Liquidität** und **gutes Risikomanagement**.",
    quelle: "katalog",
    abschnitte: [
      { h: "Drei Säulen der Regulierung (Basel)", b: [
        { schema: [
          ["Säule 1: Mindestanforderungen", "Eigenmittel für Kredit-, Markt- und operationelles Risiko; Liquidität; Verschuldungsquote"],
          ["Säule 2: Überprüfung", "bankinterne Prozesse und Prüfung durch die Aufsicht (**SREP**)"],
          ["Säule 3: Marktdisziplin", "Offenlegung, damit der Markt mit kontrolliert"],
        ] },
        { p: "Der Basler Ausschuss gibt **Empfehlungen**. Verbindlich werden sie in der EU durch die **CRR** (Verordnung, gilt unmittelbar) und die **CRD** (Richtlinie, umgesetzt vor allem im KWG)." },
      ] },
      { h: "Eigenkapital berechnen", b: [
        { formel: R`\text{Quote} = \frac{\text{Eigenmittel}}{\text{risikogewichtete Aktiva (RWA)}}`, text: "Mindestens 4,5 % hartes Kernkapital (CET1), 6 % Kernkapital, 8 % Gesamtkapital (Art. 92 CRR). Dazu kommen Puffer, vor allem 2,5 % Kapitalerhaltungspuffer aus CET1." },
        { beispiel: { titel: "Reicht das Eigenkapital?", sv: "Staatsanleihen 100 Mio. € (Risikogewicht 0 %), Wohnbaukredite 200 Mio. € (vereinfacht 35 %), Unternehmenskredite 150 Mio. € (100 %). Hartes Kernkapital 17,6 Mio. €. Nur Kreditrisiko.", schritte: [
          ["Risikogewichtete Aktiva:", R`100 \cdot 0 + 200 \cdot 0{,}35 + 150 \cdot 1 = 220\ \text{Mio. €}`],
          ["CET1-Quote:", R`\frac{17{,}6}{220} = 8{,}0\,\%`],
          ["Mindestens nötig mit Kapitalerhaltungspuffer: 4,5 % + 2,5 % = 7,0 %. Die Anforderung ist erfüllt."],
        ] } },
        { frage: "Warum bekommt ein Unternehmenskredit ein höheres Risikogewicht als eine Staatsanleihe des eigenen Landes?", antwort: "Weil er eher ausfällt. Mehr Risiko bedeutet mehr RWA, also mehr Eigenkapital, das mögliche Verluste auffängt." },
      ] },
      { h: "Liquidität und Verschuldung", b: [
        { tab: { kopf: ["Kennzahl", "Frage", "Mindestwert"], zeilen: [
          ["LCR (Liquidity Coverage Ratio)", "Übersteht die Bank **30 Tage** Stress?", "100 %"],
          ["NSFR (Net Stable Funding Ratio)", "Ist sie über **ein Jahr** stabil finanziert?", "100 %"],
          ["Leverage Ratio", "Kernkapital zu ungewichteter Gesamtposition", "3 %"],
        ] } },
      ] },
      { h: "Bankenunion: wer beaufsichtigt wen?", b: [
        { schema: [
          ["SSM – einheitliche Aufsicht", "seit November 2014: EZB zusammen mit nationalen Behörden"],
          ["SRM – einheitliche Abwicklung", "Ausschuss SRB mit Abwicklungsfonds; Eigentümer und Gläubiger haften zuerst (**Bail-in**)"],
          ["EDIS – gemeinsame Einlagensicherung", "geplant, noch nicht beschlossen"],
        ] },
        { p: "**Bedeutende Institute** beaufsichtigt die EZB direkt. Als bedeutend gilt ein Institut vor allem bei einer Bilanzsumme über **30 Mrd. €**, über 20 % des nationalen BIP (ab 5 Mrd. €), als eines der drei größten eines Landes oder bei erheblicher grenzüberschreitender Tätigkeit." },
        { tab: { kopf: ["Behörde", "Rolle in Deutschland"], zeilen: [
          ["EZB", "direkte Aufsicht über bedeutende Institute in gemeinsamen Teams (JST), Gesamtverantwortung"],
          ["BaFin", "Verwaltungsakte und Aufsicht über weniger bedeutende Institute"],
          ["Bundesbank", "**laufende Überwachung**: Meldungen auswerten, Prüfungen vor Ort (§ 7 KWG)"],
        ] } },
        { stand: "Dezember 2026", text: "Die EZB beaufsichtigt 112 bedeutende Institute direkt." },
      ] },
    ],
    fallen: ["Bundesbank erlasse Verwaltungsakte gegenüber Banken. Das macht die BaFin bzw. die EZB.", "RWA mit Bilanzsumme gleichgesetzt.", "LCR (30 Tage) und NSFR (1 Jahr) vertauscht."],
    abfrage: [
      ["Nenne die drei Säulen von Basel.", "Mindestanforderungen, aufsichtliches Überprüfungsverfahren, Marktdisziplin (Offenlegung)."],
      ["Mindestquoten für CET1, Kernkapital, Gesamtkapital?", "4,5 %, 6 % und 8 % der RWA."],
      ["Ab welcher Bilanzsumme gilt ein Institut im SSM als bedeutend?", "Über 30 Mrd. €."],
      ["Wie teilen sich BaFin und Bundesbank die Arbeit?", "Die Bundesbank überwacht laufend und wertet Meldungen aus, die BaFin trifft die hoheitlichen Entscheidungen."],
      ["Was bedeutet Bail-in?", "Bei einer Abwicklung tragen zuerst Eigentümer und Gläubiger die Verluste, nicht der Steuerzahler."],
      ["Was misst die LCR?", "Ob hochliquide Aktiva die Nettoabflüsse von 30 Stresstagen decken."],
    ],
  },

  einlagensicherung: {
    leitfrage: "Warum führt schon das Gerücht einer Pleite dazu, dass eine gesunde Bank pleitegeht?",
    kern: "Wenn alle gleichzeitig abheben, fehlt jeder Bank das Geld, denn es steckt in Krediten (**Bank Run**). Die Einlagensicherung nimmt den Anlass zur Panik: **100.000 € je Kunde und Bank** sind gesetzlich geschützt.",
    quelle: "katalog",
    abschnitte: [
      { h: "Gesetzlicher Schutz", b: [
        { liste: ["**100.000 €** je Einleger und Bank, nicht je Konto (§ 8 EinSiG)", "bis **500.000 €** für sechs Monate bei besonderen Lebensereignissen, z. B. Verkauf der privat genutzten Wohnung", "Auszahlung innerhalb von **sieben Arbeitstagen**, ohne Antrag", "geschützt sind Konten, nicht Aktien oder Fonds: Diese gehören dem Kunden ohnehin und werden herausgegeben"] },
        { beispiel: { titel: "Wie viel ist sicher?", sv: "Eheleute haben bei einer Bank ein Gemeinschaftskonto mit 160.000 €. Einer von ihnen hat dort außerdem ein Tagesgeldkonto mit 50.000 €.", schritte: [
          ["Das Gemeinschaftskonto wird je zur Hälfte zugerechnet: je 80.000 €."],
          ["Person A: 80.000 €, voll geschützt."],
          ["Person B: 80.000 + 50.000 = 130.000 €. Geschützt sind 100.000 €, offen bleiben 30.000 €."],
        ] } },
      ] },
      { h: "Drei Wege zum Schutz", b: [
        { tab: { kopf: ["Gruppe", "System", "Prinzip"], zeilen: [
          ["Private Banken", "EdB (gesetzlich) + Einlagensicherungsfonds des Bankenverbands (freiwillig)", "Einleger werden **entschädigt**"],
          ["Sparkassen", "Institutssicherung der Sparkassen-Finanzgruppe", "die Bank selbst wird **gestützt**"],
          ["Genossenschaftsbanken", "Institutssicherung des BVR", "die Bank selbst wird **gestützt**"],
        ] } },
        { stand: "seit 2025", text: "Der freiwillige Fonds des Bankenverbands schützt höchstens 3 Mio. € je Privatkunde und 30 Mio. € je Unternehmen, ab 2030 höchstens 1 Mio. € und 10 Mio. €. Darauf besteht kein Rechtsanspruch." },
        { frage: "Worin liegt der Nachteil einer sehr großzügigen Einlagensicherung?", antwort: "**Moral Hazard:** Kunden achten nicht mehr auf die Sicherheit der Bank, und Banken gehen eher Risiken ein. Deshalb gibt es eine Obergrenze und risikoabhängige Beiträge." },
      ] },
    ],
    fallen: ["100.000 € je Konto angenommen. Es gilt je Kunde und Bank.", "Aktien im Depot zu den gesicherten Einlagen gezählt.", "Instituts- und Einlagensicherung gleichgesetzt."],
    abfrage: [
      ["Wie hoch ist der gesetzliche Schutz?", "100.000 € je Einleger und Bank."],
      ["Innerhalb welcher Frist wird entschädigt?", "Innerhalb von sieben Arbeitstagen."],
      ["Worin unterscheidet sich die Institutssicherung?", "Sie verhindert, dass die Bank überhaupt ausfällt, statt die Einleger hinterher zu entschädigen."],
      ["Was passiert mit Fonds im Depot, wenn die Bank insolvent wird?", "Sie gehören dem Kunden und werden herausgegeben. Eine Einlagensicherung ist dafür nicht nötig."],
    ],
  },

  "banken-trends": {
    leitfrage: "Braucht man in 15 Jahren noch Banken?",
    kern: "Banken stehen von drei Seiten unter Druck: neue **digitale Anbieter**, veränderte **Zinsen und Kosten** und **Klimarisiken**, die sich in den gewohnten Risikoarten verstecken.",
    quelle: "katalog",
    abschnitte: [
      { h: "FinTech und BigTech", b: [
        { begriffe: [
          ["FinTech", "fintech", "junges Unternehmen, das eine einzelne Finanzdienstleistung digital anbietet, z. B. Bezahlen oder Robo-Advice"],
          ["BigTech", "big tech", "großer Technologiekonzern mit Millionen Nutzern, der Finanzdienste ergänzt"],
          ["Neobank", "neobank", "Bank ohne Filialen, nur App; braucht wie jede Bank eine Lizenz"],
        ] },
        { p: "Die Zahlungsdiensterichtlinie **PSD2** verpflichtet Banken, lizenzierten Drittanbietern mit Zustimmung des Kunden Zugang zum Zahlungskonto zu geben (**Open Banking**). Drei Antworten der Banken: selbst entwickeln, kooperieren, übernehmen." },
      ] },
      { h: "Klimarisiken", b: [
        { tab: { kopf: ["", "Physisches Risiko", "Transitorisches Risiko"], zeilen: [
          ["Ursache", "Wetter und Klima selbst", "Umstellung auf eine klimaneutrale Wirtschaft"],
          ["Beispiel", "Hochwasser zerstört ein beliehenes Haus", "CO₂-Preis macht eine Fabrik unrentabel"],
          ["Folge für die Bank", "Sicherheit verliert Wert", "Kreditnehmer kann nicht mehr zahlen"],
        ] } },
        { merke: "Klimarisiken sind **keine eigene Risikoart**. Sie wirken über Kredit-, Markt-, Liquiditäts- und operationelle Risiken." },
        { frage: "Eine Bank finanziert viele Autozulieferer für Verbrennungsmotoren. Welches Klimarisiko ist das?", antwort: "Transitorisches Risiko. Regulierung und Nachfrage verändern sich, und damit steigt das **Kreditrisiko** der Zulieferer." },
      ] },
      { h: "Corporate Governance", b: [
        { p: "Gute Unternehmensführung heißt vor allem: **trennen, wer entscheidet und wer kontrolliert**. In der AG leitet der Vorstand, der Aufsichtsrat überwacht. In Banken müssen **Markt** (Vertrieb) und **Marktfolge** (Risikoprüfung) bis in die Geschäftsleitung getrennt sein (MaRisk)." },
        { schema: [
          ["1. Verteidigungslinie", "Fachbereiche steuern ihre eigenen Risiken"],
          ["2. Verteidigungslinie", "Risikocontrolling und Compliance überwachen"],
          ["3. Verteidigungslinie", "Interne Revision prüft unabhängig"],
        ] },
      ] },
    ],
    fallen: ["Klimarisiko als neue, zusätzliche Risikoart bezeichnet.", "FinTech pauschal als unreguliert beschrieben. Wer Bankgeschäfte betreibt, braucht eine Erlaubnis."],
    abfrage: [
      ["Was unterscheidet physische und transitorische Klimarisiken?", "Physische entstehen durch Klima und Wetter selbst, transitorische durch die Umstellung der Wirtschaft (Politik, Technik, Nachfrage)."],
      ["Was verlangt PSD2 beim Kontozugang?", "Banken müssen lizenzierten Drittanbietern mit Zustimmung des Kunden Zugang zum Zahlungskonto geben."],
      ["Welche drei Verteidigungslinien gibt es?", "Fachbereiche, Risikocontrolling/Compliance, Interne Revision."],
      ["Warum trennt man Markt und Marktfolge?", "Damit nicht dieselbe Person den Kredit verkauft und das Risiko beurteilt."],
    ],
  },

  geld: {
    sprache: "en",
    leitfrage: "Why is a 50-euro note worth 50 euros, although printing it costs only a few cents?",
    kern: "Modern money has value because people **trust** that others will accept it. Something is money if it works as a **medium of exchange**, a **unit of account** and a **store of value**.",
    quelle: "katalog",
    abschnitte: [
      { h: "Three functions of money", b: [
        { tab: { kopf: ["Function", "What it solves", "Fails when"], zeilen: [
          ["Medium of exchange (Tauschmittel)", "no need for barter, which requires a **double coincidence of wants**", "nobody accepts it"],
          ["Unit of account (Recheneinheit)", "one price per good instead of countless exchange ratios", "prices change by the hour"],
          ["Store of value (Wertaufbewahrungsmittel)", "you can buy later", "inflation is high"],
        ] } },
        { frage: "In a hyperinflation, which function of money is lost first?", antwort: "The **store of value**. People spend money at once. Later they quote prices in foreign currency (unit of account) and finally refuse it as payment." },
      ] },
      { h: "Forms of money", b: [
        { tab: { kopf: ["Form", "Issued by", "Who holds it"], zeilen: [
          ["Cash: banknotes and coins", "Eurosystem (notes), euro area member states (coins)", "everyone"],
          ["Reserves (Zentralbankguthaben)", "central bank", "banks"],
          ["Deposits (Buch- oder Giralgeld)", "commercial banks", "households and firms"],
        ] } },
        { merke: "Cash and reserves are **central bank money**. The money in your bank account is **commercial bank money**: a claim on your bank to receive cash." },
        { p: "Euro cash is **fiat money** (Fiatgeld): it is not backed by gold and cannot be converted into it. Commodity money, such as gold coins, has value in itself." },
      ] },
      { h: "Monetary aggregates", b: [
        { schema: [
          ["M1", "currency in circulation + overnight deposits"],
          ["M2", "M1 + deposits with an agreed maturity of up to 2 years + deposits redeemable at notice of up to 3 months"],
          ["M3", "M2 + repurchase agreements + money market fund shares + debt securities of up to 2 years"],
        ] },
        { p: "The aggregates count only money held by **non-banks** in the euro area. The **monetary base** (M0) is something else: cash plus banks' reserves." },
        { frage: "You move €1,000 from your current account to a savings account with three months' notice. How do M1, M2 and M3 change?", antwort: "M1 falls by €1,000. M2 and M3 stay the same, because both already include M1 and the savings account." },
      ] },
      { h: "Money and prices", b: [
        { formel: R`M \cdot V = P \cdot Y`, text: "Quantity equation: money stock times velocity equals price level times real output. If V and Y are stable, more money means higher prices." },
        { p: "**Inflation** is a sustained rise in the general price level. In the euro area it is measured by the **HICP** (Harmonised Index of Consumer Prices, HVPI)." },
      ] },
    ],
    fallen: ["Counted bank reserves as part of M1. They are not held by non-banks.", "Called the quantity equation a theory. As an equation it always holds; the theory is that V is stable.", "Mixed up a one-off price rise with inflation."],
    abfrage: [
      ["Name the three functions of money.", "Medium of exchange, unit of account, store of value."],
      ["What does M1 consist of?", "Currency in circulation plus overnight deposits."],
      ["Who issues euro coins, who issues banknotes?", "Coins: the member states. Banknotes: the ECB and the national central banks."],
      ["What is the difference between central bank money and commercial bank money?", "Central bank money (cash, reserves) is a liability of the central bank. Commercial bank money (deposits) is a liability of a commercial bank."],
      ["State the quantity equation.", "M · V = P · Y."],
    ],
  },

  geldschoepfung: {
    sprache: "en",
    leitfrage: "Where does the money come from when a bank lends you €10,000?",
    kern: "From nowhere: the bank **creates** it. It books a loan on the asset side and a deposit on the liability side at the same moment. It does not need to collect savings first.",
    quelle: "katalog",
    abschnitte: [
      { h: "A commercial bank creates money", b: [
        { schritte: { titel: "Follow the balance sheet", stufen: [
          { text: "**Before the loan.** The bank has reserves and one other loan, financed by deposits and capital.", aktiv: [["Reserves", 20], ["Loans", 80]], passiv: [["Deposits", 90], ["Capital", 10]] },
          { text: "**The bank grants a loan of 10.** Loans and deposits both rise by 10. The balance sheet gets longer. **M1 has grown by 10.**", aktiv: [["Reserves", 20], ["Loans", 90, "neu"]], passiv: [["Deposits", 100, "neu"], ["Capital", 10]] },
          { text: "**The customer pays a seller at another bank.** The deposit moves away and the bank loses reserves of 10. In the banking system as a whole the money still exists.", aktiv: [["Reserves", 10, "neu"], ["Loans", 90]], passiv: [["Deposits", 90, "neu"], ["Capital", 10]] },
          { text: "**The loan is repaid** out of a new deposit of 10 that has come in from another bank, together with reserves. Loan and deposit disappear: money is **destroyed**.", aktiv: [["Reserves", 20, "neu"], ["Loans", 80, "neu"]], passiv: [["Deposits", 90], ["Capital", 10]] },
        ] } },
        { merke: "Loans create deposits. Repaying a loan destroys money." },
        { frage: "Does M1 change when you withdraw €100 in cash?", antwort: "No. Your overnight deposit falls by €100, currency in circulation rises by €100. Both belong to M1." },
      ] },
      { h: "What limits money creation?", b: [
        { liste: ["**Demand:** somebody has to want the loan, and the interest rate affects this.", "**Profitability and risk:** the loan must pay off, and the bank must be able to bear a default.", "**Capital requirements:** more loans mean more risk-weighted assets.", "**Need for reserves:** deposits flow to other banks and into cash; minimum reserves are due.", "**Monetary policy:** the central bank sets the price of reserves."] },
        { p: "Older textbooks use the **money multiplier**. It shows the maximum if banks lend out all excess reserves:" },
        { formel: R`m = \frac{1}{r + c \cdot (1 - r)}`, text: "r = reserve ratio, c = share of each new deposit that is withdrawn in cash. With r = 1 % and c = 0 the multiplier is 100. Today banks hold far more reserves than required, so the multiplier is not a good description of reality." },
      ] },
      { h: "The central bank balance sheet", b: [
        { bilanz: { titel: "Stylised central bank balance sheet", aktiv: [["Gold and foreign reserves", 25], ["Lending to banks", 10], ["Securities", 65]], passiv: [["Banknotes in circulation", 30], ["Reserves and deposit facility", 50], ["Other liabilities", 12], ["Capital and revaluation", 8]] } },
        { p: "The central bank creates **central bank money** when it buys assets or lends to banks. Both sides of its balance sheet grow." },
        { tab: { kopf: ["Transaction", "Central bank balance sheet"], zeilen: [
          ["lends 100 to a bank", "lending +100, reserves +100"],
          ["buys bonds for 50 from a bank", "securities +50, reserves +50"],
          ["bank orders 20 in banknotes", "banknotes +20, reserves −20 (**swap**, total unchanged)"],
          ["loan of 100 is repaid", "lending −100, reserves −100"],
        ] } },
        { frage: "The central bank buys bonds from an insurance company, not from a bank. What happens to M1?", antwort: "M1 rises. The insurer is a non-bank: its bank credits its account, and the bank receives reserves. Purchases **from banks** only change reserves." },
      ] },
    ],
    fallen: ["Said that banks lend out their customers' savings. Lending creates new deposits.", "Said that banks lend reserves to households. Only banks hold reserves.", "Forgot that repayment destroys money."],
    abfrage: [
      ["Which two entries arise when a bank grants a loan?", "Loan on the asset side, deposit on the liability side."],
      ["Name three limits to money creation by commercial banks.", "For example loan demand, capital requirements, risk and profitability, need for reserves, monetary policy."],
      ["What happens to M1 when cash is withdrawn?", "Nothing. Deposits fall, currency in circulation rises by the same amount."],
      ["How is central bank money created?", "When the central bank lends to banks or buys assets."],
      ["On which side of the central bank balance sheet are banknotes?", "On the liability side."],
      ["Money multiplier with a reserve ratio of 2 % and no cash withdrawals?", "1 / 0.02 = 50."],
    ],
  },

  "eu-recht": {
    sprache: "en",
    leitfrage: "Can a German law overrule a law made in Brussels?",
    kern: "No. Where the two conflict, **EU law takes precedence**. But the EU may only act where the member states have **given it the power** to do so. Monetary policy for the euro area is one of those areas.",
    quelle: "katalog",
    abschnitte: [
      { h: "Primary and secondary law", b: [
        { p: "**Primary law** is the foundation: the Treaty on European Union (**TEU**), the Treaty on the Functioning of the European Union (**TFEU**) and the Charter of Fundamental Rights. **Secondary law** is what the EU institutions make on that basis (Art. 288 TFEU):" },
        { tab: { kopf: ["Act", "Binding?", "Effect"], zeilen: [
          ["Regulation (Verordnung)", "yes, in full", "applies **directly** in every member state"],
          ["Directive (Richtlinie)", "yes, as to the **result**", "each state must turn it into national law"],
          ["Decision (Beschluss)", "yes, in full", "if addressed to someone, binding only on them"],
          ["Recommendation, opinion", "no", "political weight only"],
        ] } },
        { frage: "The Capital Requirements Regulation (CRR) contains the capital ratios. Does Germany have to pass a law first?", antwort: "No. A **regulation** applies directly. The matching **directive** (CRD) had to be turned into national law, mainly in the KWG." },
      ] },
      { h: "Limits on EU power", b: [
        { tab: { kopf: ["Principle (Art. 5 TEU)", "Question"], zeilen: [
          ["Conferral", "Have the member states given the EU this power?"],
          ["Subsidiarity", "Can the goal be reached better at EU level than by the states?"],
          ["Proportionality", "Does the measure go no further than necessary?"],
        ] } },
        { p: "Subsidiarity does not apply where the EU has **exclusive competence**. Monetary policy for the euro countries is such a case (Art. 3(1)(c) TFEU)." },
      ] },
      { h: "Who does what", b: [
        { tab: { kopf: ["Institution (Art. 13 TEU)", "Role"], zeilen: [
          ["European Parliament", "elected by the citizens; makes laws together with the Council"],
          ["European Council", "heads of state or government; sets the direction, makes no laws"],
          ["Council of the EU", "ministers of the member states; makes laws"],
          ["European Commission", "proposes laws and checks that they are followed"],
          ["Court of Justice (CJEU)", "interprets EU law"],
          ["European Central Bank", "monetary policy for the euro area"],
          ["Court of Auditors", "checks how the money is spent"],
        ] } },
        { p: "In the **ordinary legislative procedure** the Commission proposes, and Parliament and Council must **both** agree (Art. 289, 294 TFEU)." },
      ] },
      { h: "Two principles from the Court", b: [
        { p: "**Direct effect:** citizens can rely on a rule of EU law before national courts if it is clear and unconditional (Van Gend & Loos, 1963). **Primacy:** if national law conflicts with EU law, the national rule is not applied (Costa v ENEL, 1964). It remains in force, but it has to stand back in that case." },
      ] },
      { h: "Legal acts of the ECB", b: [
        { p: "The ECB can adopt **regulations** and **decisions** itself (Art. 132 TFEU), for example on minimum reserves. It steers the national central banks with **guidelines** and **instructions**, which are binding inside the Eurosystem." },
      ] },
    ],
    fallen: ["European Council (heads of state or government) and Council of the EU (ministers) mixed up. The Council of Europe is not an EU body at all.", "Said that a directive applies directly like a regulation. Exception: once the deadline has passed, citizens may rely on a clear directive **against the state**.", "Said that EU law makes conflicting national law void. It is only not applied."],
    abfrage: [
      ["What is the difference between a regulation and a directive?", "A regulation applies directly in all member states. A directive is binding as to the result and must be turned into national law."],
      ["Name the primary law of the EU.", "TEU, TFEU and the Charter of Fundamental Rights."],
      ["What does the principle of conferral say?", "The EU may act only where the member states have given it the power in the treaties (Art. 5 TEU)."],
      ["Who proposes EU laws and who adopts them?", "The Commission proposes; Parliament and Council adopt them together."],
      ["What happens to a national law that conflicts with EU law?", "It is not applied in that case, but it stays in force (primacy)."],
      ["Which kind of competence does the EU have for monetary policy in the euro area?", "Exclusive competence (Art. 3 TFEU)."],
    ],
  },
  eurosystem: {
    sprache: "en",
    leitfrage: "Who decides on interest rates in the euro area: the ECB, the Bundesbank or the EU?",
    kern: "The **Governing Council of the ECB** decides, the **national central banks** carry it out. The Eurosystem is the ECB plus the central banks of the euro countries. The **ESCB** includes all EU central banks.",
    quelle: "katalog",
    abschnitte: [
      { h: "ECB, Eurosystem, ESCB", b: [
        { grafik: "eurosystem" },
        { stand: "January 2026", text: "Bulgaria joined on 1 January 2026. The euro area has 21 member states, the EU has 27." },
      ] },
      { h: "Three decision-making bodies", b: [
        { tab: { kopf: ["Body", "Members", "Main task"], zeilen: [
          ["Governing Council (EZB-Rat)", "6 Executive Board members + governors of the euro area NCBs", "decides on monetary policy"],
          ["Executive Board (Direktorium)", "President, Vice-President, 4 others; **8 years, not renewable**", "implements policy, day-to-day business"],
          ["General Council (Erweiterter Rat)", "President, Vice-President, governors of **all** EU NCBs", "transitional: exists while not all EU countries have the euro"],
        ] } },
        { p: "**Voting rights rotate** in the Governing Council. The six Board members always vote. The governors share 15 votes: the five largest countries share 4, all others share 11. Everybody may always speak." },
        { frage: "Does the Bundesbank President vote in the Governing Council as Germany's representative?", antwort: "No. Governors sit there **in a personal capacity** and act for the euro area as a whole. They may not take instructions from their government." },
      ] },
      { h: "Mandate and tasks", b: [
        { schema: [
          ["Primary objective", "maintain **price stability** (Art. 127(1) TFEU)"],
          ["Secondary", "without prejudice to that, support the general economic policies in the Union"],
        ] },
        { p: "Basic tasks under Art. 127(2) TFEU: define and implement **monetary policy**, conduct **foreign-exchange operations**, hold and manage the **official foreign reserves**, promote the smooth operation of **payment systems**." },
        { p: "The Governing Council aims for **2 % inflation over the medium term**. The target is symmetric: too low is as undesirable as too high." },
      ] },
      { h: "Independence", b: [
        { p: "Art. 130 TFEU forbids the ECB and the NCBs to take instructions, and forbids governments to give them." },
        { tab: { kopf: ["Dimension", "Meaning"], zeilen: [
          ["functional", "own legal mandate: price stability"],
          ["institutional", "no instructions from governments or EU bodies"],
          ["personal", "long, secure terms: Board 8 years, governors at least 5"],
          ["financial", "own budget and capital; **no monetary financing** of states (Art. 123 TFEU)"],
        ] } },
        { p: "Why independent? Politicians face elections and may prefer low interest rates now and inflation later (**time inconsistency**). In return the ECB must be **accountable**: it explains decisions, publishes accounts and reports to the European Parliament." },
      ] },
      { h: "Capital key", b: [
        { p: "The national central banks own the ECB. Their share depends **half on population and half on GDP**. It is adjusted every five years. The key matters for profits and losses, but not for votes on monetary policy." },
      ] },
    ],
    fallen: ["Mixed up the ESCB (all EU countries) and the Eurosystem (euro countries only).", "Mixed up the European Council, the Council of the EU and the Governing Council.", "Called full employment an equal goal of the ECB. That is the Fed's dual mandate."],
    abfrage: [
      ["What is the difference between the Eurosystem and the ESCB?", "Eurosystem: ECB + NCBs of the euro countries. ESCB: ECB + NCBs of all EU countries."],
      ["Who decides on monetary policy?", "The Governing Council of the ECB."],
      ["What is the primary objective of the Eurosystem and where is it laid down?", "Price stability, Art. 127(1) TFEU."],
      ["Name the four dimensions of central bank independence.", "Functional, institutional, personal, financial."],
      ["What does Art. 123 TFEU prohibit?", "Monetary financing: overdrafts or credit to governments and direct purchases of their debt."],
      ["How is the ECB capital key calculated?", "Equal weights for a country's share in population and in GDP."],
    ],
  },

  geldpolitik: {
    sprache: "en",
    leitfrage: "How does a decision in Frankfurt reach the price of bread?",
    kern: "The ECB sets the interest rate at which banks can park or borrow central bank money. This moves market rates, then lending and spending, and finally prices. It takes **long and variable** time.",
    quelle: "standard",
    abschnitte: [
      { h: "The three key interest rates", b: [
        { tab: { kopf: ["Rate", "What it is", "Role"], zeilen: [
          ["Marginal lending facility (Spitzenrefinanzierung)", "banks borrow **overnight** from the central bank", "upper bound"],
          ["Main refinancing operations (Hauptrefinanzierung)", "weekly loans against collateral, maturity one week", "middle"],
          ["Deposit facility (Einlagefazilität)", "banks park money **overnight**", "lower bound, **today the key steering rate**"],
        ] } },
        { stand: "from 23 December 2026", text: "Deposit facility 2.75 %, main refinancing 2.90 %, marginal lending 3.15 %." },
        { p: "The two facilities form a **corridor** around the overnight market rate (€STR). No bank borrows at more than the lending rate, and no bank lends for less than the deposit rate. At the moment the €STR is even slightly **below** the deposit rate, because money market funds and other non-banks have no access to the facility and accept a little less." },
        { frage: "Banks hold large excess reserves. Close to which key rate is the overnight market rate?", antwort: "Close to the **deposit facility rate**. With plenty of reserves, hardly anyone needs to borrow. That is why this rate steers the market." },
      ] },
      { h: "Instruments", b: [
        { tab: { kopf: ["Instrument", "How it works"], zeilen: [
          ["Open market operations", "MRO (one week), LTRO (three months), fine-tuning"],
          ["Standing facilities", "marginal lending, deposit facility: at the initiative of the bank"],
          ["Minimum reserves", "banks must hold 1 % of certain liabilities on average over a maintenance period; not remunerated"],
          ["Asset purchases", "buy bonds to lower long-term rates (quantitative easing)"],
          ["Forward guidance", "communicate the future path to steer expectations"],
        ] } },
        { stand: "December 2026", text: "The minimum reserve ratio is 1 %. An increase to 2 % has been discussed in the Governing Council; check the current value." },
      ] },
      { h: "Transmission", b: [
        { grafik: "transmission" },
        { p: "The chain runs through several **channels** at once:" },
        { liste: ["**Interest rate:** loans cost more, saving pays more.", "**Credit:** banks become more careful and lend less.", "**Exchange rate:** the euro tends to appreciate, which dampens exports and makes imports cheaper.", "**Asset prices:** shares and houses tend to lose value, people feel poorer and spend less.", "**Expectations:** if people trust the 2 % target, wages and prices follow it."] },
      ] },
      { h: "Limits", b: [
        { liste: ["**Effective lower bound:** rates cannot go far below zero, because people would hold cash.", "**Supply shocks:** if energy becomes expensive, higher rates fight inflation but also slow the economy.", "**One rate for 21 countries:** it may be too high for one and too low for another."] },
      ] },
    ],
    fallen: ["Called the main refinancing rate the steering rate. Today it is the deposit facility rate.", "Forgot the time lag: the full effect takes well over a year.", "Said that the ECB sets loan rates of banks. It only influences them."],
    abfrage: [
      ["Name the three key interest rates from high to low.", "Marginal lending facility, main refinancing operations, deposit facility."],
      ["Which rate steers the monetary policy stance today?", "The deposit facility rate."],
      ["What are standing facilities?", "Overnight borrowing and depositing with the central bank at the initiative of banks."],
      ["Describe the interest rate channel.", "Higher key rates → higher market and loan rates → less investment and consumption → less demand → lower price pressure."],
      ["Why is there a lower bound for interest rates?", "If rates were very negative, people and banks would switch to cash."],
    ],
  },

  bundesbank: {
    leitfrage: "Wozu gibt es die Bundesbank noch, wenn in Frankfurt auch die EZB sitzt?",
    kern: "Die Bundesbank ist die Zentralbank der Bundesrepublik und **Teil des Eurosystems**. Sie entscheidet im EZB-Rat mit, setzt die Geldpolitik in Deutschland um, sorgt für Bargeld und Zahlungsverkehr und wirkt an der Bankenaufsicht mit.",
    quelle: "katalog",
    abschnitte: [
      { h: "Der Weg zur Bundesbank", b: [
        { schema: [
          ["1876 Reichsbank", "Zentralbank des Deutschen Reichs, später von der Regierung abhängig"],
          ["1923 Hyperinflation", "Staatsausgaben werden über die Notenpresse finanziert"],
          ["1948 Währungsreform", "D-Mark; Bank deutscher Länder und Landeszentralbanken als zweistufiges System"],
          ["1957 Deutsche Bundesbank", "gegründet am 1. August 1957, unabhängig von Weisungen der Regierung"],
          ["1999 Euro", "Geldpolitik geht auf das Eurosystem über"],
          ["2002 Bargeld und Reform", "Euro-Bargeld; einheitlicher Vorstand statt Zentralbankrat"],
        ] },
        { p: "Die Inflationserfahrungen erklären, warum die Unabhängigkeit in Deutschland so stark verankert wurde. Sie wurde später zum Vorbild für die EZB." },
      ] },
      { h: "Rechtsgrundlagen und Aufbau", b: [
        { tab: { kopf: ["Frage", "Antwort", "Fundstelle"], zeilen: [
          ["Warum gibt es sie?", "Der Bund errichtet eine Währungs- und Notenbank als Bundesbank", "Art. 88 GG"],
          ["Was ist sie?", "bundesunmittelbare juristische Person des öffentlichen Rechts", "§ 2 BBankG"],
          ["Welche Aufgaben?", "integraler Bestandteil des ESZB; vorrangig Preisstabilität", "§ 3 BBankG"],
          ["Wer leitet sie?", "Vorstand: Präsident, Vizepräsident, vier weitere Mitglieder", "§ 7 BBankG"],
          ["Ist sie frei?", "unabhängig von Weisungen der Bundesregierung", "§ 12 BBankG"],
        ] } },
        { p: "Die Vorstandsmitglieder bestellt der **Bundespräsident**. Präsident, Vizepräsident und ein weiteres Mitglied werden von der **Bundesregierung** vorgeschlagen, die übrigen drei vom **Bundesrat** im Einvernehmen mit der Bundesregierung. Die Amtszeit beträgt in der Regel acht, mindestens fünf Jahre." },
        { p: "Unter der Zentrale in Frankfurt arbeiten neun **Hauptverwaltungen** und die **Filialen**, die vor allem Bargeld bearbeiten. Die Hochschule liegt in Hachenburg." },
      ] },
      { h: "Fünf Kerngeschäftsfelder", b: [
        { tab: { kopf: ["Feld", "Was macht die Bundesbank?"], zeilen: [
          ["Geldpolitik", "Stimme im EZB-Rat, Umsetzung, volkswirtschaftliche Analyse"],
          ["Finanz- und Währungssystem", "Finanzstabilität überwachen, Währungsreserven halten"],
          ["Bankenaufsicht", "laufende Überwachung der Institute"],
          ["Unbarer Zahlungsverkehr", "Systeme des Eurosystems mit betreiben"],
          ["Bargeld", "Banknoten und Münzen in Umlauf bringen, prüfen, Falschgeld bekämpfen"],
        ] } },
        { p: "Dazu ist sie **Hausbank des Staates** (Fiscal Agent): Sie führt Konten und wickelt Auktionen von Bundeswertpapieren ab, gibt dem Staat aber **keinen Kredit**." },
        { frage: "Darf die Bundesbank Bundesanleihen direkt vom Bund kaufen?", antwort: "Nein. Der unmittelbare Erwerb am **Primärmarkt** ist durch Art. 123 AEUV verboten. Käufe am **Sekundärmarkt** sind unter engen Voraussetzungen möglich." },
      ] },
      { h: "Woher kommt der Bundesbankgewinn?", b: [
        { p: "Vor allem aus Zinsen auf Wertpapiere und Refinanzierungskredite, während Banknoten unverzinst sind (**Seigniorage**). Steigen die Zinsen auf Einlagen der Banken schneller als die Erträge alter Anleihen, macht eine Zentralbank Verlust. Ihre Handlungsfähigkeit hängt davon nicht ab, denn sie muss **keinen Gewinn** erzielen." },
      ] },
    ],
    fallen: ["Bundesbank lege die Leitzinsen fest. Sie hat eine Stimme im EZB-Rat, wenn sie nach der Rotation stimmberechtigt ist.", "Bundesbank gehöre den Banken. Das Grundkapital steht dem Bund zu (§ 2 BBankG).", "Bank deutscher Länder und Reichsbank vertauscht."],
    abfrage: [
      ["Wann wurde die Deutsche Bundesbank gegründet, und was war ihr Vorläufer?", "1957. Vorläufer war das System aus Bank deutscher Länder (1948) und Landeszentralbanken."],
      ["Welcher Artikel des Grundgesetzes ist ihre Grundlage?", "Art. 88 GG."],
      ["Wie viele Mitglieder hat der Vorstand, und wer bestellt sie?", "Sechs. Der Bundespräsident bestellt sie auf Vorschlag von Bundesregierung bzw. Bundesrat."],
      ["Nenne die fünf Kerngeschäftsfelder.", "Geldpolitik, Finanz- und Währungssystem, Bankenaufsicht, unbarer Zahlungsverkehr, Bargeld."],
      ["Was ist Seigniorage?", "Der Gewinn, der aus der Schaffung von Zentralbankgeld entsteht."],
    ],
  },

  bargeld: {
    sprache: "en",
    leitfrage: "How does a cash machine know that it needs more notes before Christmas?",
    kern: "It does not. Somebody **forecasts** the demand. Cash logistics means having the right notes in the right place at the right time, while tying up as little money and risk as possible.",
    quelle: "katalog",
    abschnitte: [
      { h: "The basic idea of logistics", b: [
        { p: "Logistics plans and controls the flow of goods **and** information. Its goal is often put as the **six Rs**: the right goods, in the right quantity, in the right quality, at the right place, at the right time, at the right cost." },
        { tab: { kopf: ["Concept", "With cash"], zeilen: [
          ["Push", "notes are delivered according to a forecast"],
          ["Pull", "notes are delivered when a branch orders them"],
          ["Safety stock", "extra notes for unexpected demand"],
          ["Bundling", "one tour serves many branches"],
        ] } },
        { p: "There is a **trade-off**. A large stock avoids empty machines, but it earns no interest and has to be insured and guarded. Small stocks mean more trips." },
      ] },
      { h: "The cash cycle", b: [
        { schema: [
          ["Issue", "Bundesbank branches pay out notes to commercial banks"],
          ["Circulation", "cash machines and counters → customers → shops"],
          ["Return", "shops → cash-in-transit companies → banks → Bundesbank"],
          ["Processing", "machines count every note and check authenticity and fitness; worn notes are destroyed"],
          ["Re-issue", "good notes go back into circulation"],
        ] },
        { p: "Banks may also pay out notes again themselves (**recycling**). They must first check them for authenticity and fitness, normally with machines that have been tested for this." },
        { frage: "What must a bank do with a note it believes to be counterfeit?", antwort: "**Withhold it** and pass it on to the authorities (§ 36 BBankG). The customer gets no compensation." },
      ] },
      { h: "Legal basis", b: [
        { p: "Only the ECB may **authorise** the issue of euro banknotes (Art. 128 TFEU); the ECB and the national central banks issue them. Euro banknotes are the only unrestricted **legal tender** (gesetzliches Zahlungsmittel, § 14 BBankG). Coins are limited: nobody has to accept more than 50 in one payment." },
        { p: "In Germany the **Bundesbank** issues the notes. **Coins** are issued by the Federal Government; the Bundesbank only puts them into circulation. The ECB approves the volume of coins." },
      ] },
      { h: "Planning and supply", b: [
        { p: "Demand for cash has a **pattern**: it rises before weekends, public holidays and Christmas. Forecasts use this pattern. On top, central banks hold reserves for crises, when many people want cash at the same time." },
        { stand: "Bundesbank study, 2025", text: "Cash was used in 45 % of all payments in Germany, cashless instruments in 55 %. In 2023 cash still had 51 %." },
      ] },
    ],
    fallen: ["Said that the Bundesbank issues euro coins in its own right. That is the Federal Government.", "Push and pull mixed up. Pull starts with an order.", "Said that a bank may simply hand a counterfeit note back."],
    abfrage: [
      ["Name the six Rs of logistics.", "Right goods, quantity, quality, place, time and cost."],
      ["Describe the cash cycle in five steps.", "Issue, circulation, return, processing, re-issue."],
      ["Who authorises the issue of euro banknotes?", "The ECB alone (Art. 128 TFEU)."],
      ["Who issues euro coins in Germany?", "The Federal Government. The ECB approves the volume."],
      ["Why not simply keep a very large stock of cash?", "It earns no interest and costs money for guarding, insurance and storage."],
    ],
  },
  zahlungsverkehr: {
    sprache: "en",
    leitfrage: "What really happens between your click on 'Pay' and the money arriving?",
    kern: "Banks do not send money, they send **messages**. They debit one account, credit another, and settle the difference between themselves in **central bank money**.",
    quelle: "katalog",
    abschnitte: [
      { h: "Cash, semi-cash, cashless", b: [
        { tab: { kopf: ["Type", "Who uses an account?", "Example"], zeilen: [
          ["Cash (bar)", "neither side", "paying with notes in a shop"],
          ["Semi-cash (halbbar)", "one side", "paying cash into somebody else's account"],
          ["Cashless (unbar)", "both sides", "credit transfer, card, direct debit"],
        ] } },
        { p: "With cash, the money moves the moment you hand it over. Without cash, only claims on banks change. How notes and coins reach the shops is explained in the chapter on cash logistics." },
      ] },
      { h: "Cashless instruments", b: [
        { tab: { kopf: ["Instrument", "Who starts it?", "Key point"], zeilen: [
          ["Credit transfer (Überweisung)", "**payer**", "**push** payment; one working day in SEPA"],
          ["Instant transfer (Echtzeitüberweisung)", "payer", "within 10 seconds, day and night"],
          ["Direct debit (Lastschrift)", "**payee**", "**pull** payment; needs a mandate"],
          ["Card payment (Kartenzahlung)", "payee's terminal", "debit card: account charged at once; credit card: collected later"],
        ] } },
        { tab: { kopf: ["SEPA direct debit", "Core (Basislastschrift)", "B2B (Firmenlastschrift)"], zeilen: [
          ["For whom", "consumers and firms", "firms only"],
          ["Refund with mandate", "**8 weeks**, no reason needed", "none"],
          ["Without mandate", "**13 months**", "13 months"],
        ] } },
        { p: "Euro area banks have had to **receive** instant payments since January 2025 and to **send** them since October 2025, at no higher price than a normal transfer. They also check whether name and IBAN match (**Verification of Payee**)." },
        { frage: "A gym collects a wrong amount by direct debit, although you signed a mandate. What can you do?", antwort: "Ask your bank for a refund within **8 weeks**, without giving reasons. You still owe the gym what the contract says." },
      ] },
      { h: "Four corners of a payment", b: [
        { grafik: "zahlung" },
        { p: "**Clearing** means exchanging and netting the payment messages. **Settlement** means the final transfer of money between banks." },
        { beispiel: { titel: "Netting two banks", sv: "Customers of bank A send 700 to bank B. Customers of bank B send 550 to bank A.", schritte: [
          ["Gross settlement: two transfers, 700 and 550. Liquidity needed is high, risk is low."],
          ["Net settlement: only the difference is paid.", R`700 - 550 = 150`],
          ["A pays B 150. This saves liquidity, but if A fails before settlement, B is exposed."],
        ] } },
      ] },
      { h: "Systems of the Eurosystem", b: [
        { tab: { kopf: ["System", "Purpose"], zeilen: [
          ["T2", "large-value payments in central bank money, one by one in real time (**RTGS**)"],
          ["TIPS", "instant payments, 24/7"],
          ["T2S", "securities against cash (delivery versus payment)"],
          ["ECMS", "collateral management for monetary policy loans"],
        ] } },
        { p: "Together these are the **TARGET Services**." },
      ] },
      { h: "The digital euro", b: [
        { p: "A digital euro would be **central bank money for everyone** in electronic form, alongside cash. Today only banks have digital central bank money. A **holding limit** is meant to prevent people from moving their deposits out of banks." },
        { stand: "December 2026", text: "The Council and the European Parliament have reached a political agreement; formal adoption is still pending. The ECB aims for a first issuance in 2029." },
      ] },
    ],
    fallen: ["Clearing and settlement mixed up.", "Said that a transfer can be refunded for 8 weeks. That applies to the core direct debit.", "Called the digital euro a cryptocurrency. It would be a claim on the central bank."],
    abfrage: [
      ["Push or pull: credit transfer and direct debit?", "Credit transfer = push (payer starts). Direct debit = pull (payee starts)."],
      ["How long can a consumer reclaim a SEPA core direct debit with a mandate?", "8 weeks, without giving reasons. Without a mandate 13 months."],
      ["What is the difference between clearing and settlement?", "Clearing: exchange and netting of messages. Settlement: final transfer of funds between banks."],
      ["What is RTGS, and which system uses it?", "Real-time gross settlement: each payment is settled individually and finally. T2."],
      ["What is the advantage and the risk of net settlement?", "It saves liquidity, but there is credit risk until settlement."],
      ["How would a digital euro differ from money in your current account?", "It would be central bank money, so no claim on a commercial bank."],
    ],
  },
};
