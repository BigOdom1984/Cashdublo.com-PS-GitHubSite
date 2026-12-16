import importlib.util
import json
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("sync_versions", ROOT / "sync_versions.py")
MODULE = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MODULE)


class SyncVersionsTests(unittest.TestCase):
    def test_projects_versions_to_all_website_surfaces_from_any_directory(self):
        with tempfile.TemporaryDirectory() as temp:
            base = Path(temp)
            (base / "versions.json").write_text(json.dumps({"player": "0.4.4"}), encoding="utf-8")
            (base / "apps").mkdir()
            (base / "assets").mkdir()
            (base / "app-material" / "apps").mkdir(parents=True)

            (base / "apps.html").write_text(
                '<article class="card app-card" id="player">'
                '<div class="app-version" data-cd-i18n="app.player.versionline">0.4.1 · IN BUILD</div>'
                '</article>',
                encoding="utf-8",
            )
            (base / "assets" / "apps-data.js").write_text(
                'window.CD_APPS = {\n "player": { "version": "0.4.1" }\n}\n',
                encoding="utf-8",
            )
            (base / "app-material" / "apps" / "player.json").write_text(
                json.dumps({"slug": "player", "version": "0.4.1"}),
                encoding="utf-8",
            )
            (base / "apps" / "player.html").write_text(
                '<span data-cd-i18n="app.player.versionline__2">Version 0.4.1</span>'
                '<p><strong>Displayed version:</strong><span data-cd-i18n="detail.k011"> 0.4.1.</span></p>',
                encoding="utf-8",
            )
            (base / "make_platform_pages.py").write_text(
                'EXTRA_APPS = [dict(slug="player", name="Player", version="0.4.1")]\n',
                encoding="utf-8",
            )

            changed, missing = MODULE.sync_versions(base)

            self.assertEqual(missing, [])
            self.assertTrue(any("apps.html card player" in item for item in changed))
            self.assertIn("0.4.4 · IN BUILD", (base / "apps.html").read_text(encoding="utf-8"))
            self.assertNotIn('data-cd-i18n="app.player.versionline"', (base / "apps.html").read_text(encoding="utf-8"))
            self.assertEqual(json.loads((base / "app-material" / "apps" / "player.json").read_text())["version"], "0.4.4")
            self.assertIn('"version": "0.4.4"', (base / "assets" / "apps-data.js").read_text(encoding="utf-8"))
            detail = (base / "apps" / "player.html").read_text(encoding="utf-8")
            self.assertIn("Version 0.4.4", detail)
            self.assertIn("Displayed version:</strong><span> 0.4.4.", detail)
            self.assertNotIn('data-cd-i18n="app.player.versionline__2"', detail)
            self.assertNotIn('data-cd-i18n="detail.k011"', detail)
            self.assertIn('version="0.4.4"', (base / "make_platform_pages.py").read_text(encoding="utf-8"))

    def test_rejects_invalid_semantic_versions_before_modifying_files(self):
        with tempfile.TemporaryDirectory() as temp:
            base = Path(temp)
            (base / "versions.json").write_text(json.dumps({"player": "0.4"}), encoding="utf-8")
            with self.assertRaises(ValueError):
                MODULE.sync_versions(base)


if __name__ == "__main__":
    unittest.main()
