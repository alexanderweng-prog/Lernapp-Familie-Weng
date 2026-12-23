kapitel({
  id: "mira-mathe-zahlen-bis-million",
  fuer: ["mira"],
  fach: "Mathe",
  titel: "Zahlen bis zur Million",
  icon: "🔭",
  karten: [
    { titel: "Stellenwerte", zeige: "352.480", text: "Jede Ziffer hat je nach Platz einen anderen Wert.\n3 Hunderttausender, 5 Zehntausender, 2 Tausender, 4 Hunderter, 8 Zehner, 0 Einer.", merksatz: "HT – ZT – T – H – Z – E: Nach drei Stellen von rechts steht ein Punkt." },
    { titel: "Nachbarzahlen", zeige: "49.999 → 50.000", text: "Der Vorgänger ist um 1 kleiner, der Nachfolger um 1 größer. Pass bei vielen Neunen auf: Nach 49.999 kommt 50.000.", merksatz: "Vorgänger: minus 1. Nachfolger: plus 1." },
    { titel: "Vergleichen", zeige: "87.654 < 123.000", text: "Zähle zuerst die Stellen: Die Zahl mit mehr Stellen ist größer. Sind es gleich viele, vergleichst du von links nach rechts.", merksatz: "Das Zeichen < oder > ist zur größeren Zahl hin offen." },
    { titel: "Runden", zeige: "46.730 ≈ 47.000", text: "Willst du auf Tausender runden, schaust du auf die Stelle rechts daneben, also auf die Hunderter. Hier steht dort eine 7, also rundest du auf.", merksatz: "Bei 0, 1, 2, 3, 4 abrunden. Bei 5, 6, 7, 8, 9 aufrunden." }
  ],
  uebungen: [
    { typ: "auswahl", frage: "Welche Ziffer steht in 583.261 an der Tausenderstelle?", optionen: ["3", "8", "2", "5"], richtig: 0, erklaerung: "5 HT, 8 ZT, 3 T, 2 H, 6 Z, 1 E." },
    { typ: "zahl", frage: "Schreibe als Zahl: 4 HT, 0 ZT, 7 T, 2 H, 0 Z, 5 E", rechnung: "400000+7000+200+5", antwort: 407205, schwierigkeit: 2, erklaerung: "Für fehlende Stellen schreibst du eine 0." },
    { typ: "zahl", frage: "Schreibe als Zahl: zweihundertdreißigtausendvierhundert", antwort: 230400, schwierigkeit: 2, erklaerung: "230 Tausender und 4 Hunderter." },
    { typ: "zahl", frage: "Wie heißt der Nachfolger von 69.999?", rechnung: "69999+1", antwort: 70000, erklaerung: "69.999 + 1 = 70.000" },
    { typ: "zahl", frage: "Wie heißt der Vorgänger von 300.000?", rechnung: "300000-1", antwort: 299999, schwierigkeit: 2, erklaerung: "300.000 − 1 = 299.999" },
    { typ: "auswahl", frage: "Welches Zeichen passt?", zeige: "98.700 ? 101.200", optionen: ["<", ">", "="], richtig: 0, erklaerung: "101.200 hat eine Stelle mehr und ist darum größer." },
    { typ: "auswahl", frage: "Welche Zahl ist am größten?", optionen: ["456.789", "465.012", "459.999", "64.999"], richtig: 1, erklaerung: "Alle bis auf 64.999 haben 4 HT. Bei den ZT ist 6 am größten." },
    { typ: "zahl", frage: "Runde 38.462 auf Tausender.", antwort: 38000, erklaerung: "An der Hunderterstelle steht 4, also abrunden." },
    { typ: "zahl", frage: "Runde 74.561 auf Zehntausender.", antwort: 70000, schwierigkeit: 2, erklaerung: "An der Tausenderstelle steht 4, also abrunden." },
    { typ: "zahl", frage: "Runde 295.800 auf Zehntausender.", antwort: 300000, schwierigkeit: 3, erklaerung: "An der Tausenderstelle steht 5, also aufrunden. Aus 29 ZT werden 30 ZT." },
    { typ: "zahl", frage: "Rechne im Kopf: 240.000 + 60.000", rechnung: "240000+60000", antwort: 300000, erklaerung: "24 ZT + 6 ZT = 30 ZT" },
    { typ: "zahl", frage: "Rechne im Kopf: 1.000.000 − 250.000", rechnung: "1000000-250000", antwort: 750000, schwierigkeit: 2, erklaerung: "1.000 T − 250 T = 750 T" },
    { typ: "zahl", frage: "Wie viele Tausender passen in eine Million?", rechnung: "1000000/1000", antwort: 1000, schwierigkeit: 2, erklaerung: "1.000 · 1.000 = 1.000.000" },
    { typ: "zahl", frage: "Die Zahlenfolge geht weiter. Welche Zahl kommt als Nächstes?", zeige: "180.000   195.000   210.000   ?", rechnung: "210000+15000", antwort: 225000, schwierigkeit: 3, erklaerung: "Es kommen immer 15.000 dazu." },
    { typ: "mehrfach", frage: "Welche Zahlen ergeben auf Tausender gerundet 52.000?", optionen: ["51.500", "52.499", "52.500", "51.499"], richtig: [0, 1], schwierigkeit: 3, erklaerung: "Alle Zahlen von 51.500 bis 52.499 werden zu 52.000 gerundet." },
    { typ: "zuordnen", frage: "Was gehört zusammen?", paare: [{ links: "3 ZT 5 T", rechts: "35.000" }, { links: "3 HT 5 T", rechts: "305.000" }, { links: "3 HT 5 ZT", rechts: "350.000" }], schwierigkeit: 2, erklaerung: "Achte darauf, welche Stelle leer bleibt." }
  ],
  sortieren: [
    { titel: "Auf Tausender runden", kategorien: [
      { name: "abrunden", begriffe: ["12.300", "47.499", "8.120", "63.045", "250.400", "99.250"] },
      { name: "aufrunden", begriffe: ["12.700", "47.500", "8.910", "63.650", "250.555", "99.800"] }
    ] }
  ]
});
