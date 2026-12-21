# GitHub Actions — wdrożenie ręczne (BLOCKED dla integracji Muse)

Integracja GitHub Muse nie ma uprawnienia `workflows`, więc plik
`.github/workflows/validate.yml` nie może zostać wypchnięty automatycznie
(403). Właściciel repozytorium może dodać go ręcznie:

1. Otwórz repozytorium na GitHub, gałąź `feature/si-001-foundation`.
2. Add file → Create new file.
3. Nazwa: `.github/workflows/validate.yml`.
4. Wklej treść z lokalnego pliku `.github/workflows/validate.yml`
   (walidacja JSON, testy portalu, składnia JS).
5. Commit na gałąź `feature/si-001-foundation`.
6. Zakładka Actions pokaże wynik przy każdym push i pull request.
