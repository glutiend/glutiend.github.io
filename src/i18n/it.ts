import type { LandingCopy } from './schema';

export const it: LandingCopy = {
  seo: {
    title: 'GlutiEnd — Scanner Gratis per Alimenti Senza Glutine e Lattosio',
    description:
      'Verifica la sicurezza dei prodotti in pochi secondi. Scansiona il codice a barre per rilevare glutine nascosto, tracce di contaminazione e lattosio. 100% gratis, anche offline, in oltre 15 lingue.',
    keywords:
      'scanner alimentare, app celiachia, senza glutine, intolleranza lattosio, open food facts, scanner ingredienti, scanner codice a barre, scanner offline celiachia',
    ogTitle: 'GlutiEnd — Scanner Gratis per Alimenti Senza Glutine e Lattosio',
    ogDescription:
      'Scansiona il codice a barre per scoprire subito glutine, tracce di contaminazione o lattosio. Creata per la tua salute. 100% Gratis, anche offline.',
    twitterTitle: 'GlutiEnd — Mangiare Sicuro, Semplificato',
    twitterDescription:
      'Verifica glutine, lattosio e additivi in oltre 15 lingue. Modalità offline, zero pubblicità, massima privacy.',
    jsonLdDescription:
      'Scansiona i codici a barre degli alimenti per scoprire istantaneamente la presenza di glutine, tracce di contaminazione, additivi sospetti o lattosio in oltre 15 lingue. Gratuita, utilizzabile offline e senza pubblicità.',
    featureList: [
      'Scansione codici a barre alimentari',
      'Integrazione database Open Food Facts',
      'Cataloghi offline regionali completi (Gluten-Free, EuroCore, AmericaCore, GlobalTop)',
      'Analisi ingredienti multilingua in oltre 15 lingue',
      'Filtro glutine e tracce rigoroso per celiaci',
      'Rilevamento intolleranza al lattosio',
      'Valutazione a semaforo (Sicuro, Incerto, Vietato, Sconosciuto)',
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
      'Controlla all’istante glutine nascosto, tracce di contaminazione e lattosio. Nessuna pubblicità, nessun tracciamento—100% gratis, anche offline.',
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
      'Molte app alimentari si fermano a una banale ricerca per parole chiave. Ignorano gli avvisi sulle tracce, vanno in allarme su ingredienti sicuri o bloccano la modalità offline dietro un abbonamento. ',
    accent: 'GlutiEnd è progettata diversamente.',
    afterAccent:
      ' Legge oltre 15 lingue, è rigorosa per impostazione predefinita e funziona completamente offline—gratis per sempre.',
  },
  traffic: {
    eyebrow: 'Indicatori di Sicurezza',
    title: 'Semplice come un semaforo.',
    lead: 'Tocca un verdetto qui sotto per vedere come GlutiEnd riassume gli ingredienti—e mostra gli avvisi Lattosio solo quando sono presenti latticini.',
    rows: {
      safe: {
        title: 'Sicuro',
        desc: 'Dicitura certificata senza glutine, ingredienti verificati puliti o categoria naturalmente priva.',
      },
      uncertain: {
        title: 'Incerto',
        desc: 'Avena non certificata, additivi ambigui, discrepanze nelle diciture o segnalazioni attive degli utenti.',
      },
      forbidden: {
        title: 'Vietato',
        desc: 'Contiene cereali con glutine o allergeni—e «può contenere tracce» con il Filtro Rigoroso attivo.',
      },
      unknownLabel: 'Quando mancano le informazioni sull’etichetta',
      unknown: {
        title: 'Sconosciuto',
        desc: 'Testo degli ingredienti o tag insufficienti. GlutiEnd non indovina mai Sicuro in assenza di dati.',
      },
    },
    previewLabels: {
      verdict: 'Verdetto',
      lactoseAlert: 'Avviso Lattosio',
      ingredients: 'Ingredienti',
    },
    lactoseCaptionHtml:
      'Se attiva nelle Impostazioni, l’<strong>Intolleranza al Lattosio</strong> appare come scheda aggiuntiva dentro qualsiasi verdetto quando vengono rilevati latticini.',
    disclaimerHtml:
      'GlutiEnd è uno strumento puramente informativo e <strong>non sostituisce il parere medico</strong>. Le valutazioni si basano sui dati collaborativi del database Open Food Facts. Sei <strong>l’unico responsabile</strong> della verifica diretta delle etichette fisiche prima dell’acquisto e del consumo.',
    verdictData: {
      safe: {
        status: 'SICURO',
        solid: 'var(--safe-solid)',
        bg: 'var(--safe-bg)',
        iconPath: '/assets/icons/check_circle.svg',
        product: 'Fiocchi d’Avena Senza Glutine',
        verdict: 'Adatto ai celiaci • Certificato GF',
        ingredientsHtml: '100% fiocchi d’avena biologici <span class="pill p-safe">senza glutine</span>.',
        lactose: null,
      },
      uncertain: {
        status: 'INCERTO',
        solid: 'var(--uncertain-solid)',
        bg: 'var(--uncertain-bg)',
        iconPath: '/assets/icons/warning.svg',
        product: 'Biscotti Artigianali all’Avena',
        verdict: 'Avena non certificata e additivi dubbi',
        ingredientsHtml:
          'Farina di riso, <span class="pill p-warn">fiocchi d’avena</span>, <span class="pill p-warn">amido modificato</span>, burro.',
        lactose: 'Contiene burro',
      },
      forbidden: {
        status: 'VIETATO',
        solid: 'var(--unsafe-solid)',
        bg: 'var(--unsafe-bg)',
        iconPath: '/assets/icons/cancel.svg',
        product: 'Barretta ai Cereali Classica',
        verdict: 'Contiene cereali con glutine',
        ingredientsHtml:
          'Fiocchi di mais, <span class="pill p-bad">malto d’orzo</span>, <span class="pill p-bad">farina di frumento</span>, siero di latte.',
        lactose: 'Contiene siero di latte in polvere',
      },
      unknown: {
        status: 'SCONOSCIUTO',
        solid: 'var(--unknown-solid)',
        bg: 'var(--unknown-bg)',
        iconPath: '/assets/icons/help.svg',
        product: 'Prodotto Non Censito',
        verdict: 'Informazioni sull’etichetta insufficienti',
        ingredientsHtml:
          '<span class="pill p-unk">Nessun ingrediente disponibile</span> — verifica la confezione fisica.',
        lactose: null,
      },
    },
  },
  chapters: {
    ch1: {
      eyebrow: '01 • Analisi Intelligente',
      title: 'Capisce gli ingredienti reali, non semplici parole chiave.',
      bodyHtml:
        'Prima di cercare i rischi, GlutiEnd protegge i composti sicuri come l’<em>amido di frumento deglutinato</em>, il <em>grano saraceno</em> e il <em>malto di riso</em>—individuando con precisione i cereali nascosti in oltre 15 lingue, comprese parole composte come il tedesco <em>Weizenmehl</em>.',
      cardTitle: 'Parser Etichette Multilingua',
      cardSub: 'Derivati sicuri protetti • Rischi reali isolati',
      badge: 'Ispezionato',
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
      eyebrow: '02 • Priorità Celiachia',
      title: 'Protezione rigorosa attiva fin dalla prima scansione.',
      body: 'Gli scanner generici spesso trascurano le diciture sulle tracce. GlutiEnd nasce con il blocco rigoroso delle contaminazioni e gli avvisi sugli additivi ambigui già attivi, più il rilevamento opzionale del Lattosio.',
      cardEyebrow: 'Regole di Analisi',
      rows: [
        {
          title: 'Avviso Additivi',
          desc: 'Segnala amidi modificati o aromi senza origine specificata.',
        },
        {
          title: 'Filtro Contaminazioni Rigoroso',
          desc: 'Classifica come Vietato «può contenere tracce di glutine».',
        },
        {
          title: 'Intolleranza al Lattosio',
          desc: 'Avvisa separatamente per lattosio, burro, latte in polvere e siero.',
        },
      ],
    },
    ch3: {
      eyebrow: '03 • Contributi Guidati',
      title: 'Manca dal catalogo? Aggiungilo in tre passaggi.',
      body: 'Se un prodotto non è ancora su Open Food Facts, scatta due foto direttamente in GlutiEnd—fronte della confezione e lista ingredienti—conferma i dettagli e ottieni un verdetto immediato senza esporre dati personali. E se gli utenti segnalano un problema, il prodotto passa automaticamente a Incerto.',
      cardTitle: 'Aggiungi Prodotto Mancante',
      cardSub: 'Pubblicato in forma anonima su Open Food Facts',
      badgeInitial: 'Sconosciuto',
      badgeDone: 'Analizzato',
      steps: [
        'Scatta una foto chiara del fronte confezione',
        'Fotografa l’intera lista ingredienti e tracce',
        'Conferma i dettagli e avvia il controllo immediato',
      ],
    },
  },
  offline: {
    eyebrow: 'Pronto Offline',
    title: 'Funziona in ogni corsia—anche senza segnale.',
    subtitle:
      'Scarica il catalogo regionale adatto allo spazio del tuo telefono. Completamente gratis, con le stesse identiche regole di sicurezza anche offline.',
    cards: [
      {
        title: 'Gluten-Free',
        start: 1,
        end: 5,
        desc: 'Tutti i prodotti certificati e taggati senza glutine nel mondo in un pacchetto leggerissimo.',
        widthPct: 4,
        tier: 'Leggero',
      },
      {
        title: 'EuroCore',
        start: 260,
        end: 270,
        desc: 'Catalogo globale senza glutine più i prodotti di uso quotidiano in IT, FR, DE, ES e UK.',
        widthPct: 56,
        tier: 'Bilanciato',
      },
      {
        title: 'AmericaCore',
        start: 55,
        end: 65,
        desc: 'Catalogo globale senza glutine più i prodotti di uso quotidiano in US, CA, MX, AR e BR.',
        widthPct: 14,
        tier: 'Bilanciato',
      },
      {
        title: 'GlobalTop',
        start: 470,
        end: 480,
        desc: 'Catalogo globale senza glutine più gli 800.000 articoli più scansionati al mondo.',
        widthPct: 100,
        tier: 'Completo',
      },
    ],
    note: 'Include il blocco download solo sotto Wi-Fi e un promemoria automatico di aggiornamento ogni 30 giorni.',
  },
  privacy: {
    eyebrow: 'Privacy by Design',
    title: 'Le tue esigenze alimentari appartengono solo a te.',
    subtitle: 'Progettata attorno alla sensibilità dell’Art. 9 GDPR—senza alcuna profilazione commerciale.',
    cols: [
      {
        title: 'Nessun account richiesto',
        desc: 'Scansiona prodotti e conserva preferenze e cronologia solo sul tuo dispositivo: nulla lascia il telefono senza la tua scelta di sincronizzazione cloud.',
      },
      {
        title: 'Server UE e segnalazioni anonime',
        desc: 'La sincronizzazione opzionale Google o Facebook risiede a Francoforte, mentre le segnalazioni della community e gli invii a Open Food Facts nascondono la tua identità.',
      },
      {
        title: 'Zero tracker o pubblicità',
        desc: 'Niente Google Analytics, niente Crashlytics, nessuna rete pubblicitaria e nessun cookie di profilazione—con eliminazione account istantanea in un tocco.',
      },
    ],
  },
  faq: {
    eyebrow: 'Domande',
    title: 'Tutto chiaro prima di scansionare.',
    items: [
      {
        q: 'Come gestisce GlutiEnd avena, amido di frumento e malto d’orzo?',
        a: 'Amido di frumento deglutinato, grano saraceno e malto di riso sono protetti dai falsi allarmi. L’estratto di malto d’orzo è accettato solo su prodotti certificati senza glutine; l’avena non certificata o il malto generico attivano un avviso Incerto.',
      },
      {
        q: 'Cosa succede se un prodotto non è ancora su Open Food Facts?',
        a: 'Gli articoli senza ingredienti restano Sconosciuti—mai dati per Sicuri. Gli utenti connessi possono scattare due foto (fronte e ingredienti) in 3 passaggi guidati per pubblicare il prodotto e analizzarlo subito.',
      },
      {
        q: 'La modalità offline esegue gli stessi controlli delle scansioni online?',
        a: 'Sì. I cataloghi offline mantengono la separazione completa tra allergeni e tracce, così l’analizzatore restituisce verdetti identici anche senza connessione Internet.',
      },
      {
        q: 'Meglio usare la WebApp o l’APK Android?',
        a: 'La WebApp si avvia istantaneamente in qualsiasi browser senza installazione. L’APK Android offre la scansione nativa tramite fotocamera e il supporto completo ai cataloghi offline locali.',
      },
    ],
  },
  about: {
    ariaCircleG: 'Torna alla nota dello sviluppatore',
    ariaCircleE: 'Dietro il progetto',
    frontEyebrow: 'Dietro il Progetto',
    frontQuote:
      '“Sono Emanuele, studente di Informatica a Napoli. Ho creato GlutiEnd perché la sicurezza alimentare non dovrebbe costringere a decifrare minuscole etichette straniere—né a pagare un abbonamento per fare la spesa senza ansia.”',
    frontSub: 'Emanuele Ciotola • Università degli Studi di Napoli Federico II',
    secretEyebrow: 'Per Giu',
    secretQuote:
      '“Quando alla mia ragazza Giu è stata diagnosticata la celiachia, ogni volta che andavo a fare la spesa per lei avevo il terrore di sbagliare—così ho creato GlutiEnd affinché nessuno dei due dovesse più fare la spesa con la paura.”',
    secretSub: 'Giu & Emanuele • Made in Napoli',
  },
  download: {
    eyebrow: 'App Android',
    title: 'Porta GlutiEnd tra gli scaffali.',
    subtitle:
      'Scarica l’APK Android per un’esperienza nativa fulminea e cataloghi prodotti offline completi—100% gratis per sempre.',
    cta: 'Scarica APK Android',
    legalHtml:
      'L’installazione manuale dell’APK Android (sideloading) avviene interamente a <strong>tuo rischio</strong>. Scaricando o utilizzando GlutiEnd, accetti i nostri <a href="/it/TerminiDiServizio.html" class="warning-link"><strong>Termini di Servizio</strong></a> e l’<a href="/it/InformativaSullaPrivacy.html" class="warning-link"><strong>Informativa sulla Privacy</strong></a>.',
  },
  footer: {
    terms: 'Termini di Servizio',
    privacy: 'Informativa sulla Privacy',
    openFoodFacts: 'Open Food Facts',
    copyright: '© 2026 Emanuele Ciotola. Tutti i diritti riservati. Made in Napoli.',
  },
};
