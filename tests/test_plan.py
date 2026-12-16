import json
import unittest
from pathlib import Path

from tools.validate_plan import validate

ROOT = Path(__file__).resolve().parents[1]


class PlanTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.plan = json.loads((ROOT / "docs" / "plan.json").read_text(encoding="utf-8"))

    def test_plan_is_valid(self):
        self.assertEqual(validate(self.plan), [])

    def test_all_requested_components_present(self):
        self.assertEqual(len(self.plan["components"]), 9)

    def test_license_is_mit(self):
        self.assertEqual(self.plan["license"], "MIT")
        self.assertIn("MIT License", (ROOT / "LICENSE").read_text(encoding="utf-8"))

    def test_mission_plan_document_exists(self):
        text = (ROOT / "docs" / "ASTRA-MISSION-PLAN.md").read_text(encoding="utf-8")
        for term in ("[to confirm]", "Evidence", "Rollback", "NOT_RUN", "BLOCKED"):
            self.assertIn(term, text)


if __name__ == "__main__":
    unittest.main()
