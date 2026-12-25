# Lernapp Familie Weng

Lernapp für vier Kinder in Süddeutschland (Baden-Württemberg): Mira (4. Klasse), Konrad (5. Klasse Gymnasium),
Clara und Elise (1. Klasse, verschiedene Schulen). Reines HTML/CSS/JS ohne Build, läuft auch per Doppelklick auf `index.html`.
Das Repo ist auf Deutsch: Texte, Namen im Code, Commits.

## Auftrag „neues Kapitel“ (Fotos von Buch, Heft oder Aufgaben)

1. **Klären:** Für welches Kind, welches Fach? Fehlt das, nachfragen. Clara und Elise nur dann dasselbe Kapitel geben,
   wenn es passt. In Deutsch haben sie wahrscheinlich eine unterschiedliche Buchstabenfolge.
2. **Fotos lesen:** Thema, Zahlenraum, Fachwörter und Rechenweg der Schule übernehmen. Unleserliches nennen, nicht raten.
3. **Eigene Aufgaben schreiben.** Keine Buchtexte, Buchaufgaben oder Buchbilder abschreiben, keine Fotos ins Repo legen
   (Urheberrecht, Namen auf Arbeitsblättern).
4. **Datei anlegen:** `inhalt/kapitel/<kind>-<fach>-<thema>.js`, danach den Namen in `inhalt/liste.js` eintragen.
5. **Prüfen:** `node werkzeuge/pruefen.js`. Lösungen zusätzlich einzeln durchgehen, das Skript erkennt keine inhaltlichen Fehler.
6. **Zeigen:** Thema, Umfang und alles Unsichere kurz zusammenfassen. Online erst nach Freigabe durch den Nutzer.

Ist ein Thema abgeschlossen, das Kapitel nicht löschen, sondern `bereich: "repetition"` setzen.

### Umfang

| | 1. Klasse (`modus: "klein"`) | ab 3. Klasse (`modus: "gross"`) |
|---|---|---|
| Lernkarten | 2–4, ein Satz | 3–6, mit Beispiel und `merksatz` |
| Übungen | 10–15 | 15–25 |
| Schwierigkeit | 1 und 2 | etwa 40 % 1, 40 % 2, 20 % 3 |
| Typen | `zahl`, `auswahl` mit 2–3 Antworten | gemischt, bevorzugt `zahl` und `wort` (nicht erratbar) |
| `sortieren` | keins (Spiel ist nicht freigeschaltet) | 1–2 Aufgaben mit je 8–14 Begriffen |

### Sprache

- Deutsche Rechtschreibung mit **ß**, Anführungszeichen „…“, nicht die Schweizer Schreibweise.
- Zahlen: 12.500 und 3,5 · Malpunkt `·`, Geteilt `:`, Minus `−` (langes Zeichen mit Leerzeichen).
- 1. Klasse: Die Kinder können kaum lesen. `frage` kurz halten, die ganze Aufgabe in `vorlesen` ausschreiben.
  Mengen mit Emojis in `zeige`, höchstens 5 pro Zeile (`\n`).
- `erklaerung` erklärt den Weg, nicht nur das Ergebnis.

## Aufbau eines Kapitels

```js
kapitel({
  id: "mira-deutsch-satzglieder",  // eindeutig, nie mehr ändern (daran hängt der Lernstand)
  fuer: ["mira"],                  // ids aus inhalt/kinder.js, auch mehrere
  fach: "Deutsch", titel: "Satzglieder", icon: "✂️",
  bereich: "aktuell",              // oder "repetition"; optional
  sprache: "en-US",                // nur wenn fremdsprachig vorgelesen werden soll; auch pro Frage möglich
  karten: [{ titel, text, merksatz, zeige, bild, vorlesen }],   // Pflicht: titel, text
  uebungen: [ ... ],
  sortieren: [{ titel, kategorien: [{ name, begriffe: [...] }] }]  // 2–4 Kisten, optional
});
```

| typ | Felder |
|---|---|
| `zahl` | `antwort` (Zahl), `einheit` optional |
| `wort` | `antwort` (Text oder Liste gültiger Texte), `grossKleinEgal` optional |
| `auswahl` | `optionen[]`, `richtig` (Index ab 0) |
| `mehrfach` | `optionen[]`, `richtig[]` |
| `zuordnen` | `paare[]: { links, rechts }` |
| `offen` | `musterloesung`; Selbstbewertung, kommt in Spielen nicht vor |

Bei jeder Frage möglich: `frage` (Pflicht), `schwierigkeit` 1–3, `erklaerung`, `zeige` (groß dargestellter Text), `bild` (Pfad, z. B.
selbst gezeichnetes SVG in `bilder/`) mit `bildtext`, `vorlesen`, `erklaerungVorlesen`, `rechnung`.

`rechnung` bei jeder Rechenaufgabe angeben (`"(8+4)*5"`, nur `+ - * / ( )`): Das Prüfskript rechnet damit die Lösung nach.
Antworten werden automatisch gemischt, die Reihenfolge spielt keine Rolle.

## Code

- `gemeinsam.js` Speicher, Prüfung, Antwortvergleich, Vorlesen (auch vom Prüfskript in Node benutzt)
- `app.js` Kinderauswahl, Übersicht, Lernkarten, Fragen, Spielablauf · `spiel.js` die Spiele selbst
- `malen.js` eigenes Tier malen oder fotografieren · `eigene.js` Formular „Eigene Themen“ (`familie_eigene_kapitel`, ids beginnen mit `eigen-`)
- Neue JS-Dateien im Hauptordner in `index.html` **und** in `server/Dockerfile` (COPY) eintragen.
- Fehlerkiste: `fortschritt.fehler`, erkannt am Aufgabentext. Wird eine Aufgabe umformuliert, fällt sie aus der Kiste.
- `inhalt/kinder.js` Kinder, Modus, Farben
- Lernstand: `localStorage`, Schlüssel `familie_kind_<id>`, pro Gerät und Adresse. Neue Schlüssel immer mit Präfix `familie_`. Bei Umbauten alte Stände weiter lesen können.
- Pfade immer relativ (`inhalt/…`, nie `/inhalt/…`): Die App läuft auf Vercel im Hauptpfad und auf dem Home-Server unter `/apps/familie/`.
- **Online heißt Home-Server:** `https://alexander-weng.com/apps/familie/`. Er holt sich `main` selbst (`server/aktualisieren.sh`), siehe `server/README.md`. Vercel läuft nur weiter, bis der Home-Server eingerichtet ist.
- Figur: `fortschritt.figur` ist `{ emoji }` oder `{ bild }` (data:-URL, selbst gemalt oder fotografiert).
- Nur Vornamen und Klasse der Kinder verwenden, keine weiteren persönlichen Angaben.
