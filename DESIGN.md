---
name: Nils sin samfunnsgeografi
version: "1.0"
---

# Design System — Samfunnsgeografi VG3

Visuell identitet og komponentregler for den nettbaserte læreboken i samfunnsgeografi (GitHub Pages).

## 1. Fargepalett (Design Tokens)

```yaml
colors:
  light:
    background: "#fafaf9"   # stone-50
    surface: "#ffffff"      # white
    surface-alt: "#f5f5f4"  # stone-100
    border: "#e7e5e4"       # stone-200
    text-primary: "#1c1917" # stone-900
    text-body: "#44403c"    # stone-700
    text-muted: "#78716c"   # stone-500
  dark:
    background: "#0b111e"
    surface: "#111827"
    surface-alt: "#1e293b"
    border: "rgba(148, 163, 184, 0.18)"
    text-primary: "#f1f5f9"
    text-body: "#cbd5e1"
    text-muted: "#94a3b8"
  brand:
    nordic-50: "#f4f7f6"
    nordic-100: "#e3ebe8"
    nordic-200: "#c6d8d2"
    nordic-600: "#1f6f66"
    nordic-700: "#185952"
    nordic-800: "#154742"
    nordic-900: "#123a36"
    badge-teal: "#2dd4bf"
```

## 2. Typografi

- **Overskrifter (`font-serif`):** `Source Serif 4`, Georgia, serif (`text-wrap: balance`).
- **Brødtekst og UI (`font-sans`):** `Inter`, system-ui, `-apple-system`, sans-serif.
- **Begreper (`.glossary-term`):** Fet skrift (`700`) i `#185952` (lys) / `#5eead4` (mørk) med stiplet understrek og klikkbar tooltip (`#glossary-tooltip`).

## 3. Sidestruktur og navigasjon

- **Desktop-layout:** `max-w-6xl mx-auto`, 12-kolonners grid (`lg:grid-cols-12`) med `lg:col-span-3 sticky top-5 self-start` sidemeny og `lg:col-span-9` hovedinnhold.
- **Globalt rammeverk (`nav.js`):**
  - Genererer kapittel- og delkapittelnavigasjon fra `CHAPTERS`.
  - Setter `@view-transition { navigation: auto; }` og `color-scheme: light / dark`.
  - Styrer mørk modus (`html.dark-mode`) og synkroniserer lesefremdrift (`#reading-progress`).

## 4. Kort, infografikker og mørk modus

- Alle nye kort og infografikker skal bruke fargeklasser som overstyres i `nav.js`:
  - `bg-white`, `bg-stone-50`, `bg-stone-100`
  - `bg-nordic-50/70`, `bg-emerald-50/70`, `bg-amber-50/70`, `bg-rose-50/70`, `bg-sky-50/60`
  - Tilhørende kanter (`border-stone-200`, `border-*-200`) og tekst (`text-nordic-800`, `text-emerald-800`, `text-amber-900`, `text-rose-800`, `text-sky-900`).
- **Unngå** gjennomsiktige varianter som ikke finnes i `nav.js` (f.eks. `bg-white/80` eller `bg-stone-50/50`), og gi transparente PNG-grafer eksplisitt hvit bakgrunn uten `bg-white`-klassen hvis teksten i grafen er mørk.

## 5. Bilder og ytelse

- **Lisenser:** Kun åpne lisenser (Wikimedia Commons CC BY / CC BY-SA / CC0 / Public Domain), alltid med tydelig bildetekst og kreditering.
- **Utsnitt:** Bruk `w-full h-auto` (eller `object-contain` for høydebilder) så motiver ikke beskjæres.
- **Lasteprioritet (Modern Web Guidance):**
  - Øverste hovedbilde (LCP): `fetchpriority="high" decoding="async"` (uten `loading="lazy"`).
  - Bilder lenger ned på siden: `loading="lazy" decoding="async"`.
