# ASTRA Mission Plan — Bjoern CryoPG Learn

**Lead:** ASTRA (Master Orchestrator)  
**Repository:** `bjoerncryopg/Bjoern-CryoPG-Learn`  
**Baseline-Revision:** `fba2f3b27adc28d52e42f3123e0d7e3c51ada8fe`  
**Status:** AUTHORED — Plan erstellt, App-Implementierung NOT_RUN  
**Sprache:** Deutsch, Inhalte multilingual geplant

## 1. Ergebnis zuerst

CryoPG Learn wird als offene, mehrsprachige Lernplattform geplant:
Dokumentation und App teilen dieselben strukturierten Inhalte für
Lernpfade, Workflows, Routinen, Skills, Profile und Design System.
Die Umsetzung erfolgt in acht begrenzten Phasen mit Gates, Tests und
Rollback. Nicht bestätigte Entscheidungen sind `[to confirm]`.

## 2. Evidenz und Annahmen getrennt

### Evidenz (geprüft am 2026-12-16)

- Repository existiert und ist öffentlich.
- Default Branch ist `main`.
- Baseline enthält nur `README.md` (21 Bytes, Titelzeile).
- Initial Commit: `fba2f3b27adc28d52e42f3123e0d7e3c51ada8fe`.
- Keine Lizenzdatei in der Baseline.
- Keine Tests in der Baseline; Baseline-Tests daher NOT_RUN.
- Vorhandene Vorarbeiten aus dieser Session: Agentic Workflows in
  `Muse_Test`, Agenten/Prompts/Design in `Muse-AI-CRYOPGCO`,
  Muse-Apps für Musefication, Prompt Studio, Tester Mini und 3D.

### Annahmen (nicht bestätigter Scope)

- `[to confirm]` Zielgruppe: Anfänger, Tester, Creator, Entwickler oder alle.
- `[to confirm]` Lizenz: MIT, Apache-2.0 oder andere Open-Source-Lizenz.
- `[to confirm]` Plattformpriorität: Web/PWA, Muse App, Android oder Desktop.
- `[to confirm]` Sprachen nach DE/EN und Übersetzungsprozess.
- `[to confirm]` Konto, Cloud-Sync, Community und öffentliche Profile.
- `[to confirm]` Zeit, Budget, Release-Kanal und Maintainer-Rollen.
- Annahme: Local-first und statisch/PWA zuerst senkt Kosten und
  Datenschutzrisiken; erst nach Freigabe verbindlich.

## 3. Ziel und Nicht-Ziele

### Ziel

Eine Dokumentation und Open-Source-App, mit der Nutzer:

1. Muse und KI-Grundlagen lernen,
2. Prompts, Workflows und Routinen anwenden,
3. Skills und Profile wiederverwenden,
4. eigene Muse-Apps und Projekte bauen,
5. Fortschritt, Übungen und Evidenz nachvollziehen,
6. Inhalte in mehreren Sprachen nutzen und beitragen.

### Nicht-Ziele bis zur Freigabe

- Keine ungeprüften „KI kann alles“-Claims.
- Keine personenbezogenen Daten ohne Datenschutz- und Konto-Konzept.
- Keine Veröffentlichung, Kosten oder externen Writes ohne Freigabe.
- Keine Kopie privater Inhalte ohne Rechteklärung.

## 4. Produktarchitektur

```text
Content Model (Markdown + JSON/YAML, Locale-Dateien)
        │
        ├── Dokumentation (Guides, Referenzen, Tutorials)
        ├── Open-Source-App (Lernpfade, Übungen, Fortschritt)
        ├── Muse App (persönliche Lern- und Workflow-Oberfläche)
        └── Exports (Markdown, JSON, PDF, Prompt-Pakete)
```

### Kernmodule

