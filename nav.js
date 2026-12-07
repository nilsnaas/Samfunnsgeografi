(function () {
  const CHAPTERS = [
    {
      num: '0',
      title: 'Innledning & læreplan',
      href: 'innledning.html',
      sections: [
        { id: 'innledning', label: '1. Hva er samfunnsgeografi?' },
        { id: 'kjerneelementer', label: '2. De 4 kjerneelementene' },
        { id: 'tverrfaglig-og-ferdigheter', label: '3. Tverrfaglige temaer & ferdigheter' },
        { id: 'kompetansemal', label: '4. Kompetansemål: Hva skal du lære?' },
        { id: 'vurdering', label: '5. Vurdering & eksamen' },
        { id: 'aktiviteter', label: '6. Test deg selv & refleksjon' },
        { id: 'ordliste', label: '7. Sammendrag & Ordliste' },
        { id: 'kilder', label: '8. Kilder' }
      ]
    },
    {
      num: '1',
      title: 'Rom, sted og identitet',
      href: 'rom-og-sted.html',
      parts: [
        {
          title: '1.1 Rom og sted',
          href: 'rom-og-sted.html',
          sections: [
            { id: 'innledning', label: '1. Innledning' },
            { id: 'rombegrepene', label: '2. De tre rombegrepene' },
            { id: 'agnew-dimensjoner', label: '3. Stedets tre dimensjoner' },
            { id: 'aktiviteter', label: '4. Test deg selv & oppgaver' },
            { id: 'ordliste', label: '5. Sammendrag & Ordliste' },
            { id: 'kilder', label: '6. Kilder' }
          ]
        },
        {
          title: '1.2 Stedsidentitet',
          href: 'stedsidentitet.html',
          sections: [
            { id: 'innledning', label: '1. Identitet & stedsidentitet' },
            { id: 'place-images', label: '2. Stedsforestillinger & merkevare' },
            { id: 'rose-modeller', label: '3. Roses tre modeller' },
            { id: 'innsidere-outsiders', label: '4. Innsidere & utenforstående' },
            { id: 'aktiviteter', label: '5. Test deg selv & oppgaver' },
            { id: 'ordliste', label: '6. Sammendrag & Ordliste' },
            { id: 'kilder', label: '7. Kilder' }
          ]
        },
        {
          title: '1.3 Fire steder i Norge',
          href: 'fire-steder.html',
          sections: [
            { id: 'innledning', label: '1. Innledning' },
            { id: 'kragero', label: '2. Kragerø (kystbyen)' },
            { id: 'gulset', label: '3. Gulset (drabantbyen)' },
            { id: 'stabekk', label: '4. Stabekk (forstaden)' },
            { id: 'karasjok', label: '5. Karasjok (samiske senteret)' },
            { id: 'syntese', label: '6. Sammenligning & syntese' },
            { id: 'aktiviteter', label: '7. Test deg selv & oppgaver' },
            { id: 'ordliste', label: '8. Sammendrag & Ordliste' },
            { id: 'kilder', label: '9. Kilder' }
          ]
        }
      ]
    },
    {
      num: '2',
      title: 'Bosetting og mønstre',
      href: 'byer.html',
      parts: [
        {
          title: '2.1 Byer',
          href: 'byer.html',
          sections: [
            { id: 'innledning', label: '1. Folk flest bor i byer' },
            { id: 'by-og-tettsted', label: '2. By og tettsted' },
            { id: 'smabyer-og-storbyer', label: '3. Småbyer og storbyer' },
            { id: 'sentralstedsteori', label: '4. Sentralstedsteori' },
            { id: 'flerkjernebyer-og-metropoler', label: '5. Flerkjernebyer & metropoler' },
            { id: 'megabyer', label: '6. Verdens megabyer & GIS' },
            { id: 'fordeler-og-ulemper', label: '7. Småby vs. storby' },
            { id: 'aktiviteter', label: '8. Test deg selv & oppgaver' },
            { id: 'ordliste', label: '9. Sammendrag & Ordliste' },
            { id: 'kilder', label: '10. Kilder' }
          ]
        },
        {
          title: '2.2 Bosettingsmønstre & byutvikling',
          href: 'bosettingsmonstre.html',
          sections: [
            { id: 'innledning', label: '1. Bosettingsmønstre i endring' },
            { id: 'tettsted-og-spredtbygd', label: '2. Byer, tettsteder & spredtbygd' },
            { id: 'sentralisering-desentralisering', label: '3. Sentralisering & desentralisering' },
            { id: 'segregering-og-getto', label: '4. Segregering & gettobegrepet' },
            { id: 'segregering-i-norge', label: '5. Levekår & gentrifisering' },
            { id: 'politikk-og-byutvikling', label: '6. Regionalpolitikk & planlegging' },
            { id: 'aktiviteter', label: '7. Test deg selv & oppgaver' },
            { id: 'ordliste', label: '8. Sammendrag & Ordliste' },
            { id: 'kilder', label: '9. Kilder' }
          ]
        },
        {
          title: '2.3 Byplanlegging',
          href: 'byplanlegging.html',
          sections: [
            { id: 'innledning', label: '1. Hva er byplanlegging?' },
            { id: 'antikk-og-industriby', label: '2. Fra antikk til industriby' },
            { id: 'hageby-og-tarnby', label: '3. Hageby og tårnby' },
            { id: 'norge-i-dag', label: '4. Byplanlegging i Norge' },
            { id: 'offentlige-rom-og-klima', label: '5. Offentlige rom og klima' },
            { id: 'aktiviteter', label: '6. Quiz & Oppgaver' },
            { id: 'ordliste', label: '7. Sammendrag & Ordliste' },
            { id: 'kilder', label: '8. Kilder' }
          ]
        }
      ]
    },
    {
      num: '3',
      title: 'Urfolk',
      href: 'urfolk.html',
      sections: [
        { id: 'innledning', label: '1. Innledning' },
        { id: 'hvem-er-urfolk', label: '2. Hvem er urfolk?' },
        { id: 'kolonisering', label: '3. Kolonisering' },
        { id: 'assimilering-og-motstand', label: '4. Assimilering & fornorsking' },
        { id: 'sannhetskommisjonen', label: '↳ Sannhetskommisjonen', sub: true },
        { id: 'urfolksrettigheter', label: '5. Urfolksrettigheter (ILO 169)' },
        { id: 'nasjoner-i-nasjoner', label: '6. Nasjoner i nasjoner' },
        { id: 'areal-og-ressurskonflikter', label: '7. Areal- & ressurskonflikter' },
        { id: 'fosen-saken', label: '↳ Fosen-dommen & vindkraft', sub: true },
        { id: 'aktiviteter', label: '8. Test deg selv & diskusjon' },
        { id: 'ordliste', label: '9. Sammendrag & Ordliste' },
        { id: 'kilder', label: '10. Kilder' }
      ]
    },
    {
      num: '4',
      title: 'Norges urfolk',
      href: 'samenes-hjemland.html',
      sections: [
        { id: 'innledning', label: '1. Innledning' },
        { id: 'samenes-hjemland', label: '2. Samenes hjemland' },
        { id: 'samiske-sprak', label: '3. Samiske språk' },
        { id: 'kolonisering', label: '4. Koloniseringen av Sápmi' },
        { id: 'alta-aksjonen', label: '5. Alta-aksjonen' },
        { id: 'sametinget-og-finnmarksloven', label: '6. Sametinget & Finnmarksloven' },
        { id: 'finnmarksloven-i-dag', label: '↳ Finnmarksloven & dagens strid', sub: true },
        { id: 'vindmoller', label: '7. En kamp mot vindmøller' },
        { id: 'repparfjorden', label: '↳ Repparfjorden & kobbergruve', sub: true },
        { id: 'natur-og-rovdyr', label: '8. Natur, rovdyr & laksefiske' },
        { id: 'aktiviteter', label: '9. Test deg selv & diskusjon' },
        { id: 'ordliste', label: '10. Sammendrag & Ordliste' },
        { id: 'kilder', label: '11. Kilder' }
      ]
    },
    {
      num: '5',
      title: 'Ressurser og muligheter',
      href: 'ressurser.html',
      parts: [
        {
          title: '5.1 Norges ressursparadoks',
          href: 'ressurser.html',
          sections: [
            { id: 'innledning', label: '1. Ressurser & næringsliv' },
            { id: 'paradokset', label: '2. Det fossile paradokset' },
            { id: 'energi', label: '3. Olje, vind, sol & bio' },
            { id: 'berggrunn', label: '4. Berggrunn & sjødeponi' },
            { id: 'gronne-ressurser', label: '5. Jord, skog & hav' },
            { id: 'baerekraft', label: '6. Bærekraft & balansegang' },
            { id: 'aktiviteter', label: '7. Test deg selv & diskusjon' },
            { id: 'ordliste', label: '8. Sammendrag & Ordliste' },
            { id: 'kilder', label: '9. Kilder' }
          ]
        },
        {
          title: '5.2 Materialstormakt & mineraler',
          href: 'mineraler.html',
          sections: [
            { id: 'innledning', label: '1. Innledning' },
            { id: 'geopolitikk', label: '2. Råvaremangel & geopolitikk' },
            { id: 'fensfeltet', label: '3. Fensfeltet (REE)' },
            { id: 'havbunn', label: '4. Havbunnsmineraler' },
            { id: 'dalane', label: '5. Dalane (Fosfat & batterier)' },
            { id: 'verdikjeder', label: '6. Verdikjeder & maktposisjon' },
            { id: 'aktiviteter', label: '7. Test deg selv & diskusjon' },
            { id: 'ordliste', label: '8. Sammendrag & Ordliste' },
            { id: 'kilder', label: '9. Kilder' }
          ]
        }
      ]
    },
    {
      num: '6',
      title: 'Velstand',
      href: 'velstand.html',
      parts: [
        {
          title: '6.1 Hvorfor er vi rike i Norge?',
          href: 'velstand.html',
          sections: [
            { id: 'innledning', label: '1. Innledning' },
            { id: 'rikt-land', label: '2. Hva er et rikt land?' },
            { id: 'storbritannia', label: '3. Det begynte i Storbritannia' },
            { id: 'norge-kopierte', label: '4. Britisk teknologi & toll' },
            { id: 'eksportindustri', label: '5. Eksportindustri & fisk' },
            { id: 'vannkraft-og-industri', label: '6. Vannkraft & Telemark' },
            { id: 'flaks-og-klokt', label: '7. Flaks, kløkt & demokrati' },
            { id: 'aktiviteter', label: '8. Test deg selv & diskusjon' },
            { id: 'ordliste', label: '9. Sammendrag & Ordliste' },
            { id: 'kilder', label: '10. Kilder' }
          ]
        },
        {
          title: '6.2 Fra jordbruk til tjenester',
          href: 'fra-jordbruk-til-tjenester.html',
          sections: [
            { id: 'innledning', label: '1. Innledning' },
            { id: 'naeringene', label: '2. Næringene (1814–2020)' },
            { id: 'tjenestesamfunn', label: '3. Tjeneste- & forbrukersamfunn' },
            { id: 'naeringsgrunnlag', label: '4. Næringsgrunnlag & ringvirkninger' },
            { id: 'globalisering', label: '5. Frihandel & globalisering' },
            { id: 'lokalisering', label: '6. Rammevilkår & lokalisering' },
            { id: 'aktiviteter', label: '7. Test deg selv & diskusjon' },
            { id: 'ordliste', label: '8. Sammendrag & Ordliste' },
            { id: 'kilder', label: '9. Kilder' }
          ]
        },
        {
          title: '6.3 Næringsliv og bærekraft',
          href: 'naeringsliv-og-baerekraft.html',
          sections: [
            { id: 'innledning', label: '1. Innledning' },
            { id: 'naeringsgrunnlag-idag', label: '2. Næringsgrunnlaget i dag' },
            { id: 'oljedilemmaet', label: '3. Oljedilemmaet' },
            { id: 'strom-og-energi', label: '4. Strøm, kabler & kjernekraft' },
            { id: 'mat-og-jordvern', label: '5. Mat, jordvern & oppdrett' },
            { id: 'aktiviteter', label: '6. Test deg selv & diskusjon' },
            { id: 'ordliste', label: '7. Sammendrag & Ordliste' },
            { id: 'kilder', label: '8. Kilder' }
          ]
        }
      ]
    },
    {
      num: '7',
      title: 'Utvikling og industrialisering',
      href: 'utviklingsteorier.html',
      parts: [
        {
          title: '7.1 Utviklingsteorier',
          href: 'utviklingsteorier.html',
          sections: [
            { id: 'innledning', label: '1. Innledning' },
            { id: 'male-utvikling', label: '2. Hvordan måler vi utvikling?' },
            { id: 'kolonitiden', label: '3. Arven fra kolonitiden' },
            { id: 'modernisering-og-strukturalisme', label: '4. Modernisering & strukturalisme' },
            { id: 'krig-og-konflikt', label: '5. Krig & konflikt' },
            { id: 'nyklassisk-teori', label: '6. Nyklassisk teori & frihandel' },
            { id: 'kina-og-bangladesh', label: '7. Kina & Bangladesh' },
            { id: 'dr-kongo-og-kenya', label: '8. DR Kongo (MUL) & Kenya' },
            { id: 'bistand', label: '9. Bistand eller blindvei?' },
            { id: 'aktiviteter', label: '10. Test deg selv & diskusjon' },
            { id: 'ordliste', label: '11. Sammendrag & Ordliste' },
            { id: 'kilder', label: '12. Kilder' }
          ]
        },
        {
          title: '7.2 Kina',
          href: 'kina.html',
          sections: [
            { id: 'innledning', label: '1. Innledning' },
            { id: 'avhengighetsteori-og-planokonomi', label: '2. Avhengighetsteori & planøkonomi' },
            { id: 'det-store-spranget', label: '3. «Det store spranget»' },
            { id: 'hungersnoden', label: '↳ Den store hungersnøden', sub: true },
            { id: 'verdensokonomien', label: '4. Inn i verdensøkonomien' },
            { id: 'belte-og-vei', label: '↳ Belte og vei (BRI)', sub: true },
            { id: 'aktiviteter', label: '5. Test deg selv & diskusjon' },
            { id: 'ordliste', label: '6. Sammendrag & Ordliste' },
            { id: 'kilder', label: '7. Kilder' }
          ]
        }
      ]
    },
    {
      num: '8',
      title: 'Befolkning og migrasjon',
      href: 'demografi.html',
      parts: [
        {
          title: '8.1 Demografi',
          href: 'demografi.html',
          sections: [
            { id: 'innledning', label: '1. Hva er demografi?' },
            { id: 'grunnbegreper', label: '2. Demografiske grunnbegreper' },
            { id: 'malthus', label: '3. Malthus & befolkningsvekst' },
            { id: 'overgangsmodellen', label: '4. Den demografiske overgangen' },
            { id: 'variasjoner-og-pyramider', label: '5. Variasjoner & pyramider' },
            { id: 'matmangel-og-konflikt', label: '6. Klima, konflikt & matmangel' },
            { id: 'telemark-lokalt', label: '7. Lokalt case: Telemark' },
            { id: 'aktiviteter', label: '8. Quiz & Oppgaver' },
            { id: 'ordliste', label: '9. Sammendrag & Ordliste' },
            { id: 'kilder', label: '10. Kilder' }
          ]
        },
        {
          title: '↳ 🎯 Oppgavegenerator (8.1)',
          href: 'demografi-quiz.html',
          sections: []
        },
        {
          title: '8.2 Befolkningspolitikk',
          href: 'befolkningspolitikk.html',
          sections: [
            { id: 'innledning', label: '1. For mange eller for få?' },
            { id: 'kina-antinatalistisk', label: '2. Antinatalistisk politikk i Kina' },
            { id: 'europa-pronatalistisk', label: '3. Pronatalistisk politikk i Europa' },
            { id: 'konsekvenser', label: '4. Konsekvenser av vekst & nedgang' },
            { id: 'aktiviteter', label: '5. Quiz & Oppgaver' },
            { id: 'ordliste', label: '6. Sammendrag & Ordliste' },
            { id: 'kilder', label: '7. Kilder' }
          ]
        }
      ]
    },
    {
      num: '9',
      title: 'Regionsbegrepet',
      href: 'regioner.html',
      parts: [
        {
          title: '9.1 Regioner: Administrative grenser & funksjonelle nettverk',
          href: 'regioner.html',
          sections: [
            { id: 'innledning', label: 'Innledning' },
            { id: 'administrative', label: '1. Administrative regioner' },
            { id: 'fylkesstrid', label: '2. Strid om fylkesinndeling' },
            { id: 'funksjonelle', label: '3. Funksjonelle regioner' },
            { id: 'okonomiske', label: '4. Økonomiske regioner' },
            { id: 'integrasjon', label: '5. Regional integrasjon & EØS' },
            { id: 'refleksjon', label: '6. Refleksjon & Quiz' },
            { id: 'ordliste', label: '7. Sammendrag & Ordliste' },
            { id: 'kilder', label: '8. Kilder' }
          ]
        },
        {
          title: '9.2 Kulturelle regioner: Språk, identitet & konflikt',
          href: 'kulturelle-regioner.html',
          sections: [
            { id: 'innledning', label: 'Innledning' },
            { id: 'kulturelle-regioner', label: '1. Kulturelle regioner i verden' },
            { id: 'skandinavia-og-norden', label: '2. Skandinavia og Norden' },
            { id: 'europa', label: '3. Europa som kulturell region' },
            { id: 'egne-grenser', label: '4. Egne grenser & Sápmi' },
            { id: 'konflikt-og-krig', label: '5. Kulturelle regioner og krig' },
            { id: 'refleksjon', label: '6. Refleksjon & Quiz' },
            { id: 'ordliste', label: '7. Sammendrag & Ordliste' },
            { id: 'kilder', label: '8. Kilder' }
          ]
        }
      ]
    },
    {
      num: '10',
      title: 'Metode',
      href: 'metode.html',
      parts: [
        {
          title: '10.1 Samfunnsgeografisk metode',
          href: 'metode.html',
          sections: [
            { id: 'innledning', label: 'Innledning' },
            { id: 'begreper-hypoteser-teorier', label: '1. Begreper, hypoteser & teorier' },
            { id: 'kvantitativ-metode', label: '2. Kvantitativ metode' },
            { id: 'kvalitativ-metode', label: '3. Kvalitativ metode' },
            { id: 'aktiviteter', label: '4. Metodeøvelse & Quiz' },
            { id: 'ordliste', label: '5. Sammendrag & Ordliste' },
            { id: 'kilder', label: '6. Kilder' }
          ]
        },
        {
          title: '10.2 Kildekritikk og vitenskap',
          href: 'kildekritikk.html',
          sections: [
            { id: 'innledning', label: 'Innledning' },
            { id: 'sjekkliste', label: '1. Tre spørsmål å stille' },
            { id: 'forskning-og-metastudier', label: '2. Forskning & metastudier' },
            { id: 'vitenskap-og-myter', label: '3. Vitenskap, myter & broer' },
            { id: 'feil-i-ettertid', label: '4. Når vi vet i ettertid' },
            { id: 'aktiviteter', label: '5. Øvelse & Quiz' },
            { id: 'ordliste', label: '6. Sammendrag & Ordliste' },
            { id: 'kilder', label: '7. Kilder' }
          ]
        },
        {
          title: '10.3 GIS: Digitale kartlag & analyser',
          href: 'gis.html',
          sections: [
            { id: 'innledning', label: 'Innledning' },
            { id: 'datum-og-koordinater', label: '1. Datum & koordinater' },
            { id: 'kartprojeksjoner', label: '2. Kartprojeksjoner' },
            { id: 'vektor-og-raster', label: '3. Vektordata & rasterdata' },
            { id: 'gis-i-praksis', label: '4. GIS i praksis' },
            { id: 'aktiviteter', label: '5. Oppgave & Quiz' },
            { id: 'ordliste', label: '6. Sammendrag & Ordliste' },
            { id: 'kilder', label: '7. Kilder' }
          ]
        }
      ]
    }
  ];

  const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

  function isChapterActive(ch) {
    if (ch.parts) {
      return ch.parts.some(p => p.href.toLowerCase() === currentFile);
    }
    return ch.href.toLowerCase() === currentFile;
  }

  function injectStyles() {
    if (document.getElementById('samfgeo-nav-styles')) return;
    const style = document.createElement('style');
    style.id = 'samfgeo-nav-styles';
    style.textContent = String.raw`
      .sg-sidebar-shell {
        background: #ffffff;
        border: 1px solid #e7e5e4;
        border-radius: 1rem;
        padding: 1rem;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
        max-height: calc(100vh - 2.5rem);
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: thin;
        scrollbar-color: rgba(120, 113, 108, 0.35) transparent;
      }
      .sg-sidebar-shell::-webkit-scrollbar {
        width: 6px;
      }
      .sg-sidebar-shell::-webkit-scrollbar-track {
        background: transparent;
      }
      .sg-sidebar-shell::-webkit-scrollbar-thumb {
        background: rgba(120, 113, 108, 0.35);
        border-radius: 9999px;
      }
      html.dark-mode .sg-sidebar-shell {
        scrollbar-color: rgba(148, 163, 184, 0.35) transparent;
      }
      html.dark-mode .sg-sidebar-shell::-webkit-scrollbar-thumb {
        background: rgba(148, 163, 184, 0.35);
      }
      @view-transition {
        navigation: auto;
      }
      html {
        color-scheme: light;
      }
      html.dark-mode {
        color-scheme: dark;
      }
      h1, h2, h3 {
        text-wrap: balance;
      }
      html.dark-mode .sg-sidebar-shell {
        background: #10171b !important;
        border-color: rgba(148, 163, 184, 0.16) !important;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
      }
      .sg-brand-badge {
        background: #2dd4bf;
        color: #0b1316;
      }
      .sg-progress-track {
        background: #e7e5e4;
      }
      html.dark-mode .sg-progress-track {
        background: rgba(148, 163, 184, 0.18);
      }
      .sg-progress-fill {
        background: #14b8a6;
      }
      .sg-chapter-card {
        border: 1px solid #e7e5e4;
        background: #fafaf9;
        border-radius: 0.85rem;
        transition: border-color 150ms ease, background-color 150ms ease;
      }
      .sg-chapter-card:hover {
        border-color: #a8a29e;
      }
      .sg-chapter-card.is-active {
        border-color: #14b8a6;
        background: #f0fdfa;
      }
      html.dark-mode .sg-chapter-card {
        border-color: rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.02);
      }
      html.dark-mode .sg-chapter-card:hover {
        border-color: rgba(255, 255, 255, 0.3);
      }
      html.dark-mode .sg-chapter-card.is-active {
        border-color: rgba(45, 212, 191, 0.65);
        background: rgba(45, 212, 191, 0.06);
      }
      .sg-num-badge {
        background: #2dd4bf;
        color: #0b1316;
      }
      .sg-chapter-card:not(.is-active) .sg-num-badge {
        background: #ccfbf1;
        color: #115e59;
      }
      html.dark-mode .sg-chapter-card:not(.is-active) .sg-num-badge {
        background: #2dd4bf;
        color: #0b1316;
      }
      .sg-nav-item.is-current-section {
        background: #ccfbf1;
        color: #115e59;
        font-weight: 600;
      }
      html.dark-mode .sg-nav-item.is-current-section {
        background: rgba(45, 212, 191, 0.16);
        color: #5eead4;
        font-weight: 600;
      }
      .sg-part-link.is-active-part {
        color: #0f766e;
        font-weight: 700;
      }
      html.dark-mode .sg-part-link.is-active-part {
        color: #5eead4;
        font-weight: 700;
      }
      .sg-portal-btn {
        background-color: rgba(255, 255, 255, 0.95);
        color: #1c1917;
        border: 1px solid #e7e5e4;
      }
      .sg-portal-btn:hover {
        border-color: #14b8a6;
      }
      html.dark-mode .sg-portal-btn {
        background-color: #111827 !important;
        color: #f1f5f9 !important;
        border-color: rgba(148, 163, 184, 0.28) !important;
      }
      html.dark-mode .sg-portal-btn:hover {
        border-color: rgba(45, 212, 191, 0.65) !important;
      }
      /* Global dark-mode surface & contrast overrides across all chapters */
      html.dark-mode .bg-white,
      html.dark-mode .bg-white\/80,
      html.dark-mode .bg-white\/90,
      html.dark-mode .bg-white\/95 {
        background-color: #111827 !important;
        border-color: rgba(148, 163, 184, 0.18) !important;
      }
      html.dark-mode .bg-stone-50,
      html.dark-mode .bg-stone-50\/70,
      html.dark-mode .bg-stone-100,
      html.dark-mode .bg-stone-100\/70,
      html.dark-mode .bg-stone-100\/80,
      html.dark-mode .bg-slate-50 {
        background-color: #1e293b !important;
        border-color: rgba(148, 163, 184, 0.18) !important;
      }
      html.dark-mode .bg-stone-200,
      html.dark-mode .bg-stone-200\/70,
      html.dark-mode .bg-stone-200\/80 {
        background-color: #334155 !important;
        border-color: rgba(148, 163, 184, 0.22) !important;
      }
      html.dark-mode .hover\:bg-stone-100:hover,
      html.dark-mode .hover\:bg-stone-50:hover {
        background-color: #334155 !important;
      }
      html.dark-mode .hover\:bg-nordic-50:hover,
      html.dark-mode .hover\:bg-nordic-100:hover {
        background-color: rgba(16, 185, 129, 0.22) !important;
      }
      html.dark-mode .bg-nordic-50,
      html.dark-mode .bg-nordic-50\/70,
      html.dark-mode .bg-emerald-50,
      html.dark-mode .bg-emerald-50\/40,
      html.dark-mode .bg-emerald-50\/70 {
        background-color: rgba(16, 185, 129, 0.12) !important;
        border-color: rgba(16, 185, 129, 0.28) !important;
      }
      html.dark-mode .bg-nordic-100,
      html.dark-mode .bg-nordic-200 {
        background-color: rgba(16, 185, 129, 0.2) !important;
        border-color: rgba(16, 185, 129, 0.34) !important;
      }
      html.dark-mode .bg-teal-50,
      html.dark-mode .bg-teal-50\/40 {
        background-color: rgba(20, 184, 166, 0.12) !important;
        border-color: rgba(20, 184, 166, 0.28) !important;
      }
      html.dark-mode .bg-amber-50,
      html.dark-mode .bg-amber-50\/40,
      html.dark-mode .bg-amber-50\/60,
      html.dark-mode .bg-amber-50\/70,
      html.dark-mode .bg-orange-50 {
        background-color: rgba(245, 158, 11, 0.12) !important;
        border-color: rgba(245, 158, 11, 0.28) !important;
      }
      html.dark-mode .bg-amber-100,
      html.dark-mode .bg-amber-200 {
        background-color: rgba(245, 158, 11, 0.2) !important;
        border-color: rgba(245, 158, 11, 0.35) !important;
      }
      html.dark-mode .bg-red-50,
      html.dark-mode .bg-rose-50,
      html.dark-mode .bg-rose-50\/40,
      html.dark-mode .bg-rose-50\/70 {
        background-color: rgba(244, 63, 94, 0.12) !important;
        border-color: rgba(244, 63, 94, 0.32) !important;
      }
      html.dark-mode .bg-sky-50,
      html.dark-mode .bg-sky-50\/40,
      html.dark-mode .bg-sky-50\/60 {
        background-color: rgba(14, 165, 233, 0.12) !important;
        border-color: rgba(14, 165, 233, 0.28) !important;
      }
      html.dark-mode .text-stone-900,
      html.dark-mode .text-stone-800 { color: #f1f5f9 !important; }
      html.dark-mode .text-stone-700,
      html.dark-mode .text-stone-600 { color: #cbd5e1 !important; }
      html.dark-mode .text-stone-500 { color: #94a3b8 !important; }
      html.dark-mode .text-nordic-900,
      html.dark-mode .text-nordic-900\/80,
      html.dark-mode .text-nordic-800,
      html.dark-mode .text-nordic-700,
      html.dark-mode .text-emerald-900,
      html.dark-mode .text-emerald-800,
      html.dark-mode .text-emerald-700 { color: #6ee7b7 !important; }
      html.dark-mode .text-teal-900,
      html.dark-mode .text-teal-800,
      html.dark-mode .text-teal-700 { color: #5eead4 !important; }
      html.dark-mode .text-sky-900,
      html.dark-mode .text-sky-800,
      html.dark-mode .text-sky-700 { color: #7dd3fc !important; }
      html.dark-mode .text-amber-950,
      html.dark-mode .text-amber-950\/90,
      html.dark-mode .text-amber-900,
      html.dark-mode .text-amber-900\/80,
      html.dark-mode .text-amber-800,
      html.dark-mode .text-amber-700 { color: #fde68a !important; }
      html.dark-mode .text-orange-800,
      html.dark-mode .text-orange-700 { color: #fdba74 !important; }
      html.dark-mode .text-red-900,
      html.dark-mode .text-rose-800,
      html.dark-mode .text-rose-700 { color: #fda4af !important; }
      html.dark-mode .border-nordic-200,
      html.dark-mode .border-nordic-200\/80 { border-color: rgba(16, 185, 129, 0.28) !important; }
      html.dark-mode .border-amber-200,
      html.dark-mode .border-amber-300 { border-color: rgba(245, 158, 11, 0.3) !important; }
      html.dark-mode .border-rose-200,
      html.dark-mode .border-red-200 { border-color: rgba(244, 63, 94, 0.3) !important; }
      html.dark-mode .border-emerald-200,
      html.dark-mode .border-emerald-300 { border-color: rgba(16, 185, 129, 0.3) !important; }
      html.dark-mode .border-sky-200 { border-color: rgba(14, 165, 233, 0.3) !important; }
      html.dark-mode .border-stone-300 { border-color: rgba(148, 163, 184, 0.28) !important; }
      html.dark-mode .divide-stone-200 > :not([hidden]) ~ :not([hidden]) { border-color: rgba(148, 163, 184, 0.22) !important; }
      html.dark-mode .bg-teal-400.text-stone-900 { color: #0b1316 !important; }
    `;
    document.head.appendChild(style);
  }

  function renderSectionsHtml(sections, prefixHref, isCurrentPage) {
    if (!sections || sections.length === 0) return '';
    return `<ul class="space-y-0.5 pt-1 pb-2 pl-2 pr-1">
      ${sections.map(sec => {
        const href = isCurrentPage ? `#${sec.id}` : `${prefixHref}#${sec.id}`;
        const pad = sec.sub ? 'pl-5 text-[11px]' : 'pl-2.5 text-xs';
        return `<li>
          <a href="${href}" ${isCurrentPage ? `data-target="${sec.id}"` : ''} class="sg-nav-item ${isCurrentPage ? 'nav-link' : ''} block ${pad} pr-2 py-1.5 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-200/50 dark:hover:bg-white/5 transition-colors">
            ${sec.label}
          </a>
        </li>`;
      }).join('')}
    </ul>`;
  }

  function renderSidebarMarkup(isMobile) {
    const progressId = isMobile ? 'mobile-progress-pct' : 'sidebar-progress-pct';
    const barId = isMobile ? 'mobile-progress-bar' : 'sidebar-progress-bar';

    const chaptersHtml = CHAPTERS.map(ch => {
      const active = isChapterActive(ch);
      const expanded = active;
      let innerHtml = '';

      if (ch.parts) {
        innerHtml = `<div class="px-2 pb-2 space-y-1.5">
          ${ch.parts.map(part => {
            const partActive = part.href.toLowerCase() === currentFile;
            return `<div class="rounded-lg ${partActive ? 'bg-white/80 dark:bg-white/5 border border-teal-500/30' : ''}">
              <a href="${part.href}" class="sg-part-link ${partActive ? 'is-active-part' : 'text-stone-700 hover:text-stone-900'} flex items-center justify-between px-2.5 py-1.5 text-xs font-medium rounded-lg">
                <span>${part.title}</span>
                <span class="text-[10px] opacity-70">${partActive ? '●' : '→'}</span>
              </a>
              ${partActive ? renderSectionsHtml(part.sections, part.href, true) : ''}
            </div>`;
          }).join('')}
        </div>`;
      } else {
        innerHtml = renderSectionsHtml(ch.sections, ch.href, active);
      }

      return `<div class="sg-chapter-card ${active ? 'is-active' : ''}" data-chapter="${ch.num}">
        <div class="flex items-center justify-between gap-2 px-3 py-2.5">
          <a href="${ch.href}" class="flex items-center gap-2.5 min-w-0 flex-1 group">
            <span class="sg-num-badge w-6 h-6 rounded-md font-bold text-xs flex items-center justify-center shrink-0">${ch.num}</span>
            <span class="text-sm font-semibold text-stone-900 truncate group-hover:underline decoration-teal-500/60 underline-offset-2">${ch.title}</span>
          </a>
          <button type="button" class="sg-toggle-btn p-1 rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-200/60 transition-transform ${expanded ? 'rotate-90' : ''}" aria-expanded="${expanded}" aria-label="Vis eller skjul delkapitler for ${ch.title}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
        <div class="sg-chapter-body ${expanded ? '' : 'hidden'} border-t border-stone-200/70">
          ${innerHtml}
        </div>
      </div>`;
    }).join('');

    return `
      <div class="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-stone-200">
        <a href="index.html" class="flex items-center gap-2.5 min-w-0 group" title="Til startsiden">
          <div class="sg-brand-badge w-9 h-9 rounded-xl font-bold text-sm flex items-center justify-center tracking-tight shrink-0">NN</div>
          <div class="min-w-0">
            <span class="text-sm font-bold text-stone-900 block truncate leading-tight group-hover:underline decoration-teal-500/60 underline-offset-2">Nils sin samfunnsgeografi</span>
            <span class="text-[10px] font-semibold uppercase tracking-widest text-stone-500 block mt-0.5">Læringsplattform</span>
          </div>
        </a>
        <div class="flex items-center gap-1 shrink-0">
          <button type="button" onclick="toggleClassicTheme()" title="Bytt mørk/lys modus" class="theme-toggle-btn w-8 h-8 rounded-lg border border-stone-200 flex items-center justify-center text-sm hover:bg-stone-100">🌙</button>
          ${isMobile ? `<button id="mobile-drawer-close" type="button" aria-label="Lukk meny" class="w-8 h-8 rounded-lg border border-stone-200 flex items-center justify-center text-stone-500 hover:bg-stone-100">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>` : ''}
        </div>
      </div>

      <div class="pb-3.5 mb-3.5 border-b border-stone-200">
        <div class="flex items-center justify-between text-xs mb-1.5">
          <span class="text-stone-500 font-medium">Lesefremdrift</span>
          <span id="${progressId}" class="font-semibold text-stone-800">0 %</span>
        </div>
        <div class="sg-progress-track h-1.5 w-full rounded-full overflow-hidden">
          <div id="${barId}" class="sg-progress-fill h-full rounded-full transition-all duration-150" style="width: 0%"></div>
        </div>
      </div>

      <nav aria-label="Kapittelmeny" class="space-y-2.5">
        ${chaptersHtml}
      </nav>

      <div class="mt-4 pt-3.5 border-t border-stone-200 space-y-2">
        <p class="text-[10px] font-semibold uppercase tracking-widest text-stone-500 px-1">Visning &amp; verktøy</p>
        <div class="grid grid-cols-2 gap-1.5">
          <a href="kunnskapstre.html" class="flex items-center justify-center gap-1 px-2 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-[11px] font-medium text-white transition-colors">
            <span>🌳 Tre (Kap. 1–3)</span>
          </a>
          <a href="kunnskapstre-velstand.html" class="flex items-center justify-center gap-1 px-2 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-[11px] font-medium text-white transition-colors">
            <span>🌳 Tre (Kap. 4+)</span>
          </a>
        </div>
        <div class="grid grid-cols-2 gap-1.5">
          <a href="index.html" class="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 text-xs font-medium text-stone-700 transition-colors">
            <span>🏠 Startside</span>
          </a>
          ${currentFile === 'index.html'
            ? `<a href="hele-boken.html?autoprint=1" title="Samle og skriv ut hele boken som PDF" class="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-nordic-700 hover:bg-nordic-800 text-xs font-semibold text-white transition-colors">
                <span>📄 Hele PDF</span>
              </a>`
            : `<button type="button" onclick="window.print()" class="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-nordic-700 hover:bg-nordic-800 text-xs font-semibold text-white transition-colors">
                <span>📄 PDF</span>
              </button>`}
        </div>
        <a href="https://nilsnaas.github.io/Startside/" class="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 text-xs font-semibold text-stone-700 transition-colors">
          <span>📚 Fagportal (velg fag/bok) ↗</span>
        </a>
      </div>
    `;
  }

  function wireAccordion(container) {
    container.querySelectorAll('.sg-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.sg-chapter-card');
        const body = card.querySelector('.sg-chapter-body');
        const isHidden = body.classList.toggle('hidden');
        btn.classList.toggle('rotate-90', !isHidden);
        btn.setAttribute('aria-expanded', String(!isHidden));
      });
    });
  }

  function initSamfunnsgeografiNav() {
    injectStyles();

    if (!document.getElementById('sg-portal-link')) {
      const portalLink = document.createElement('a');
      portalLink.id = 'sg-portal-link';
      portalLink.href = 'https://nilsnaas.github.io/Startside/';
      portalLink.title = 'Tilbake til portalen for å velge fag eller bok';
      portalLink.className = 'sg-portal-btn no-print fixed top-3.5 right-4 z-40 hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl backdrop-blur text-xs font-semibold shadow-xs transition-colors';
      portalLink.innerHTML = '<span>📚 Fagportal</span><span class="text-stone-400">↗</span>';
      document.body.appendChild(portalLink);
    }

    const aside = document.querySelector('aside');
    if (aside) {
      aside.innerHTML = `<div class="sg-sidebar-shell">${renderSidebarMarkup(false)}</div>`;
      wireAccordion(aside);
    }

    const mobileNav = document.querySelector('#mobile-drawer nav');
    if (mobileNav) {
      mobileNav.innerHTML = renderSidebarMarkup(true);
      wireAccordion(mobileNav);
    }

    // Re-attach mobile drawer close & link click listeners
    const mobileDrawer = document.getElementById('mobile-drawer');
    const closeDrawer = () => mobileDrawer && mobileDrawer.classList.add('hidden');
    const closeBtn = document.getElementById('mobile-drawer-close');
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (mobileNav) {
      mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));
    }

    // Re-sync scroll-spy & reading progress across new links and progress bar
    const navLinks = document.querySelectorAll('.sg-nav-item[data-target]');
    const sectionIds = Array.from(new Set(Array.from(navLinks).map(a => a.dataset.target)));
    const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

    function updateProgressAndSpy() {
      const scrollPos = window.scrollY + 140;
      let currentId = sections[0]?.id;
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) currentId = sec.id;
      }
      navLinks.forEach(link => {
        const match = link.dataset.target === currentId;
        link.classList.toggle('is-current-section', match);
      });

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100))) : 0;
      const topBar = document.getElementById('reading-progress');
      if (topBar) topBar.style.width = `${pct}%`;
      const sidePct = document.getElementById('sidebar-progress-pct');
      const sideBar = document.getElementById('sidebar-progress-bar');
      const mobPct = document.getElementById('mobile-progress-pct');
      const mobBar = document.getElementById('mobile-progress-bar');
      if (sidePct) sidePct.textContent = `${pct} %`;
      if (sideBar) sideBar.style.width = `${pct}%`;
      if (mobPct) mobPct.textContent = `${pct} %`;
      if (mobBar) mobBar.style.width = `${pct}%`;
    }

    window.addEventListener('scroll', updateProgressAndSpy, { passive: true });
    updateProgressAndSpy();

    // Ensure theme button icon matches current state
    const isDark = document.documentElement.classList.contains('dark-mode') || localStorage.getItem('samfgeo_classic_dark') === '1';
    document.querySelectorAll('.theme-toggle-btn').forEach(b => {
      b.textContent = isDark ? '☀️' : '🌙';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSamfunnsgeografiNav);
  } else {
    initSamfunnsgeografiNav();
  }
})();
