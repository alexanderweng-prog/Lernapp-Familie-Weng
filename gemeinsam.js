// Gemeinsame Hilfsfunktionen: Speicher, HTML-Bausteine, Kapitel-Sammlung, Prüfung, Vorlesen.
// Läuft auch in Node, damit werkzeuge/pruefen.js dieselben Regeln verwendet.
(() => {
  "use strict";
  const global = typeof window === "undefined" ? globalThis : window;

  // Speicher – robust, falls localStorage blockiert ist
  const speicher = {
    lesen(k, standard) {
      try { const v = localStorage.getItem(k); return v === null ? standard : JSON.parse(v); }
      catch { return standard; }
    },
    schreiben(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }
  };

  function h(tag, attrs = {}, ...kinder) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "value") el.value = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kind of kinder.flat()) {
      if (kind === null || kind === undefined || kind === false) continue;
      el.append(kind instanceof Node ? kind : document.createTextNode(String(kind)));
    }
    return el;
  }

  const mischen = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  // ---------- Kapitel ----------
  // Jede Datei in inhalt/kapitel ruft kapitel({ ... }) auf.
  const kapitelListe = [];
  global.kapitel = (k) => { kapitelListe.push(k); };

  const TYPEN = ["auswahl", "mehrfach", "zahl", "wort", "zuordnen", "offen"];
  const text = (x) => typeof x === "string" && x.trim() !== "";

  // Gibt eine Liste von Fehlern zurück; leer = in Ordnung
  function pruefeKapitel(k, kinderIds) {
    const fehler = [];
    if (!k || typeof k !== "object") return ["Kein Kapitel-Objekt."];
    for (const feld of ["id", "titel", "fach"]) if (!text(k[feld])) fehler.push(`„${feld}“ fehlt.`);
    if (!Array.isArray(k.fuer) || !k.fuer.length) fehler.push("„fuer“ fehlt (Liste der Kinder).");
    else for (const id of k.fuer) if (!kinderIds.includes(id)) fehler.push(`Unbekanntes Kind „${id}“ in „fuer“.`);
    if (k.bereich !== undefined && !["aktuell", "repetition"].includes(k.bereich)) fehler.push("„bereich“ muss „aktuell“ oder „repetition“ sein.");
    if (!Array.isArray(k.karten)) fehler.push("„karten“ fehlt (darf eine leere Liste sein).");
    else k.karten.forEach((c, i) => { if (!text(c.titel) || !text(c.text)) fehler.push(`Karte ${i + 1}: Titel oder Text fehlt.`); });
    if (!Array.isArray(k.uebungen) || !k.uebungen.length) fehler.push("„uebungen“ fehlt oder ist leer.");
    else k.uebungen.forEach((f, i) => pruefeFrage(f, `Übung ${i + 1}`, fehler));
    if (k.sortieren !== undefined && !Array.isArray(k.sortieren)) fehler.push("„sortieren“ muss eine Liste sein.");
    else (k.sortieren || []).forEach((s, i) => pruefeSortieren(s, `Sortieraufgabe ${i + 1}`, fehler));
    return fehler;
  }

  function pruefeFrage(f, wo, fehler) {
    if (!f || !TYPEN.includes(f.typ)) { fehler.push(`${wo}: unbekannter Typ „${f && f.typ}“.`); return; }
    if (!text(f.frage)) fehler.push(`${wo}: Fragetext fehlt.`);
    if (f.schwierigkeit !== undefined && ![1, 2, 3].includes(f.schwierigkeit)) fehler.push(`${wo}: „schwierigkeit“ muss 1, 2 oder 3 sein.`);
    const optionen = Array.isArray(f.optionen) ? f.optionen : [];
    const gueltig = (r) => Number.isInteger(r) && r >= 0 && r < optionen.length;
    if (f.typ === "auswahl" || f.typ === "mehrfach") {
      if (optionen.length < 2) fehler.push(`${wo}: Es braucht mindestens 2 Antworten.`);
      if (optionen.some(o => !String(o).trim())) fehler.push(`${wo}: Eine Antwort ist leer.`);
      if (new Set(optionen.map(String)).size !== optionen.length) fehler.push(`${wo}: Zwei Antworten sind gleich.`);
    }
    if (f.typ === "auswahl" && !gueltig(f.richtig)) fehler.push(`${wo}: „richtig“ passt zu keiner Antwort.`);
    if (f.typ === "mehrfach" && !(Array.isArray(f.richtig) && f.richtig.length && f.richtig.every(gueltig))) fehler.push(`${wo}: „richtig“ muss eine Liste gültiger Nummern sein.`);
    if (f.typ === "zahl" && !Number.isFinite(f.antwort)) fehler.push(`${wo}: „antwort“ muss eine Zahl sein.`);
    if (f.typ === "wort") {
      const a = [].concat(f.antwort);
      if (!a.length || !a.every(text)) fehler.push(`${wo}: „antwort“ muss ein Text oder eine Liste von Texten sein.`);
    }
    if (f.typ === "zuordnen") {
      const p = Array.isArray(f.paare) ? f.paare : [];
      if (p.length < 2) fehler.push(`${wo}: Es braucht mindestens 2 Paare.`);
      if (p.some(x => !text(x.links) || !text(x.rechts))) fehler.push(`${wo}: Ein Paar ist unvollständig.`);
      if (new Set(p.map(x => x.rechts)).size !== p.length) fehler.push(`${wo}: Die rechten Seiten müssen verschieden sein.`);
    }
    if (f.typ === "offen" && !text(f.musterloesung)) fehler.push(`${wo}: „musterloesung“ fehlt.`);
  }

  function pruefeSortieren(s, wo, fehler) {
    if (!s || !text(s.titel)) fehler.push(`${wo}: Titel fehlt.`);
    const k = s && Array.isArray(s.kategorien) ? s.kategorien : [];
    if (k.length < 2 || k.length > 4) fehler.push(`${wo}: Es braucht 2 bis 4 Kisten.`);
    if (k.some(x => !text(x.name) || !Array.isArray(x.begriffe) || !x.begriffe.length)) fehler.push(`${wo}: Eine Kiste hat keinen Namen oder keine Begriffe.`);
    const alle = k.flatMap(x => x.begriffe || []);
    if (new Set(k.map(x => x.name)).size !== k.length) fehler.push(`${wo}: Zwei Kisten heißen gleich.`);
    if (new Set(alle).size !== alle.length) fehler.push(`${wo}: Ein Begriff kommt doppelt vor.`);
    if (alle.length < 4) fehler.push(`${wo}: Es braucht mindestens 4 Begriffe.`);
  }

  // ---------- Antworten vergleichen ----------
  // Deutsche Schreibweise: 3,5 · 12.500 · 12 500. Gibt NaN zurück, wenn es keine Zahl ist.
  function leseZahl(s) {
    let t = String(s).replace(/\s/g, "").replace(/[−–]/g, "-");
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "");
    t = t.replace(",", ".");
    return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
  }
  const glatt = (s) => String(s).normalize("NFC").trim().replace(/\s+/g, " ").replace(/[’´`]/g, "'");
  // "richtig", "schreibung" (nur Groß-/Kleinschreibung falsch) oder "falsch"
  function vergleicheWort(eingabe, antwort, egal) {
    const e = glatt(eingabe), a = [].concat(antwort).map(glatt);
    if (a.includes(e)) return "richtig";
    if (a.some(x => x.toLowerCase() === e.toLowerCase())) return egal ? "richtig" : "schreibung";
    return "falsch";
  }

  // ---------- Vorlesen (Sprachausgabe des Browsers) ----------
  const kannSprechen = typeof speechSynthesis !== "undefined" && typeof SpeechSynthesisUtterance !== "undefined";
  function sprechText(s, sprache = "de-DE") {
    let t = String(s).replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{1F3FB}-\u{1F3FF}]/gu, " ");
    if (sprache.startsWith("de")) {
      t = t.replace(/(\d)\.(?=\d{3})/g, "$1") // Tausenderpunkte
        .replace(/\+/g, " plus ").replace(/\s[−–-]\s*(?=[\d_?])/g, " minus ").replace(/·/g, " mal ")
        .replace(/(\d)\s*:\s*(?=\d)/g, "$1 geteilt durch ").replace(/=/g, " gleich ")
        .replace(/</g, " kleiner als ").replace(/>/g, " größer als ").replace(/_+/g, " wie viel ");
    }
    return t.replace(/\s+/g, " ").trim();
  }
  function stille() { if (kannSprechen) speechSynthesis.cancel(); }
  function sprich(s, sprache = "de-DE") {
    if (!kannSprechen) return;
    stille();
    const t = sprechText(s, sprache);
    if (!t) return;
    const u = new SpeechSynthesisUtterance(t);
    u.lang = sprache; u.rate = 0.9;
    const stimme = speechSynthesis.getVoices().find(v => v.lang.replace("_", "-").startsWith(sprache.slice(0, 2)));
    if (stimme) u.voice = stimme;
    speechSynthesis.speak(u);
  }

  global.Lernapp = { speicher, h, mischen, kapitelListe, pruefeKapitel, leseZahl, vergleicheWort, sprechText, sprich, stille, kannSprechen };
})();
