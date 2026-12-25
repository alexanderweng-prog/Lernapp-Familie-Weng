// Eigene Themen: Erwachsene legen in der App Kapitel an. Gespeichert im Browser dieses Geräts,
// als Datei weitergebbar. Der Aufbau ist derselbe wie in inhalt/kapitel, geprüft wird mit pruefeKapitel.
(() => {
  "use strict";
  const { h, speicher, pruefeKapitel, leseZahl } = window.Lernapp;
  const SCHLUESSEL = "familie_eigene_kapitel";
  const TYPEN = { zahl: "Zahl eintippen", wort: "Wort eintippen", auswahl: "Antwort auswählen", zuordnen: "Zuordnen", offen: "Offene Frage" };
  const ICONS = ["📘", "🧮", "✂️", "📏", "🔤", "🌍", "🌱", "🐾", "🎵", "⚽", "🏰", "🔬"];
  const SPRACHEN = { "": "Deutsch", "en-GB": "Englisch", "fr-FR": "Französisch" };

  const alle = () => { const x = speicher.lesen(SCHLUESSEL, []); return Array.isArray(x) ? x : []; };
  const zeilen = (t) => String(t || "").split("\n").map(x => x.trim()).filter(Boolean);
  const RECHNUNG = /^[\d\s.,+\-−–·*:()]+$/;

  // „Frage = Antwort“ pro Zeile. Gibt { aufgaben, fehler } zurück.
  function schnell(text) {
    const aufgaben = [], fehler = [];
    for (const z of zeilen(text)) {
      const i = z.lastIndexOf("="), frage = z.slice(0, i).trim(), antwort = z.slice(i + 1).trim();
      if (i < 1 || !frage || !antwort) { fehler.push(z); continue; }
      const zahl = leseZahl(antwort);
      const f = Number.isNaN(zahl) ? { typ: "wort", antwort: antwort.split("/").map(x => x.trim()).filter(Boolean) } : { typ: "zahl", antwort: zahl };
      if (RECHNUNG.test(frage)) { f.frage = "Rechne!"; f.zeige = `${frage} = ?`; f.vorlesen = `Rechne: ${frage}`; } else f.frage = frage;
      aufgaben.push(f);
    }
    return { aufgaben, fehler };
  }

  // Aufgabe -> Texte der Eingabefelder und zurück. „alt“ behält Angaben, die das Formular nicht kennt.
  function zuFeldern(f) {
    return {
      alt: f, typ: f.typ, frage: f.frage || "", zeige: f.zeige || "", erklaerung: f.erklaerung || "", schwierigkeit: String(f.schwierigkeit || 1),
      antwort: f.typ === "zahl" && Number.isFinite(f.antwort) ? f.antwort.toLocaleString("de-DE", { maximumFractionDigits: 10 })
        : f.typ === "wort" ? [].concat(f.antwort || []).join(" / ") : f.typ === "auswahl" ? String((f.optionen || [])[f.richtig] ?? "") : f.typ === "offen" ? f.musterloesung || "" : "",
      falsche: f.typ === "auswahl" ? (f.optionen || []).filter((_, i) => i !== f.richtig).join("\n") : "",
      paare: f.typ === "zuordnen" ? (f.paare || []).map(p => `${p.links} = ${p.rechts}`).join("\n") : ""
    };
  }
  function zuAufgabe(x) {
    if (!TYPEN[x.typ]) return x.alt; // z. B. „mehrfach“ aus einer Datei: unverändert lassen
    const f = Object.assign({}, x.alt);
    for (const k of ["antwort", "optionen", "richtig", "paare", "musterloesung", "rechnung"]) delete f[k];
    if (f.frage !== x.frage.trim() || (f.zeige || "") !== x.zeige.trim()) delete f.vorlesen;
    if ((f.erklaerung || "") !== x.erklaerung.trim()) delete f.erklaerungVorlesen;
    Object.assign(f, { typ: x.typ, frage: x.frage.trim(), schwierigkeit: Number(x.schwierigkeit) });
    for (const k of ["zeige", "erklaerung"]) if (x[k].trim()) f[k] = x[k].trim(); else delete f[k];
    if (x.typ === "zahl") f.antwort = leseZahl(x.antwort);
    if (x.typ === "wort") f.antwort = x.antwort.split("/").map(a => a.trim()).filter(Boolean);
    if (x.typ === "auswahl") { f.optionen = [x.antwort.trim(), ...zeilen(x.falsche)]; f.richtig = 0; }
    if (x.typ === "offen") f.musterloesung = x.antwort.trim();
    if (x.typ === "zuordnen") f.paare = zeilen(x.paare).map(z => { const i = z.indexOf("="); return { links: z.slice(0, Math.max(i, 0)).trim(), rechts: i < 0 ? "" : z.slice(i + 1).trim() }; });
    return f;
  }

  // Fehler, die nur im einfachen Modus stören: Dort gibt es Zifferntasten für höchstens drei Ziffern
  function pruefe(k, kinder) {
    const fehler = pruefeKapitel(k, kinder.map(x => x.id));
    if (Array.isArray(k.fuer) && kinder.some(x => x.modus === "klein" && k.fuer.includes(x.id))) (k.uebungen || []).forEach((f, i) => {
      if (f && f.typ === "zahl" && Number.isFinite(f.antwort) && !(Number.isInteger(f.antwort) && f.antwort >= 0 && f.antwort <= 999)) fehler.push(`Übung ${i + 1}: In der 1. Klasse gehen nur ganze Zahlen von 0 bis 999.`);
    });
    return fehler;
  }

  // Liest eine Datei ein. Bilder und fremde ids werden nicht übernommen.
  function ausDatei(text, kinder) {
    const roh = JSON.parse(text), liste = Array.isArray(roh) ? roh : [roh], fehler = [];
    const gut = liste.filter(k => {
      const f = k && typeof k.id === "string" && k.id.startsWith("eigen-") ? pruefe(k, kinder) : ["Das ist keine Themen-Datei aus dieser App."];
      if (f.length) fehler.push(`${(k && k.titel) || "Thema"}: ${f.join(" ")}`);
      return !f.length;
    });
    gut.forEach(k => [...k.karten, ...k.uebungen].forEach(x => { delete x.bild; }));
    return { gut, fehler };
  }

  // u: { zeige, zurueck, geaendert, kinder }
  function oeffnen(u) {
    const speichern = (liste) => { const ok = speicher.schreiben(SCHLUESSEL, liste); if (ok) u.geaendert(); return ok; };
    const feld = (name, eingabe, hilfe) => h("label", { class: "feld" }, h("span", { class: "feld-name" }, name), eingabe, hilfe ? h("span", { class: "muted feld-hilfe" }, hilfe) : null);
    const text = (o, k, attr = {}) => h("input", Object.assign({ class: "feld-text", type: "text", autocomplete: "off", value: o[k], oninput: (e) => { o[k] = e.target.value; } }, attr));
    const flaeche = (o, k, attr = {}) => h("textarea", Object.assign({ value: o[k], oninput: (e) => { o[k] = e.target.value; } }, attr));
    const wahl = (o, k, werte, danach) => { const s = h("select", { onchange: (e) => { o[k] = e.target.value; if (danach) danach(); } }, Object.entries(werte).map(([w, n]) => h("option", { value: w }, n))); s.value = o[k]; return s; };
    const meldung = h("div", { "aria-live": "polite" });
    const melde = (art, titel, liste = []) => { meldung.replaceChildren(h("div", { class: "feedback " + art }, h("strong", {}, titel), liste.length ? h("ul", {}, liste.map(x => h("li", {}, x))) : null)); meldung.scrollIntoView({ block: "center" }); };

    function herunterladen(liste, name) {
      const url = URL.createObjectURL(new Blob([JSON.stringify(liste, null, 2)], { type: "application/json" }));
      const a = h("a", { href: url, download: name }); document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    }
    const dateiname = (t) => `lernapp-${t.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "thema"}.json`;

    function uebersicht() {
      meldung.replaceChildren();
      const liste = alle();
      const datei = h("input", { type: "file", accept: ".json,application/json", hidden: true, onchange: async (e) => {
        const d = e.target.files[0]; e.target.value = "";
        if (!d) return;
        try {
          const { gut, fehler } = ausDatei(await d.text(), u.kinder);
          const ersetzt = gut.filter(k => alle().some(x => x.id === k.id));
          if (ersetzt.length && !confirm(`Schon vorhanden und wird ersetzt: ${ersetzt.map(k => k.titel).join(", ")}. Weiter?`)) return;
          if (gut.length && !speichern([...alle().filter(x => !gut.some(k => k.id === x.id)), ...gut])) { melde("nok", "Der Speicher dieses Browsers ist voll oder gesperrt."); return; }
          uebersicht();
          melde(fehler.length ? "nok" : "ok", `${gut.length} ${gut.length === 1 ? "Thema" : "Themen"} geladen.`, fehler);
        } catch { melde("nok", "Diese Datei kann ich nicht lesen."); }
      } });
      u.zeige(h("div", { class: "stack eigene" },
        h("div", {}, h("button", { class: "btn btn-ghost", type: "button", onclick: u.zurueck }, "← Zurück")),
        h("h1", {}, "Eigene Themen"),
        h("p", {}, "Hier legst du Themen mit eigenen Aufgaben an. Sie erscheinen beim Kind zwischen den anderen Kapiteln und kommen auch in den Spielen vor."),
        h("p", { class: "muted" }, "Eigene Themen liegen nur in diesem Browser. Für ein anderes Gerät: als Datei sichern und dort laden."),
        meldung,
        h("div", { class: "row" },
          h("button", { class: "btn btn-primary", type: "button", onclick: () => bearbeiten(null) }, "➕ Neues Thema"),
          h("button", { class: "btn", type: "button", onclick: () => datei.click() }, "📂 Datei laden"), datei,
          liste.length > 1 ? h("button", { class: "btn", type: "button", onclick: () => herunterladen(liste, "lernapp-eigene-themen.json") }, "💾 Alle sichern") : null),
        liste.length ? liste.map(k => h("article", { class: "card" },
          h("h2", {}, `${k.icon || "📘"} ${k.titel}`),
          h("p", { class: "muted" }, `${k.fach} · ${u.kinder.filter(x => k.fuer.includes(x.id)).map(x => x.name).join(", ")} · Lernkarten: ${k.karten.length} · Aufgaben: ${k.uebungen.length}`),
          h("div", { class: "row" },
            h("button", { class: "btn", type: "button", onclick: () => bearbeiten(k) }, "✏️ Bearbeiten"),
            h("button", { class: "btn", type: "button", onclick: () => herunterladen([k], dateiname(k.titel)) }, "💾 Als Datei sichern"),
            h("button", { class: "btn", type: "button", onclick: () => { if (confirm(`„${k.titel}“ wirklich löschen?`)) { speichern(alle().filter(x => x.id !== k.id)); uebersicht(); } } }, "🗑️ Löschen")))) :
          h("p", { class: "card" }, "Noch keine eigenen Themen.")));
    }

    function bearbeiten(k) {
      meldung.replaceChildren();
      const e = k ? JSON.parse(JSON.stringify(k)) : { id: `eigen-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, fuer: [], fach: "Mathe", titel: "", icon: "📘", karten: [], uebungen: [] };
      e.sprache = e.sprache || "";
      const karten = e.karten.map(c => Object.assign({ titel: "", text: "", merksatz: "", zeige: "" }, c));
      const aufgaben = e.uebungen.map(zuFeldern);
      const kartenBox = h("div", { class: "stack" }), aufgabenBox = h("div", { class: "stack" });
      const vorher = JSON.stringify([e, karten, aufgaben]);
      const kopf = (name, liste, i, neu) => h("div", { class: "row between" }, h("strong", {}, `${name} ${i + 1}`),
        h("button", { class: "btn btn-ghost", type: "button", "aria-label": `${name} ${i + 1} entfernen`, onclick: () => { liste.splice(i, 1); neu(); } }, "🗑️"));

      function kartenZeigen() {
        kartenBox.replaceChildren(...karten.map((c, i) => h("div", { class: "card stack" }, kopf("Lernkarte", karten, i, kartenZeigen),
          feld("Überschrift", text(c, "titel")), feld("Erklärung", flaeche(c, "text")),
          feld("Groß angezeigt (freiwillig)", flaeche(c, "zeige", { class: "kurz" }), "Zum Beispiel eine Rechnung oder Emojis"), feld("Merksatz (freiwillig)", text(c, "merksatz")))));
      }
      function aufgabenZeigen() {
        aufgabenBox.replaceChildren(...aufgaben.map((x, i) => {
          const felder = !TYPEN[x.typ] ? [h("p", {}, x.frage), h("p", { class: "muted" }, "Diese Aufgabenart lässt sich hier nicht bearbeiten, nur entfernen.")] : [
            feld("Art", wahl(x, "typ", TYPEN, aufgabenZeigen)), feld("Frage", text(x, "frage")),
            feld("Groß angezeigt (freiwillig)", flaeche(x, "zeige", { class: "kurz" })),
            x.typ === "zuordnen" ? feld("Paare", flaeche(x, "paare"), "Pro Zeile ein Paar: Hund = Welpe")
              : feld(x.typ === "offen" ? "Musterlösung" : "Richtige Antwort", x.typ === "offen" ? flaeche(x, "antwort") : text(x, "antwort"),
                x.typ === "wort" ? "Mehrere gültige Antworten mit / trennen" : x.typ === "offen" ? "Das Kind vergleicht selbst" : null),
            x.typ === "auswahl" ? feld("Falsche Antworten", flaeche(x, "falsche"), "Pro Zeile eine Antwort") : null,
            feld("Erklärung (freiwillig)", text(x, "erklaerung")),
            feld("Schwierigkeit", wahl(x, "schwierigkeit", { 1: "leicht", 2: "mittel", 3: "schwer" }))];
          return h("div", { class: "card stack aufgabe" }, kopf("Aufgabe", aufgaben, i, aufgabenZeigen), felder);
        }));
      }
      const schnellText = { t: "" };
      const schnellFeld = flaeche(schnellText, "t", { placeholder: "7 · 8 = 56\nHauptstadt von Frankreich = Paris\nder Hund = the dog / dog", "aria-label": "Schnelleingabe" });
      const speichernKnopf = () => {
        const neu = Object.assign({}, e, { titel: e.titel.trim(), fach: e.fach.trim(),
          karten: karten.map(c => { const x = Object.assign({}, c); for (const f of ["merksatz", "zeige"]) if (!String(x[f] || "").trim()) delete x[f]; return x; }),
          uebungen: aufgaben.map(zuAufgabe) });
        if (!neu.sprache) delete neu.sprache;
        if (schnellText.t.trim()) { melde("nok", "In der Schnelleingabe steht noch Text. Übernimm ihn zuerst oder lösche ihn."); return; }
        const fehler = pruefe(neu, u.kinder).map(f => f.replace("„titel“", "Titel").replace("„fach“", "Fach").replace("„fuer“ fehlt (Liste der Kinder)", "Wähle mindestens ein Kind")
          .replace("„uebungen“ fehlt oder ist leer", "Es braucht mindestens eine Aufgabe").replace(/^Übung/, "Aufgabe").replace(/^Karte/, "Lernkarte").replace("„antwort“ muss eine Zahl sein", "Die richtige Antwort muss eine Zahl sein")
          .replace("„antwort“ muss ein Text oder eine Liste von Texten sein", "Die richtige Antwort fehlt").replace("„musterloesung“ fehlt", "Die Musterlösung fehlt"));
        if (fehler.length) { melde("nok", "Das fehlt noch:", fehler); return; }
        const liste = alle(), i = liste.findIndex(x => x.id === neu.id);
        if (i < 0) liste.push(neu); else liste[i] = neu;
        if (!speichern(liste)) { melde("nok", "Der Speicher dieses Browsers ist voll oder gesperrt."); return; }
        uebersicht(); melde("ok", `„${neu.titel}“ ist gespeichert.`);
      };
      kartenZeigen(); aufgabenZeigen();
      u.zeige(h("div", { class: "stack eigene" },
        h("div", {}, h("button", { class: "btn btn-ghost", type: "button", onclick: () => {
          if (JSON.stringify([e, karten, aufgaben]) === vorher && !schnellText.t.trim() || confirm("Änderungen verwerfen?")) uebersicht();
        } }, "← Abbrechen")),
        h("h1", {}, k ? "Thema bearbeiten" : "Neues Thema"),
        h("section", { class: "card stack" },
          h("fieldset", { class: "feld" }, h("legend", { class: "feld-name" }, "Für wen?"), h("div", { class: "row" }, u.kinder.map(x => h("label", { class: "rep-wahl" },
            h("input", { type: "checkbox", checked: e.fuer.includes(x.id), onchange: (ev) => { e.fuer = u.kinder.map(y => y.id).filter(id => id === x.id ? ev.target.checked : e.fuer.includes(id)); } }), ` ${x.name}`)))),
          feld("Titel", text(e, "titel", { placeholder: "z. B. Einmaleins mit 7" })), feld("Fach", text(e, "fach")),
          feld("Symbol", wahl(e, "icon", Object.fromEntries([...new Set([...ICONS, e.icon || "📘"])].map(x => [x, x])))),
          feld("Sprache beim Vorlesen", wahl(e, "sprache", Object.assign({}, SPRACHEN, SPRACHEN[e.sprache] ? {} : { [e.sprache]: e.sprache })))),
        h("h2", {}, "Lernkarten (freiwillig)"), kartenBox,
        h("div", {}, h("button", { class: "btn", type: "button", onclick: () => { karten.push({ titel: "", text: "", merksatz: "", zeige: "" }); kartenZeigen(); } }, "➕ Lernkarte")),
        h("h2", {}, "Aufgaben"),
        h("section", { class: "card stack" }, feld("Schnelleingabe", schnellFeld, "Pro Zeile: Frage = Antwort. Gut für Vokabeln und Kopfrechnen."),
          h("div", {}, h("button", { class: "btn", type: "button", onclick: () => {
            const r = schnell(schnellText.t);
            aufgaben.push(...r.aufgaben.map(zuFeldern)); aufgabenZeigen();
            schnellText.t = schnellFeld.value = r.fehler.join("\n");
            if (r.fehler.length) melde("nok", "Diese Zeilen haben kein „Frage = Antwort“:", r.fehler); else meldung.replaceChildren();
          } }, "Übernehmen"))),
        aufgabenBox,
        h("div", {}, h("button", { class: "btn", type: "button", onclick: () => { aufgaben.push(zuFeldern({ typ: "zahl" })); aufgabenZeigen(); } }, "➕ Einzelne Aufgabe")),
        meldung,
        h("div", { class: "row end" }, h("button", { class: "btn btn-primary", type: "button", onclick: speichernKnopf }, "Speichern ✓"))));
    }
    uebersicht();
  }

  window.LernEigene = { oeffnen, alle, pruefe, schnell, ausDatei };
})();
