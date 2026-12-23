# Lernapp auf dem Home-Server

Ziel: `https://alexander-weng.com/apps/familie/` (MacBook, Docker Desktop, Cloudflare Tunnel).

Die App besteht nur aus statischen Dateien: kein Server-Code, keine Datenbank, keine Schlüssel. Es gibt darum auch keine
Zugangsdaten. Zwei Einstellungen sind als Umgebungsvariablen möglich: `BASIS_PFAD` (Standard `/apps/familie`) und
`FAMILIE_PORT` (Standard `8095`).

## 1. Starten

Im Hauptordner des Repos:

```bash
docker compose -f server/compose.yaml up -d --build
```

Prüfen: <http://127.0.0.1:8095/apps/familie/>. Ist der Port belegt, in `server/.env` die Zeile `FAMILIE_PORT=8096` eintragen.

## 2. Tunnel

Zuerst die bestehende Konfiguration ansehen und sichern. Vorhandene Einträge nicht ändern.

| Feld | Wert |
|---|---|
| Hostname | `alexander-weng.com` |
| Pfad | `^/apps/familie(/.*)?$` |
| Dienst, cloudflared läuft direkt auf dem Mac | `http://127.0.0.1:8095` |
| Dienst, cloudflared läuft in Docker | `http://host.docker.internal:8095` |

Die Regel muss **vor** einer allgemeinen Regel für `alexander-weng.com` stehen, denn die erste passende gewinnt.
Läuft vor den Apps schon ein eigener Proxy (z. B. Caddy, Traefik, nginx), gehört die Regel dorthin statt in den Tunnel.
Der Container funktioniert mit und ohne den Unterpfad in der Anfrage.

- Tunnel im Cloudflare-Dashboard verwaltet: dort eintragen, sie gilt sofort.
- Tunnel mit `config.yml`: unter `ingress` eintragen, mit `cloudflared tunnel ingress validate` prüfen, cloudflared neu starten.
  Beim Neustart sind kurz alle Dienste hinter dem Tunnel weg.

## 3. Uptime Kuma

| Feld | Wert |
|---|---|
| Typ | HTTP(s) – Keyword |
| Name | Lernapp Familie |
| URL | `https://alexander-weng.com/apps/familie/` |
| Keyword | `Unsere Lernapp` |
| Intervall | 60 Sekunden |

Das Keyword ist wichtig: Sonst meldet Kuma auch dann „online“, wenn eine andere Seite oder ein Login antwortet.
Kuma auf demselben MacBook merkt nicht, wenn das MacBook selbst ausfällt.

## 4. Test von außen

Mit dem Handy über Mobilfunk, nicht über das WLAN:

1. `alexander-weng.com/apps/familie` ohne Schrägstrich öffnen, die vier Kinder müssen erscheinen.
2. Ein Kind wählen, eine Aufgabe lösen, neu laden: Tier und Sterne sind noch da.
3. Die anderen Dienste auf der Domain kurz öffnen.

## 5. Neue Kapitel automatisch übernehmen

Einmal auf dem MacBook ausführen:

```bash
server/aktualisieren.sh einrichten
```

Danach sieht das MacBook alle 5 Minuten auf GitHub nach und startet den Container neu, wenn `main` sich geändert hat.

- `git pull` muss ohne Passwortabfrage funktionieren (das Repo ist privat). Vorher einmal von Hand prüfen.
- Das Repo darf nicht in Dokumente, Schreibtisch oder Downloads liegen, macOS sperrt diese Ordner für Hintergrunddienste.
- In diesem Ordner nichts von Hand ändern, sonst schlägt `git pull` fehl. Ein anderer Port gehört in `server/.env`: `FAMILIE_PORT=8096`
- Protokoll: `~/Library/Logs/lernapp-familie.log`. Von Hand: `server/aktualisieren.sh`. Ausschalten: `server/aktualisieren.sh entfernen`

## Gut zu wissen

- Der Lernstand hängt an der Adresse. Von `unsere-lernapp.vercel.app` wandert er nicht automatisch mit.
- Schläft das MacBook oder ist Docker Desktop beendet, ist die App nicht erreichbar.
- `unsere-lernapp.vercel.app` bleibt bestehen, bis die neue Adresse läuft.
