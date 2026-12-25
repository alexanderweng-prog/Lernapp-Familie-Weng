// Eigenes Tier: selbst malen oder ein gemaltes Bild fotografieren.
// Ergebnis ist immer ein kleines PNG (data:-URL), das nur auf diesem Gerät im Lernstand gespeichert wird.
(() => {
  "use strict";
  const { h } = window.Lernapp;
  const GROESSE = 600, FIGUR = 240;
  const FARBEN = ["#1c2233", "#8a5a33", "#d32f2f", "#f57c00", "#fbc02d", "#388e3c", "#1976d2", "#7b3fb5", "#ec6a9c", "#9e9e9e", "#f3c9a5", "#ffffff"];
  const neu = (b, t = b) => { const c = document.createElement("canvas"); c.width = b; c.height = t; return c; };

  // Schneidet den leeren Rand weg und verkleinert; null = nichts gemalt
  function alsFigur(c) {
    const { data } = c.getContext("2d").getImageData(0, 0, c.width, c.height);
    let l = c.width, o = c.height, r = -1, u = -1;
    for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (data[(y * c.width + x) * 4 + 3] > 20) {
      if (x < l) l = x; if (x > r) r = x; if (y < o) o = y; if (y > u) u = y;
    }
    if (r < 0) return null;
    const b = r - l + 1, t = u - o + 1, f = FIGUR / Math.max(b, t), z = neu(FIGUR), g = z.getContext("2d");
    g.imageSmoothingQuality = "high";
    g.drawImage(c, l, o, b, t, (FIGUR - b * f) / 2, (FIGUR - t * f) / 2, b * f, t * f);
    return z.toDataURL("image/png");
  }

  // Macht das Papier durchsichtig: alles, was vom Rand her erreichbar ist und der Randfarbe ähnelt
  function papierWeg(c) {
    const g = c.getContext("2d"), bild = g.getImageData(0, 0, c.width, c.height), d = bild.data, B = c.width, T = c.height;
    const rand = [];
    for (let x = 0; x < B; x++) rand.push(x, (T - 1) * B + x);
    for (let y = 0; y < T; y++) rand.push(y * B, y * B + B - 1);
    const mitte = (k) => { const w = rand.map(p => d[p * 4 + k]).sort((a, b) => a - b); return w[w.length >> 1]; };
    const papier = [mitte(0), mitte(1), mitte(2)];
    const aehnlich = (p) => Math.hypot(d[p * 4] - papier[0], d[p * 4 + 1] - papier[1], d[p * 4 + 2] - papier[2]) < 70;
    const gesehen = new Uint8Array(B * T), offen = rand.filter(aehnlich);
    offen.forEach(p => { gesehen[p] = 1; });
    while (offen.length) {
      const p = offen.pop(), x = p % B;
      d[p * 4 + 3] = 0;
      for (const n of [x > 0 ? p - 1 : -1, x < B - 1 ? p + 1 : -1, p - B, p + B]) {
        if (n >= 0 && n < B * T && !gesehen[n] && aehnlich(n)) { gesehen[n] = 1; offen.push(n); }
      }
    }
    g.putImageData(bild, 0, 0);
    return c;
  }

  // Gibt den Malbereich zurück; fertig(dataUrl) nach „Fertig“
  function malbereich(fertig) {
    const c = neu(GROESSE), g = c.getContext("2d", { willReadFrequently: true });
    c.className = "mal-flaeche"; c.setAttribute("aria-label", "Malfläche");
    let farbe = FARBEN[0], dicke = 16, radierer = false, stift = null, letzter = null;
    const frueher = [];
    const hinweis = h("p", { class: "muted mittig", "aria-live": "polite" }, "Male mit dem Finger oder der Maus.");
    const ort = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * GROESSE / r.width, (e.clientY - r.top) * GROESSE / r.height]; };
    const strich = (e) => {
      const p = ort(e), von = letzter || p;
      g.globalCompositeOperation = radierer ? "destination-out" : "source-over";
      g.strokeStyle = farbe; g.lineWidth = radierer ? dicke * 2 : dicke; g.lineCap = g.lineJoin = "round";
      g.beginPath(); g.moveTo(von[0], von[1]); g.lineTo(p[0] + .01, p[1]); g.stroke();
      letzter = p;
    };
    const merken = () => { frueher.push(g.getImageData(0, 0, GROESSE, GROESSE)); if (frueher.length > 12) frueher.shift(); };
    c.addEventListener("pointerdown", (e) => {
      if (stift !== null) return;
      e.preventDefault(); stift = e.pointerId; try { c.setPointerCapture(stift); } catch { /* egal */ }
      merken(); letzter = null; strich(e);
    });
    c.addEventListener("pointermove", (e) => { if (e.pointerId === stift) strich(e); });
    for (const art of ["pointerup", "pointercancel"]) c.addEventListener(art, (e) => { if (e.pointerId === stift) { stift = null; letzter = null; } });

    const gruppe = (knoepfe) => {
      const alle = knoepfe.map(([attr, inhalt, tun, an]) => h("button", Object.assign({ type: "button", "aria-pressed": String(!!an), onclick: (e) => {
        alle.forEach(x => x.setAttribute("aria-pressed", String(x === e.currentTarget))); tun();
      } }, attr), inhalt));
      return alle;
    };
    const farben = gruppe([...FARBEN.map((f, i) => [{ class: "mal-farbe", style: `background:${f}`, "aria-label": `Farbe ${i + 1}` }, "", () => { farbe = f; radierer = false; }, i === 0]),
      [{ class: "mal-farbe", "aria-label": "Radierer", title: "Radierer" }, "🧽", () => { radierer = true; }]]);
    const dicken = gruppe([[6, "Dünn"], [16, "Mittel"], [40, "Dick"]].map(([d, name], i) => [{ class: "mal-dicke", "aria-label": name, title: name },
      h("span", { style: `width:${Math.max(6, d * .7)}px;height:${Math.max(6, d * .7)}px` }), () => { dicke = d; }, i === 1]));

    return h("div", { class: "stack" }, c, hinweis,
      h("div", { class: "row mittig" }, farben), h("div", { class: "row mittig" }, dicken),
      h("div", { class: "row mittig" },
        h("button", { class: "btn", type: "button", onclick: () => { const x = frueher.pop(); if (x) g.putImageData(x, 0, 0); } }, "↩️ Rückgängig"),
        h("button", { class: "btn", type: "button", onclick: () => { merken(); g.clearRect(0, 0, GROESSE, GROESSE); } }, "🗑️ Alles weg"),
        h("button", { class: "btn btn-primary", type: "button", onclick: () => {
          const bild = alsFigur(c);
          if (bild) fertig(bild); else hinweis.textContent = "Male zuerst dein Tier.";
        } }, "Fertig ✓")));
  }

  // Liest ein Foto ein; Ergebnis: { bild(mitPapier) } zum Umschalten in der Vorschau
  function fotoLesen(datei) {
    return new Promise((gut, schlecht) => {
      const leser = new FileReader();
      leser.onerror = schlecht;
      leser.onload = () => {
        const img = new Image();
        img.onerror = schlecht;
        img.onload = () => {
          const f = Math.min(1, GROESSE / Math.max(img.naturalWidth, img.naturalHeight));
          const b = Math.max(1, Math.round(img.naturalWidth * f)), t = Math.max(1, Math.round(img.naturalHeight * f));
          gut((papier) => { const c = neu(b, t); c.getContext("2d").drawImage(img, 0, 0, b, t); return alsFigur(papier ? c : papierWeg(c)); });
        };
        img.src = leser.result;
      };
      leser.readAsDataURL(datei);
    });
  }
  function fotobereich(datei, fertig) {
    const box = h("div", { class: "stack" }, h("p", { class: "mittig" }, "Einen Moment …"));
    fotoLesen(datei).then(mach => {
      const vorschau = h("img", { class: "mal-vorschau", alt: "Vorschau" });
      let papier = false, bild = null;
      const hinweis = h("p", { class: "muted mittig", "aria-live": "polite" });
      const neuZeichnen = () => {
        bild = mach(papier); vorschau.hidden = !bild; nehmen.disabled = !bild;
        if (bild) vorschau.src = bild;
        hinweis.textContent = bild ? "" : "So bleibt vom Bild nichts übrig. Lass das Papier dran.";
      };
      const nehmen = h("button", { class: "btn btn-primary", type: "button", onclick: () => fertig(bild) }, "Nehmen ✓");
      box.replaceChildren(vorschau, hinweis,
        h("label", { class: "rep-wahl mittig" }, h("input", { type: "checkbox", checked: true, onchange: (e) => { papier = !e.target.checked; neuZeichnen(); } }), " Papier ausblenden"),
        h("div", { class: "row mittig" }, nehmen));
      neuZeichnen();
    }).catch(() => box.replaceChildren(h("p", { class: "mittig" }, "Dieses Bild kann ich nicht öffnen. Nimm ein JPG oder PNG.")));
    return box;
  }

  window.LernMalen = { malbereich, fotobereich };
})();
