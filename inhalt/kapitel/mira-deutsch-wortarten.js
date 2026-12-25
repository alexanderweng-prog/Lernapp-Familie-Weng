kapitel({
  id: "mira-deutsch-wortarten",
  fuer: ["mira"],
  fach: "Deutsch",
  titel: "Wortarten",
  icon: "🔤",
  karten: [
    { titel: "Nomen", zeige: "der Hund, die Freude, das Haus", text: "Nomen sind Namen für Lebewesen, Dinge, Gefühle und Gedanken. Sie werden immer großgeschrieben. Viele kannst du in die Mehrzahl setzen: der Hund – die Hunde.", merksatz: "Nomen: Artikel davor möglich, immer groß." },
    { titel: "Artikel", zeige: "der, die, das\nein, eine", text: "Artikel begleiten ein Nomen. „der, die, das“ sind bestimmte Artikel, „ein, eine“ sind unbestimmte Artikel.", merksatz: "Der Artikel verrät, dass ein Nomen folgt." },
    { titel: "Verben", zeige: "ich laufe, du läufst, er läuft", text: "Verben sagen, was jemand tut oder was geschieht. Die Form ändert sich mit der Person. Im Wörterbuch steht die Grundform: laufen.", merksatz: "Verben kannst du mit ich, du, er zusammensetzen." },
    { titel: "Adjektive", zeige: "schnell – schneller – am schnellsten", text: "Adjektive sagen, wie etwas ist. Die meisten kannst du steigern. Steht ein Adjektiv vor einem Nomen, bekommt es eine Endung: das schnelle Auto.", merksatz: "Adjektiv: Wie ist etwas?" },
    { titel: "Pronomen", zeige: "Lisa malt. Sie malt.", text: "Personalpronomen ersetzen ein Nomen: ich, du, er, sie, es, wir, ihr, sie. So musst du Namen nicht ständig wiederholen.", merksatz: "Pronomen stehen für ein Nomen." }
  ],
  uebungen: [
    { typ: "auswahl", frage: "Welche Wortart ist das?", zeige: "schnell", optionen: ["Adjektiv", "Nomen", "Verb", "Artikel"], richtig: 0, erklaerung: "Wie ist etwas? Schnell. Du kannst es steigern: schnell, schneller, am schnellsten." },
    { typ: "auswahl", frage: "Welche Wortart ist das?", zeige: "laufen", optionen: ["Verb", "Nomen", "Adjektiv", "Pronomen"], richtig: 0, erklaerung: "Was tut jemand? Ich laufe, du läufst, er läuft." },
    { typ: "auswahl", frage: "Welche Wortart ist das?", zeige: "Freundschaft", optionen: ["Nomen", "Adjektiv", "Verb", "Artikel"], richtig: 0, erklaerung: "Du kannst einen Artikel davorsetzen: die Freundschaft. Auch Dinge, die man nicht anfassen kann, sind Nomen." },
    { typ: "wort", frage: "Schreibe das Nomen auf.", zeige: "Der Vogel singt laut.", antwort: ["Vogel", "der Vogel", "Der Vogel"], erklaerung: "Das Nomen ist „Vogel“. Davor steht der Artikel „der“." },
    { typ: "wort", frage: "Schreibe das Verb auf.", zeige: "Der Vogel singt laut.", antwort: "singt", erklaerung: "Was tut der Vogel? Er singt." },
    { typ: "wort", frage: "Schreibe das Adjektiv auf.", zeige: "Die alte Katze schläft.", antwort: ["alte", "alt"], erklaerung: "Wie ist die Katze? Alt. Vor dem Nomen heißt es „alte“." },
    { typ: "wort", frage: "Wie heißt die Grundform?", zeige: "er schwimmt", antwort: "schwimmen", erklaerung: "Die Grundform endet auf -en oder -n: schwimmen." },
    { typ: "wort", frage: "Wie heißt die Mehrzahl?", zeige: "das Haus", antwort: ["die Häuser", "Häuser"], erklaerung: "das Haus – die Häuser. Aus au wird äu." },
    { typ: "wort", frage: "Steigere: hoch, …, am höchsten", antwort: "höher", schwierigkeit: 2, erklaerung: "hoch – höher – am höchsten. Das c fällt weg." },
    { typ: "wort", frage: "Steigere: gut, besser, …", antwort: ["am besten", "besten"], schwierigkeit: 2, erklaerung: "gut – besser – am besten. Dieses Adjektiv wird unregelmäßig gesteigert." },
    { typ: "wort", frage: "Welches Pronomen passt?", zeige: "Lisa spielt Geige.\n___ übt jeden Tag.", antwort: "Sie", grossKleinEgal: true, schwierigkeit: 2, erklaerung: "Lisa ist ein Mädchen, also „sie“. Am Satzanfang schreibst du es groß." },
    { typ: "wort", frage: "Mache aus dem Adjektiv ein Nomen mit -heit.", zeige: "frei", antwort: ["Freiheit", "die Freiheit"], schwierigkeit: 2, erklaerung: "frei + heit = die Freiheit. Wörter mit -heit sind Nomen und werden großgeschrieben." },
    { typ: "wort", frage: "Mache aus dem Nomen ein Adjektiv mit -lich.", zeige: "die Angst", antwort: "ängstlich", schwierigkeit: 2, erklaerung: "Angst wird zu ängstlich. Aus a wird ä, und Adjektive schreibst du klein." },
    { typ: "zahl", frage: "Wie viele Nomen stehen im Satz?", zeige: "Im Sommer fahren wir mit dem Zug ans Meer.", antwort: 3, schwierigkeit: 2, erklaerung: "Sommer, Zug und Meer. „Im“ ist nur am Satzanfang groß." },
    { typ: "mehrfach", frage: "Welche Wörter sind Adjektive?", optionen: ["mutig", "der Mut", "langsam", "rennen"], richtig: [0, 2], schwierigkeit: 2, erklaerung: "Wie ist jemand? Mutig oder langsam. „Der Mut“ ist ein Nomen, „rennen“ ein Verb." },
    { typ: "auswahl", frage: "Warum schreibst du „Lesen“ hier groß?", zeige: "Beim Lesen vergesse ich die Zeit.", optionen: ["Es wird hier als Nomen gebraucht.", "Verben schreibt man immer groß.", "Es steht am Satzanfang."], richtig: 0, schwierigkeit: 3, erklaerung: "„Beim“ heißt „bei dem“. Darin steckt ein Artikel, also wird das Verb zum Nomen: das Lesen." },
    { typ: "wort", frage: "Wie heißt die Grundform des Verbs?", zeige: "Wir aßen Pizza.", antwort: "essen", schwierigkeit: 3, erklaerung: "wir essen – wir aßen. Die Grundform heißt „essen“." },
    { typ: "zuordnen", frage: "Welche Wortart gehört dazu?", paare: [{ links: "wir", rechts: "Pronomen" }, { links: "dunkel", rechts: "Adjektiv" }, { links: "denken", rechts: "Verb" }, { links: "das Glück", rechts: "Artikel und Nomen" }], schwierigkeit: 3, erklaerung: "wir ersetzt ein Nomen, dunkel sagt wie, denken ist ein Verb, „das Glück“ besteht aus Artikel und Nomen." }
  ],
  sortieren: [
    { titel: "Welche Wortart?", kategorien: [
      { name: "Nomen", begriffe: ["TISCH", "FREUDE", "WOLKE", "GARTEN"] },
      { name: "Verb", begriffe: ["SINGEN", "TRAGEN", "HOFFEN", "BAUEN"] },
      { name: "Adjektiv", begriffe: ["LEISE", "RUND", "MUTIG", "KALT"] }
    ] }
  ]
});
