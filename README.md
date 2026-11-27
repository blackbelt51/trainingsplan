# Trainingskarte für das Fitnessstudio

Web-App zum Trainingsplan (Woche A/B, Tag A/B) mit Übungsskizzen, Abhaken, eigenen Übungen und Gewichtsverlauf. Funktioniert nach dem ersten Öffnen auch offline.

**App-Adresse (nach Aktivierung von GitHub Pages):** https://blackbelt51.github.io/trainingsplan/

## Installation auf dem iPhone

Dieses Repository enthält eine Web-App, die man auf dem iPhone wie eine App auf den Home-Bildschirm legen kann. Sie funktioniert danach auch ohne Internet. Haken, Gewichte und Übungsauswahl werden auf dem jeweiligen iPhone gespeichert.

Damit Safari die App installieren kann, muss sie einmal unter einer Webadresse liegen. Am einfachsten und kostenlos geht das mit GitHub Pages.

## Funktionen der App

- **Training:** Woche A/B und Tag A/B wählen, Übungen an- und abwählen, Sätze abhaken, Gewicht eintragen. Mit **„Training speichern“** wandert das Gewicht jeder ausgewählten Übung mit Datum in den Verlauf.
- **Fortschritt:** Gewichtsverlauf pro Übung als Diagramm mit aktuellem Wert, Veränderung seit Start und Bestwert; frühere Werte lassen sich von Hand nachtragen, einzelne Einträge löschen.
- **Eigene Übungen:** Name, Trainingstag, Sätze, Wiederholungen/Zeit, Pause, Hinweise und bis zu zwei Fotos; die Übung erscheint danach im Training des gewählten Tages.
- **Daten sichern:** Unter „Fortschritt“ → „Sicherung erzeugen und kopieren“. Den Text z. B. per Mail an sich selbst schicken und auf einem anderen Gerät unter „Sicherung einspielen“ einfügen. Empfehlenswert vor dem Löschen der App oder einem Handywechsel.

## GitHub Pages aktivieren (einmalig)

Im Repository **Settings → Pages** → „Build and deployment“ → Source: **Deploy from a branch**, Branch: **main**, Ordner: **/ (root)** → **Save**. Nach 1–2 Minuten ist die App unter der Adresse oben erreichbar.

## Auf dem iPhone installieren

1. Die Adresse in **Safari** öffnen (nicht in Chrome oder in einer Messenger-Vorschau).
2. Unten auf das **Teilen-Symbol** (Quadrat mit Pfeil nach oben) tippen.
3. **Zum Home-Bildschirm** wählen → Name „Training“ bestätigen → **Hinzufügen**.
4. Die App einmal mit Internet öffnen. Danach funktioniert sie auch offline, z. B. im Studio.

Die Adresse kann man an andere weitergeben; jede Person installiert die App auf ihrem eigenen iPhone und hat ihren eigenen Stand. Unter Android funktioniert es genauso: Adresse in Chrome öffnen → Menü (⋮) → **App installieren** bzw. **Zum Startbildschirm hinzufügen**.

## Später etwas ändern

1. Die geänderte `index.html` im Repository hochladen (gleicher Weg wie oben, vorhandene Datei wird ersetzt).
2. In `sw.js` die Zeile `const CACHE = "trainingskarte-v1";` auf `v2`, `v3` usw. erhöhen und ebenfalls hochladen.
3. Die App auf dem iPhone einmal mit Internet öffnen, schließen und neu öffnen – dann ist die neue Fassung da.

Gespeicherte Haken und Gewichte bleiben bei einem Update erhalten. Sie gehen verloren, wenn man die App vom Home-Bildschirm löscht.
