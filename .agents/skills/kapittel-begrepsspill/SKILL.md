---
name: kapittel-begrepsspill
description: >-
  Use this skill when creating or updating interactive concept games
  (Koble par 6x6 and Flervalgsquiz 1-20), expanding chapter glossaries (GLOSSARY),
  or removing duplicate inline quizzes in Samfunnsgeografi chapters.
---

# Kapittel-begrepsspill og ordliste

## Krav til ordliste og kapittelside
1. Utvid `GLOSSARY` i kapittelets HTML-fil til en fyldig begrepsliste (typisk 20–35 sentrale fagbegreper med presise definisjoner).
2. Fjern gammel inline 5-spørsmålsquiz (`#quiz-container`, `QUIZ_QUESTIONS` og tilhørende lyttere) fra seksjonen *Test deg selv & diskusjon* slik at elevene bare møter én samlet quiz/spillarena. Bevar diskusjonsoppgavene.
3. Legg inn tydelig lenkekort til `begreper-<kapittel>.html` både i *Test deg selv & diskusjon* og rett over `#glossary-list` i *Sammendrag & Ordliste*.

## Krav til spillsiden (`begreper-<kapittel>.html`)
- Bruk `begreper-velstand.html` som referansemal:
  - **Modus 1 – Koble par (6 og 6):** 6 tilfeldige begreper mot 6 forklaringer, antall koblet, antall forsøk, fremdriftslinje, «Ny runde»-knapp, treffsikkerhet i % og kort tilbakemelding.
  - **Modus 2 – Flervalgsquiz:** Valg av 1–20 spørsmål (hurtigknapper 5, 10, 15, 20 + tallfelt), 4 alternativer (A–D), fremdriftslinje, poengteller, serieteller, direkte tilbakemelding og resultatkort med repetisjonsliste over feil.
  - **Retning & design:** Bryter for `Begrep → Forklaring` og `Forklaring → Begrep`, typografi `Plus Jakarta Sans` + `Inter`, støtte for lyst/mørkt tema i `localStorage`, responsivt for mobil og PC, uten emojier.
