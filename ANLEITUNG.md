# Wochenbericht-App – Einrichtung

Die App besteht nur aus statischen Dateien (kein Server, keine Datenbank). Jeder Nutzer meldet sich mit seinem eigenen Google-Konto an, die Daten liegen im eigenen Google Drive. Die App bekommt nur Zugriff auf die Dateien, die sie selbst anlegt (Berechtigung `drive.file`), nicht auf den Rest des Drives.

Dateien im Paket:

| Datei | Zweck |
|---|---|
| `index.html` | die App |
| `config.js` | **hier die Google-Client-ID eintragen** |
| `manifest.webmanifest`, `sw.js`, `icons/` | Installation als App, Start ohne Netz |

Zeitbedarf: ca. 20–30 Minuten. Reihenfolge: **A** GitHub Pages → **B** Google Cloud → **C** Client-ID eintragen → **D** (optional) eigene Strato-Subdomain.

---

## A. Dateien auf GitHub Pages ablegen

1. Auf https://github.com ein Konto anlegen (falls nicht vorhanden). Der Benutzername steckt später in der Adresse.
2. Oben rechts **+ → New repository**. Name: `wochenbericht`, Sichtbarkeit **Public** (für kostenloses GitHub Pages nötig; im Repository liegt nur der App-Code, keine Einträge oder Daten). **Create repository**.
3. Auf der leeren Repository-Seite **uploading an existing file** anklicken und **alle Dateien und den Ordner `icons`** aus diesem Paket hineinziehen. Unten **Commit changes**.
4. **Settings → Pages**. Bei *Build and deployment*: Source **Deploy from a branch**, Branch **main**, Ordner **/ (root)** → **Save**.
5. Nach 1–2 Minuten ist die App erreichbar unter
   `https://BENUTZERNAME.github.io/wochenbericht/`
   Sie zeigt zunächst „Einrichtung fehlt“, das ist richtig.

## B. Google-Zugang einrichten (Google Cloud Console)

1. https://console.cloud.google.com öffnen, mit einem Google-Konto anmelden (eigenes Konto).
2. Oben **Projekt auswählen → Neues Projekt**, Name `Wochenbericht` → **Erstellen**, dann das Projekt auswählen.
3. **Menü ☰ → APIs & Dienste → Bibliothek**, nach **Google Drive API** suchen → **Aktivieren**.
4. **Menü ☰ → Google Auth Platform** (in älteren Ansichten: *APIs & Dienste → OAuth-Zustimmungsbildschirm*) → **Jetzt starten**:
   - App-Name: `Wochenbericht`, Nutzersupport-E-Mail: eigene Adresse
   - Zielgruppe: **Extern**
   - Kontaktdaten: eigene Adresse → Richtlinie akzeptieren → **Erstellen**
5. **Datenzugriff → Bereiche hinzufügen oder entfernen**: nach `drive.file` filtern, den Bereich `…/auth/drive.file` anhaken → **Aktualisieren → Speichern**.
6. **Zielgruppe → Testnutzer → Nutzer hinzufügen**: die Google-Adressen aller **Nutzer** eintragen → **Speichern**.
   (Die App bleibt im Testmodus. Beim ersten Anmelden zeigt Google „Google hat diese App nicht überprüft“ → **Weiter**. Das ist bei privaten Apps normal. Im Testmodus fragt Google etwa alle 7 Tage erneut nach der Zustimmung.)
7. **Clients → Client erstellen**:
   - Anwendungstyp: **Webanwendung**, Name: `Wochenbericht Web`
   - **Autorisierte JavaScript-Quellen → URI hinzufügen**: `https://BENUTZERNAME.github.io`
     (nur Schema und Host, **ohne** `/wochenbericht/` und ohne Schrägstrich am Ende)
   - **Autorisierte Weiterleitungs-URIs → URI hinzufügen**: `https://BENUTZERNAME.github.io/wochenbericht/`
     (die volle Adresse der App **mit** Schrägstrich am Ende; nötig für die automatische Anmeldung) → **Erstellen**
8. Die angezeigte **Client-ID** kopieren (endet auf `.apps.googleusercontent.com`). Ein Client-Secret wird nicht gebraucht.

