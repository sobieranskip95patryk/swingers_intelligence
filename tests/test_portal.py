#!/usr/bin/env python3
"""Testy automatyczne SI-001B: schema, duplikaty, statusy, DRAFT/ARCHIVED,
routing, wyszukiwarka, język, bezpieczeństwo linków."""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
fails = []
def check(name, ok):
    print(("PASS " if ok else "FAIL ") + name)
    if not ok: fails.append(name)

STATUSES = {"VERIFIED","UNVERIFIED","INFERENCE","PARTIAL","CONFLICTED"}
PUB = {"DRAFT","PUBLISHED","ARCHIVED"}
REQUIRED = ["id","category","title_pl","title_en","description_pl","description_en",
            "country","source","created_at","evidence_status","publication_status"]
seen, total = set(), 0
for name in ["news","platforms","clubs","events","creators","trends","sources"]:
    recs = json.loads((ROOT/"data"/f"{name}.json").read_text(encoding="utf-8"))
    check(f"{name}.json lista", isinstance(recs, list))
    for r in recs:
        total += 1
        check(f"{r.get('id')} pola", all(r.get(f) for f in REQUIRED))
        check(f"{r.get('id')} status dowodowy", r["evidence_status"] in STATUSES)
        check(f"{r.get('id')} status publikacyjny", r["publication_status"] in PUB)
        check(f"{r.get('id')} źródło https", str(r["source"]).startswith("https://"))
        check(f"{r.get('id')} unikalne id", r["id"] not in seen); seen.add(r["id"])
        check(f"{r.get('id')} data weryfikacji osobno", "verified_at" in r and "source_published_at" in r)

app = (ROOT/"assets/js/app.js").read_text(encoding="utf-8")
index = (ROOT/"index.html").read_text(encoding="utf-8")
check("blokada DRAFT/ARCHIVED: published() tylko PUBLISHED",
      'publication_status==="PUBLISHED"' in app)
check("published() na stronie głównej i podstronach",
      app.count("published(DATA.") >= 8 and "published([...DATA" in app)
check("filtr PARTIAL", "<option>PARTIAL</option>" in app)
for st in STATUSES:
    check(f"filtr {st}", f"<option>{st}</option>" in app)
for route in ["home","intelligence","news","platforms","clubs","events","creators","trends","knowledge","community"]:
    check(f"routing {route}", f'"{route}"' in app)
check("wyszukiwarka", 'id="q"' in app and "addEventListener(\"input\"" in app)
# i18n parity
pl = set(re.findall(r'(\w+):"', app.split("en:{")[0].split("pl:{")[1]))
en = set(re.findall(r'(\w+):"', app.split("en:{")[1].split("}};")[0]))
check(f"PL/EN te same klucze ({len(pl)} vs {len(en)})", pl == en)
check("oryginalne logo png", "assets/images/logo/logo.png" in index and "logo.png" in app
      and (ROOT/"assets/images/logo/logo.png").exists())
check("brak logo.svg w interfejsie", "logo.svg" not in index and "logo.svg" not in app)
check("linki zewnętrzne noopener noreferrer", "noopener noreferrer" in app and 'rel="noopener"' not in app.replace("noopener noreferrer",""))
check("aria-expanded menu", "aria-expanded" in index and "aria-expanded" in app)
check("etykiety wyszukiwarki", 'for="q"' in app and 'for="status"' in app)
print(f"\nRekordów: {total}, unikalnych ID: {len(seen)}")
if fails:
    print("FAIL:", len(fails)); sys.exit(1)
print("PASS: wszystkie testy portalu")
