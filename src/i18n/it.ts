import type { LandingCopy } from './schema';

export const it: LandingCopy = {
  seo: {
    title: 'GlutiEnd - Scanner Gratis per Alimenti Senza Glutine e Lattosio',
    description:
      'Verifica la sicurezza dei prodotti in pochi secondi. Scansiona il codice a barre per rilevare glutine nascosto, tracce di contaminazione e lattosio. 100% gratis, anche offline, in oltre 15 lingue.',
    keywords:
      'scanner alimentare, app celiachia, senza glutine, intolleranza lattosio, open food facts, scanner ingredienti, scanner codice a barre, scanner offline celiachia',
    ogTitle: 'GlutiEnd - Scanner Gratis per Alimenti Senza Glutine e Lattosio',
    ogDescription:
      'Scansiona il codice a barre per scoprire subito glutine, tracce di contaminazione o lattosio. Creata per la tua salute. 100% Gratis, anche offline.',
    twitterTitle: 'GlutiEnd - Mangiare Sicuro, Semplificato',
    twitterDescription:
      'Verifica glutine, lattosio e additivi in oltre 15 lingue. Modalità offline, gratis e senza pubblicità.',
    jsonLdDescription:
      'Scansiona i codici a barre degli alimenti per scoprire istantaneamente la presenza di glutine, tracce di contaminazione, additivi sospetti o lattosio in oltre 15 lingue. Gratuita, utilizzabile offline e senza pubblicità.',
    featureList: [
      'Scansione codici a barre alimentari',
      'Integrazione database Open Food Facts',
      'Cataloghi offline regionali completi (Solo Celiachia, Europa Core, Americhe Core, Mondiale Top)',
      'Analisi ingredienti multilingua in oltre 15 lingue',
      'Filtro glutine e tracce rigoroso per celiaci',
      'Rilevamento intolleranza al lattosio',
      'Valutazione a semaforo (Sicuro, Incerto, Vietato, Ignoto)',
      'Zero pubblicità e massima privacy',
    ],
  },
  navbar: {
    toggleThemeAria: 'Cambia tema scuro',
    ctaFull: 'Avvia WebApp',
    ctaShort: 'WebApp',
  },
  hero: {
    titleLine1: 'Lo scanner alimentare',
    titleLine2: 'pensato per proteggerti.',
    subtitle:
      'Verifica all\'istante se i prodotti contengono glutine, additivi sospetti o lattosio. Nessuna pubblicità, nessun tracciamento. 100% gratuito, anche offline.',
    ctaWebApp: 'Avvia WebApp',
    ctaDownload: 'Scarica App',
    scannerTitle: 'Scansiona Prodotto',
    scannerSub: 'Allinea il codice a barre nel riquadro.',
    orSeparator: 'Oppure',
    manualEntry: 'Inserimento manuale...',
    navScan: 'Scansiona',
    navHistory: 'Cronologia',
    navReports: 'Segnalazioni',
    navSettings: 'Impostazioni',
    successTitle: 'Fatto.',
    successSub: 'Sicuro in una frazione di secondo.',
  },
  wave: {
    beforeAccent:
      'La tua tranquillità non è un dettaglio. Meriti di scegliere cosa mettere nel carrello in totale sicurezza, ma con la stessa leggerezza di chiunque altro. ',
    accent: 'GlutiEnd è qui per questo.',
    afterAccent:
      ' Legge oltre 15 lingue, è rigoroso per impostazione predefinita e funziona completamente anche quando sei offline, gratis.',
  },
  traffic: {
    eyebrow: 'Indicatori di Sicurezza',
    title: 'Semplice come un semaforo.',
    lead: 'Leggere le liste degli ingredienti può essere faticoso. GlutiEnd trasforma dati complessi in tre indicatori chiari e universali.',
    rows: {
      safe: {
        title: 'Sicuro',
        desc: 'Certificazione senza glutine, ingredienti verificati e sicuri o naturalmente privi di glutine.',
      },
      uncertain: {
        title: 'Incerto',
        desc: 'Avena non certificata, additivi dubbi, informazioni contrastanti in etichetta o segnalazioni degli utenti.',
      },
      forbidden: {
        title: 'Vietato',
        desc: 'Contiene ingredienti o allergeni con glutine. Con Filtro Rigido attivo rileva anche possibili tracce.',
      },
      unknownLabel: 'Quando mancano le informazioni',
      unknown: {
        title: 'Ignoto',
        desc: 'Nessuna informazione attendibile sul prodotto. GlutiEnd non indovina mai in assenza di dati.',
      },
    },
    previewLabels: {
      verdict: 'Valutazione',
      lactoseAlert: 'Avviso Lattosio',
      ingredients: 'Ingredienti',
    },
    lactoseCaptionHtml:
      'Se attivato dalle Impostazioni, l’<strong>Avviso Lattosio</strong> compare come scheda aggiuntiva nell\'analisi di qualsiasi prodotto contenente latticini.',
    disclaimerHtml:
      'GlutiEnd è uno strumento puramente informativo e <strong>non sostituisce il parere medico</strong>. Le valutazioni si basano sui dati collaborativi del database Open Food Facts. Sei <strong>l’unico responsabile</strong> della verifica diretta delle etichette fisiche prima dell’acquisto e del consumo.',
    verdictData: {
      safe: {
        status: 'SICURO',
        solid: 'var(--safe-solid)',
        bg: 'var(--safe-bg)',
        iconPath: '/assets/icons/check_circle.svg',
        product: 'Fiocchi d’Avena Senza Glutine',
        verdict: 'Certificato Senza Glutine.',
        ingredientsHtml: '100% fiocchi d’avena biologici.',
        lactose: null,
      },
      uncertain: {
        status: 'INCERTO',
        solid: 'var(--uncertain-solid)',
        bg: 'var(--uncertain-bg)',
        iconPath: '/assets/icons/warning.svg',
        product: 'Biscotti Artigianali all’Avena',
        verdict: 'Potrebbe contenere glutine.',
        ingredientsHtml:
          'Farina di riso, <span class="pill p-warn">fiocchi d’avena</span>, <span class="pill p-warn">amido modificato</span>, <span class="pill p-lac">burro</span>.',
        lactose: 'Contiene burro.',
      },
      forbidden: {
        status: 'VIETATO',
        solid: 'var(--unsafe-solid)',
        bg: 'var(--unsafe-bg)',
        iconPath: '/assets/icons/cancel.svg',
        product: 'Barretta ai Cereali',
        verdict: 'Contiene glutine.',
        ingredientsHtml:
          'Fiocchi di mais, <span class="pill p-bad">malto d’orzo</span>, <span class="pill p-bad">farina di frumento</span>, <span class="pill p-lac">siero di latte</span>.',
        lactose: 'Contiene siero di latte.',
      },
      unknown: {
        status: 'IGNOTO',
        solid: 'var(--unknown-solid)',
        bg: 'var(--unknown-bg)',
        iconPath: '/assets/icons/help.svg',
        product: 'Prodotto Sconosciuto',
        verdict: 'Informazioni insufficienti.',
        ingredientsHtml:
          'Verifica la confezione fisica.',
        lactose: null,
      },
    },
  },
  chapters: {
    ch1: {
      eyebrow: '01 - Analisi Intelligente',
      title: 'Capisce gli ingredienti reali, non semplici parole chiave.',
      bodyHtml:
        'GlutiEnd protegge i composti sicuri come l’<em>amido di frumento deglutinato</em> e individua con precisione gli ingredienti pericolosi in oltre 15 lingue, comprese le parole composte come il tedesco <em>Weizenmehl</em>.',
      cardTitle: 'Parser Etichette Multilingua',
      cardSub: 'Derivati sicuri protetti e rischi reali isolati',
      tokens: {
        water: 'Acqua',
        wheatStarch: 'amido di frumento deglutinato',
        buckwheat: 'farina di grano saraceno',
        riceMalt: 'malto di riso',
        sunflowerOil: 'olio di girasole',
        weizenmehl: 'Weizenmehl',
        barleyMalt: 'malto d’orzo',
      },
    },
    ch2: {
      eyebrow: '02 - Priorità alla Sicurezza',
      title: 'Analisi accurate fin dalla prima scansione.',
      body: 'Non perderti additivi dubbi o diciture sulle tracce. GlutiEnd nasce con l\'Avviso Additivi e il Filtro Rigido Contaminazioni già attivi. Per proteggersi dal Lattosio basta un tap.',
      rows: [
        {
          title: 'Avviso Additivi',
          desc: 'Segnala amidi modificati o aromi senza origine specificata.',
        },
        {
          title: 'Filtro Rigido Contaminazioni',
          desc: 'Classifica come Vietati i prodotti che possono contenere tracce di glutine.',
        },
        {
          title: 'Intolleranza al Lattosio',
          desc: 'Avvisa quando sono presenti lattosio, burro, latte in polvere e siero.',
        },
      ],
    },
    ch3: {
      eyebrow: '03 - Anche Tu Puoi Aiutare',
      title: 'Quando i dati di un prodotto mancano o sono imprecisi.',
      body: 'Se un prodotto non è ancora presente ti basterà fotografare il fronte della confezione, la lista degli ingredienti e confermare alcuni dettagli, senza esporre dati personali. E se noti un errore nell\'analisi, potrai segnalarlo per avvisare la comunità.',
      cardTitle: 'Aggiungi Prodotto Mancante',
      badgeInitial: 'Sconosciuto',
      badgeDone: 'Analizzato',
      steps: [
        'Scatta una foto chiara del fronte confezione',
        'Fotografa l’intera lista degli ingredienti',
        'Conferma i dettagli e avvia l\'analisi',
      ],
    },
  },
  offline: {
    eyebrow: 'Analisi Offline',
    title: 'Funziona in ogni corsia, anche senza segnale.',
    subtitle:
      'Scarica il catalogo più adatto allo spazio che hai sul telefono e analizza i prodotti usando le stesse regole di sicurezza anche offline.',
    cards: [
      {
        title: 'Solo Celiachia',
        start: 1,
        end: 5,
        desc: 'Tutti i prodotti certificati e taggati senza glutine nel mondo, in un pacchetto leggerissimo.',
        widthPct: 4,
        tier: 'Leggero',
      },
      {
        title: 'Europa Core',
        start: 260,
        end: 270,
        desc: 'Catalogo globale senza glutine più i prodotti di uso quotidiano in IT, FR, DE, ES e UK.',
        widthPct: 56,
        tier: 'Bilanciato',
      },
      {
        title: 'Americhe Core',
        start: 55,
        end: 65,
        desc: 'Catalogo globale senza glutine più i prodotti di uso quotidiano in US, CA, MX, AR e BR.',
        widthPct: 14,
        tier: 'Bilanciato',
      },
      {
        title: 'Mondiale Top',
        start: 470,
        end: 480,
        desc: 'Catalogo globale senza glutine più gli articoli più venduti al mondo, per chi vuole una copertura completa.',
        widthPct: 100,
        tier: 'Completo',
      },
    ],
    note: 'Puoi rimuovere i pacchetti offline in qualsiasi momento con un solo tap.',
  },
  privacy: {
    eyebrow: 'Privacy by Design',
    title: 'Le tue esigenze alimentari appartengono solo a te.',
    subtitle: 'I dati sulla tua salute non sono merce di scambio. Nessuna profilazione commerciale.',
    cols: [
      {
        title: 'Nessun account richiesto',
        desc: 'Puoi scansionare prodotti anonimamente e conservare tutte le informazioni solo sul tuo dispositivo. Per sincronizzare tutto con il cloud ti basterà creare un account.',
      },
      {
        title: 'Dati sensibili protetti',
        desc: 'Tutti i dati cloud risiedono in Europa (UE) e puoi eliminarli in qualsiasi momento. Le segnalazioni e i prodotti che aggiungi restano sempre scollegati dalla tua identità.',
      },
      {
        title: 'Zero tracker o pubblicità',
        desc: 'Nessuno strumento di tracciamento nascosto, nessuna pubblicità. GlutiEnd è stato creato per aiutare la comunità celiaca in tutto il mondo, senza scopi commerciali.',
      },
    ],
  },
  faq: {
    eyebrow: 'Domande e Risposte',
    title: 'Tutto chiaro prima di scansionare.',
    items: [
      {
        q: 'Perché dovrei usare proprio GlutiEnd?',
        a: 'Ci sono già tanti servizi che fanno la stessa cosa, ma per scansionare spesso devi fare i conti con limiti, abbonamenti e pubblicità. GlutiEnd nasce da un bisogno personale e dalla voglia di tornare a fare la spesa con più leggerezza. Niente guadagni, niente clienti, solo persone.',
      },
      {
        q: 'È davvero gratis o ci sono limiti?',
        a: 'Nessun limite e nessun abbonamento nascosto. Tutte le funzioni, comprese scansioni illimitate, filtri d\'analisi e pacchetti offline, sono gratuite al 100% e senza pubblicità.',
      },
      {
        q: 'La modalità offline è sicura quanto le scansioni online?',
        a: 'Sì. I pacchetti offline permettono di ottenere valutazioni glutine identiche a quelle fatte online, ma senza connessione Internet. L\'unico costo è un po’ di spazio per scaricare il catalogo più adatto alle tue esigenze.',
      },
      {
        q: 'Meglio usare la WebApp o l’APK Android?',
        a: 'La WebApp si avvia istantaneamente in qualsiasi browser e dispositivo, senza installazione. È anche possibile aggiungerla alla schermata home per averla sempre a portata di mano. L’APK Android offre tuttavia qualche funzione in più, come il controllo della torcia e la protezione Solo Wi-Fi per gli aggiornamenti automatici.',
      },
    ],
  },
  about: {
    ariaCircleG: 'Torna alla nota dello sviluppatore',
    ariaCircleE: 'Dietro il progetto',
    frontEyebrow: 'Dietro il Progetto',
    frontQuote:
      '“Sono Emanuele, uno studente di Informatica all\'Università degli Studi di Napoli Federico II. Ho creato GlutiEnd per una reale necessità personale: percorrere le corsie del supermercato non dovrebbe causare ansia e richiedere ore o abbonamenti.”',
    frontSub: 'Emanuele Ciotola - Ideatore di GlutiEnd',
    secretEyebrow: 'Per Giulia',
    secretQuote:
      '“Quando alla mia ragazza è stata diagnosticata la celiachia, ho iniziato ad avere paura di farla stare male per una svista o una disattenzione. GlutiEnd è nato per tornare a farci sentire liberi di fare la spesa senza ansia, sapendo di essere veramente al sicuro.”',
    secretSub: 'GlutiEnd - Il nome non è mica un caso!',
  },
  download: {
    eyebrow: 'Scarica l\'App Android',
    title: 'Porta GlutiEnd con te.',
    subtitle:
      'Scarica l\'APK Android per un\'esperienza nativa e ancora più comoda. Occupa poco spazio e ti fa risparmiare tanto tempo. Gratuita e senza pubblicità, anche offline.',
    cta: 'Scarica APK Android',
    legalHtml:
      'L’installazione manuale dell’APK Android (sideloading) avviene interamente a <strong>tuo rischio</strong>. Scaricando o utilizzando GlutiEnd, accetti i nostri <a href="/it/TerminiDiServizio.html" class="warning-link"><strong>Termini di Servizio</strong></a> e l’<a href="/it/InformativaSullaPrivacy.html" class="warning-link"><strong>Informativa sulla Privacy</strong></a>.',
  },
  footer: {
    terms: 'Termini di Servizio',
    privacy: 'Informativa sulla Privacy',
    attributionHtml:
      'Dati sui prodotti da <a href="https://world.openfoodfacts.org" target="_blank" rel="noopener noreferrer" class="warning-link">Open Food Facts</a>, resi disponibili sotto la licenza <a href="https://opendatacommons.org/licenses/odbl/" target="_blank" rel="noopener noreferrer" class="warning-link">Open Database License (ODbL)</a>.',
    copyright: '© 2026 Emanuele Ciotola. Tutti i diritti riservati. Made in Napoli.',
  },
};
