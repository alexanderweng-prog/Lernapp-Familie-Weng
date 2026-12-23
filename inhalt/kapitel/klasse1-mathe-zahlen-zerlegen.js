kapitel({
  id: "klasse1-mathe-zahlen-zerlegen",
  fuer: ["clara", "elise"],
  fach: "Mathe",
  titel: "Zahlen zerlegen",
  icon: "🧩",
  karten: [
    { titel: "Zerlegen", zeige: "🔵🔵🔵🔴🔴\n5 = 3 + 2", text: "5 ist 3 und 2.", vorlesen: "Du kannst eine Zahl in zwei Teile zerlegen. Fünf Punkte: Drei sind blau und zwei sind rot. Fünf ist drei und zwei." },
    { titel: "Viele Wege", zeige: "5 = 4 + 1\n5 = 3 + 2\n5 = 5 + 0", text: "Es gibt viele Wege.", vorlesen: "Eine Zahl kannst du verschieden zerlegen. Fünf ist vier und eins. Fünf ist auch drei und zwei. Und fünf ist fünf und null." },
    { titel: "Freunde der 10", zeige: "9 + 1\n8 + 2\n7 + 3\n6 + 4\n5 + 5", text: "Zusammen immer 10.", vorlesen: "Diese Zahlen sind Freunde. Zusammen sind sie immer zehn. Neun und eins. Acht und zwei. Sieben und drei. Sechs und vier. Fünf und fünf." }
  ],
  uebungen: [
    { typ: "zahl", frage: "Wie viele sind rot?", zeige: "🔵🔵🔴🔴", vorlesen: "Vier Punkte. Zwei sind blau. Wie viele sind rot?", rechnung: "4-2", antwort: 2, erklaerung: "4 = 2 + 2" },
    { typ: "zahl", frage: "Welche Zahl fehlt?", zeige: "🔵🔵🔵🔵🔴\n5 = 4 + ?", vorlesen: "Fünf ist vier und wie viel?", rechnung: "5-4", antwort: 1, erklaerung: "5 = 4 + 1" },
    { typ: "zahl", frage: "Welche Zahl fehlt?", zeige: "🔵🔵🔵🔴🔴\n🔴\n6 = 3 + ?", vorlesen: "Sechs ist drei und wie viel?", rechnung: "6-3", antwort: 3, erklaerung: "6 = 3 + 3" },
    { typ: "zahl", frage: "Welche Zahl fehlt?", zeige: "🔵🔵🔵🔵🔵\n🔴🔴\n7 = 5 + ?", vorlesen: "Sieben ist fünf und wie viel?", rechnung: "7-5", antwort: 2, erklaerung: "7 = 5 + 2" },
    { typ: "zahl", frage: "Welche Zahl fehlt?", zeige: "🔵🔵🔵🔵🔵\n🔴🔴🔴🔴\n9 = 5 + ?", vorlesen: "Neun ist fünf und wie viel?", rechnung: "9-5", antwort: 4, erklaerung: "9 = 5 + 4" },
    { typ: "auswahl", frage: "Was ist zusammen 5?", vorlesen: "Was ist zusammen fünf? Vier und eins, oder drei und eins?", optionen: ["4 + 1", "3 + 1"], richtig: 0, erklaerung: "4 + 1 = 5" },
    { typ: "zahl", frage: "Welche Zahl fehlt?", zeige: "4 = 3 + ?", vorlesen: "Vier ist drei und wie viel?", rechnung: "4-3", antwort: 1, erklaerung: "4 = 3 + 1" },
    { typ: "zahl", frage: "Welche Zahl fehlt?", zeige: "8 = 6 + ?", vorlesen: "Acht ist sechs und wie viel?", rechnung: "8-6", antwort: 2, schwierigkeit: 2, erklaerung: "8 = 6 + 2" },
    { typ: "zahl", frage: "Welche Zahl fehlt?", zeige: "10 = 9 + ?", vorlesen: "Zehn ist neun und wie viel?", rechnung: "10-9", antwort: 1, schwierigkeit: 2, erklaerung: "10 = 9 + 1" },
    { typ: "zahl", frage: "Welche Zahl fehlt?", zeige: "10 = 6 + ?", vorlesen: "Zehn ist sechs und wie viel?", rechnung: "10-6", antwort: 4, schwierigkeit: 2, erklaerung: "10 = 6 + 4" },
    { typ: "auswahl", frage: "Was ist zusammen 10?", vorlesen: "Welche Zahlen sind zusammen zehn? Sieben und zwei, acht und zwei, oder sechs und drei?", optionen: ["7 + 2", "8 + 2", "6 + 3"], richtig: 1, schwierigkeit: 2, erklaerung: "8 + 2 = 10" },
    { typ: "auswahl", frage: "Was passt nicht zur 7?", vorlesen: "Eine Aufgabe ist nicht sieben. Welche? Vier und drei, sechs und eins, oder fünf und drei?", optionen: ["4 + 3", "6 + 1", "5 + 3"], richtig: 2, schwierigkeit: 2, erklaerung: "5 + 3 = 8", erklaerungVorlesen: "Fünf und drei sind acht, nicht sieben." },
    { typ: "zahl", frage: "Wie viele sind im Korb?", zeige: "🍎🍎🍎\n🧺 ?", vorlesen: "Du hast acht Äpfel. Drei liegen auf dem Tisch. Die anderen sind im Korb. Wie viele sind im Korb?", rechnung: "8-3", antwort: 5, schwierigkeit: 2, erklaerung: "8 = 3 + 5" }
  ]
});
