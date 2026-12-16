# Design System

Basis: Orbital Dark (Obsidian, Cyan, Violet, Orchid), Light Theme,
mobile-first, große Touch-Ziele, sichtbarer Fokus, reduzierte
Bewegung respektieren. Tokens stehen in `design/tokens.json` und als
CSS-Variablen in `styles.css`.

Komponenten Phase 1: Hero, Toolbar, Progress, Cards, Detail-Dialog,
Buttons, Badges, Footer. Accessibility-Gates: Tastatur, Labels,
Kontrast, Textskalierung und keine verdeckten Hauptaktionen.

## Phase 2 Vertiefung

Komponenten sind in `design/components.json` registriert. Die PWA
nutzt sichtbaren Fokus, mindestens 48px Touch-Ziele, Dark/Light,
High-Contrast-Anpassung und `prefers-reduced-motion`.
