# SchichtPilot – PWA-Prototyp

Dies ist eine erste klickbare Web-App-Demo für SchichtPilot.

## Enthalten
- Mitarbeiter- und Admin-Demoansicht
- Schichten anlegen und Mitarbeitern zuweisen
- Aufgaben erstellen und abhaken
- Schichtübergaben speichern
- PWA-Grundgerüst mit Manifest und Service Worker

## Wichtig: Noch kein Produktivsystem
Dieser Prototyp speichert Daten nur im lokalen Browser (`localStorage`). Es gibt noch keine echte Anmeldung, keine zentrale Datenbank, keine Synchronisierung zwischen Geräten und keine sichere Trennung mehrerer Unternehmen. Die Admin-Auswahl ist nur eine Demo und keine Zugriffskontrolle. Bitte keine echten Mitarbeiter- oder Unternehmensdaten eintragen.

Für einen echten Pilotbetrieb müssen wir als Nächstes Backend, Datenbank, sichere Authentifizierung, Rollen-/Mandantentrennung, Backups und Datenschutz ergänzen.

## Lokal testen
Am einfachsten über einen lokalen Webserver (nicht direkt als `file://` öffnen). Beispiel mit Python:
```bash
python3 -m http.server 8000
```
Dann im Browser `http://localhost:8000` öffnen.

## Online stellen und zum iPhone-Home-Bildschirm hinzufügen
Die App muss über HTTPS gehostet werden. Nach dem Deployment:
1. Link in Safari auf dem iPhone öffnen.
2. Teilen-Symbol antippen.
3. „Zum Home-Bildschirm“ auswählen.
4. „Hinzufügen“ antippen.

Die genaue Installationsdarstellung kann je nach iOS-Version variieren.
