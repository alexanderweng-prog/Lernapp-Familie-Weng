#!/bin/bash
# Holt neue Versionen von GitHub (Branch main) und startet den Container neu, wenn sich etwas geändert hat.
#   server/aktualisieren.sh              einmal nachsehen
#   server/aktualisieren.sh einrichten   auf dem Mac alle 5 Minuten automatisch nachsehen
#   server/aktualisieren.sh entfernen    Automatik wieder ausschalten
set -u
export PATH="/usr/local/bin:/opt/homebrew/bin:$HOME/.docker/bin:$PATH" GIT_TERMINAL_PROMPT=0
ordner="$(cd "$(dirname "$0")/.." && pwd)"
name="familie.lernapp.aktualisieren"
plist="$HOME/Library/LaunchAgents/$name.plist"
melde() { echo "$(date '+%Y-%m-%d %H:%M:%S') $*"; }

aktualisieren() {
  cd "$ordner" || exit 1
  local stand=".git/lernapp-online" neu port seite i
  [ "$(git branch --show-current)" = main ] || { melde "Abbruch: Der Ordner steht nicht auf dem Branch main."; exit 1; }
  git pull -q --ff-only origin main || { melde "Abbruch: git pull ist fehlgeschlagen."; exit 1; }
  neu="$(git rev-parse HEAD)"
  [ "$neu" = "$(cat "$stand" 2>/dev/null)" ] && exit 0
  # Scheitert der Bau, läuft der alte Container weiter
  docker compose -f server/compose.yaml build -q || { melde "Abbruch: Bau fehlgeschlagen, die alte Version läuft weiter."; exit 1; }
  docker compose -f server/compose.yaml up -d 2>&1 || { melde "Abbruch: Start fehlgeschlagen."; exit 1; }
  port="$(docker compose -f server/compose.yaml port web 8080)"
  for i in 1 2 3 4 5 6 7 8 9 10; do
    seite="$(curl -s -m 5 --noproxy '*' "http://$port/")"
    case "$seite" in *"Unsere Lernapp"*) echo "$neu" > "$stand"; melde "Online: $(git log -1 --format='%h %s')"; exit 0;; esac
    sleep 1
  done
  melde "Fehler: Der Container antwortet nicht."; exit 1
}

einrichten() {
  [ "$(uname)" = Darwin ] || { echo "Die Automatik ist nur für macOS gedacht."; exit 1; }
  case "$ordner/" in "$HOME/Documents/"*|"$HOME/Desktop/"*|"$HOME/Downloads/"*)
    echo "macOS sperrt diesen Ordner für Hintergrunddienste. Bitte das Repo z. B. nach $HOME/Lernapp-Familie-Weng legen."; exit 1;; esac
  mkdir -p "$HOME/Library/LaunchAgents" "$HOME/Library/Logs"
  cat > "$plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>$name</string>
  <key>ProgramArguments</key><array><string>/bin/bash</string><string>$ordner/server/aktualisieren.sh</string></array>
  <key>StartInterval</key><integer>300</integer>
  <key>RunAtLoad</key><true/>
  <key>StandardOutPath</key><string>$HOME/Library/Logs/lernapp-familie.log</string>
  <key>StandardErrorPath</key><string>$HOME/Library/Logs/lernapp-familie.log</string>
</dict></plist>
PLIST
  launchctl bootout "gui/$(id -u)/$name" 2>/dev/null
  launchctl bootstrap "gui/$(id -u)" "$plist" && echo "Eingerichtet. Protokoll: $HOME/Library/Logs/lernapp-familie.log"
}

entfernen() { launchctl bootout "gui/$(id -u)/$name"; rm -f "$plist"; echo "Automatik ausgeschaltet. Der Container läuft weiter."; }

case "${1:-}" in "") aktualisieren;; einrichten) einrichten;; entfernen) entfernen;; *) echo "Unbekannt: $1"; exit 1;; esac
exit
