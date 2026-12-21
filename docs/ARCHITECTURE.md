# ARCHITECTURE 002 — PORTAL-FIRST

Cztery warstwy: presentation (pages/, assets/), application (src/core, src/components), data (data/*.json przez src/services), intelligence (src/intelligence, src/search, src/localization). Frontend niezależny od formatu JSON: warstwa usług mapuje rekordy na model widoku. Nawigacja: HOME, INTELLIGENCE, NEWS, PLATFORMS, CLUBS, EVENTS, CREATORS, TRENDS, KNOWLEDGE, COMMUNITY (przyszły moduł, bez kont/profili/wiadomości/subskrypcji).
