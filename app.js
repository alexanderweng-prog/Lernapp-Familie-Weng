(() => {
  "use strict";
  const { speicher, h, mischen, kapitelListe, pruefeKapitel, leseZahl, vergleicheWort, sprich, stille, kannSprechen } = window.Lernapp;
  const KINDER = window.KINDER;
  const app = document.getElementById("app");
  const topbar = document.getElementById("topbar");
  const zufall = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // ---------- Aktuelles Kind ----------
  let kind = null, fortschritt = null, kapitel = [];
  const klein = () => kind.modus === "klein"; // 1. Klasse: Vorlesen, große Knöpfe, einfache Spiele
  // Präfix familie_, weil sich auf dem eigenen Server mehrere Apps denselben Browser-Speicher teilen
  const schluessel = (k) => `familie_kind_${k.id}`;
  const alterStand = (k) => speicher.lesen(`familie.kind.${k.id}`, {}); // Schlüssel der ersten Version
  const sichern = () => speicher.schreiben(schluessel(kind), fortschritt);
  function lesen(k) {
    return Object.assign({ figur: null, gelernt: {}, uebung: {}, spiele: {}, stufen: {}, repetition: {}, fehler: {}, arbeiten: [], gemalt: null, vorlesen: true }, speicher.lesen(schluessel(k), null) || alterStand(k));
  }

  const LOB = ["Super gemacht!", "Genau richtig!", "Bravo, das sitzt!", "Stark! Weiter so!"];
  const TROST = ["Knapp daneben!", "Kein Problem, aus Fehlern lernt man.", "Beim nächsten Mal klappt es!"];
  const lob = () => zufall(LOB), trost = () => zufall(TROST);

  function zeige(...knoten) {
    stille(); window.LernSpiel.stopp();
    app.replaceChildren(...knoten); window.scrollTo(0, 0); app.focus({ preventScroll: true });
  }

  // ---------- Figur ----------
  // Ein Tier-Emoji { emoji } oder ein selbst gemaltes Tier { bild: "data:-URL" }. Beides funktioniert überall, auch in den Spielen.
  // fortschritt.gemalt behält das letzte gemalte Tier, auch wenn das Kind zwischendurch ein Emoji wählt.
  const TIERE = ["🦊", "🐴", "🦖", "🦉", "🦔", "🐱", "🐶", "🐰", "🐼", "🐯", "🦁", "🐸", "🐵", "🐧", "🐢", "🐬", "🦄", "🐲", "🐝", "🐙"];
  const FRAGEZEICHEN = "🥚"; // noch kein Tier gewählt
  const figurVon = (f) => (f && (f.emoji || f.bild)) ? f : { emoji: FRAGEZEICHEN };
  function figurKnoten(f, klasse = "") {
    const x = figurVon(f);
    return x.bild ? h("img", { class: "figur " + klasse, src: x.bild, alt: "" }) : h("span", { class: "figur " + klasse, "aria-hidden": "true" }, x.emoji);
  }
  // Bild für die Spiele (Canvas)
  function figurQuelle() {
    const x = figurVon(fortschritt.figur);
    if (x.bild) return x.bild;
    const c = document.createElement("canvas"); c.width = c.height = 160;
    const g = c.getContext("2d");
    g.font = '124px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(x.emoji, 80, 88);
    return c.toDataURL();
  }
  // Wachhund in der Burg-Verteidigung
  const HUND_SVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="Hund">
      <ellipse cx="58" cy="113" rx="36" ry="5" fill="#000" opacity=".12"/>
      <path class="hund-schwanz" d="M30 90 Q12 80 15 60" stroke="#c98b4f" stroke-width="8" fill="none" stroke-linecap="round"/>
      <ellipse cx="38" cy="104" rx="13" ry="7" fill="#d9a25f"/>
      <ellipse cx="50" cy="90" rx="26" ry="19" fill="#e8b878"/>
      <ellipse cx="67" cy="86" rx="12" ry="15" fill="#f6e3c3"/>
      <rect x="58" y="90" width="10" height="20" rx="5" fill="#e8b878"/>
      <rect x="71" y="90" width="10" height="20" rx="5" fill="#e8b878"/>
      <ellipse cx="63" cy="110" rx="7" ry="4" fill="#f6e3c3"/><ellipse cx="76" cy="110" rx="7" ry="4" fill="#f6e3c3"/>
      <circle cx="74" cy="52" r="22" fill="#e8b878"/>
      <path d="M58 70 Q72 79 88 69" stroke="#d32f2f" stroke-width="6" fill="none" stroke-linecap="round"/>
      <circle cx="73" cy="79" r="4.5" fill="#f5b83d" stroke="#b9850f" stroke-width="1"/>
      <ellipse cx="90" cy="60" rx="14" ry="10" fill="#f6e3c3"/>
      <ellipse cx="101" cy="55" rx="5.5" ry="4.5" fill="#1c2233"/>
      <path d="M91 67 Q95 71 100 66" stroke="#1c2233" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M93 69 Q96 79 99 68" fill="#ef6f7a"/>
      <circle cx="80" cy="45" r="4.2" fill="#1c2233"/><circle cx="81.4" cy="43.6" r="1.4" fill="#fff"/>
      <path d="M62 32 Q46 34 50 64 Q60 62 67 43 Z" fill="#a8693a"/>
    </svg>`;
  const hundQuelle = () => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(HUND_SVG.trim());

  function vorleseKnopf(text, sprache) {
    return kannSprechen ? h("button", { class: "vorlesen", type: "button", "aria-label": "Vorlesen", title: "Vorlesen", onclick: () => sprich(text, sprache) }, "🔊") : null;
  }
  // Liest im kleinen Modus von selbst vor, wenn es nicht ausgeschaltet ist
  const vonSelbst = (text, sprache) => { if (klein() && fortschritt.vorlesen) sprich(text, sprache); };

  function sprechblase(text, { klein: winzig = false, hopp = false } = {}) {
    return h("div", { class: "maskottchen" + (winzig ? " winzig" : ""), "aria-live": "polite" },
      figurKnoten(fortschritt.figur, hopp ? "hopp" : ""), h("div", { class: "blase" }, text, klein() ? vorleseKnopf(text) : null));
  }

  // ---------- Start: Wer lernt? ----------
  function kopfzeile() {
    topbar.replaceChildren(...(kind ? [
      h("button", { class: "brand", type: "button", "aria-label": `Übersicht von ${kind.name}`, onclick: startseite },
        figurKnoten(fortschritt.figur), h("span", {}, kind.name)),
      h("button", { class: "btn btn-ghost", type: "button", onclick: kinderwahl }, "👋 Wechseln")
    ] : [h("strong", { class: "brand" }, "🎒 Unsere Lernapp")]));
  }
  function kinderwahl() {
    kind = null; fortschritt = null;
    document.documentElement.style.removeProperty("--primary");
    document.body.classList.remove("klein");
    kopfzeile();
    zeige(h("div", { class: "stack" },
      h("h1", { class: "mittig" }, "Wer lernt heute?"),
      h("div", { class: "kinder" }, KINDER.map(k => h("button", { class: "kind", type: "button", style: `--farbe:${k.farbe}`, onclick: () => waehleKind(k) },
        figurKnoten(lesen(k).figur), h("span", { class: "kind-name" }, k.name), h("span", {}, k.klasse)))),
      h("div", { class: "mittig" }, h("button", { class: "btn btn-ghost", type: "button", onclick: () => window.LernEigene.oeffnen({ zeige, zurueck: kinderwahl, geaendert: eigeneLaden, kinder: KINDER }) }, "✏️ Eigene Themen (für Erwachsene)"))));
  }
  function waehleKind(k) {
    kind = k; fortschritt = lesen(k);
    kapitel = kapitelListe.filter(x => gueltig.has(x) && x.fuer.includes(k.id));
    document.documentElement.style.setProperty("--primary", k.farbe);
    document.body.classList.toggle("klein", klein());
    kopfzeile();
    fortschritt.figur ? startseite() : tierwahl();
  }
  function tierwahl() {
    const text = `Hallo ${kind.name}! Welches Tier soll dich begleiten?`;
    const zurueck = !!fortschritt.figur;
    const nehmen = (figur) => {
      const alt = [fortschritt.figur, fortschritt.gemalt];
      fortschritt.figur = figur; if (figur.bild) fortschritt.gemalt = figur.bild;
      if (!sichern() && figur.bild) { [fortschritt.figur, fortschritt.gemalt] = alt; alert("Das Bild konnte nicht gespeichert werden. Der Speicher ist voll oder gesperrt."); return; }
      kopfzeile(); startseite();
    };
    const unterseite = (titel, bereich) => zeige(h("div", { class: "stack" },
      h("div", {}, h("button", { class: "btn btn-ghost", type: "button", onclick: tierwahl }, "← Zurück")), h("h1", { class: "mittig" }, titel), bereich));
    const foto = h("input", { type: "file", accept: "image/*", hidden: true, onchange: (e) => {
      if (e.target.files[0]) unterseite("Dein Tier", window.LernMalen.fotobereich(e.target.files[0], (bild) => nehmen({ bild })));
    } });
    zeige(h("div", { class: "stack" },
      zurueck ? h("div", {}, h("button", { class: "btn btn-ghost", type: "button", onclick: startseite }, "← Zurück")) : null,
      sprechblase(text, { hopp: true }),
      h("div", { class: "row mittig" },
        h("button", { class: "btn", type: "button", onclick: () => unterseite("Male dein Tier", window.LernMalen.malbereich((bild) => nehmen({ bild }))) }, "🖍️ Selbst malen"),
        h("button", { class: "btn", type: "button", onclick: () => foto.click() }, "📷 Bild fotografieren"), foto),
      h("div", { class: "tiere" }, fortschritt.gemalt ? h("button", { class: "tier" + (fortschritt.figur && fortschritt.figur.bild ? " aktiv" : ""), type: "button", "aria-label": "Mein gemaltes Tier",
        onclick: () => nehmen({ bild: fortschritt.gemalt }) }, h("img", { src: fortschritt.gemalt, alt: "" })) : null, TIERE.map((t, i) => h("button", {
        class: "tier" + (fortschritt.figur && fortschritt.figur.emoji === t ? " aktiv" : ""), type: "button", "aria-label": `Tier ${i + 1}: ${t}`,
        onclick: () => nehmen({ emoji: t }) }, t)))));
    vonSelbst(text);
  }

  // ---------- Kapitel ----------
  // Kapitel mit "bereich": "repetition" stehen in einem eigenen, zugeklappten Bereich.
  // Das Kind wählt dort, welche in „Gemischt üben“ und in den Spielen mitkommen.
  const gueltig = new Set();
  const istRep = (k) => k.bereich === "repetition";
  const aktiveKapitel = () => kapitel.filter(k => !istRep(k) || fortschritt.repetition[k.id]);
  // merker: Kennung einer Aufgabe für die Fehlerkiste. Ändert sich der Text, gilt sie als neue Aufgabe.
  const fragenVon = (k) => k.uebungen.map(f => Object.assign({ sprache: k.sprache }, f, { kapitel: k, merker: `${k.id}|${kurz([f.typ, f.frage, f.zeige, f.vorlesen, f.optionen].join("|"))}` }));
  const kurz = (s) => { let n = 5381; for (let i = 0; i < s.length; i++) n = (n * 33 ^ s.charCodeAt(i)) >>> 0; return n.toString(36); };
  const aktiveUebungen = () => aktiveKapitel().flatMap(fragenVon);
  let repOffen = false;

  // ---------- Fehlerkiste ----------
  // Falsch gelöste Aufgaben kommen nach 1, dann nach 3 und nach 7 Tagen wieder. Nach dreimal richtig sind sie raus.
  // fortschritt.fehler: { merker: { stufe, ab } }, ab = Tagesnummer, ab der die Aufgabe dran ist
  const ABSTAND = [1, 3, 7];
  const heute = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  function merkeErgebnis(f, richtig) {
    const e = fortschritt.fehler[f.merker];
    if (!richtig) fortschritt.fehler[f.merker] = { stufe: 0, ab: heute() + ABSTAND[0] };
    else if (e && e.ab <= heute()) {
      if (e.stufe + 1 >= ABSTAND.length) delete fortschritt.fehler[f.merker];
      else fortschritt.fehler[f.merker] = { stufe: e.stufe + 1, ab: heute() + ABSTAND[e.stufe + 1] };
    } else return;
    sichern();
  }
  const inKiste = () => kapitel.flatMap(fragenVon).filter(f => fortschritt.fehler[f.merker]);
  const faellig = () => inKiste().filter(f => fortschritt.fehler[f.merker].ab <= heute());

  // 3 Sterne: alles richtig, 2 Sterne: ab 75 %, 1 Stern: ab 40 %
  const sterne = (anteil) => anteil >= 1 ? 3 : anteil >= .75 ? 2 : anteil >= .4 ? 1 : 0;
  const sternText = (n) => "⭐".repeat(n) + "☆".repeat(3 - n);

  function startseite() {
    const kachel = (k) => {
      const gelernt = (fortschritt.gelernt[k.id] || []).filter(i => i < k.karten.length).length;
      const u = fortschritt.uebung[k.id];
      const n = u ? sterne(u.best / u.von) : 0;
      return h("article", { class: "card kapitel-karte" },
        h("h3", {}, h("span", { class: "kapitel-icon", "aria-hidden": "true" }, k.icon || "📘"), k.titel),
        h("div", { class: "sterne", role: "img", "aria-label": `${n} von 3 Sternen` }, sternText(n)),
        !klein() && k.karten.length ? h("p", { class: "muted" }, `${gelernt} von ${k.karten.length} Lernkarten gelesen`) : null,
        h("div", { class: "row" },
          k.karten.length ? h("button", { class: "btn" + (gelernt < k.karten.length ? " btn-primary" : ""), type: "button", onclick: () => lernen(k, 0) }, "📖 Lernen") : null,
          h("button", { class: "btn" + (gelernt >= k.karten.length ? " btn-primary" : ""), type: "button", onclick: () => ueben(k) }, "✏️ Üben")),
        istRep(k) ? h("label", { class: "rep-wahl" },
          h("input", { type: "checkbox", checked: !!fortschritt.repetition[k.id], onchange: (e) => {
            fortschritt.repetition[k.id] = e.target.checked; sichern(); repOffen = true; startseite();
          } }), " beim gemischten Üben und Spielen mitnehmen") : null);
    };
    const faecher = (liste) => [...new Set(liste.map(k => k.fach))].map(fach => h("section", {},
      h("h2", {}, fach), h("div", { class: "grid" }, liste.filter(k => k.fach === fach).map(kachel))));
    const aktuell = kapitel.filter(k => !istRep(k)), rep = kapitel.filter(istRep);
    const anzahl = aktiveUebungen().length;
    const cfg = spielEinstellungen();
    const kiste = inKiste().length, dran = faellig().length;
    const gruss = `Hallo ${kind.name}! Was möchtest du heute machen?`;

    zeige(h("div", { class: "stack" },
      sprechblase(gruss, { hopp: true }),
      dran ? h("article", { class: "card fehlerkiste" },
        h("h2", {}, "📦 Fehlerkiste"),
        h("p", {}, dran === 1 ? "1 Aufgabe wartet auf dich." : `${dran} Aufgaben warten auf dich.`),
        h("button", { class: "btn btn-primary", type: "button", onclick: () => ueben(null, true) }, "📦 Nochmal versuchen")) : null,
      kapitel.length ? faecher(aktuell) : h("p", { class: "card" }, "Hier gibt es noch keine Kapitel."),
      rep.length ? h("details", { class: "card repetition", open: repOffen, ontoggle: (e) => { repOffen = e.target.open; } },
        h("summary", {}, h("strong", {}, `🔁 Wiederholen (${rep.length})`)), faecher(rep)) : null,
      anzahl && aktiveKapitel().length > 1 ? h("button", { class: "btn", type: "button", onclick: () => ueben(null) }, "🔀 Gemischt üben") : null,
      !klein() && spielPool().length ? h("button", { class: "btn", type: "button", onclick: arbeitWahl }, "📝 Klassenarbeit üben") : null,
      !klein() && kiste && !dran ? h("p", { class: "muted" }, `📦 In der Fehlerkiste: ${kiste}. Heute ist nichts dran.`) : null,
      cfg.spiele.length ? h("article", { class: "card spiel-karte" },
        h("h2", {}, "🎮 Lernen & Spielen"),
        h("p", {}, `${antworten(cfg.fragenProRunde)} = 1 Spielrunde`),
        h("p", { class: "spiel-icons", "aria-hidden": "true" }, cfg.spiele.map(id => h("span", {}, SPIELE[id].icon))),
        h("button", { class: "btn btn-primary", type: "button", onclick: spielStart }, "🎮 Spiel aussuchen")) : null,
      h("div", { class: "row mittig" },
        h("button", { class: "btn btn-ghost", type: "button", onclick: tierwahl }, "🐾 Tier ändern"),
        klein() && kannSprechen ? h("button", { class: "btn btn-ghost", type: "button", onclick: () => { fortschritt.vorlesen = !fortschritt.vorlesen; sichern(); startseite(); } },
          fortschritt.vorlesen ? "🔊 Vorlesen ist an" : "🔇 Vorlesen ist aus") : null)));
  }

  // ---------- Lernkarten ----------
  function anschauung(x) { // große Darstellung (Emojis, Rechnung) und Bild, bei Karten und Fragen
    return [x.zeige ? h("div", { class: "zeige" }, x.zeige) : null, x.bild ? h("img", { class: "aufgabenbild", src: x.bild, alt: x.bildtext || "" }) : null];
  }
  function lernen(k, i) {
    const karte = k.karten[i];
    const gelernt = new Set(fortschritt.gelernt[k.id] || []);
    const letzte = i === k.karten.length - 1;
    const text = karte.vorlesen || [karte.titel, karte.text, karte.merksatz].filter(Boolean).join(". ");
    const weiter = () => {
      gelernt.add(i); fortschritt.gelernt[k.id] = [...gelernt]; sichern();
      letzte ? kapitelFertig(k) : lernen(k, i + 1);
    };
    zeige(h("div", { class: "stack" },
      h("div", { class: "row between" },
        h("button", { class: "btn btn-ghost", type: "button", onclick: startseite }, "← Übersicht"),
        h("span", { class: "muted" }, `${k.icon || ""} ${k.titel} · ${i + 1} von ${k.karten.length}`)),
      h("article", { class: "card lernkarte" },
        h("div", { class: "row between" }, h("h2", {}, karte.titel), vorleseKnopf(text, k.sprache)),
        anschauung(karte),
        h("p", { class: "text" }, karte.text),
        karte.merksatz ? h("div", { class: "merksatz" }, "💡 ", karte.merksatz) : null),
      h("div", { class: "row between" },
        h("button", { class: "btn", type: "button", disabled: i === 0, onclick: () => lernen(k, i - 1) }, "← Zurück"),
        h("button", { class: "btn btn-primary", type: "button", onclick: weiter }, letzte ? "Fertig ✓" : "Weiter →"))));
    vonSelbst(text, k.sprache);
  }
  function kapitelFertig(k) {
    const text = "Alle Karten geschafft! Jetzt probieren wir es aus.";
    zeige(h("div", { class: "stack" },
      sprechblase(text, { hopp: true }),
      h("div", { class: "row" },
        h("button", { class: "btn btn-primary", type: "button", onclick: () => ueben(k) }, "✏️ Üben"),
        h("button", { class: "btn", type: "button", onclick: () => lernen(k, 0) }, "📖 Nochmal lesen"),
        h("button", { class: "btn", type: "button", onclick: startseite }, "Zur Übersicht"))));
    vonSelbst(text);
  }

  // ---------- Fragen ----------
  // Gibt { knoten, sofort, auswerten() -> { richtig, beantwortet, hinweis }, sperren(), beiAntwort } zurück.
  // sofort: Ein Tipp auf die Antwort genügt, es braucht kein „Prüfen“ (kleiner Modus, Auswahl).
  function frageWidget(f) {
    const box = h("div", {});
    const text = f.vorlesen || f.frage;
    const w = { sofort: false, beiAntwort: null, knoten: h("div", {},
      h("div", { class: "frage-kopf" }, h("p", { class: "frage-text" }, f.frage), vorleseKnopf(text, f.sprache)),
      anschauung(f), box) };

    if (f.typ === "auswahl" || f.typ === "mehrfach") {
      const mehr = f.typ === "mehrfach";
      w.sofort = klein() && !mehr;
      const reihenfolge = mischen(f.optionen.map((_, j) => j));
      const gewaehlt = new Set();
      const richtig = new Set([].concat(f.richtig));
      const buttons = reihenfolge.map(j => h("button", { class: "opt", type: "button", "aria-pressed": "false", onclick: () => {
        if (!mehr) gewaehlt.clear();
        gewaehlt.has(j) ? gewaehlt.delete(j) : gewaehlt.add(j);
        buttons.forEach((b, x) => { const an = gewaehlt.has(reihenfolge[x]); b.classList.toggle("gewaehlt", an); b.setAttribute("aria-pressed", String(an)); });
        if (w.sofort && w.beiAntwort) w.beiAntwort();
      } }, String(f.optionen[j])));
      if (mehr) box.append(h("p", { class: "muted" }, "Mehrere Antworten sind möglich."));
      box.append(h("div", { class: "optionen" }, buttons));
      w.auswerten = () => ({ richtig: gewaehlt.size === richtig.size && [...gewaehlt].every(x => richtig.has(x)), beantwortet: gewaehlt.size > 0 });
      w.sperren = () => buttons.forEach((b, x) => {
        b.disabled = true;
        if (richtig.has(reihenfolge[x])) b.classList.add("richtig");
        else if (gewaehlt.has(reihenfolge[x])) b.classList.add("falsch");
      });
    }

    if (f.typ === "zahl" || f.typ === "wort") {
      const zahl = f.typ === "zahl", feldTasten = zahl && klein();
      const eingabe = h("input", {
        class: "eingabe" + (zahl ? " zahl" : ""), type: "text", "aria-label": "Deine Antwort", readonly: feldTasten,
        inputmode: feldTasten ? "none" : zahl ? (f.antwort < 0 ? "text" : "decimal") : "text",
        autocomplete: "off", autocapitalize: "off", autocorrect: "off", spellcheck: "false",
        onkeydown: (e) => { if (e.key === "Enter") { e.preventDefault(); if (w.beiAntwort) w.beiAntwort(); } }
      });
      box.append(h("div", { class: "eingabe-zeile" }, eingabe, f.einheit ? h("span", {}, f.einheit) : null));
      const tasten = feldTasten ? ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0"].map(z => h("button", {
        class: "taste", type: "button", "aria-label": z === "⌫" ? "Löschen" : z,
        onclick: () => { eingabe.value = z === "⌫" ? eingabe.value.slice(0, -1) : (eingabe.value + z).slice(0, 3); }
      }, z)) : [];
      if (feldTasten) box.append(h("div", { class: "tastenfeld" }, tasten));
      w.fokus = () => { if (!feldTasten) eingabe.focus({ preventScroll: true }); };
      w.auswerten = () => {
        if (!eingabe.value.trim()) return { richtig: false, beantwortet: false };
        if (zahl) {
          const z = leseZahl(eingabe.value);
          return Number.isNaN(z) ? { richtig: false, beantwortet: false, hinweis: "Schreibe nur eine Zahl." }
            : { richtig: Math.abs(z - f.antwort) < 1e-9, beantwortet: true };
        }
        const v = vergleicheWort(eingabe.value, f.antwort, f.grossKleinEgal);
        return { richtig: v === "richtig", beantwortet: true, hinweis: v === "schreibung" ? "Achte auf Groß- und Kleinschreibung. " : "" };
      };
      w.sperren = () => {
        eingabe.readOnly = true; tasten.forEach(t => { t.disabled = true; });
        const ok = w.auswerten().richtig;
        eingabe.classList.add(ok ? "richtig" : "falsch");
        if (!ok) box.append(h("p", { class: "korrektur" }, "Richtig: ", h("strong", {}, `${zahl ? f.antwort.toLocaleString("de-DE", { maximumFractionDigits: 10 }) : [].concat(f.antwort)[0]}${f.einheit ? " " + f.einheit : ""}`)));
      };
    }

    if (f.typ === "zuordnen") {
      const ziele = mischen(f.paare.map(p => p.rechts));
      const zeilen = f.paare.map(p => {
        const sel = h("select", { "aria-label": `Passt zu: ${p.links}` }, h("option", { value: "" }, "– bitte wählen –"), ziele.map(z => h("option", { value: z }, z)));
        return { p, sel, zeile: h("div", { class: "zuordnung-zeile" }, h("div", { class: "links" }, p.links), sel) };
      });
      box.append(h("div", { class: "zuordnung" }, zeilen.map(z => z.zeile)));
      w.auswerten = () => ({ richtig: zeilen.every(z => z.sel.value === z.p.rechts), beantwortet: zeilen.every(z => z.sel.value) });
      w.sperren = () => zeilen.forEach(z => {
        z.sel.disabled = true;
        const ok = z.sel.value === z.p.rechts;
        z.zeile.classList.add(ok ? "richtig" : "falsch");
        if (!ok) z.zeile.append(h("div", { class: "korrektur" }, "Richtig: ", z.p.rechts));
      });
    }

    if (f.typ === "offen") {
      const ta = h("textarea", { "aria-label": "Deine Antwort", placeholder: "Schreibe deine Antwort hier …" });
      const selbst = h("div", {});
      let ok = false;
      box.append(ta, selbst);
      w.auswerten = () => ({ richtig: ok, beantwortet: ta.value.trim() !== "" });
      w.sperren = (danach) => {
        ta.readOnly = true;
        const knopf = (text, wert) => h("button", { class: "btn", type: "button", onclick: () => { ok = wert; selbst.querySelectorAll("button").forEach(b => { b.disabled = true; }); danach(); } }, text);
        selbst.replaceChildren(h("div", { class: "loesung" }, h("strong", {}, "Lösung: "), f.musterloesung),
          h("p", {}, "Vergleiche ehrlich. Stimmt deine Antwort?"), h("div", { class: "row" }, knopf("Ja, stimmt", true), knopf("Noch nicht ganz", false)));
      };
    }
    w.vorlesen = () => vonSelbst(text, f.sprache);
    return w;
  }

  // Zeigt eine Frage mit „Prüfen“, Rückmeldung und „Weiter“ (für Üben und Spiele).
  //   beiErgebnis(richtig) -> { zusatz, blase, weiterText, weiter }
  function stelleFrage(f, kopfTeile, beiErgebnis) {
    const w = frageWidget(f);
    const feedback = h("div", { "aria-live": "polite" }), blase = h("div", {});
    const weiter = h("button", { class: "btn btn-primary", type: "button", hidden: true });
    let fertig = false;
    const abschluss = () => {
      const r = w.auswerten(), e = beiErgebnis(r.richtig);
      merkeErgebnis(f, r.richtig);
      const erklaerung = (r.hinweis || "") + (f.erklaerung || "");
      feedback.replaceChildren(h("div", { class: "feedback " + (r.richtig ? "ok" : "nok") },
        h("strong", {}, (r.richtig ? "Richtig! " : "Nicht ganz. ") + (e.zusatz || "")), erklaerung));
      blase.replaceChildren(sprechblase(e.blase, { klein: true, hopp: r.richtig }));
      weiter.textContent = e.weiterText; weiter.onclick = e.weiter; weiter.hidden = false; weiter.focus();
      vonSelbst(`${r.richtig ? "Richtig!" : "Nicht ganz."} ${f.erklaerungVorlesen || erklaerung}`);
    };
    const pruefe = () => {
      if (fertig) return;
      const r = w.auswerten();
      if (!r.beantwortet) { blase.replaceChildren(sprechblase(r.hinweis || "Gib zuerst eine Antwort.", { klein: true })); return; }
      fertig = true; pruefen.hidden = true;
      if (f.typ === "offen") w.sperren(abschluss); else { w.sperren(); abschluss(); }
    };
    const pruefen = h("button", { class: "btn btn-primary", type: "button", hidden: w.sofort, onclick: pruefe }, "Prüfen ✓");
    w.beiAntwort = pruefe;
    zeige(h("div", { class: "stack" }, kopfTeile, h("article", { class: "card" }, w.knoten, feedback), h("div", { class: "row end" }, pruefen, weiter), blase));
    if (w.fokus) w.fokus();
    w.vorlesen();
  }

  // ---------- Üben ----------
  const UEBEN_MAX = { klein: 8, gross: 15 }; // Fragen pro Durchgang
  function ueben(k, ausKiste = false) {
    const fragen = mischen(ausKiste ? faellig() : k ? fragenVon(k) : aktiveUebungen()).slice(0, UEBEN_MAX[klein() ? "klein" : "gross"]);
    const name = ausKiste ? "Fehlerkiste" : k ? k.titel : "Gemischt";
    let i = 0, richtige = 0;
    function schritt() {
      stelleFrage(fragen[i], h("div", { class: "row between" },
        h("button", { class: "btn btn-ghost", type: "button", onclick: startseite }, "← Übersicht"),
        h("span", { class: "muted" }, `${name} · ${i + 1} von ${fragen.length}`)), (ok) => {
        if (ok) richtige++;
        i++;
        return { blase: ok ? lob() : trost(), weiterText: i < fragen.length ? "Weiter →" : "Fertig 🏁", weiter: i < fragen.length ? schritt : ende };
      });
    }
    function ende() {
      const anteil = richtige / fragen.length, n = sterne(anteil);
      if (k) {
        const alt = fortschritt.uebung[k.id];
        if (!alt || anteil > alt.best / alt.von) fortschritt.uebung[k.id] = { best: richtige, von: fragen.length };
        sichern();
      }
      const text = ausKiste ? (faellig().length ? "Gut gemacht! Es warten noch mehr." : "Die Fehlerkiste ist für heute leer!") : n === 3 ? "Alles richtig! Das kannst du!" : n === 2 ? "Sehr gut! Fast alles richtig." : "Gut geübt! Probier es gleich nochmal.";
      zeige(h("div", { class: "stack" },
        sprechblase(text, { hopp: true }),
        h("article", { class: "card resultat" },
          h("p", { class: "muted" }, name),
          h("div", { class: "note-gross", role: "img", "aria-label": `${n} von 3 Sternen` }, sternText(n)),
          h("p", {}, `${richtige} von ${fragen.length} richtig`)),
        h("div", { class: "row" },
          ausKiste && !faellig().length ? null : h("button", { class: "btn btn-primary", type: "button", onclick: () => ueben(k, ausKiste) }, ausKiste ? "📦 Weitere Aufgaben" : "✏️ Nochmal"),
          k && k.karten.length ? h("button", { class: "btn", type: "button", onclick: () => lernen(k, 0) }, "📖 Lernkarten") : null,
          h("button", { class: "btn", type: "button", onclick: startseite }, "Zur Übersicht"))));
      vonSelbst(`${text} ${richtige} von ${fragen.length} richtig.`);
    }
    schritt();
  }

  // ---------- Klassenarbeit ----------
  // Wie in der Schule: Rückmeldung erst nach dem Abgeben, Zurückblättern erlaubt, schwere Aufgaben zählen mehr Punkte.
  // Ohne offene Fragen, weil sich die nicht automatisch bewerten lassen.
  function arbeitWahl() {
    const themen = kapitel.filter(k => k.uebungen.some(f => f.typ !== "offen"));
    const gewaehlt = new Set(themen.filter(k => !istRep(k)).map(k => k.id));
    const auswahl = (werte, start) => { const s = h("select", {}, werte.map(([w, t]) => h("option", { value: w }, t))); s.value = start; return s; };
    const anzahl = auswahl([["10", "10 Aufgaben"], ["15", "15 Aufgaben"], ["20", "20 Aufgaben"]], "10");
    const zeit = auswahl([["0", "ohne Zeitlimit"], ["15", "15 Minuten"], ["30", "30 Minuten"], ["45", "45 Minuten"]], "0");
    const los = h("button", { class: "btn btn-primary", type: "button", onclick: () => arbeit(themen.filter(k => gewaehlt.has(k.id)), Number(anzahl.value), Number(zeit.value)) }, "Los geht’s 📝");
    const letzte = fortschritt.arbeiten.slice(-5).reverse();
    zeige(h("div", { class: "stack" },
      h("div", {}, h("button", { class: "btn btn-ghost", type: "button", onclick: startseite }, "← Übersicht")),
      sprechblase("Wie in der Schule: Ob etwas stimmt, erfährst du erst nach dem Abgeben."),
      h("article", { class: "card stack" }, h("h2", {}, "Was kommt dran?"),
        themen.map(k => h("label", { class: "rep-wahl" }, h("input", { type: "checkbox", checked: gewaehlt.has(k.id), onchange: (e) => {
          e.target.checked ? gewaehlt.add(k.id) : gewaehlt.delete(k.id); los.disabled = !gewaehlt.size;
        } }), ` ${k.fach}: ${k.titel}`)),
        h("label", { class: "feld" }, h("span", { class: "feld-name" }, "Wie viele Aufgaben?"), anzahl),
        h("label", { class: "feld" }, h("span", { class: "feld-name" }, "Wie viel Zeit?"), zeit),
        h("div", {}, los)),
      letzte.length ? h("article", { class: "card" }, h("h2", {}, "Letzte Klassenarbeiten"),
        letzte.map(a => h("p", {}, `${new Date(a.am).toLocaleDateString("de-DE")}: ${a.punkte} von ${a.von} Punkten (${Math.round(100 * a.punkte / a.von)} %)`))) : null));
  }
  function arbeit(themen, anzahl, minuten) {
    // reihum aus jedem Thema ziehen, dann von leicht nach schwer
    const stapel = themen.map(k => mischen(fragenVon(k).filter(f => f.typ !== "offen"))), fragen = [];
    while (fragen.length < anzahl && stapel.some(s => s.length)) for (const s of stapel) if (s.length && fragen.length < anzahl) fragen.push(s.pop());
    fragen.sort((a, b) => schwereVon(a) - schwereVon(b));
    const teile = fragen.map(frageWidget);
    const uhr = h("strong", {}), ende = Date.now() + minuten * 60000;
    let i = 0, abgegeben = false;
    const punkteText = (n) => n === 1 ? "1 Punkt" : `${n} Punkte`;
    const zeitZeigen = () => { const s = Math.max(0, Math.ceil((ende - Date.now()) / 1000)); uhr.textContent = `⏱️ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; return s; };
    const abgeben = () => {
      const offen = teile.filter(w => !w.auswerten().beantwortet).length;
      if (!offen || confirm(`${offen === 1 ? "1 Aufgabe ist" : `${offen} Aufgaben sind`} noch offen. Trotzdem abgeben?`)) auswertung();
    };
    function seite(n) {
      i = n;
      const w = teile[i], letzte = i === fragen.length - 1;
      w.beiAntwort = () => letzte ? abgeben() : seite(i + 1);
      zeige(h("div", { class: "stack" },
        h("div", { class: "row between" },
          h("button", { class: "btn btn-ghost", type: "button", onclick: () => { if (confirm("Klassenarbeit abbrechen? Die Antworten gehen verloren.")) startseite(); } }, "← Abbrechen"),
          minuten ? uhr : null, h("span", { class: "muted" }, `Aufgabe ${i + 1} von ${fragen.length}`)),
        h("article", { class: "card" }, h("p", { class: "muted" }, punkteText(schwereVon(fragen[i]))), w.knoten),
        h("div", { class: "row between" },
          h("button", { class: "btn", type: "button", disabled: i === 0, onclick: () => seite(i - 1) }, "← Zurück"),
          h("button", { class: "btn btn-primary", type: "button", onclick: w.beiAntwort }, letzte ? "Abgeben ✓" : "Weiter →")),
        h("div", { class: "row mittig" }, fragen.map((_, j) => h("button", {
          class: "arbeit-nr" + (j === i ? " aktiv" : teile[j].auswerten().beantwortet ? " fertig" : ""), type: "button", "aria-label": `Aufgabe ${j + 1}`, onclick: () => seite(j) }, String(j + 1))))));
      if (w.fokus) w.fokus();
    }
    function auswertung(zeitUm = false) {
      if (abgegeben) return;
      abgegeben = true;
      const erg = fragen.map((f, j) => {
        const r = teile[j].auswerten(), punkte = schwereVon(f);
        teile[j].sperren(); merkeErgebnis(f, r.richtig);
        return { f, r, punkte, knoten: h("article", { class: "card" }, h("p", { class: "muted" }, `Aufgabe ${j + 1} · ${r.richtig ? punkte : 0} von ${punkte} ${punkte === 1 ? "Punkt" : "Punkten"}${r.beantwortet ? "" : " · nicht beantwortet"}`), teile[j].knoten,
          h("div", { class: "feedback " + (r.richtig ? "ok" : "nok") }, h("strong", {}, r.richtig ? "Richtig! " : "Nicht ganz. "), (r.hinweis || "") + (f.erklaerung || ""))) };
      });
      const von = erg.reduce((s, x) => s + x.punkte, 0), punkte = erg.reduce((s, x) => s + (x.r.richtig ? x.punkte : 0), 0);
      fortschritt.arbeiten = [...fortschritt.arbeiten, { am: Date.now(), punkte, von }].slice(-20); sichern();
      const schwach = themen.filter(k => { const t = erg.filter(x => x.f.kapitel === k); return t.length && t.filter(x => x.r.richtig).length / t.length < .75; });
      const falsch = erg.filter(x => !x.r.richtig), gut = erg.filter(x => x.r.richtig);
      zeige(h("div", { class: "stack" },
        sprechblase((zeitUm ? "Die Zeit ist um. " : "") + (falsch.length ? "Schau dir an, was noch nicht geklappt hat. Diese Aufgaben kommen in die Fehlerkiste." : "Alles richtig! Du bist bereit."), { hopp: true }),
        h("article", { class: "card resultat" }, h("div", { class: "note-gross" }, `${Math.round(100 * punkte / von)} %`), h("p", {}, `${punkte} von ${von} Punkten`)),
        schwach.length ? h("article", { class: "card" }, h("h2", {}, "Das übst du am besten nochmal"),
          h("div", { class: "row" }, schwach.map(k => h("button", { class: "btn", type: "button", onclick: () => ueben(k) }, `${k.icon || "📘"} ${k.titel}`)))) : null,
        falsch.map(x => x.knoten),
        gut.length ? h("details", { class: "card repetition" }, h("summary", {}, h("strong", {}, `✅ Richtig gelöst (${gut.length})`)), h("div", { class: "stack" }, gut.map(x => x.knoten))) : null,
        h("div", { class: "row" },
          h("button", { class: "btn btn-primary", type: "button", onclick: startseite }, "Zur Übersicht"),
          h("button", { class: "btn", type: "button", onclick: arbeitWahl }, "📝 Neue Klassenarbeit"))));
    }
    seite(0);
    if (minuten) {
      zeitZeigen();
      const takt = setInterval(() => {
        if (abgegeben || !uhr.isConnected) clearInterval(takt); // abgegeben oder Seite verlassen
        else if (!zeitZeigen()) { clearInterval(takt); auswertung(true); }
      }, 500);
    }
  }

  // ---------- Lernspiele ----------
  // Offene Fragen sind ausgeschlossen: Selbstbewertung ließe sich im Spiel zu leicht ausnutzen.
  const SPIELE = {
    flug: { name: "Himmelsflug", icon: "🚀", art: "Geschicklichkeit", einheit: "Sterne", text: "Gedrückt halten zum Steigen. Sterne sammeln, Wolken ausweichen." },
    faenger: { name: "Obst-Fänger", icon: "🍎", art: "Geschicklichkeit", einheit: "Obst", text: "Fange das Obst und weiche den Kakteen aus." },
    jagd: { name: "Monster-Jagd", icon: "👾", art: "Reaktion", einheit: "Monster", text: "Monster schnell antippen, Küken in Ruhe lassen." },
    turm: { name: "Burg-Verteidigung", icon: "🏰", art: "Strategie", einheit: "Wellen", text: "Baue Türme und schütze die Burg vor den Monsterwellen." },
    sortieren: { name: "Sortier-Rennen", icon: "🗂️", art: "Lernspiel – ohne Fragen dazwischen", einheit: "% richtig", text: "Karten fallen herunter: Sortiere sie schnell in die richtige Kiste." },
    stadt: { name: "Meine Stadt", icon: "🏗️", art: "Ruhig, ohne Zeitdruck", einheit: "Gold", text: "Verdiene Gold und baue deine eigene Stadt. Sie bleibt gespeichert." }
  };
  // Welche Spiele und wie viele richtige Antworten pro Runde
  const SPIEL_MODUS = {
    klein: { spiele: ["flug", "faenger", "stadt"], fragenProRunde: 2, sekunden: 30, leben: 5 },
    gross: { spiele: ["flug", "faenger", "jagd", "turm", "sortieren", "stadt"], fragenProRunde: 3, sekunden: 30, leben: 3 }
  };
  // Rohstoffe: Gold liegt in stadt.muenzen, alle anderen in stadt.vorrat
  const RES = {
    gold: { icon: "💰", name: "Gold" }, holz: { icon: "🌲", name: "Holz" }, nahrung: { icon: "🌾", name: "Nahrung" },
    stein: { icon: "⛰️", name: "Stein" }, lehm: { icon: "🏺", name: "Lehm" }, ziegel: { icon: "🧱", name: "Ziegel" }
  };
  // Siedlungsstufe steigt mit den Einwohnern (Häuser); höhere Stufen schalten Gebäude und Rohstoffe frei
  const SIEDLUNG = [{ name: "Siedlung", ab: 0, neu: "" }, { name: "Dorf", ab: 4, neu: "Stein" }, { name: "Stadt", ab: 8, neu: "Lehm und Ziegel" }];
  // Kleiner Modus: nur Gold, keine Rohstoffe, alles von Anfang an
  const GEBAEUDE_KLEIN = [
    ["k-blumen", "🌷", "Blumen", 1], ["k-baum", "🌳", "Baum", 1], ["k-haus", "🏠", "Haus", 2], ["k-hund", "🐕", "Hund", 2], ["k-pferd", "🐎", "Pferd", 3],
    ["k-brunnen", "⛲", "Brunnen", 3], ["k-eis", "🍦", "Eis", 3], ["k-schule", "🏫", "Schule", 4], ["k-zirkus", "🎪", "Zirkus", 5], ["k-riesenrad", "🎡", "Riesenrad", 6], ["k-schloss", "🏰", "Schloss", 8]
  ].map(([id, icon, name, gold]) => ({ id, icon, name, stufe: 1, kosten: { gold }, ertrag: {}, einwohner: 0 }));
  // [id, Symbol, Name, ab Stufe, Kosten, Ertrag pro Bauphase, Einwohner]
  const GEBAEUDE = [
    ["holzfaeller", "🪓", "Holzfäller", 1, { gold: 3 }, { holz: 2 }],
    ["feld", "🌾", "Feld", 1, { gold: 2, holz: 2 }, { nahrung: 2 }],
    ["haus", "🏠", "Haus", 1, { holz: 3, nahrung: 2 }, {}, 2],
    ["laden", "🏪", "Laden", 1, { holz: 4, nahrung: 2 }, { gold: 1 }],
    ["baum", "🌳", "Baum", 1, { gold: 1 }], ["blumen", "🌷", "Blumen", 1, { gold: 1 }],
    ["steinbruch", "⛏️", "Steinbruch", 2, { holz: 5, gold: 3 }, { stein: 2 }],
    ["brunnen", "⛲", "Brunnen", 2, { stein: 3 }], ["hundepark", "🐕", "Hundepark", 2, { holz: 6, gold: 4 }],
    ["zirkus", "🎪", "Zirkus", 2, { stein: 4, gold: 4 }],
    ["lehmgrube", "🏺", "Lehmgrube", 3, { holz: 4, stein: 3 }, { lehm: 2 }],
    ["ziegelei", "🧱", "Ziegelei", 3, { stein: 4, lehm: 3 }, { ziegel: 1 }],
    ["schule", "🏫", "Schule", 3, { ziegel: 4, gold: 5 }], ["spital", "🏥", "Krankenhaus", 3, { ziegel: 6, gold: 6 }],
    ["riesenrad", "🎡", "Riesenrad", 3, { ziegel: 8, gold: 10 }], ["stadion", "🏟️", "Stadion", 3, { ziegel: 12, gold: 15 }],
    ["schloss", "🏰", "Schloss", 3, { ziegel: 20, stein: 10, gold: 20 }]
  ].map(([id, icon, name, stufe, kosten, ertrag = {}, einwohner = 0]) => ({ id, icon, name, stufe, kosten, ertrag, einwohner }));
  // Schwere einer Übungsfrage (1 leicht bis 3 schwer): Feld „schwierigkeit“, sonst nach Fragetyp
  const schwereVon = (f) => {
    const s = Math.round(Number(f.schwierigkeit));
    return s >= 1 && s <= 3 ? s : ({ auswahl: 1, zahl: 1, wort: 2, zuordnen: 2, mehrfach: 3 }[f.typ] || 1);
  };
  // Anzahl = Schwere. Qualität: mittel +1 Grundrohstoff, schwer +1 Grundrohstoff und +1 Edelrohstoff (Stein ab Dorf, Ziegel ab Stadt)
  function lohnFuer(st, schwere) {
    const lohn = { gold: schwere };
    if (klein()) return lohn;
    const knapp = vorrat(st, "holz") <= vorrat(st, "nahrung") ? "holz" : "nahrung";
    if (schwere >= 2) lohn[knapp] = 1;
    if (schwere >= 3) { const edel = st.stufe >= 3 ? "ziegel" : st.stufe >= 2 ? "stein" : knapp; lohn[edel] = (lohn[edel] || 0) + 1; }
    return lohn;
  }
  const gewinnText = (obj) => Object.entries(obj).map(([r, n]) => `+${n} ${RES[r].icon}`).join(" ");
  const kostenText = (obj) => Object.entries(obj).map(([r, n]) => `${RES[r].icon}${n}`).join(" ");
  const STADT_FELDER = 30;
  const STUFEN = { leicht: { name: "Leicht", icon: "🟢" }, mittel: { name: "Mittel", icon: "🟡" }, schwer: { name: "Schwer", icon: "🔴" } };
  const STUFEN_TEXT = {
    flug: {
      leicht: "Langsam, wenige und kleine Wolken.",
      mittel: "Normales Tempo, mehr Wolken, einige bewegen sich auf und ab.",
      schwer: "Schnell, viele große Wolken, die meisten bewegen sich."
    },
    faenger: {
      leicht: "Das Obst fällt langsam, nur wenige Kakteen.",
      mittel: "Schneller und mehr Kakteen.",
      schwer: "Sehr schnell und sehr viele Kakteen."
    },
    sortieren: {
      leicht: "Karten fallen langsam, 5 Leben.",
      mittel: "Schneller, 3 Leben.",
      schwer: "Sehr schnell, 3 Leben."
    },
    turm: {
      leicht: "Mehr Leben und Startmünzen, schwächere Monster.",
      mittel: "Ausgeglichen: Plane deine Türme gut.",
      schwer: "Wenig Leben, zähe und schnelle Monster."
    },
    jagd: {
      leicht: "Monster bleiben länger sichtbar, nur selten ein Küken.",
      mittel: "Schneller und mehr Küken als Falle.",
      schwer: "16 Löcher, sehr schnell, viele Küken."
    }
  };
  // Im kleinen Modus gibt es keine Stufenwahl, die Spiele laufen in der Stufe „klein“
  const mitStufen = (id) => !klein() && id in STUFEN_TEXT;

  const spielPool = () => aktiveUebungen().filter(f => f.typ !== "offen");
  const sortierSaetze = () => aktiveKapitel().flatMap(k => k.sortieren || []);
  function spielEinstellungen() {
    const m = SPIEL_MODUS[klein() ? "klein" : "gross"];
    const fragen = spielPool().length, saetze = sortierSaetze().length;
    return Object.assign({}, m, { spiele: m.spiele.filter(id => id === "sortieren" ? saetze : fragen) });
  }
  function spielStand(id) {
    return (fortschritt.spiele[id] = fortschritt.spiele[id] || { rekord: 0, total: 0, runden: 0 });
  }
  function stadtStand() {
    const st = (fortschritt.stadt = fortschritt.stadt || { muenzen: 0, felder: [] });
    st.vorrat = st.vorrat || {}; st.stufe = st.stufe || 1;
    while (st.felder.length < STADT_FELDER) st.felder.push(null);
    return st;
  }
  const vorrat = (st, r) => r === "gold" ? st.muenzen : (st.vorrat[r] || 0);
  const vorratAendern = (st, r, n) => { if (r === "gold") st.muenzen += n; else st.vorrat[r] = (st.vorrat[r] || 0) + n; };
  const kannBezahlen = (st, kosten) => Object.entries(kosten).every(([r, n]) => vorrat(st, r) >= n);
  const bauInfo = (id) => GEBAEUDE.concat(GEBAEUDE_KLEIN).find(g => g.id === id);
  const einwohner = (st) => st.felder.reduce((s, id) => s + ((bauInfo(id) || {}).einwohner || 0), 0);
  function ertragProRunde(st) {
    const summe = {};
    for (const id of st.felder) for (const [r, n] of Object.entries((bauInfo(id) || {}).ertrag || {})) summe[r] = (summe[r] || 0) + n;
    return summe;
  }
  // erhöht die Stufe, wenn genug Einwohner da sind; gibt einen Hinweistext zurück
  function stufePruefen(st) {
    const neu = SIEDLUNG.reduce((s, x, i) => einwohner(st) >= x.ab ? i + 1 : s, 1);
    if (neu <= st.stufe) return "";
    st.stufe = neu; sichern();
    return `Neue Stufe: ${SIEDLUNG[neu - 1].name}! Neue Gebäude und ${SIEDLUNG[neu - 1].neu} sind freigeschaltet. `;
  }
  const antworten = (n) => n === 1 ? "1 richtige Antwort" : `${n} richtige Antworten`;

  function spielStart() {
    const cfg = spielEinstellungen();
    const karten = cfg.spiele.map(id => {
      const sp = SPIELE[id];
      const st = id === "stadt" || mitStufen(id) ? null : spielStand(id);
      const stadt = id === "stadt" ? stadtStand() : null;
      const stufenRekorde = mitStufen(id) ? Object.keys(STUFEN).filter(k => spielStand(`${id}-${k}`).runden).map(k => `${STUFEN[k].name} ${spielStand(`${id}-${k}`).rekord}${id === "sortieren" ? " %" : ""}`) : [];
      const info = stufenRekorde.length ? `Rekord: ${stufenRekorde.join(" · ")}` :
        st && st.runden ? `Rekord: ${st.rekord} ${sp.einheit}` :
        stadt && stadt.felder.some(Boolean) ? `${stadt.felder.filter(Boolean).length} Gebäude gebaut` : "Noch nicht gespielt";
      return h("button", { class: "spiel-wahl", type: "button", onclick: () => { spielSitzung(id); } },
        h("span", { class: "spiel-wahl-icon", "aria-hidden": "true" }, sp.icon),
        h("span", { class: "spiel-wahl-name" }, sp.name),
        klein() ? null : h("span", { class: "spiel-wahl-art" }, sp.art),
        klein() ? null : h("span", { class: "spiel-wahl-text" }, sp.text),
        h("span", { class: "spiel-wahl-info" }, info));
    });
    const text = klein() ? "Welches Spiel möchtest du spielen?" : `Welches Spiel möchtest du spielen? Für jede Runde brauchst du ${antworten(cfg.fragenProRunde)}.`;
    zeige(h("div", { class: "stack" },
      h("div", { class: "row between" },
        h("button", { class: "btn btn-ghost", type: "button", onclick: startseite }, "← Übersicht"),
        h("span", { class: "muted" }, "Spiel wählen")),
      sprechblase(text, { hopp: true }),
      h("div", { class: "spiel-wahl-raster" }, karten)));
    vonSelbst(text);
  }

  function spielSitzung(id) {
    const sp = SPIELE[id];
    const cfg = spielEinstellungen();
    const pool = spielPool();
    const istStadt = id === "stadt";
    const istTurm = id === "turm";
    const TD = window.LernSpiel.turm;
    const MUENZEN_PRO_ANTWORT = 2;
    let td = null; // Zustand der Burg-Verteidigung
    let warteschlange = mischen(pool);
    const sitzung = { energie: 0, richtig: 0, beantwortet: 0, punkte: 0, runden: 0 };
    const hatStufen = mitStufen(id);
    const gemerkt = fortschritt.stufen[id];
    let stufe = klein() ? "klein" : STUFEN[gemerkt] ? gemerkt : "leicht";
    const rekordId = () => hatStufen ? `${id}-${stufe}` : id;

    function stufenWahl(danach) {
      zeige(h("div", { class: "stack" },
        h("div", { class: "row between" },
          h("button", { class: "btn btn-ghost", type: "button", onclick: spielStart }, "← Spiel wählen"),
          h("span", { class: "muted" }, `${sp.icon} ${sp.name}`)),
        sprechblase(`Wie schwer soll „${sp.name}“ sein? Du kannst die Stufe später wieder ändern.`, { klein: true }),
        h("div", { class: "spiel-wahl-raster" }, Object.entries(STUFEN).map(([k, v]) => {
          const r = spielStand(`${id}-${k}`);
          return h("button", { class: "spiel-wahl" + (k === stufe ? " zuletzt" : ""), type: "button",
            onclick: () => { stufe = k; fortschritt.stufen[id] = k; sichern(); danach(); } },
            h("span", { class: "spiel-wahl-icon", "aria-hidden": "true" }, v.icon),
            h("span", { class: "spiel-wahl-name" }, v.name),
            h("span", { class: "spiel-wahl-text" }, STUFEN_TEXT[id][k]),
            h("span", { class: "spiel-wahl-info" }, r.runden ? `Rekord: ${r.rekord} ${sp.einheit}` : "Noch nicht gespielt"));
        }))));
    }

    function energieAnzeige() {
      const n = cfg.fragenProRunde;
      return h("div", { class: "energie", role: "group", "aria-label": `Energie ${sitzung.energie} von ${n}` },
        h("span", { class: "energie-label" }, "⚡ Energie"),
        h("div", { class: "energie-zellen" }, Array.from({ length: n }, (_, i) => h("span", { class: i < sitzung.energie ? "voll" : "" }))),
        h("span", { class: "muted" }, istStadt ? `💰 ${stadtStand().muenzen} Gold` :
          istTurm ? `💰 ${td.muenzen} · ♥ ${Math.max(0, td.leben)} · Welle ${td.welle}` : `${sp.icon} ${sitzung.punkte} ${sp.einheit}`));
    }
    function kopf(text) {
      return h("div", { class: "row between" },
        h("button", { class: "btn btn-ghost", type: "button", onclick: sitzungEnde }, "← Beenden"),
        h("span", { class: "muted" }, text));
    }

    function frage() {
      if (!warteschlange.length) warteschlange = mischen(pool);
      const f = warteschlange.shift();
      const energieBox = h("div", {}, energieAnzeige());
      stelleFrage(f, [kopf(`${sp.icon} ${sp.name} · ${sitzung.richtig} von ${sitzung.beantwortet} richtig`), energieBox], (ok) => {
        sitzung.beantwortet++;
        let belohnung = "Diese Frage kommt später nochmal. ";
        if (ok) {
          sitzung.richtig++; sitzung.energie++;
          belohnung = "+1 Energie ⚡ ";
          if (istStadt) {
            const lohn = lohnFuer(stadtStand(), schwereVon(f));
            for (const [r, n] of Object.entries(lohn)) vorratAendern(stadtStand(), r, n);
            sitzung.punkte += lohn.gold; sichern(); belohnung = gewinnText(lohn) + " ";
          }
          if (istTurm) { td.muenzen += MUENZEN_PRO_ANTWORT; belohnung = `+${MUENZEN_PRO_ANTWORT} Münzen 💰 `; }
        } else warteschlange.splice(Math.min(3, warteschlange.length), 0, f); // kommt bald nochmal
        energieBox.replaceChildren(energieAnzeige());
        const bereit = sitzung.energie >= cfg.fragenProRunde;
        return {
          zusatz: belohnung,
          blase: bereit ? (istStadt ? "Energie voll! Zeit zum Bauen!" : "Energie voll! Bereit zum Spielen?") : ok ? lob() : trost(),
          weiterText: bereit ? `${sp.icon} ${istStadt ? "Zur Stadt" : istTurm ? "Zur Burg" : "Spielen"}!` : "Weiter →",
          weiter: bereit ? (istStadt ? zurStadt : istTurm ? () => verteidigung() : runde) : frage
        };
      });
    }

    // Geschicklichkeitsspiele
    function runde() {
      sitzung.energie -= cfg.fragenProRunde;
      const buehne = h("div", { class: "spiel-buehne" });
      const hilfe = { flug: "Maus, Finger oder Leertaste gedrückt halten = steigen, loslassen = sinken.",
        faenger: "Mit Finger oder Maus führen, oder mit den Pfeiltasten ← → bewegen.",
        jagd: stufe === "schwer" ? "Monster antippen." : "Monster antippen. Mit der Tastatur: Ziffern 1–9 für die Löcher." }[id];
      zeige(h("div", { class: "stack" }, kopf(sp.name + (hatStufen ? ` · ${STUFEN[stufe].name}` : "")), buehne, h("p", { class: "muted spiel-hilfe" }, hilfe)));
      window.LernSpiel[id](buehne, { sekunden: cfg.sekunden, leben: cfg.leben, bild: figurQuelle(), stufe }).then(res => {
        if (res.abgebrochen) return;
        sitzung.punkte += res.punkte; sitzung.runden++;
        const st = spielStand(rekordId());
        const neuerRekord = res.punkte > st.rekord && st.runden > 0;
        st.rekord = Math.max(st.rekord, res.punkte); st.total += res.punkte; st.runden++;
        sichern();
        const text = neuerRekord ? `Neuer Rekord: ${res.punkte} ${sp.einheit}! Toll!` :
          res.leben <= 0 ? `Oh nein, keine Leben mehr! Trotzdem ${res.punkte} ${sp.einheit}.` :
          `Geschafft! ${res.punkte} ${sp.einheit}.`;
        zeige(h("div", { class: "stack" },
          sprechblase(text, { hopp: true }),
          h("article", { class: "card resultat" },
            h("p", { class: "muted" }, "Diese Runde"),
            h("div", { class: "note-gross" }, `${sp.icon} ${res.punkte}`),
            h("p", {}, `${hatStufen ? "Stufe " + STUFEN[stufe].name + " · " : ""}Rekord: ${st.rekord} · in diesem Spiel total: ${sitzung.punkte} ${sp.einheit}`)),
          h("div", { class: "row" },
            h("button", { class: "btn btn-primary", type: "button", onclick: frage }, "Weiter mit Fragen"),
            hatStufen ? h("button", { class: "btn", type: "button", onclick: () => stufenWahl(frage) }, `Stufe ändern (jetzt: ${STUFEN[stufe].name})`) : null,
            h("button", { class: "btn", type: "button", onclick: sitzungEnde }, "Spiel beenden"))));
        vonSelbst(text);
      });
    }

    // Ruhiges Aufbauspiel: Gebäude liefern bei jedem Besuch Rohstoffe, mehr Einwohner schalten neue Stufen frei
    let gewaehlt = null, stadtHinweis = "";
    function zurStadt() {
      const st = stadtStand();
      const ertrag = ertragProRunde(st);
      for (const [r, n] of Object.entries(ertrag)) vorratAendern(st, r, n);
      sichern();
      const teile = Object.entries(ertrag).map(([r, n]) => `+${n} ${RES[r].icon}`);
      stadtHinweis = (teile.length ? `Ernte: ${teile.join(" ")}. ` : "") + stufePruefen(st);
      stadt();
      vonSelbst("Was möchtest du bauen?");
    }
    function stadt() {
      sitzung.energie = 0; sitzung.runden++;
      const st = stadtStand();
      const wert = st.felder.reduce((s, id) => s + Object.values((bauInfo(id) || {}).kosten || {}).reduce((a, b) => a + b, 0), 0);
      const sichtbar = klein() ? ["gold"] : ["gold", "holz", "nahrung", ...(st.stufe >= 2 ? ["stein"] : []), ...(st.stufe >= 3 ? ["lehm", "ziegel"] : [])];
      const ertrag = ertragProRunde(st);
      const naechste = SIEDLUNG[st.stufe];
      const meldung = h("p", { class: "muted", role: "status" },
        gewaehlt === "abriss" ? "Tippe auf ein Gebäude, um es abzureißen (ohne Rückgabe der Rohstoffe)." :
        gewaehlt ? `Tippe auf ein freies Feld, um ${bauInfo(gewaehlt).name} zu bauen.` : "Wähle unten ein Gebäude.");
      const shop = h("div", { class: "stadt-shop", role: "group", "aria-label": "Gebäude wählen" },
        (klein() ? GEBAEUDE_KLEIN : GEBAEUDE.filter(g => g.stufe <= st.stufe)).map(g => h("button", {
          type: "button", class: "stadt-gebaeude" + (gewaehlt === g.id ? " aktiv" : ""), disabled: !kannBezahlen(st, g.kosten),
          "aria-pressed": String(gewaehlt === g.id), onclick: () => { gewaehlt = g.id; stadtNeu(); }
        }, h("span", { class: "stadt-icon", "aria-hidden": "true" }, g.icon), h("span", {}, g.name), h("span", { class: "stadt-preis" }, kostenText(g.kosten)),
          Object.keys(g.ertrag).length ? h("span", { class: "stadt-preis" }, `Ertrag ${kostenText(g.ertrag)}`) : null,
          g.einwohner ? h("span", { class: "stadt-preis" }, `👥 ${g.einwohner}`) : null)),
        h("button", { type: "button", class: "stadt-gebaeude" + (gewaehlt === "abriss" ? " aktiv" : ""), "aria-pressed": String(gewaehlt === "abriss"),
          onclick: () => { gewaehlt = "abriss"; stadtNeu(); } }, h("span", { class: "stadt-icon", "aria-hidden": "true" }, "🧹"), h("span", {}, "Abreißen"), h("span", { class: "stadt-preis" }, "gratis")));
      const raster = h("div", { class: "stadt-raster" }, st.felder.map((idx, i) => {
        const g = bauInfo(idx);
        return h("button", { type: "button", class: "stadt-feld" + (g ? " bebaut" : ""), "aria-label": `Feld ${i + 1}: ${g ? g.name : "frei"}`,
          onclick: () => {
            if (gewaehlt === "abriss") { if (g) { st.felder[i] = null; sichern(); stadtHinweis = ""; stadtNeu(); } return; }
            const neu = bauInfo(gewaehlt);
            if (!neu || g || !kannBezahlen(st, neu.kosten)) return;
            for (const [r, n] of Object.entries(neu.kosten)) vorratAendern(st, r, -n);
            st.felder[i] = neu.id;
            stadtHinweis = stufePruefen(st); sichern();
            if (!kannBezahlen(st, neu.kosten)) gewaehlt = null;
            stadtNeu();
          } }, g ? g.icon : "");
      }));
      zeige(h("div", { class: "stack" },
        kopf(`Die Stadt von ${kind.name}`),
        sprechblase(stadtHinweis || (st.felder.every(Boolean) ? "Wow, alles ist bebaut! Du kannst Gebäude abreißen und neu planen." : "Was bauen wir?"), { klein: true, hopp: !!stadtHinweis }),
        h("div", { class: "vorrat" }, sichtbar.map(r => h("strong", {}, `${RES[r].icon} ${vorrat(st, r)}`))),
        klein() ? null : h("div", { class: "row between" },
          h("span", {}, `${SIEDLUNG[st.stufe - 1].name} · 👥 ${einwohner(st)}`),
          h("span", { class: "muted" }, naechste ? `Nächste Stufe ab 👥 ${naechste.ab}` : `Wert: ${wert}`)),
        klein() ? null : h("p", { class: "muted" }, Object.keys(ertrag).length ? `Ertrag pro Runde: ${kostenText(ertrag)}` : "Baue einen Holzfäller und ein Feld, dann gibt es jede Runde Rohstoffe."),
        h("div", { class: "card stadt-karte" }, raster),
        meldung,
        shop,
        h("div", { class: "row" },
          h("button", { class: "btn btn-primary", type: "button", onclick: () => { gewaehlt = null; stadtHinweis = ""; frage(); } }, "Weiter mit Fragen"),
          h("button", { class: "btn", type: "button", onclick: sitzungEnde }, "Spiel beenden"))));
    }
    function stadtNeu() { const y = window.scrollY; sitzung.runden--; stadt(); window.scrollTo(0, y); }

    // Burg-Verteidigung: Bauphase
    let gewaehltTyp = null, gewaehlterTurm = null, tempo = 1;
    const turmName = (k) => TD.TYPEN[k].name;
    function verteidigungNeu(text) { const y = window.scrollY; verteidigung(text); window.scrollTo(0, y); }
    function verteidigung(text) {
      const buehne = h("div", { class: "spiel-buehne" });
      const n = cfg.fragenProRunde, bereit = sitzung.energie >= n;
      const meldung = h("p", { class: "muted", role: "status" }, text ||
        (gewaehltTyp ? `Tippe auf ein freies grünes Feld, um „${turmName(gewaehltTyp)}“ zu bauen.` :
          gewaehlterTurm ? "" : "Wähle unten einen Turm und tippe auf ein freies grünes Feld. Tippe auf einen Turm, um ihn zu verbessern."));
      let info = null;
      if (gewaehlterTurm) {
        const t = gewaehlterTurm, up = TD.upgradePreis(t), wert = TD.verkaufWert(t);
        info = h("div", { class: "card turm-info" },
          h("strong", {}, `${TD.TYPEN[t.typ].icon} ${turmName(t.typ)} · Stufe ${t.stufe} von 3`),
          h("div", { class: "row" },
            up ? h("button", { class: "btn btn-primary", type: "button", disabled: td.muenzen < up, onclick: () => {
              td.muenzen -= up; t.investiert += up; t.stufe++; verteidigungNeu(`${turmName(t.typ)} ist jetzt auf Stufe ${t.stufe}.`);
            } }, `⬆️ Verbessern (💰 ${up})`) : h("span", { class: "muted" }, "Höchste Stufe erreicht"),
            h("button", { class: "btn", type: "button", onclick: () => {
              td.muenzen += wert; td.tuerme = td.tuerme.filter(x => x !== t); gewaehlterTurm = null;
              verteidigungNeu(`Verkauft: +${wert} ${wert === 1 ? "Münze" : "Münzen"}.`);
            } }, `Verkaufen (+💰 ${wert})`),
            h("button", { class: "btn btn-ghost", type: "button", onclick: () => { gewaehlterTurm = null; verteidigungNeu(); } }, "Schließen")));
      }
      const shop = h("div", { class: "stadt-shop turm-shop", role: "group", "aria-label": "Turm wählen" },
        Object.entries(TD.TYPEN).map(([k, v]) => h("button", {
          type: "button", class: "stadt-gebaeude" + (gewaehltTyp === k ? " aktiv" : ""), disabled: td.muenzen < v.preis,
          "aria-pressed": String(gewaehltTyp === k),
          onclick: () => {
            gewaehltTyp = gewaehltTyp === k ? null : k; gewaehlterTurm = null; verteidigungNeu();
            // Auf kleinen Bildschirmen liegt der Shop unter dem Spielfeld: zum Feld scrollen
            const feld = document.querySelector(".spiel-buehne");
            if (gewaehltTyp && feld && feld.getBoundingClientRect().top < 70) feld.scrollIntoView({ block: "center", behavior: "smooth" });
          }
        }, h("span", { class: "stadt-icon", "aria-hidden": "true" }, v.icon), h("span", {}, turmName(k)),
          h("span", { class: "stadt-preis" }, `💰 ${v.preis}`), h("span", { class: "turm-text" }, v.text))));
      zeige(h("div", { class: "stack" },
        kopf(`🏰 Burg-Verteidigung · Stufe ${STUFEN[stufe].name}`),
        h("div", { class: "row between" }, h("strong", {}, `💰 ${td.muenzen} Münzen`), h("span", { class: "muted" }, `♥ ${Math.max(0, td.leben)} · nächste: Welle ${td.welle}`)),
        buehne, meldung, info, shop,
        h("div", { class: "row" },
          h("button", { class: "btn btn-primary", type: "button", disabled: !bereit, onclick: welleStarten },
            bereit ? `🌊 Welle ${td.welle} starten` : `🌊 Noch ${n - sitzung.energie} richtige Antwort(en) bis zur Welle`),
          h("button", { class: "btn", type: "button", onclick: () => { gewaehltTyp = null; gewaehlterTurm = null; frage(); } }, "Fragen beantworten (mehr Münzen)"))));
      TD.bau(buehne, td, {
        bild: figurQuelle(), begleiter: hundQuelle(), typ: () => gewaehltTyp, auswahl: () => gewaehlterTurm,
        onKlick: ({ sp: x, ze: y, turm, frei }) => {
          if (turm) {
            gewaehlterTurm = turm; gewaehltTyp = null; verteidigungNeu();
            const box = document.querySelector(".turm-info");
            if (box && box.getBoundingClientRect().bottom > window.innerHeight) box.scrollIntoView({ block: "nearest", behavior: "smooth" });
            return;
          }
          if (gewaehltTyp && frei) {
            const v = TD.TYPEN[gewaehltTyp];
            if (td.muenzen < v.preis) return;
            td.muenzen -= v.preis;
            td.tuerme.push({ typ: gewaehltTyp, sp: x, ze: y, stufe: 1, investiert: v.preis });
            const gebaut = turmName(gewaehltTyp);
            if (td.muenzen < v.preis) gewaehltTyp = null;
            verteidigungNeu(`„${gebaut}“ gebaut.`);
          } else if (gewaehltTyp && !frei) verteidigungNeu("Hier kann man nicht bauen. Wähle ein freies grünes Feld neben dem Weg.");
          else if (gewaehlterTurm) { gewaehlterTurm = null; verteidigungNeu(); }
        }
      });
    }

    // Burg-Verteidigung: Welle
    function welleStarten() {
      sitzung.energie = 0; gewaehltTyp = null; gewaehlterTurm = null;
      const buehne = h("div", { class: "spiel-buehne" });
      const tempoBtn = h("button", { class: "btn", type: "button", onclick: () => {
        tempo = tempo === 1 ? 2 : 1; tempoBtn.textContent = tempo === 1 ? "⏩ Schneller" : "▶️ Normales Tempo";
      } }, tempo === 1 ? "⏩ Schneller" : "▶️ Normales Tempo");
      zeige(h("div", { class: "stack" },
        kopf(`🌊 Welle ${td.welle} läuft …`), buehne,
        h("div", { class: "row between" }, h("span", { class: "muted" }, "Die Türme schießen automatisch."), tempoBtn)));
      TD.welle(buehne, td, { bild: figurQuelle(), begleiter: hundQuelle(), tempo: () => tempo }).then(res => {
        if (res.abgebrochen) return;
        const st = spielStand(rekordId());
        if (res.ueberlebt) {
          const geschafft = td.welle; td.welle++;
          const bonus = TD.wellenBonus(td); td.muenzen += bonus;
          const neuerRekord = geschafft > st.rekord && st.runden > 0;
          sitzung.punkte = geschafft; sitzung.runden++;
          st.rekord = Math.max(st.rekord, geschafft); st.total = Math.max(st.total, geschafft); st.runden++;
          sichern();
          zeige(h("div", { class: "stack" },
            sprechblase(`${neuerRekord ? "Neuer Rekord! " : ""}Welle ${geschafft} abgewehrt! ` +
              (res.verloren ? `${res.verloren} Leben verloren. ` : "Kein einziges Monster ist durchgekommen! ") +
              `+${bonus} Bonus-Münzen.`, { hopp: true }),
            h("article", { class: "card resultat" },
              h("p", { class: "muted" }, `Stufe ${STUFEN[stufe].name}`),
              h("div", { class: "note-gross" }, `🏰 ${geschafft}`),
              h("p", {}, `${geschafft === 1 ? "Welle" : "Wellen"} abgewehrt · ♥ ${td.leben} · 💰 ${td.muenzen} · Rekord: ${st.rekord}`)),
            h("div", { class: "row" },
              h("button", { class: "btn btn-primary", type: "button", onclick: frage }, "Weiter mit Fragen"),
              h("button", { class: "btn", type: "button", onclick: () => verteidigung() }, "Türme ansehen"),
              h("button", { class: "btn", type: "button", onclick: sitzungEnde }, "Spiel beenden"))));
        } else {
          const geschafft = td.welle - 1;
          const neuerRekord = geschafft > st.rekord && st.runden > 0;
          st.rekord = Math.max(st.rekord, geschafft); st.runden++; sichern();
          sitzung.punkte = geschafft;
          zeige(h("div", { class: "stack" },
            sprechblase(`Oh nein, die Monster haben die Burg erreicht! ${geschafft ? `Du hast ${geschafft} ${geschafft === 1 ? "Welle" : "Wellen"} abgewehrt.` : ""}${neuerRekord ? " Das ist ein neuer Rekord!" : ""}`, { hopp: false }),
            h("article", { class: "card resultat" },
              h("p", { class: "muted" }, `Spiel vorbei · Stufe ${STUFEN[stufe].name}`),
              h("div", { class: "note-gross" }, `🏰 ${geschafft}`),
              h("p", {}, `Rekord: ${st.rekord} ${st.rekord === 1 ? "Welle" : "Wellen"}`)),
            h("div", { class: "row" },
              h("button", { class: "btn btn-primary", type: "button", onclick: () => stufenWahl(neuesTurmSpiel) }, "Neues Spiel"),
              h("button", { class: "btn", type: "button", onclick: sitzungEnde }, "Spiel beenden"))));
        }
      });
    }
    function neuesTurmSpiel() { td = TD.neuesSpiel(stufe); sitzung.energie = 0; frage(); }

    // Sortier-Rennen: Lernspiel ohne Fragen dazwischen
    let satz = null;
    function satzWahl() {
      const saetze = sortierSaetze();
      zeige(h("div", { class: "stack" },
        h("div", { class: "row between" },
          h("button", { class: "btn btn-ghost", type: "button", onclick: spielStart }, "← Spiel wählen"),
          h("span", { class: "muted" }, `${sp.icon} ${sp.name}`)),
        sprechblase("Was möchtest du sortieren?", { klein: true }),
        h("div", { class: "spiel-wahl-raster" }, saetze.map(x => {
          const anzahl = x.kategorien.reduce((n, k) => n + k.begriffe.length, 0);
          return h("button", { class: "spiel-wahl" + (satz === x ? " zuletzt" : ""), type: "button", onclick: () => { satz = x; stufenWahl(sortierRunde); } },
            h("span", { class: "spiel-wahl-name" }, x.titel),
            h("span", { class: "spiel-wahl-text" }, x.kategorien.map(k => k.name).join(" · ")),
            h("span", { class: "spiel-wahl-info" }, `${anzahl} Begriffe`));
        }))));
    }
    function sortierRunde() {
      const buehne = h("div", { class: "sort-buehne" });
      zeige(h("div", { class: "stack" }, kopf(`${sp.icon} ${satz.titel} · ${STUFEN[stufe].name}`), buehne));
      window.LernSpiel.sortieren(buehne, { satz, stufe }).then(res => {
        if (res.abgebrochen) return;
        const quote = Math.round(100 * res.punkte / Math.max(1, res.max));
        sitzung.runden++; sitzung.punkte += res.punkte; sitzung.richtig += res.punkte; sitzung.beantwortet += res.punkte + res.fehler.length;
        const st = spielStand(rekordId());
        const neuerRekord = quote > st.rekord && st.runden > 0;
        st.rekord = Math.max(st.rekord, quote); st.total += res.punkte; st.runden++;
        sichern();
        const text = res.fehler.length === 0 ? "Perfekt! Alles richtig sortiert." :
          res.leben <= 0 ? "Keine Leben mehr. Schau dir die Liste unten an und versuch es nochmal!" :
          quote >= 75 ? "Gut sortiert! Schau dir die paar Fehler unten nochmal an." : "Das braucht noch Übung. Lies die Fehler unten genau durch.";
        const liste = res.fehler.length ? h("article", { class: "card stack" },
          h("h2", {}, "Das solltest du nochmal anschauen"),
          h("ul", { class: "sort-fehler" }, res.fehler.map(f => h("li", {},
            h("strong", {}, `„${f.text}“`), " gehört zu ", h("strong", { class: "sort-richtig" }, f.richtig),
            h("span", { class: "muted" }, f.gewaehlt ? ` (du: ${f.gewaehlt})` : " (zu spät)"))))) : null;
        zeige(h("div", { class: "stack" },
          sprechblase((neuerRekord ? "Neuer Rekord! " : "") + text, { hopp: quote >= 75 }),
          h("article", { class: "card resultat" },
            h("p", { class: "muted" }, `${satz.titel} · Stufe ${STUFEN[stufe].name}`),
            h("div", { class: "note-gross" }, `${res.punkte} / ${res.max}`),
            h("p", {}, `richtig sortiert (${quote} %) · beste Serie: ${res.besteSerie} · Rekord: ${st.rekord} %`)),
          liste,
          h("div", { class: "row" },
            h("button", { class: "btn btn-primary", type: "button", onclick: sortierRunde }, "Nochmals"),
            sortierSaetze().length > 1 ? h("button", { class: "btn", type: "button", onclick: satzWahl }, "Andere Sortieraufgabe") : null,
            h("button", { class: "btn", type: "button", onclick: () => stufenWahl(sortierRunde) }, `Stufe ändern (jetzt: ${STUFEN[stufe].name})`),
            h("button", { class: "btn", type: "button", onclick: sitzungEnde }, "Spiel beenden"))));
      });
    }

    function sitzungEnde() {
      window.LernSpiel.stopp();
      const quote = sitzung.beantwortet ? Math.round(100 * sitzung.richtig / sitzung.beantwortet) : 0;
      zeige(h("div", { class: "stack" },
        sprechblase(sitzung.beantwortet ? `Gut gespielt! Du hast ${sitzung.richtig} von ${sitzung.beantwortet} Fragen richtig beantwortet (${quote} %).` : "Schade, dass du schon gehst. Bis zum nächsten Mal!", { hopp: true }),
        h("article", { class: "card resultat" },
          h("p", { class: "muted" }, `${sp.icon} ${sp.name}`),
          h("div", { class: "note-gross" }, istStadt ? `💰 ${sitzung.punkte}` : `${sp.icon} ${sitzung.punkte}`),
          h("p", {}, istStadt ? `${sitzung.punkte} Gold verdient` : istTurm ? `${sitzung.punkte} ${sitzung.punkte === 1 ? "Welle" : "Wellen"} abgewehrt · ${sitzung.richtig} richtige Antworten` : `${sitzung.runden} ${sitzung.runden === 1 ? "Runde" : "Runden"} · ${sitzung.richtig} richtige Antworten`)),
        h("div", { class: "row" },
          h("button", { class: "btn btn-primary", type: "button", onclick: spielStart }, "Anderes Spiel wählen"),
          h("button", { class: "btn", type: "button", onclick: startseite }, "Zur Übersicht"))));
    }

    if (id === "sortieren") {
      const saetze = sortierSaetze();
      if (saetze.length > 1) satzWahl(); else { satz = saetze[0]; stufenWahl(sortierRunde); }
    } else if (istTurm) stufenWahl(neuesTurmSpiel);
    else if (hatStufen) stufenWahl(frage); else frage();
  }

  // ---------- Start ----------
  // Lädt die in der App angelegten Themen (neu) in die Kapitelliste
  function eigeneLaden() {
    for (let i = kapitelListe.length - 1; i >= 0; i--) if (kapitelListe[i].eigen) { gueltig.delete(kapitelListe[i]); kapitelListe.splice(i, 1); }
    for (const k of window.LernEigene.alle()) {
      const fehler = window.LernEigene.pruefe(k, KINDER);
      if (fehler.length || kapitelListe.some(x => x && x.id === k.id)) { console.error("Eigenes Thema übersprungen:", k && k.id, fehler); continue; }
      const neu = Object.assign({}, k, { eigen: true });
      kapitelListe.push(neu); gueltig.add(neu);
    }
  }
  window.LernappStart = () => {
    const ids = KINDER.map(k => k.id), gesehen = new Set();
    for (const k of kapitelListe) {
      const fehler = pruefeKapitel(k, ids);
      if (gesehen.has(k && k.id)) fehler.push("Die id gibt es schon.");
      if (fehler.length) { console.error("Kapitel übersprungen:", k && k.id, fehler); continue; }
      gesehen.add(k.id); gueltig.add(k);
    }
    const fehlend = window.KAPITEL_DATEIEN.length - gueltig.size;
    eigeneLaden();
    kinderwahl();
    if (fehlend > 0) app.append(h("p", { class: "muted mittig" }, `Hinweis für Erwachsene: ${fehlend} Kapitel konnte(n) nicht geladen werden.`));
  };
})();