## C. Client-ID eintragen

1. Im GitHub-Repository die Datei `config.js` öffnen → Stift-Symbol (**Edit**).
2. `HIER-CLIENT-ID-EINTRAGEN.apps.googleusercontent.com` durch die kopierte Client-ID ersetzen → **Commit changes**.
3. 1–2 Minuten warten, dann `https://BENUTZERNAME.github.io/wochenbericht/` öffnen → **Mit Google anmelden**.

Die Client-ID ist kein Geheimnis; sie darf öffentlich im Repository stehen.

## D. Optional: eigene Adresse über die Strato-Domain

Statt `….github.io/wochenbericht/` z. B. `https://wochenbericht.eure-domain.de`:

1. **Strato**: Domainverwaltung → Subdomain `wochenbericht` anlegen.
2. In der DNS-Verwaltung der Subdomain einen **CNAME-Eintrag** setzen, Ziel: `BENUTZERNAME.github.io` (bei Strato ggf. mit Punkt am Ende: `BENUTZERNAME.github.io.`).
3. **GitHub**: Repository → **Settings → Pages → Custom domain**: `wochenbericht.eure-domain.de` → **Save**. Warten, bis der DNS-Check grün ist (Minuten bis wenige Stunden), dann **Enforce HTTPS** anhaken.
4. **Google Cloud**: Clients → `Wochenbericht Web` → bei *Autorisierte JavaScript-Quellen* zusätzlich `https://wochenbericht.eure-domain.de` eintragen → Speichern.
5. Ab jetzt die neue Adresse benutzen und die App von dort neu installieren. Nach der Anmeldung kommen alle Einträge aus Drive.

---

## Nutzung

- **Installieren**: Adresse in Chrome öffnen.
  - Android: Menü ⋮ → **App installieren** (bzw. *Zum Startbildschirm hinzufügen*).
  - iPhone: Adresse in **Safari** öffnen → Teilen-Symbol → **Zum Home-Bildschirm**.
  - PC (Chrome/Edge): Installieren-Symbol rechts in der Adressleiste.
  - In der App selbst gibt es unten zusätzlich einen Knopf **App installieren**, wenn der Browser das anbietet.
