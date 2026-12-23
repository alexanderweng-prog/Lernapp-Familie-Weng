kapitel({
  id: "mira-deutsch-satzglieder",
  fuer: ["mira"],
  fach: "Deutsch",
  titel: "Satzglieder",
  icon: "✂️",
  karten: [
    { titel: "Die Umstellprobe", zeige: "Tom | spielt | am Abend | Fußball.\nAm Abend | spielt | Tom | Fußball.", text: "Ein Satz besteht aus Bausteinen, den Satzgliedern. Wörter, die beim Umstellen immer zusammenbleiben, bilden ein Satzglied. Ein Satzglied kann aus einem Wort oder aus mehreren Wörtern bestehen.", merksatz: "Was beim Umstellen zusammenbleibt, ist ein Satzglied." },
    { titel: "Das Prädikat", zeige: "Der Hund bellt.", text: "Das Prädikat sagt, was jemand tut oder was geschieht. Im Aussagesatz steht es an zweiter Stelle.\nManchmal hat es zwei Teile: Paul räumt sein Zimmer auf. (aufräumen)", merksatz: "Prädikat: Was tut jemand? Was geschieht?" },
    { titel: "Das Subjekt", zeige: "Meine Oma backt einen Kuchen.", text: "Frage: Wer oder was backt einen Kuchen? Meine Oma. Das ist das Subjekt.\nDas Subjekt muss nicht am Satzanfang stehen: Heute backt meine Oma einen Kuchen.", merksatz: "Subjekt: Wer oder was?" },
    { titel: "Die Objekte", zeige: "Ich gebe dem Hund einen Knochen.", text: "Wem gebe ich einen Knochen? Dem Hund. Das ist das Dativobjekt.\nWen oder was gebe ich dem Hund? Einen Knochen. Das ist das Akkusativobjekt.", merksatz: "Dativobjekt: Wem? – Akkusativobjekt: Wen oder was?" },
    { titel: "Zeit und Ort", zeige: "Am Montag fährt die Klasse ins Museum.", text: "Wann fährt die Klasse? Am Montag. Das ist eine Zeitangabe.\nWohin fährt die Klasse? Ins Museum. Das ist eine Ortsangabe.", merksatz: "Zeit: Wann? Wie lange? – Ort: Wo? Wohin? Woher?" }
  ],
  uebungen: [
    { typ: "wort", frage: "Schreibe das Prädikat auf.", zeige: "Meine Oma backt heute einen Kuchen.", antwort: "backt", grossKleinEgal: true, erklaerung: "Was tut die Oma? Sie backt." },
    { typ: "wort", frage: "Schreibe das Subjekt auf.", zeige: "Meine Oma backt heute einen Kuchen.", antwort: "Meine Oma", grossKleinEgal: true, erklaerung: "Wer oder was backt heute einen Kuchen? Meine Oma." },
    { typ: "auswahl", frage: "Mit welcher Frage findest du das Subjekt?", optionen: ["Wer oder was?", "Wem?", "Wen oder was?", "Wann?"], richtig: 0, erklaerung: "Nach dem Subjekt fragst du mit „Wer oder was?“." },
    { typ: "auswahl", frage: "Welches Satzglied ist „ein Buch“?", zeige: "Lena liest ein Buch.", optionen: ["Akkusativobjekt", "Dativobjekt", "Subjekt", "Prädikat"], richtig: 0, erklaerung: "Wen oder was liest Lena? Ein Buch. Also ist es das Akkusativobjekt." },
    { typ: "wort", frage: "Welches Satzglied sagt dir, wann etwas geschieht?", zeige: "Am Montag fährt die Klasse ins Museum.", antwort: "Am Montag", grossKleinEgal: true, erklaerung: "Wann fährt die Klasse ins Museum? Am Montag." },
    { typ: "wort", frage: "Welches Satzglied sagt dir, wohin es geht?", zeige: "Am Montag fährt die Klasse ins Museum.", antwort: "ins Museum", grossKleinEgal: true, erklaerung: "Wohin fährt die Klasse am Montag? Ins Museum." },
    { typ: "auswahl", frage: "An welcher Stelle steht das Prädikat im Aussagesatz?", zeige: "Heute regnet es.", optionen: ["an erster Stelle", "an zweiter Stelle", "immer am Ende"], richtig: 1, erklaerung: "Heute | regnet | es. Das Prädikat „regnet“ ist das zweite Satzglied." },
    { typ: "wort", frage: "Wie heißt das Satzglied, das sagt, was jemand tut?", antwort: ["Prädikat", "das Prädikat"], grossKleinEgal: true, erklaerung: "Das Prädikat sagt, was jemand tut oder was geschieht." },
    { typ: "zahl", frage: "Wie viele Satzglieder hat dieser Satz?", zeige: "Der kleine Hund schläft im Korb.", antwort: 3, schwierigkeit: 2, erklaerung: "Der kleine Hund | schläft | im Korb. Umgestellt: Im Korb schläft der kleine Hund." },
    { typ: "auswahl", frage: "Welches Satzglied ist „dem Kind“?", zeige: "Der Lehrer hilft dem Kind.", optionen: ["Dativobjekt", "Akkusativobjekt", "Subjekt", "Prädikat"], richtig: 0, schwierigkeit: 2, erklaerung: "Wem hilft der Lehrer? Dem Kind. Also ist es das Dativobjekt." },
    { typ: "wort", frage: "Schreibe das Akkusativobjekt auf.", zeige: "Der Vater schenkt seiner Tochter ein Fahrrad.", antwort: "ein Fahrrad", grossKleinEgal: true, schwierigkeit: 2, erklaerung: "Wen oder was schenkt der Vater seiner Tochter? Ein Fahrrad." },
    { typ: "wort", frage: "Schreibe das Dativobjekt auf.", zeige: "Der Vater schenkt seiner Tochter ein Fahrrad.", antwort: "seiner Tochter", grossKleinEgal: true, schwierigkeit: 2, erklaerung: "Wem schenkt der Vater ein Fahrrad? Seiner Tochter." },
    { typ: "auswahl", frage: "In welchem Satz wurden nur die Satzglieder umgestellt?", zeige: "Tom spielt am Abend Fußball.", optionen: ["Am Abend spielt Tom Fußball.", "Er spielt am Abend Fußball.", "Tom spielt am Abend Handball.", "Tom spielt Fußball."], richtig: 0, schwierigkeit: 2, erklaerung: "Bei der Umstellprobe bleiben alle Wörter gleich, nur die Reihenfolge ändert sich." },
    { typ: "zuordnen", frage: "Welche Frage gehört zu welchem Satzglied?", paare: [{ links: "Subjekt", rechts: "Wer oder was?" }, { links: "Dativobjekt", rechts: "Wem?" }, { links: "Akkusativobjekt", rechts: "Wen oder was?" }, { links: "Zeitangabe", rechts: "Wann?" }], schwierigkeit: 2, erklaerung: "Achte auf den Unterschied: „Wer oder was?“ fragt nach dem Subjekt, „Wen oder was?“ nach dem Akkusativobjekt." },
    { typ: "offen", frage: "Stelle den Satz zweimal um. Schreibe beide Sätze auf.", zeige: "Die Kinder bauen am Strand eine Burg.", musterloesung: "Am Strand bauen die Kinder eine Burg.\nEine Burg bauen die Kinder am Strand.", schwierigkeit: 2, erklaerung: "Das Prädikat „bauen“ bleibt immer an zweiter Stelle." },
    { typ: "mehrfach", frage: "Das Prädikat hat hier zwei Teile. Welche?", zeige: "Paul räumt sein Zimmer auf.", optionen: ["Paul", "räumt", "sein Zimmer", "auf"], richtig: [1, 3], schwierigkeit: 3, erklaerung: "Das Verb heißt „aufräumen“. Im Satz wird es geteilt: räumt … auf." },
    { typ: "wort", frage: "Schreibe das Subjekt auf.", zeige: "Im Garten blüht seit gestern eine rote Rose.", antwort: "eine rote Rose", grossKleinEgal: true, schwierigkeit: 3, erklaerung: "Wer oder was blüht im Garten? Eine rote Rose. Das Subjekt steht hier am Ende." },
    { typ: "zahl", frage: "Wie viele Satzglieder hat dieser Satz? Ein zweiteiliges Prädikat zählt als eines.", zeige: "Gestern hat mein Bruder seinem Freund ein Spiel geliehen.", antwort: 5, schwierigkeit: 3, erklaerung: "Gestern | hat … geliehen | mein Bruder | seinem Freund | ein Spiel." }
  ],
  sortieren: [
    { titel: "Zeit oder Ort?", kategorien: [
      { name: "Zeit (Wann?)", begriffe: ["am Morgen", "am Montag", "im Winter", "nach der Schule", "um drei Uhr", "heute"] },
      { name: "Ort (Wo? Wohin?)", begriffe: ["im Garten", "hinter dem Haus", "auf dem Dach", "in der Schule", "nach Hamburg", "unter dem Tisch"] }
    ] }
  ]
});
