# 🎩 Quizlock Holmes - Mindspinner

Ein interaktiver Glücksrad-Simulator für die Mind Palace Challenge im Sherlock Holmes Thema.

## 🎯 Features

### Konfiguration
- **Kategorien verwalten**: 12-15 individuell anpassbare Quiz-Kategorien
- **Farb-Anpassung**: Jede Kategorie hat eine eigene Farbe
- **Joker-Feld**: Festes Spezialfeld für Teamwahl
- **Spezialeffekte konfigurieren**: 
  - ✨ Punktedoppelung
  - ❌ Risiko  
  - 🔄 Team-Tausch
- **Spieleinstellungen**: Timer-Dauer, Rundenzahl, Sound ein/aus

### Gameplay
- **Animiertes Glücksrad**: Smooth Canvas-Animation mit Physics
- **20-Sekunden Timer**: Viktorianische Taschenuhr-Optik
- **Zufällige Spezialeffekte**: Versteckte Events nach Rad-Drehung
- **Echtzeit-Statistiken**: Kategorien-Hits und Effekt-Tracking
- **Sound-Effekte**: Thematische Audio-Untermalung

### Design
- **Sherlock Holmes Theme**: Viktorianisches Design mit Gold/Braun-Palette
- **Responsive Layout**: Funktioniert auf Desktop und Tablet
- **Animierte Übergänge**: Smooth User Experience
- **Thematische Elemente**: Lupen, Hüte, Pergament-Look

## 🚀 Quick Start

1. **Dependencies installieren**:
   ```bash
   npm install
   ```

2. **Development Server starten**:
   ```bash
   npm run dev
   ```
   Öffne http://localhost:5173

3. **Produktions-Build**:
   ```bash
   npm run build
   ```

## 🎮 Spielanleitung

1. **Konfiguration**:
   - Kategorien eingeben/bearbeiten
   - Spezialeffekt-Wahrscheinlichkeiten einstellen
   - Timer und Rundenzahl konfigurieren

2. **Spiel starten**:
   - "Spiel starten" Button klicken
   - Zum Game Screen wechseln

3. **Gameplay**:
   - "Mindspinner drehen" klicken
   - Warten bis Rad stoppt
   - Bei Kategorie: 20 Sekunden für Schwierigkeitswahl
   - Bei Joker: Team wählt selbst
   - Spezialeffekte werden zufällig angezeigt
   - "Nächste Runde" für Fortsetzung

## 🛠 Technologie-Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS + DaisyUI
- **Animation**: Konva.js (Canvas), Framer Motion
- **State Management**: Zustand
- **Sound**: Howler.js
- **Routing**: React Router DOM

## 📁 Projektstruktur

```
src/
├── components/
│   ├── ConfigScreen/     # Spiel-Konfiguration
│   ├── GameScreen/       # Haupt-Spielbereich
│   ├── SpinWheel/        # Canvas-Glücksrad
│   ├── Timer/            # Countdown-Timer
│   └── EffectOverlay/    # Spezialeffekt-Anzeigen
├── stores/
│   └── gameStore.js      # Global State Management
├── hooks/
│   └── useSoundManager.js # Sound-System
└── assets/               # Bilder, Sounds
```

## 🎨 Theme Anpassung

Das Sherlock Holmes Theme verwendet:
- **Primärfarben**: Braun (#8B4513), Gold (#DAA520), Burgunder (#722F37)
- **Schriftarten**: Playfair Display (Headers), Crimson Text (Body)
- **Effekte**: Schatten, Verläufe, Animationen

Anpassungen in `tailwind.config.js` und `src/index.css`.

## 🔊 Sound-System

- Placeholder-Sounds für Development
- Echte Sounds können in `src/hooks/useSoundManager.js` eingebunden werden
- Sounds sind über Spieleinstellungen deaktivierbar

## 🌐 Deployment

### Lokale Installation
- Projekt-Ordner auf Ziel-Computer kopieren
- `npm install && npm run build`
- `dist/` Ordner in Webserver einbinden

### Online-Hosting
- Vercel: `npm run build` → Upload `dist/`
- Netlify: Repository verbinden → Auto-Deploy
- GitHub Pages: GitHub Actions für Build-Pipeline

## 📝 Lizenz

Entwickelt für die Törn 25 - Quizlock Holmes Challenge.

---

*"The game is afoot!" - Sherlock Holmes* 🔍