- **Zweiter Nutzer**: dieselbe Adresse, mit dem eigenen Google-Konto anmelden. Daten und persönliche Angaben bleiben vollständig getrennt.
- **Sicherung**: Jede Änderung wird in Drive in `Wochenbericht (App)/wochenbericht-daten.json` geschrieben. Drive hebt ältere Fassungen automatisch auf (Datei in Drive → *Versionen verwalten*). Ohne Netz merkt sich das Gerät die Einträge und sichert sie beim nächsten Abgleich.
- **Bericht per E-Mail**: Vorschau → **Teilen / E-Mail**. Eine Mail-App übernimmt aus einer Web-App entweder die Empfänger oder den Anhang, nicht beides. Auf dem Handy stehen deshalb zwei Wege zur Wahl: **Weg A** (PDF speichern, E-Mail-App öffnen – An, Cc, Bcc, Betreff und Text sind eingetragen, PDF über die Büroklammer anhängen) oder **Weg B** (Teilen mit Anhang – PDF, Betreff und Text sind eingetragen, die Adressen aus „An“ liegen zum Einfügen in der Zwischenablage). Auf dem PC gibt es nur Weg A.
- **Anmeldung**: Google gibt der App jeweils für eine Stunde Zugriff. Danach meldet sich die App von selbst wieder an (die Seite lädt dabei kurz neu). Klappt das nicht, steht oben „tippen“ – ein Tipp genügt.
- **Google-Konto hinterlegen**: Zahnrad → **Google-Konto für die Sicherung in Drive** eintragen → **Speichern**. Die Anmeldung öffnet sich direkt für dieses Konto. Die Angabe gilt für das jeweilige Gerät; das Konto muss als Testnutzer eingetragen sein (B6).
- **Vorlagen**: im Formular mit **+ Neu** anlegen (Bereich und Kategorie werden aus dem Formular übernommen), mit **Vorlagen bearbeiten** ändern (Text antippen) oder löschen (× antippen). Bei Kategorien genauso.
- **Tageszeile**: Beim Scrollen durch die Woche steht oben im Fenster immer der Tag mit Datum, zu dem die sichtbaren Einträge gehören.
- **Desktopwebsite**: Ist diese Ansicht im Browser aktiv (oft bei Falt-Handys), stellt `fitScreen()` in `index.html` die normale Handygröße wieder her.
- **Farben**: Blau = beruflich und heute, Grün = privat, Gelb = Hinweis, Hellblau = Bereich der Woche. Immer hell. Festgelegt am Anfang von `index.html` (`:root`).
- **iPhone**: Anmeldung per Weiterleitung statt Pop-up, Speichern über das Teilen-Menü (`IOS` in `index.html`).
- **Datumshinweis**: Neue Einträge mit anderem Datum als heute werden vor dem Speichern bestätigt (`confirmDate()`). Farben: `--in…` und `--li…` in `index.html`.
- **Hilfe**: das Fragezeichen oben rechts öffnet das Handbuch in der App, mit Suche. Inhalt: `hilfe.json`, Bilder: Ordner `hilfe/`.
- **Dauer**: Schreibweisen für eineinhalb Stunden: `1,5`, `1:30`, `90m`, `1h30`. Leer = automatisch bis zum nächsten Eintrag.
- **Uhrzeit (Ende)**: Statt der Dauer lässt sich das Ende eintragen. Das jeweils andere Feld ist dann gesperrt und zeigt den errechneten Wert. Zum Wechseln das ausgefüllte Feld leeren.
- **Sortieren**: Kategorie oder Vorlage lange drücken, an die gewünschte Stelle ziehen und loslassen (am PC mit der Maus ziehen).
- **Konto wechseln**: das Konto unter dem Zahnrad ändern, oder unten im Abschnitt „Google Drive“ auf **Konto wechseln** tippen und in der Kontoauswahl von Google das andere Konto wählen. Jedes Konto hat seine eigenen Einträge. Einträge, die noch nie in Drive gesichert wurden, bietet die App zum Übernehmen an.
- **Diktieren**: Mikrofon im Textfeld (Android, PC mit Chrome/Edge). Auf iPhone und iPad das Mikrofon der Tastatur benutzen.

## Daten aus der bisherigen Claude-Version übernehmen

Variante 1: In der Claude-Version unten **Sicherung speichern**, dann in der neuen App **Sicherung laden** und die Datei wählen.

Variante 2: In Google Drive im Ordner `Wochenbericht` die neueste Datei `Wochenbericht_Daten_….json` herunterladen und in der neuen App mit **Sicherung laden** einlesen.

## Updates einspielen

Geänderte Dateien im Repository ersetzen (**Add file → Upload files**). In `sw.js` (`VERSION`) und in `index.html` (`APP_VERSION`) dieselbe neue Nummer eintragen (`'wb-12'` usw.). Die App zeigt ihre Version ganz unten und meldet, wenn eine neue Fassung online ist.

## Fehlerbehebung

| Meldung | Ursache / Lösung |
|---|---|
| „Einrichtung fehlt“ | Client-ID in `config.js` fehlt oder ist falsch. |
| Google: `origin_mismatch` | JavaScript-Quelle in Google Cloud stimmt nicht exakt mit der Adresse überein (nur `https://host`, ohne Pfad). |
| Google: `redirect_uri_mismatch` | Weiterleitungs-URI fehlt oder weicht ab (volle Adresse der App mit Schrägstrich am Ende, B7). |
| Google: `access_denied` | Das Google-Konto ist nicht als Testnutzer eingetragen (B6). |
| Anmeldefenster erscheint nicht | Pop-ups für die Seite im Browser erlauben. |
| „Google verweigert den Zugriff“ | Drive API nicht aktiviert (B3) oder Bereich `drive.file` fehlt (B5). |
| „Der Google-Speicher dieses Kontos ist voll …“ | Das Google-Konto hat keinen freien Drive-Speicher. Speicher freigeben oder ein anderes Google-Konto verwenden (als Testnutzer eintragen, B6). |
| Alte Fassung nach Update | In der App ganz unten **Nach neuer Fassung suchen** → **Neue Fassung laden**. |
