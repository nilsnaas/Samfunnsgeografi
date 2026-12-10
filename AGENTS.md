# Arbeidsregler og agent-designmønstre for Samfunnsgeografi

Dette bokprosjektet bruker et fast rammeverk basert på *Gemini 4 Agent Patterns*. Velg mønster etter oppgavetype:

## 1. Valg av mønster per oppgave
- **Enkeltoppgaver / småfikser (1–2 filer):** `Single agent` (`tenk → gjør → sjekk`). Lav overhead.
- **Nye kapitler / delkapitler (f.eks. 5.2, 5.3):** `Sequential` → `Review and critique` → `Human in the loop`.
  1. `Sequential`: Kilder/PDF → oppdaterte tall & åpne bilder → HTML etter bokmal (infografikker, ordliste, quiz) → oppdater `nav.js` og `index.html`.
  2. `Review and critique` (helst en annen modell som kritiker, maks 2 runder): Kontroller fakta/tall, ordliste-ID-er, lenker og lys/mørk modus uten å redigere selv, og gi nummererte forbedringsforslag.
  3. `Human in the loop`: Gi kort oppsummering av tall, bildevalg og eventuelle risikoer for godkjenning før endelig publisering.
- **Kvalitetssikring på tvers av hele boka (Kap. 1–5+):** `Parallel` → `Human in the loop`.
  - Kjør spesialister samtidig på: (1) fakta/oppdaterte tall, (2) lys/mørk modus og bildeutsnitt, (3) lenker, ankre i `nav.js` og ordliste, (4) pedagogisk flyt og kunnskapstrærne. Slå sammen funn før godkjenning.
- **Større pedagogiske redesign / avveininger (f.eks. nytt kunnskapstre):** `Swarm` eller `Iterative refinement` med tydelig stopp-betingelse (maks runder eller kvalitetskrav).
- **Rutings- og planleggingsoppgaver:** `Coordinator` for ruting; `Hierarchical decomposition` bare hvis en helt ny bokstruktur skal planlegges.

## 2. Faste kvalitetskrav for boka
- **Fakta & tall:** Oppdater alltid utdaterte tall med ferskeste tilgjengelige statistikk (Verdensbanken, UNDP, SSB, Norad, NVE m.fl.) og oppgi kilde.
- **Bilder & infografikker:** Bruk åpne lisenser (Wikimedia Commons / Public Domain) og `w-full h-auto` (eller `object-contain` for høydebilder) så motiver ikke beskjæres bort.
- **Tema & design:** Alle nye bokser/farger må fungere i både lys og mørk modus (`html.dark-mode` i `nav.js`, `html.light-theme` i kunnskapstrærne).
- **Navigasjon:** Oppdater alltid `nav.js` og `index.html` (og vurder `kunnskapstre-velstand.html`) når nye delkapitler legges til.
- **Begreper & spill:** Hvert fagkapittel skal ha en fyldig ordliste (`GLOSSARY`, normalt 20–35 begreper) og én samlet lenke til sin interaktive spillside (`begreper-<kapittel>.html` med *Koble par 6×6* og *Flervalgsquiz 1–20* i `Plus Jakarta Sans` + `Inter`, lyst/mørkt tema, uten emojier). Fjern duplikat inline-quiz i kapittelet.
- **Presentasjoner:** Lokale HTML-/PowerPoint-presentasjoner skal bruke moderne typografi (`Plus Jakarta Sans` + `Inter`), ha høy kontrast, unngå tomme flater og bruke bildeutsnitt som ikke beskjærer viktige motiver.
