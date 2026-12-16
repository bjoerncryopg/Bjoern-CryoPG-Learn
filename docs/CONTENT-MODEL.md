# Content Model

Alle Inhalte liegen in `data/catalog.json`. Jeder Eintrag hat stabile
`id`, `type`, `level`, `minutes`, `status`, `tags` sowie `title`,
`summary`, `body` und `check` in DE und EN.

Typen: `lesson`, `workflow`, `routine`, `skill`, `profile`.
Status: PROPOSED, AUTHORED, VERIFIED, NOT_RUN, BLOCKED.

Neue Inhalte brauchen beide Sprachen, eine Übung und einen Check.
Übersetzungen werden erst nach Review als VERIFIED markiert.
