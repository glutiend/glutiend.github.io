import type { LandingCopy } from './schema';

export const de: LandingCopy = {
  seo: {
    title: 'GlutiEnd — Glutenfrei & Laktosefrei Scanner App',
    description:
      'Scanne Lebensmittel-Barcodes in Sekunden, um verstecktes Gluten, Kontaminationsspuren und Laktose zu erkennen. 100% kostenlos, offline nutzbar und in über 15 Sprachen.',
    keywords:
      'lebensmittel scanner, zöliakie app, glutenfrei, laktoseintoleranz, open food facts, zutaten scanner, barcode scanner kostenlos, offline gluten scanner',
    ogTitle: 'GlutiEnd — Glutenfrei & Laktosefrei Scanner App',
    ogDescription:
      'Scanne Barcodes, um sofort Gluten, Spuren und Laktose zu erkennen. Für deine Gesundheit entwickelt. 100% kostenlos & offline bereit.',
    twitterTitle: 'GlutiEnd — Sicher Essen, Einfach Gemacht',
    twitterDescription:
      'Prüfe Gluten, Laktose und Zusatzstoffe in über 15 Sprachen. Offline-Modus, keine Werbung, maximale Privatsphäre.',
    jsonLdDescription:
      'Scanne Lebensmittel-Barcodes, um sofort Gluten, Kontaminationsspuren, bedenkliche Zusatzstoffe oder Laktose in über 15 Sprachen zu erkennen. Kostenlos, offline nutzbar und werbefrei.',
    featureList: [
      'Barcode-Scannen',
      'Integration von Open Food Facts',
      'Vollständige regionale Offline-Kataloge (Gluten-Free, EuroCore, AmericaCore, GlobalTop)',
      'Mehrsprachige Zutatenanalyse in über 15 Sprachen',
      'Strenger Zöliakie-Gluten- und Spurenfilter',
      'Laktoseintoleranz-Erkennung',
      'Ampelsystem (Sicher, Unsicher, Verboten, Unbekannt)',
      'Werbefrei, ohne Tracking, maximaler Datenschutz',
    ],
  },
  navbar: {
    toggleThemeAria: 'Dunkelmodus umschalten',
    ctaFull: 'WebApp starten',
    ctaShort: 'WebApp',
  },
  hero: {
    titleLine1: 'Der Lebensmittel-Scanner,',
    titleLine2: 'der dich wirklich schützt.',
    subtitle:
      'Prüfe Produkte sofort auf verstecktes Gluten, Kontaminationsspuren und Laktose. Keine Werbung, kein Tracking—100% kostenlos, auch offline.',
    ctaWebApp: 'WebApp starten',
    ctaDownload: 'App herunterladen',
    scannerTitle: 'Produkt scannen',
    scannerSub: 'Richte den Barcode im Rahmen aus.',
    orSeparator: 'Oder',
    manualEntry: 'Manuelle Eingabe...',
    navScan: 'Scannen',
    navHistory: 'Verlauf',
    navReports: 'Meldungen',
    navSettings: 'Einstellungen',
    successTitle: 'Fertig.',
    successSub: 'In Sekundenbruchteilen sicher.',
  },
  wave: {
    beforeAccent:
      'Die meisten Food-Apps bleiben bei einer simplen Stichwortsuche stehen. Sie übersehen Spurenhinweise, schlagen bei sicheren Zutaten Alarm oder verstecken den Offline-Modus hinter einem Abo. ',
    accent: 'GlutiEnd ist anders gebaut.',
    afterAccent:
      ' Es liest über 15 Sprachen, ist standardmäßig streng und funktioniert komplett offline—für immer kostenlos.',
  },
  traffic: {
    eyebrow: 'Sicherheitsindikatoren',
    title: 'So einfach wie eine Ampel.',
    lead: 'Tippe unten auf ein Ergebnis, um zu sehen, wie GlutiEnd Zutaten zusammenfasst—und Laktose-Hinweise nur bei Milchprodukten anzeigt.',
    rows: {
      safe: {
        title: 'Sicher',
        desc: 'Zertifiziertes Glutenfrei-Siegel, geprüfte saubere Zutaten oder von Natur aus sichere Kategorie.',
      },
      uncertain: {
        title: 'Unsicher',
        desc: 'Nicht zertifizierter Hafer, unklare Zusatzstoffe, widersprüchliche Angaben oder aktive Nutzermeldungen.',
      },
      forbidden: {
        title: 'Verboten',
        desc: 'Enthält glutenhaltiges Getreide oder Allergene—sowie „kann Spuren enthalten“ bei aktivem Strengem Filter.',
      },
      unknownLabel: 'Wenn Etikettendaten fehlen',
      unknown: {
        title: 'Unbekannt',
        desc: 'Unzureichender Zutatentext oder fehlende Tags. GlutiEnd rät niemals Sicher, wenn Details fehlen.',
      },
    },
    previewLabels: {
      verdict: 'Ergebnis',
      lactoseAlert: 'Laktose-Hinweis',
      ingredients: 'Zutaten',
    },
    lactoseCaptionHtml:
      'Wenn in den Einstellungen aktiviert, erscheint <strong>Laktoseintoleranz</strong> als zusätzliche Hinweiskarte in jedem Ergebnis, sobald Milchbestandteile erkannt werden.',
    disclaimerHtml:
      'GlutiEnd ist ein rein informatives Werkzeug und <strong>ersetzt keinen ärztlichen Rat</strong>. Die Bewertungen basieren auf Crowdsourcing-Daten von Open Food Facts. Du bist <strong>allein dafür verantwortlich</strong>, vor Kauf und Verzehr das physische Etikett zu prüfen.',
    verdictData: {
      safe: {
        status: 'SICHER',
        solid: 'var(--safe-solid)',
        bg: 'var(--safe-bg)',
        iconPath: '/assets/icons/check_circle.svg',
        product: 'Glutenfreie Haferflocken',
        verdict: 'Zöliakie-geeignet • Zertifiziert GF',
        ingredientsHtml: '100% <span class="pill p-safe">glutenfreie</span> Bio-Haferflocken.',
        lactose: null,
      },
      uncertain: {
        status: 'UNSICHER',
        solid: 'var(--uncertain-solid)',
        bg: 'var(--uncertain-bg)',
        iconPath: '/assets/icons/warning.svg',
        product: 'Handgemachte Haferkekse',
        verdict: 'Nicht zertifizierter Hafer & unklare Zusätze',
        ingredientsHtml:
          'Reismehl, <span class="pill p-warn">Haferflocken</span>, <span class="pill p-warn">modifizierte Stärke</span>, Butter.',
        lactose: 'Enthält Butter',
      },
      forbidden: {
        status: 'VERBOTEN',
        solid: 'var(--unsafe-solid)',
        bg: 'var(--unsafe-bg)',
        iconPath: '/assets/icons/cancel.svg',
        product: 'Klassischer Müsliriegel',
        verdict: 'Enthält glutenhaltiges Getreide',
        ingredientsHtml:
          'Cornflakes, <span class="pill p-bad">Gerstenmalz</span>, <span class="pill p-bad">Weizenmehl</span>, Molkenpulver.',
        lactose: 'Enthält Molkenpulver',
      },
      unknown: {
        status: 'UNBEKANNT',
        solid: 'var(--unknown-solid)',
        bg: 'var(--unknown-bg)',
        iconPath: '/assets/icons/help.svg',
        product: 'Nicht gelistetes Produkt',
        verdict: 'Unzureichende Etikettendaten',
        ingredientsHtml:
          '<span class="pill p-unk">Keine Zutaten verfügbar</span> — physische Verpackung prüfen.',
        lactose: null,
      },
    },
  },
  chapters: {
    ch1: {
      eyebrow: '01 • Intelligente Analyse',
      title: 'Versteht echte Zutaten, nicht naive Stichwörter.',
      bodyHtml:
        'Noch vor der Risikoprüfung schützt GlutiEnd sichere Stoffe wie <em>glutenfreie Weizenstärke</em>, <em>Buchweizen</em> und <em>Reismalz</em>—und erkennt zugleich zuverlässig verstecktes Getreide in über 15 Sprachen, inklusive zusammengesetzter Wörter wie <em>Weizenmehl</em>.',
      cardTitle: 'Mehrsprachiger Etiketten-Parser',
      cardSub: 'Sichere Derivate geschützt • Echte Risiken isoliert',
      badge: 'Geprüft',
      tokens: {
        water: 'Wasser',
        wheatStarch: 'glutenfreie Weizenstärke',
        buckwheat: 'Buchweizenmehl',
        riceMalt: 'Reismalz',
        sunflowerOil: 'Sonnenblumenöl',
        weizenmehl: 'Weizenmehl',
        barleyMalt: 'Gerstenmalz',
      },
    },
    ch2: {
      eyebrow: '02 • Zöliakie-Schutz Ab Werk',
      title: 'Strenger Schutz ab deinem allerersten Scan.',
      body: 'Allgemeine Scanner übersehen oft Spurenhinweise. GlutiEnd aktiviert standardmäßig strenge Kontaminations- und Zusatzstoffwarnungen sowie eine optionale Laktose-Erkennung.',
      cardEyebrow: 'Analyseregeln',
      rows: [
        {
          title: 'Zusatzstoff-Warnung',
          desc: 'Markiert modifizierte Stärken oder Aromen ohne Herkunftsangabe.',
        },
        {
          title: 'Strenger Kontaminationsfilter',
          desc: 'Stuft „kann Spuren von Gluten enthalten“ als Verboten ein.',
        },
        {
          title: 'Laktoseintoleranz',
          desc: 'Warnt separat vor Laktose, Butter, Milchpulver und Molke.',
        },
      ],
    },
    ch3: {
      eyebrow: '03 • Geführte Beiträge',
      title: 'Fehlt im Katalog? In drei Schritten hinzufügen.',
      body: 'Ist ein Produkt noch nicht in Open Food Facts, mache direkt in GlutiEnd zwei Fotos—Vorderseite und Zutatenliste—bestätige die Angaben und erhalte sofort dein Ergebnis, ohne persönliche Daten preiszugeben. Bei Nutzermeldungen wechselt das Produkt automatisch auf Unsicher.',
      cardTitle: 'Fehlendes Produkt hinzufügen',
      cardSub: 'Anonym auf Open Food Facts veröffentlicht',
      badgeInitial: 'Unbekannt',
      badgeDone: 'Analysiert',
      steps: [
        'Klares Foto der Verpackungsvorderseite machen',
        'Vollständige Zutaten- und Spurenliste fotografieren',
        'Angaben bestätigen & sofortige Sicherheitsprüfung starten',
      ],
    },
  },
  offline: {
    eyebrow: 'Offline Bereit',
    title: 'Funktioniert in jedem Gang—auch ohne Empfang.',
    subtitle:
      'Lade den passenden regionalen Katalog für deinen Speicherplatz. Komplett kostenlos, mit identischen Sicherheitsregeln offline.',
    cards: [
      {
        title: 'Gluten-Free',
        start: 1,
        end: 5,
        desc: 'Alle weltweit zertifizierten und als glutenfrei markierten Produkte in einem federleichten Paket.',
        widthPct: 4,
        tier: 'Leicht',
      },
      {
        title: 'EuroCore',
        start: 260,
        end: 270,
        desc: 'Globaler Glutenfrei-Katalog plus Alltagsprodukte aus IT, FR, DE, ES und UK.',
        widthPct: 56,
        tier: 'Ausgewogen',
      },
      {
        title: 'AmericaCore',
        start: 55,
        end: 65,
        desc: 'Globaler Glutenfrei-Katalog plus Alltagsprodukte aus US, CA, MX, AR und BR.',
        widthPct: 14,
        tier: 'Ausgewogen',
      },
      {
        title: 'GlobalTop',
        start: 470,
        end: 480,
        desc: 'Globaler Glutenfrei-Katalog plus die 800.000 weltweit meistgescannten Artikel.',
        widthPct: 100,
        tier: 'Komplett',
      },
    ],
    note: 'Mit WLAN-Download-Steuerung und automatischer 30-Tage-Aktualisierungserinnerung.',
  },
  privacy: {
    eyebrow: 'Privacy by Design',
    title: 'Deine Ernährungsdaten gehören nur dir.',
    subtitle: 'Entwickelt nach den strengen Maßstäben von Art. 9 DSGVO—ohne kommerzielles Profiling.',
    cols: [
      {
        title: 'Kein Konto erforderlich',
        desc: 'Scanne Produkte und speichere Einstellungen sowie Verlauf lokal auf deinem Gerät—nichts verlässt dein Handy ohne aktive Cloud-Synchronisation.',
      },
      {
        title: 'EU-Hosting & anonyme Meldungen',
        desc: 'Optionale Google- oder Facebook-Synchronisation liegt in Frankfurt, während Community-Meldungen und Open-Food-Facts-Uploads deine Identität verbergen.',
      },
      {
        title: 'Keine Tracker oder Werbung',
        desc: 'Kein Google Analytics, kein Crashlytics, keine Werbenetzwerke und keine Tracking-Cookies—plus sofortige Kontolöschung mit einem Tipp.',
      },
    ],
  },
  faq: {
    eyebrow: 'Fragen',
    title: 'Alles geklärt vor dem ersten Scan.',
    items: [
      {
        q: 'Wie geht GlutiEnd mit Hafer, Weizenstärke und Gerstenmalz um?',
        a: 'Glutenfreie Weizenstärke, Buchweizen und Reismalz sind vor Fehlalarmen geschützt. Gerstenmalzextrakt wird nur bei zertifiziert glutenfreien Produkten akzeptiert; nicht zertifizierter Hafer oder allgemeines Malz lösen eine Unsicher-Warnung aus.',
      },
      {
        q: 'Was passiert, wenn ein Produkt noch nicht in Open Food Facts ist?',
        a: 'Artikel ohne Zutatenangaben bleiben Unbekannt—und werden niemals als Sicher geraten. Angemeldete Nutzer können in 3 geführten Schritten zwei Fotos (Vorderseite und Zutaten) aufnehmen, das Produkt veröffentlichen und sofort prüfen.',
      },
      {
        q: 'Führt der Offline-Modus dieselben Prüfungen wie Online-Scans aus?',
        a: 'Ja. Offline-Kataloge bewahren die vollständige Trennung von Allergenen und Spuren, sodass der Analysator auch ohne Internet identische Ergebnisse liefert.',
      },
      {
        q: 'Soll ich die WebApp oder die Android-APK nutzen?',
        a: 'Die WebApp startet sofort in jedem Browser ohne Installation. Die Android-APK bietet natives Kamera-Scannen und volle Unterstützung für lokale Offline-Produktkataloge.',
      },
    ],
  },
  about: {
    ariaCircleG: 'Zur Entwicklernotiz zurückkehren',
    ariaCircleE: 'Hinter dem Projekt',
    frontEyebrow: 'Hinter dem Projekt',
    frontQuote:
      '„Ich bin Emanuele, Informatikstudent in Neapel. Ich habe GlutiEnd entwickelt, weil Lebensmittelsicherheit nicht bedeuten sollte, winzige fremdsprachige Zutatenlisten zu entziffern—oder ein Abo zu zahlen, um ohne Angst einzukaufen.“',
    frontSub: 'Emanuele Ciotola • Universität Neapel Federico II',
    secretEyebrow: 'Für Giu',
    secretQuote:
      '„Als bei meiner Freundin Giu Zöliakie diagnostiziert wurde, hatte ich plötzlich bei jedem Einkauf für sie Angst—deshalb habe ich GlutiEnd gebaut, damit keiner von uns je wieder mit Angst einkaufen muss.“',
    secretSub: 'Giu & Emanuele • Made in Napoli',
  },
  download: {
    eyebrow: 'Android App',
    title: 'Nimm GlutiEnd mit in den Supermarkt.',
    subtitle:
      'Lade die Android-APK für ein blitzschnelles natives Erlebnis und vollständige Offline-Produktkataloge—100% kostenlos für immer.',
    cta: 'Android-APK herunterladen',
    legalHtml:
      'Die manuelle Installation der Android-APK (Sideloading) erfolgt vollständig auf <strong>eigenes Risiko</strong>. Durch das Herunterladen oder Nutzen von GlutiEnd stimmst du unseren <a href="/de/Nutzungsbedingungen.html" class="warning-link"><strong>Nutzungsbedingungen</strong></a> und unserer <a href="/de/Datenschutzerklaerung.html" class="warning-link"><strong>Datenschutzerklärung</strong></a> zu.',
  },
  footer: {
    terms: 'Nutzungsbedingungen',
    privacy: 'Datenschutzerklärung',
    openFoodFacts: 'Open Food Facts',
    copyright: '© 2026 Emanuele Ciotola. Alle Rechte vorbehalten. Made in Napoli.',
  },
};
