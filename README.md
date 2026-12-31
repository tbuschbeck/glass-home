# Glass Home

Eine Dashboard-Karte für Home Assistant im Glas-Look. Sie passt sich selbst an: große Ansicht auf dem Wand-Tablet, Ansicht mit Leiste unten auf dem iPhone.

- Räume mit Licht, Szenen und Heizung
- Wechselnde Kachel mit Energie, Wetter, Terminen und Haushaltsgeräten
- Wetter-Details mit Stunden, Tagen, Wind, Regen und Sonnenzeiten
- Energie-Details mit Verlauf über 24 Stunden, 7 und 30 Tage
- Saugroboter mit Raumreinigung, letzter Fahrt und Wartung
- Medien und Lautstärke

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

## Entwicklung

Der Quelltext liegt in `src/`. `python3 build.py` erzeugt daraus `glass-home.js`.