| Modul | Zweck | Lead | Support |
|---|---|---|---|
| Learn | Kurse, Lektionen, Challenges, Quizzes | CURATOR | DOCFORGE, UX |
| Workflows | Agentic Workflows mit Stages und Gates | ASTRA | VERITAS, PROBE |
| Routines | Wiederkehrende AI-Routinen | CHRONOS | ASTRA, SUPPORT |
| Skills | Wiederverwendbare Fähigkeiten | FORGE | BUILDER, PROBE |
| Profiles | Spezialisten-Perspektiven | ASTRA | CURATOR, VERITAS |
| Design System | Tokens, Komponenten, Themes, A11y | PIXEL | UX, AURORA |
| Docs | Guides, Referenzen, Glossar, FAQ | DOCFORGE | CURATOR |
| Progress | Fortschritt, Badges, Evidence Ledger | METRIC | MEMORY, VERITAS |
| Community | Beiträge, Reviews, Übersetzungen | SUPPORT | GATEKEEPER, SENTINEL |

## 5. Content Model

Jeder Inhalt erhält stabile ID, Typ, Sprache, Level, Status und Quelle.

```yaml
id: workflow.mission-control
type: workflow | routine | skill | profile | lesson | guide
locale: de | en | [weitere]
title: "..."
summary: "..."
level: beginner | intermediate | advanced
status: PROPOSED | AUTHORED | VERIFIED | NOT_RUN | BLOCKED
inputs: []
outputs: []
stages: []
gates: []
evidence: []
source: "..."
updated: "YYYY-MM-DD"
```

Regeln:

- Keine Übersetzung ohne Locale-Datei und Review-Status.
- Jede Tatsachenbehauptung braucht Quelle oder Annahme-Label.
- Gelöschte Inhalte werden nicht durch Seeding wiederhergestellt.
- IDs bleiben stabil, Titel dürfen sich ändern.

## 6. Lernpfade (Vorschlag)

1. **Start mit Muse** — Oberfläche, Prompts, Dateien, Apps, Sicherheit.
2. **Prompting** — Ziel, Kontext, Constraints, Output-Contract, Iteration.
3. **Agentic Workflows** — Mission, Research, Engineering, Review, Release.
4. **AI Routines** — Morgenroutine, Wochenreview, Projektroutine, Lernroutine.
5. **Skills bauen** — Skill-Design, Inputs/Outputs, Tests, Versionierung.
6. **Profiles & Teams** — Spezialisten, Handoffs, Team-Builder, Gates.
7. **Design System** — Tokens, Komponenten, Dark/Light, Accessibility.
8. **Apps bauen** — Muse Spaces, PWA, GitHub, Tests, Release.
9. **Open Source** — Lizenz, Contributing, Issues, PRs, Community, Security.

Jede Lektion: Ziel, Erklärung, Beispiel, Übung, Check, Evidence,
nächster Schritt. Dauer und Level sind Pflichtfelder.

## 7. Workflows, Routines, Skills, Profiles

### Workflows

Übernahme und Erweiterung der 12 Workflows aus `Muse_Test`:
Mission, Research, Engineering, Bugfix, Code Review, Documentation,
Design, Security, Release, Data, Content, Support.

### Routines

- Daily: Fokus, Planung, Review, Lernsession.
- Weekly: Fortschritt, Backlog, Content, Community.
- Project: Kickoff, Build, Verify, Handoff, Retrospektive.
- Learning: Lesen, Üben, Bauen, Erklären, Wiederholen.

### Skills

Skill-Vertrag: Zweck, Trigger, Inputs, Outputs, Schritte, Tools,
Gates, Tests, Beispiele, Grenzen, Version.

### Profiles

Profil-Vertrag: Mission, Scope, Verantwortlichkeiten, Inputs,
Deliverables, Quality Gates, Anti-Patterns, Beispiel-Prompt,
Handoff-Ziele. Übergaben an OMEGA, SENTINEL und CHRONOS, sobald deren
Scope beginnt.

## 8. Design System

- Orbital Dark als Basis: Obsidian, Cyan, Violet, Orchid.
- Light Theme und High-Contrast-Variante.
- Tokens für Farbe, Typografie, Spacing, Radius, Schatten, Motion.
- Komponenten: Navigation, Cards, Lesson Player, Quiz, Progress,
  Workflow Graph, Profile Card, Skill Card, Search, Command Palette.
- Accessibility: Tastatur, Fokus, Kontrast, Textskalierung,
  reduzierte Bewegung, Screenreader-Labels.
