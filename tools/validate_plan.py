#!/usr/bin/env python3
"""Validate the CryoPG Learn ASTRA plan structure."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PLAN = ROOT / "docs" / "plan.json"
EVIDENCE = {"PROPOSED", "AUTHORED", "VERIFIED", "NOT_RUN", "BLOCKED"}
REQUIRED_COMPONENTS = {
    "documentation", "open-source-app", "agentic-workflows", "ai-routines",
    "skills", "profiles", "design-system", "learning-content", "multilingual",
}


def validate(plan: dict) -> list[str]:
    errors = []
    if plan.get("lead") != "ASTRA":
        errors.append("lead must be ASTRA")
    if not plan.get("baseline_revision"):
        errors.append("baseline_revision is required")
    missing = REQUIRED_COMPONENTS - set(plan.get("components", []))
    if missing:
        errors.append(f"missing components: {sorted(missing)}")
    phases = plan.get("phases", [])
    if len(phases) != 9:
        errors.append("exactly 9 phases (0-8) are required")
    ids = [phase.get("id") for phase in phases]
    if len(ids) != len(set(ids)):
        errors.append("phase ids must be unique")
    for phase in phases:
        if phase.get("status") not in EVIDENCE:
            errors.append(f"{phase.get('id')}: invalid status")
        if not phase.get("gate"):
            errors.append(f"{phase.get('id')}: gate is required")
    if "license" not in plan.get("to_confirm", []):
        errors.append("license must remain [to confirm] until approved")
    return errors


def main() -> int:
    plan = json.loads(PLAN.read_text(encoding="utf-8"))
    errors = validate(plan)
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"OK: plan valid ({len(plan['phases'])} phases, {len(plan['components'])} components)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
