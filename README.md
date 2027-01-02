# Glass Home

Eine Dashboard-Karte für Home Assistant im Glas-Look. Sie passt sich selbst an: große Ansicht auf dem Wand-Tablet, Ansicht mit Leiste unten auf dem iPhone.

- Räume mit Licht, Szenen und Heizung
- Wechselnde Kachel mit Energie, Wetter, Terminen und Haushaltsgeräten
- Wetter-Details mit Stunden, Tagen, Wind, Regen und Sonnenzeiten
- Energie-Details mit Verlauf über 24 Stunden, 7 und 30 Tage
- Saugroboter mit Raumreinigung, letzter Fahrt und Wartung
- Medien und Lautstärke

## So sieht es aus

**Tablet**

<img src="https://raw.githubusercontent.com/tbuschbeck/glass-home/main/images/tablet.jpg" alt="Tablet-Ansicht mit Uhr, Energie, Räumen, Heizung, Medien und Szenen" width="100%">

**iPhone**

| Start | Raum | Energie |
|---|---|---|
| <img src="https://raw.githubusercontent.com/tbuschbeck/glass-home/main/images/iphone-start.jpg" alt="Startseite auf dem iPhone" width="100%"> | <img src="https://raw.githubusercontent.com/tbuschbeck/glass-home/main/images/iphone-raum.jpg" alt="Raum mit Heizung, Szenen und Lampen" width="100%"> | <img src="https://raw.githubusercontent.com/tbuschbeck/glass-home/main/images/iphone-energie.jpg" alt="Energie-Verlauf und Summen" width="100%"> |

| Wetter | Roborock | Klima |
|---|---|---|
| <img src="https://raw.githubusercontent.com/tbuschbeck/glass-home/main/images/iphone-wetter.jpg" alt="Wetter mit Stunden und Regen" width="100%"> | <img src="https://raw.githubusercontent.com/tbuschbeck/glass-home/main/images/iphone-roborock.jpg" alt="Saugroboter mit Räumen und Wartung" width="100%"> | <img src="https://raw.githubusercontent.com/tbuschbeck/glass-home/main/images/iphone-klima.jpg" alt="Heizung und Temperaturen aller Räume" width="100%"> |

Alle Bilder zeigen Beispieldaten.

## Installation

1. **Einstellungen → Marketplace → Add from link**, die Adresse dieses Projekts eingeben und als Dashboard-Karte installieren.
2. Seite neu laden.
3. Ein leeres Dashboard anlegen und im Raw-Konfigurationseditor eine Ansicht vom Typ `panel` mit der Karte einfügen.

## Beispiel

```yaml
views:
  - title: Zuhause
    type: panel
    cards:
      - type: custom:glass-home
        weather: weather.home
        focus_room: living
        energy:
          grid: [sensor.netz_leistung]
          import: sensor.netzbezug
          export: sensor.einspeisung
          solar: sensor.solar_leistung
          battery: sensor.akku_ladestand
        vacuum:
          entity: vacuum.sauger
          battery: sensor.sauger_battery
          rooms:
            - { name: Flur, segment: 20 }
        rooms:
          - id: living
            name: Wohnzimmer
            icon: sofa-outline
            light: light.wohnzimmer
            temperature: sensor.wohnzimmer_temperatur
            climate: climate.wohnzimmer
            lights:
              - { entity: light.decke, name: Decke }
            scenes:
              - { entity: scene.wohnzimmer_relax, name: Relax }
```

Weitere Optionen: `stack_seconds` (0 schaltet den automatischen Wechsel ab), `background` (eigenes Bild), `lite: true` (ohne Unschärfe, für langsame Tablets).

## Bildschirmschoner

Für Wand-Tablets: Nach einigen Minuten ohne Berührung wechseln Nachrichten, Termine, Wetter und eigene Zahlen. Laufende Haushaltsgeräte zeigen ihre Restzeit. Der Text erscheint jedes Mal an einer anderen Stelle, damit sich nichts einbrennt.

```yaml
        screensaver:
          users: [Wand]          # nur bei diesen Benutzern, leer = überall
          minutes: 3             # Wartezeit ohne Berührung
          seconds: 12            # Dauer pro Seite
          night: ["23:00", "06:30"]  # nur gedimmte Uhrzeit
          wake: binary_sensor.tablet_bewegung   # weckt und hält wach
          news: todo.nachrichten # Liste mit Schlagzeilen, Beschreibung = Feed-Adresse
          sources: { "zeit.de": ZEIT ONLINE }
          stats:
            - name: Shop
              items:
                - { name: Bestellungen heute, entity: sensor.bestellungen }
```

## Entwicklung

Der Quelltext liegt in `src/`. `python3 build.py` erzeugt daraus `glass-home.js`.
