// Prüft alle Kapitel: node werkzeuge/pruefen.js
// Kontrolliert Aufbau, Kinder, doppelte ids, Dateiliste, Bilder und rechnet Aufgaben mit „rechnung“ nach.
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const wurzel = path.join(__dirname, "..");
globalThis.window = globalThis;
const laden = (datei) => vm.runInThisContext(fs.readFileSync(path.join(wurzel, datei), "utf8"), { filename: datei });
laden("gemeinsam.js"); laden("inhalt/kinder.js"); laden("inhalt/liste.js");
const { kapitelListe, pruefeKapitel, leseZahl } = window.Lernapp;
const kinder = window.KINDER.map(k => k.id);
const fehler = [], ids = new Set();

const vorhanden = fs.readdirSync(path.join(wurzel, "inhalt/kapitel")).filter(d => d.endsWith(".js")).map(d => d.slice(0, -3));
for (const d of vorhanden) if (!window.KAPITEL_DATEIEN.includes(d)) fehler.push(`${d}.js fehlt in inhalt/liste.js.`);
if (new Set(window.KAPITEL_DATEIEN).size !== window.KAPITEL_DATEIEN.length) fehler.push("inhalt/liste.js enthält eine Datei doppelt.");

function rechne(text) { // nur Zahlen und + - * / ( )
  if (!/^[\d\s.+\-*/()]+$/.test(text)) throw new Error("ungültige Zeichen");
  return vm.runInNewContext(text);
}
for (const d of window.KAPITEL_DATEIEN) {
  const melde = (t) => fehler.push(`${d}: ${t}`);
  const vorher = kapitelListe.length;
  try { laden(`inhalt/kapitel/${d}.js`); } catch (e) { melde(e.message); continue; }
  if (kapitelListe.length !== vorher + 1) { melde("Die Datei muss genau einmal kapitel({ ... }) aufrufen."); continue; }
  const k = kapitelListe[vorher];
  const f = pruefeKapitel(k, kinder); f.forEach(melde);
  if (ids.has(k.id)) melde(`id „${k.id}“ gibt es schon.`); ids.add(k.id);
  if (f.length) continue;
  let gerechnet = 0;
  k.uebungen.forEach((u, i) => {
    if (u.rechnung === undefined) return;
    try {
      const soll = rechne(u.rechnung), ist = u.typ === "zahl" ? u.antwort : u.typ === "auswahl" ? leseZahl(u.optionen[u.richtig]) : NaN;
      if (!(Math.abs(soll - ist) < 1e-9)) melde(`Übung ${i + 1}: ${u.rechnung} = ${soll}, eingetragen ist ${ist}.`);
      gerechnet++;
    } catch (e) { melde(`Übung ${i + 1}: „rechnung“ nicht lesbar (${e.message}).`); }
  });
  for (const x of [...k.karten, ...k.uebungen]) if (x.bild && !fs.existsSync(path.join(wurzel, x.bild))) melde(`Bild ${x.bild} fehlt.`);
  console.log(`${k.titel} (${k.fuer.join(", ")}): ${k.karten.length} Karten, ${k.uebungen.length} Übungen, davon ${gerechnet} nachgerechnet, ${(k.sortieren || []).length} Sortieraufgaben`);
}
if (fehler.length) { console.error("\nFehler:\n- " + fehler.join("\n- ")); process.exit(1); }
console.log("\nAlles in Ordnung.");
