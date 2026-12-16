import json
import unittest
from pathlib import Path

from tools.validate_content import validate

ROOT = Path(__file__).resolve().parents[1]


class ContentTests(unittest.TestCase):
    def test_content_is_valid(self):
        self.assertEqual(validate(), [])

    def test_catalog_counts(self):
        catalog = json.loads((ROOT / "data/catalog.json").read_text(encoding="utf-8"))
        self.assertEqual(len(catalog["items"]), 53)
        self.assertEqual(catalog["license"], "MIT")

    def test_pwa_files_exist(self):
        for name in ("index.html", "styles.css", "app.js", "manifest.webmanifest", "service-worker.js"):
            self.assertTrue((ROOT / name).exists(), name)


if __name__ == "__main__":
    unittest.main()