- Mobile-first; große Touch-Ziele; keine verdeckten Hauptaktionen.

## 9. Multilingual

- Phase 1: DE und EN vollständig für Kerninhalte.
- Locale-Dateien getrennt vom Code; keine hartcodierten UI-Texte.
- Glossar für Fachbegriffe und Status-Labels.
- Übersetzungsstatus je Inhalt: missing, draft, reviewed, verified.
- Weitere Sprachen nur mit Reviewer und Testinhalten `[to confirm]`.

## 10. Phasenplan

| Phase | Ergebnis | Lead | Gate |
|---|---|---|---|
| 0 Plan | Dieser Missionsplan, Baseline, offene Entscheidungen | ASTRA | Plan im Repo, Tests grün |
| 1 Foundation | Lizenz, Struktur, Contributing, Security, Content Model | ASTRA | Lizenz freigegeben |
| 2 Design System | Tokens, Themes, Komponenten, A11y-Checkliste | PIXEL | Kontrast/Tastatur geprüft |
| 3 Content Core | DE/EN Kernkurse, Glossar, erste Lektionen | CURATOR | Review + Quellen |
| 4 Catalogs | Workflows, Routines, Skills, Profiles als Daten | FORGE | Schema-Tests grün |
| 5 App MVP | Lernpfade, Suche, Übungen, Fortschritt lokal | BUILDER | Mobile/Desktop Smoke-Test |
| 6 Muse App | Persönliche Lern-/Workflow-App | BUILDER | Audit + Nutzerprobe |
| 7 Community | Issues, PR-Templates, Übersetzungen, Reviews | SUPPORT | Moderationsregeln |
| 8 Release | Doku, Changelog, Version, Rollback | ASTRA | Release Gate VERIFIED |

## 11. Abhängigkeiten und Approvals

- Lizenzentscheidung blockiert „Open Source“ als Rechtsclaim.
- Zielgruppe und Plattformpriorität blockieren finales UX- und
  Content-Scoping.
- Konto/Cloud blockiert Sync, öffentliche Profile und Community-Daten.
- Übersetzungen brauchen Reviewer je Sprache.
- Externe Writes, Veröffentlichung und Kosten nur mit Freigabe.

## 12. Tests und Abnahme

- Schema-Tests für Plan, Content, Workflows, Skills und Profiles.
- Link- und Locale-Vollständigkeitsprüfung.
- Unit-Tests für Suche, Fortschritt und Plan-Generator.
- Accessibility-Checks: Kontrast, Fokus, Tastatur, Labels.
- Mobile- und Desktop-Smoke-Tests.
- Keine Behauptung VERIFIED ohne Test, Quelle oder Probe.

Abnahme Phase 0:

- Plan und README im Repository.
- `docs/plan.json` valide.
- Validator und Tests grün.
- Offene Punkte sichtbar als `[to confirm]`.

## 13. Risiken

| Risiko | Gegenmaßnahme |
|---|---|
| Scope-Creep | Phasen, Nicht-Ziele, Parkliste |
| Unklare Inputs | `[to confirm]`, Annahmen getrennt |
| Lizenzfehler | Keine Lizenzbehauptung vor Freigabe |
| Übersetzungsqualität | Review-Status, Glossar, native Reviewer |
| Veraltete Inhalte | Owner, Updated-Datum, Evidence Ledger |
| Datenschutz | Local-first, minimale Daten, Security Gate |
| Barrierefreiheit | A11y als Gate, nicht als Nacharbeit |

## 14. Rollback / Rücknahme

Dieser Patch ist ein eigener Commit. Rücknahme durch Revert des
Commits; Baseline-README bleibt über die Git-Historie wiederherstellbar.
Keine Datenmigration, keine externen Systeme betroffen.

## 15. Status

- Baseline-Revision: VERIFIED
- Missionsplan: AUTHORED
- App-Implementierung: NOT_RUN
- Lizenz: BLOCKED bis `[to confirm]` entschieden ist
- Release: NOT_RUN

## 16. Nächster Schritt

Björn bestätigt Lizenz, Zielgruppe, Plattformpriorität und Sprachen;
danach startet Phase 1 Foundation als begrenzter Patch mit Tests.
