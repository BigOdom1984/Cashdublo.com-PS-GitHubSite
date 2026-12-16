#!/usr/bin/env python3
"""Project the central versions.json register onto website version surfaces.

Run from any working directory. By default the website root is the directory
containing this script; tests and maintenance tools may pass another root.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from typing import Any


def _replace_version_text(value: str, version: str) -> str:
    updated = re.sub(r"\\b\\d+\\.\\d+\\.\\d+\\b", version, value)
    if updated == value:
        updated = re.sub(r"\\bNot tagged\\b", version, value, count=1, flags=re.IGNORECASE)
    return updated


def _sync_apps_html(base: Path, versions: dict[str, str], changed: list[str]) -> set[str]:
    path = base / "apps.html"
    if not path.exists():
        return set()
    source = path.read_text(encoding="utf-8")
    matched: set[str] = set()

    def update_article(match: re.Match[str]) -> str:
        block = match.group(0)
        slug = match.group("slug")
        if slug not in versions:
            return block
        version = versions[slug]
        pattern = re.compile(r'(<div class="app-version"[^>]*>)(.*?)(</div>)', re.S)
        found = pattern.search(block)
        if not found:
            return block
        opening, body, closing = found.groups()
        opening = re.sub(r'\\sdata-cd-i18n="app\\.' + re.escape(slug) + r'\\.versionline"', "", opening)
        new_body = _replace_version_text(body, version)
        if new_body != body:
            changed.append(f"apps.html card {slug} -> {version}")
        matched.add(slug)
        return block[:found.start()] + opening + new_body + closing + block[found.end():]

    article_pattern = re.compile(
        r'<article\\b(?P<attrs>[^>]*?)\\bid="(?P<slug>[a-z0-9-]+)"[^>]*>.*?</article>',
        re.S | re.I,
    )
    updated = article_pattern.sub(update_article, source)
    if updated != source:
        path.write_text(updated, encoding="utf-8")
    return matched


def _sync_apps_data(base: Path, versions: dict[str, str], changed: list[str]) -> set[str]:
    path = base / "assets" / "apps-data.js"
    if not path.exists():
        return set()
    source = path.read_text(encoding="utf-8")
    assignment = re.search(r"(window\\.CD_APPS\\s*=\\s*)(\\{.*\\})(\\s*)$", source, re.S)
    if not assignment:
        raise ValueError("assets/apps-data.js does not contain a JSON window.CD_APPS object")
    data = json.loads(assignment.group(2))
    matched: set[str] = set()
    for slug, version in versions.items():
        entry = data.get(slug)
        if not isinstance(entry, dict):
            continue
        if entry.get("version") != version:
            entry["version"] = version
            changed.append(f"assets/apps-data.js {slug} -> {version}")
        matched.add(slug)
    updated_json = json.dumps(data, ensure_ascii=False, indent=1)
    updated = source[:assignment.start(2)] + updated_json + source[assignment.end(2):]
    if updated != source:
        path.write_text(updated, encoding="utf-8")
    return matched


def _sync_app_material(base: Path, versions: dict[str, str], changed: list[str]) -> set[str]:
    directory = base / "app-material" / "apps"
    matched: set[str] = set()
    for slug, version in versions.items():
        path = directory / f"{slug}.json"
        if not path.exists():
            continue
        data = json.loads(path.read_text(encoding="utf-8"))
        if data.get("version") != version:
            data["version"] = version
            path.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\\n", encoding="utf-8")
            changed.append(f"app-material/apps/{slug}.json -> {version}")
        matched.add(slug)
    return matched


def _sync_detail_pages(base: Path, versions: dict[str, str], changed: list[str]) -> set[str]:
    directory = base / "apps"
    matched: set[str] = set()
    for slug, version in versions.items():
        path = directory / f"{slug}.html"
        if not path.exists():
            continue
        source = path.read_text(encoding="utf-8")
        updated = source

        def update_version_span(match: re.Match[str]) -> str:
            opening, body, closing = match.groups()
            opening = re.sub(r'\\sdata-cd-i18n="[^"]*versionline[^"]*"', "", opening)
            return opening + _replace_version_text(body, version) + closing

        hero_pattern = re.compile(r'(<span\\b[^>]*>)(Version\\s+[^<]+)(</span>)', re.I)
        updated, hero_count = hero_pattern.subn(update_version_span, updated, count=1)

        detail_pattern = re.compile(
            r'(<strong[^>]*>\\s*Displayed version:\\s*</strong>\\s*)(<span\\b[^>]*>)?([^<]+)(</span>)?',
            re.I,
        )

        def update_detail(match: re.Match[str]) -> str:
            prefix, opening, body, closing = match.groups()
            opening = opening or ""
            closing = closing or ""
            if opening:
                opening = re.sub(r'\\sdata-cd-i18n="[^"]*"', "", opening)
            return prefix + opening + _replace_version_text(body, version) + closing

        updated, detail_count = detail_pattern.subn(update_detail, updated, count=1)
        if updated != source:
            path.write_text(updated, encoding="utf-8")
            changed.append(f"apps/{slug}.html -> {version}")
        if hero_count or detail_count:
            matched.add(slug)
    return matched


def _sync_generator(base: Path, versions: dict[str, str], changed: list[str]) -> set[str]:
    path = base / "make_platform_pages.py"
    if not path.exists():
        return set()
    source = path.read_text(encoding="utf-8")
    matched: set[str] = set()
    for slug, version in versions.items():
        pattern = re.compile(
            r'(dict\\(slug="' + re.escape(slug) + r'", name="[^"]+",\\s*\\n?\\s*version=")[0-9]+\\.[0-9]+\\.[0-9]+(")'
        )
        updated, count = pattern.subn(lambda m: m.group(1) + version + m.group(2), source)
        if count:
            source = updated
            matched.add(slug)
            changed.append(f"make_platform_pages.py EXTRA_APPS {slug} -> {version}")
    if changed:
        path.write_text(source, encoding="utf-8")
    return matched


def sync_versions(base_dir: str | Path) -> tuple[list[str], list[str]]:
    base = Path(base_dir).resolve()
    register_path = base / "versions.json"
    register = json.loads(register_path.read_text(encoding="utf-8"))
    versions = {key: value for key, value in register.items() if not key.startswith("_")}
    invalid = {key: value for key, value in versions.items()
               if not isinstance(value, str) or not re.fullmatch(r"\\d+\\.\\d+\\.\\d+(?:[-+][0-9A-Za-z.-]+)?", value)}
    if invalid:
        raise ValueError(f"Invalid semantic versions in versions.json: {invalid}")

    changed: list[str] = []
    matched: set[str] = set()
    for sync in (_sync_apps_html, _sync_apps_data, _sync_app_material, _sync_detail_pages, _sync_generator):
        matched.update(sync(base, versions, changed))
    missing = sorted(set(versions) - matched)
    return changed, missing


def main() -> int:
    base = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parent
    changed, missing = sync_versions(base)
    print(f"changed: {len(changed)}")
    for item in changed:
        print(" -", item)
    print("collected slugs with no website match:", missing or "none")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
