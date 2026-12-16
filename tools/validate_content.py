#!/usr/bin/env python3
"""Validate CryoPG Learn catalog and locales."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TYPES = {"lesson", "workflow", "routine", "skill", "profile"}
LANGS = {"de", "en"}


def validate() -> list[str]:
    errors = []
    catalog = json.loads((ROOT / "data/catalog.json").read_text(encoding="utf-8"))
    if catalog.get("license") != "MIT":
        errors.append("catalog license must be MIT")
    items = catalog.get("items", [])
    ids = [item.get("id") for item in items]
    if len(ids) != len(set(ids)):
        errors.append("item ids must be unique")
    counts = {kind: 0 for kind in TYPES}
    for item in items:
        if item.get("type") not in TYPES:
            errors.append(f"{item.get('id')}: invalid type")
        else:
            counts[item["type"]] += 1
        for field in ("title", "summary", "body", "check"):
            if set(item.get(field, {})) != LANGS:
                errors.append(f"{item.get('id')}: {field} must have de+en")
    for kind, count in counts.items():
        if count == 0:
            errors.append(f"missing content type: {kind}")
    locales = {
        lang: json.loads((ROOT / f"locales/{lang}.json").read_text(encoding="utf-8"))
        for lang in LANGS
    }
    if set(locales["de"]) != set(locales["en"]):
        errors.append("locale keys differ between de and en")
    if not (ROOT / "LICENSE").exists():
        errors.append("LICENSE missing")
    return errors


def main() -> int:
    errors = validate()
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    catalog = json.loads((ROOT / "data/catalog.json").read_text(encoding="utf-8"))
    print(f"OK: {len(catalog['items'])} content items, DE/EN complete")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
