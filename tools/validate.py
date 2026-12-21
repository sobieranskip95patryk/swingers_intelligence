#!/usr/bin/env python3
"""Walidator rejestrów SWINGERS INTELLIGENCE™ FOUNDATION 001."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
STATUSES = {"VERIFIED", "UNVERIFIED", "INFERENCE", "PARTIAL", "CONFLICTED"}
PUB = {"DRAFT", "PUBLISHED", "ARCHIVED"}
REQUIRED = ["id", "category", "title_pl", "title_en", "description_pl",
            "description_en", "country", "source", "created_at", "evidence_status", "publication_status"]
errors, seen = [], set()
for name in ["news", "platforms", "clubs", "events", "creators", "trends", "sources"]:
    path = ROOT / "data" / f"{name}.json"
    try:
        records = json.loads(path.read_text(encoding="utf-8"))
    except Exception as e:
        errors.append(f"{name}.json: niepoprawny JSON: {e}"); continue
    if not isinstance(records, list):
        errors.append(f"{name}.json: oczekiwano listy"); continue
    for r in records:
        for field in REQUIRED:
            if not r.get(field):
                errors.append(f"{name}.json {r.get('id','?')}: brak pola {field}")
        if r.get("evidence_status") not in STATUSES:
            errors.append(f"{name}.json {r.get('id')}: zły status {r.get('evidence_status')}")
        if r.get("publication_status") not in PUB:
            errors.append(f"{name}.json {r.get('id')}: zły status publikacyjny")
        if not str(r.get("source", "")).startswith("https://"):
            errors.append(f"{name}.json {r.get('id')}: źródło musi być adresem https")
        if r.get("id") in seen:
            errors.append(f"duplikat id {r.get('id')}")
        seen.add(r.get("id"))
    print(f"{name}.json: {len(records)} rekordów")
if errors:
    print("FAIL"); [print(" -", e) for e in errors]; sys.exit(1)
print(f"PASS: wszystkie rejestry poprawne, {len(seen)} unikalnych rekordów")
