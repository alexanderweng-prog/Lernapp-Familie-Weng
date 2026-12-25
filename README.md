# Lernapp Familie Weng

Lernapp für Mira, Konrad, Clara und Elise. Oben wird gelernt, unten gespielt: Richtige Antworten bringen Energie für eine Spielrunde.

- Jedes Kind hat einen eigenen Bereich mit eigenen Kapiteln, eigenem Tier, eigenen Sternen, Rekorden und eigener Stadt.
- Clara und Elise (1. Klasse) haben einen einfachen Modus: Aufgaben werden vorgelesen, große Tasten, einfachere Spiele.
- Fehlerkiste: Falsch gelöste Aufgaben kommen nach 1, 3 und 7 Tagen wieder. Nach dreimal richtig sind sie raus.
- Klassenarbeit üben (Mira und Konrad): Themen, Anzahl und Zeit wählen, Rückmeldung erst nach dem Abgeben.
- Eigenes Tier: in der App malen oder eine Zeichnung fotografieren („Tier ändern“). Das Bild bleibt auf dem Gerät.
- Der Lernstand liegt im Browser des jeweiligen Geräts. Werden die Browserdaten gelöscht, ist er weg.

## Starten

`index.html` doppelklicken. Es braucht keine Installation.

## Neues Kapitel

In Claude Code eine Sitzung mit diesem Repo öffnen, Fotos hochladen und schreiben, für wen und welches Fach, zum Beispiel:

> Neues Kapitel für Konrad, Mathe. Fotos vom Buch im Anhang. Klassenarbeit ist am 20. Januar.

Claude schreibt daraus eigene Aufgaben. Die Regeln dafür stehen in `CLAUDE.md`. Vor der Freigabe bitte kurz durchschauen.

Von Hand geht es auch: Datei in `inhalt/kapitel` anlegen, in `inhalt/liste.js` eintragen, mit `node werkzeuge/pruefen.js` prüfen.

### Direkt in der App

Auf der Startseite unter „Eigene Themen (für Erwachsene)“ lassen sich Themen mit Lernkarten und Aufgaben anlegen. Für Vokabeln
und Kopfrechnen reicht die Schnelleingabe: pro Zeile `Frage = Antwort`. Diese Themen liegen nur im Browser des Geräts.
Für ein anderes Gerät: „Als Datei sichern“ und dort „Datei laden“. Es gibt keinen Passwortschutz, auch Kinder können den Bereich öffnen.

## Anpassen

Namen, Klassen, Farben und Modus stehen in `inhalt/kinder.js`. Welche Spiele es gibt und wie viele richtige Antworten
eine Runde kostet, steht in `app.js` unter `SPIEL_MODUS`.
