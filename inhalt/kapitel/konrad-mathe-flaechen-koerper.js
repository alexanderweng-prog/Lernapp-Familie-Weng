kapitel({
  id: "konrad-mathe-flaechen-koerper",
  fuer: ["konrad"],
  fach: "Mathe",
  titel: "Flächen und Körper",
  icon: "📐",
  karten: [
    { titel: "Geraden", zeige: "g ∥ h     g ⊥ k", text: "Parallele Geraden haben überall denselben Abstand und schneiden sich nie: g ∥ h.\nSenkrechte Geraden bilden einen rechten Winkel (90°): g ⊥ k.", merksatz: "∥ heißt parallel, ⊥ heißt senkrecht." },
    { titel: "Koordinatensystem", zeige: "P(3 | 5)", text: "Vom Ursprung aus gehst du zuerst 3 Einheiten nach rechts (x-Achse), dann 5 nach oben (y-Achse).", merksatz: "Erst nach rechts, dann nach oben." },
    { titel: "Umfang", zeige: "U = 2 · (a + b)", text: "Der Umfang ist die Länge des Randes.\nRechteck mit a = 6 cm und b = 4 cm: U = 2 · (6 + 4) = 20 cm\nBeim Quadrat gilt U = 4 · a.", merksatz: "Umfang: einmal außen herum. Einheit cm, m …" },
    { titel: "Flächeninhalt", zeige: "A = a · b", text: "Der Flächeninhalt sagt, wie viele Einheitsquadrate hineinpassen.\nRechteck mit a = 6 cm und b = 4 cm: A = 6 · 4 = 24 cm²\nVon einer Flächeneinheit zur nächsten rechnest du mit 100: 1 m² = 100 dm².", merksatz: "Fläche: Einheit mit hoch 2, Umrechnungszahl 100." },
    { titel: "Quader und Würfel", zeige: "V = a · b · c", text: "Ein Quader hat 8 Ecken, 12 Kanten und 6 Flächen. Beim Würfel sind alle Kanten gleich lang.\nVolumen mit 5 cm, 3 cm und 2 cm: V = 5 · 3 · 2 = 30 cm³", merksatz: "Volumen: Länge mal Breite mal Höhe." }
  ],
  uebungen: [
    { typ: "zahl", frage: "Ein Rechteck ist 8 cm lang und 5 cm breit. Wie groß ist der Umfang?", rechnung: "2*(8+5)", antwort: 26, einheit: "cm", erklaerung: "U = 2 · (8 + 5) = 2 · 13 = 26." },
    { typ: "zahl", frage: "Ein Rechteck ist 8 cm lang und 5 cm breit. Wie groß ist der Flächeninhalt?", rechnung: "8*5", antwort: 40, einheit: "cm²", erklaerung: "A = 8 · 5 = 40." },
    { typ: "zahl", frage: "Ein Quadrat hat die Seitenlänge 7 cm. Wie groß ist der Umfang?", rechnung: "4*7", antwort: 28, einheit: "cm", erklaerung: "Alle vier Seiten sind gleich lang: 4 · 7 = 28." },
    { typ: "zahl", frage: "Ein Quadrat hat die Seitenlänge 9 cm. Wie groß ist der Flächeninhalt?", rechnung: "9*9", antwort: 81, einheit: "cm²", erklaerung: "A = 9 · 9 = 81." },
    { typ: "wort", frage: "Zwei Geraden haben überall denselben Abstand. Wie liegen sie zueinander?", antwort: "parallel", grossKleinEgal: true, erklaerung: "Parallele Geraden schneiden sich nie." },
    { typ: "auswahl", frage: "Zwei Geraden schneiden sich im rechten Winkel. Wie heißt das?", optionen: ["senkrecht zueinander", "parallel zueinander", "waagerecht zueinander"], richtig: 0, erklaerung: "Rechter Winkel heißt 90°, das Zeichen ist ⊥." },
    { typ: "zahl", frage: "Wie viele Kanten hat ein Quader?", rechnung: "3*4", antwort: 12, erklaerung: "4 unten, 4 oben und 4 senkrechte: zusammen 12." },
    { typ: "zahl", frage: "Wie viele Ecken hat ein Würfel?", rechnung: "2*4", antwort: 8, erklaerung: "4 unten und 4 oben." },
    { typ: "zahl", frage: "Ein Rechteck hat den Flächeninhalt 48 cm² und ist 8 cm lang. Wie breit ist es?", rechnung: "48/8", antwort: 6, einheit: "cm", schwierigkeit: 2, erklaerung: "8 · b = 48, also b = 48 : 8 = 6." },
    { typ: "zahl", frage: "Ein Rechteck hat den Umfang 30 cm und ist 9 cm lang. Wie breit ist es?", rechnung: "30/2-9", antwort: 6, einheit: "cm", schwierigkeit: 2, erklaerung: "Länge und Breite sind zusammen 30 : 2 = 15. 15 − 9 = 6." },
    { typ: "zahl", frage: "Wandle in dm² um.", zeige: "3 m²", rechnung: "3*100", antwort: 300, einheit: "dm²", schwierigkeit: 2, erklaerung: "1 m² = 10 dm · 10 dm = 100 dm², also 3 · 100 = 300." },
    { typ: "zahl", frage: "Wandle in mm² um.", zeige: "5 cm²", rechnung: "5*100", antwort: 500, einheit: "mm²", schwierigkeit: 2, erklaerung: "1 cm² = 100 mm², also 5 · 100 = 500." },
    { typ: "zahl", frage: "Ein Quader ist 6 cm lang, 4 cm breit und 3 cm hoch. Wie groß ist das Volumen?", rechnung: "6*4*3", antwort: 72, einheit: "cm³", schwierigkeit: 2, erklaerung: "V = 6 · 4 · 3 = 24 · 3 = 72." },
    { typ: "mehrfach", frage: "Welche Vierecke haben immer vier rechte Winkel?", optionen: ["Rechteck", "Quadrat", "Raute", "Parallelogramm"], richtig: [0, 1], schwierigkeit: 2, erklaerung: "Raute und Parallelogramm können auch schief sein." },
    { typ: "auswahl", frage: "Wie kommst du vom Ursprung zum Punkt?", zeige: "P(2 | 7)", optionen: ["2 nach rechts, 7 nach oben", "7 nach rechts, 2 nach oben", "2 nach oben, 7 nach links"], richtig: 0, schwierigkeit: 2, erklaerung: "Die erste Zahl gehört zur x-Achse (rechts), die zweite zur y-Achse (oben)." },
    { typ: "zahl", frage: "Aus einem Rechteck von 10 cm mal 6 cm wird an einer Ecke ein Rechteck von 4 cm mal 2 cm herausgeschnitten. Wie groß ist die Fläche, die übrig bleibt?", rechnung: "10*6-4*2", antwort: 52, einheit: "cm²", schwierigkeit: 3, erklaerung: "10 · 6 = 60 und 4 · 2 = 8. 60 − 8 = 52." },
    { typ: "zahl", frage: "Ein Garten ist 12 m lang und 8 m breit. Ringsum kommt ein Zaun, nur das 3 m breite Tor bleibt frei. Wie viele Meter Zaun braucht man?", rechnung: "2*(12+8)-3", antwort: 37, einheit: "m", schwierigkeit: 3, erklaerung: "U = 2 · (12 + 8) = 40. Ohne Tor: 40 − 3 = 37." },
    { typ: "zahl", frage: "Ein Quadrat hat den Umfang 36 cm. Wie groß ist sein Flächeninhalt?", rechnung: "(36/4)*(36/4)", antwort: 81, einheit: "cm²", schwierigkeit: 3, erklaerung: "Seitenlänge: 36 : 4 = 9. Flächeninhalt: 9 · 9 = 81." }
  ],
  sortieren: [
    { titel: "Länge, Fläche oder Volumen?", kategorien: [
      { name: "Länge", begriffe: ["cm", "km", "Umfang", "Kante"] },
      { name: "Flächeninhalt", begriffe: ["cm²", "m²", "Hektar", "a · b"] },
      { name: "Volumen", begriffe: ["cm³", "m³", "Liter", "a · b · c"] }
    ] }
  ]
});
