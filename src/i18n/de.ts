import type { LandingCopy } from './schema';

export const de: LandingCopy = {
  seo: {
    title: 'GlutiEnd - Kostenloser Glutenfrei- & Laktosefrei-Scanner',
    description:
      'Prüfe die Sicherheit von Lebensmitteln in Sekunden. Scanne den Barcode, um verstecktes Gluten, Kontaminationsspuren und Laktose zu erkennen. 100 % kostenlos, auch offline, in über 15 Sprachen.',
    keywords:
      'lebensmittel scanner, zöliakie app, glutenfrei, laktoseintoleranz, open food facts, zutaten scanner, barcode scanner kostenlos, offline scanner zöliakie',
    ogTitle: 'GlutiEnd - Kostenloser Glutenfrei- & Laktosefrei-Scanner',
    ogDescription:
      'Scanne den Barcode, um sofort Gluten, Kontaminationsspuren oder Laktose zu erkennen. Für deine Gesundheit entwickelt. 100 % kostenlos, auch offline.',
    twitterTitle: 'GlutiEnd - Sicher essen, leicht gemacht',
    twitterDescription:
      'Prüfe Gluten, Laktose und Zusatzstoffe in über 15 Sprachen. Offline-Modus, kostenlos und ohne Werbung.',
    jsonLdDescription:
      'Scanne Lebensmittel-Barcodes, um sofort das Vorhandensein von Gluten, Kontaminationsspuren, bedenklichen Zusatzstoffen oder Laktose in über 15 Sprachen zu entdecken. Kostenlos, offline nutzbar und werbefrei.',
    featureList: [
      'Barcode-Scan für Lebensmittel',
      'Integration der Open-Food-Facts-Datenbank',
      'Vollständige regionale Offline-Kataloge (Nur Zöliakie, Europa Core, Amerika Core, Weltweit Top)',
      'Mehrsprachige Zutatenanalyse in über 15 Sprachen',
      'Strenger Gluten- und Spurenfilter bei Zöliakie',
      'Erkennung bei Laktoseintoleranz',
      'Ampelbewertung (Sicher, Unsicher, Verboten, Unbekannt)',
      'Keine Werbung und maximaler Datenschutz',
    ],
  },
  navbar: {
    toggleThemeAria: 'Dunkelmodus umschalten',
    ctaFull: 'WebApp starten',
    ctaShort: 'WebApp',
  },
  hero: {
    titleLine1: 'Der Lebensmittel-Scanner,',
    titleLine2: 'gemacht, um dich zu schützen.',
    subtitle:
      'Prüfe sofort, ob Produkte Gluten, bedenkliche Zusatzstoffe oder Laktose enthalten. Keine Werbung, kein Tracking. 100 % kostenlos, auch offline.',
    ctaWebApp: 'WebApp starten',
    ctaDownload: 'App laden',
    scannerTitle: 'Produkt scannen',
    scannerSub: 'Richte den Barcode im Rahmen aus.',
    orSeparator: 'Oder',
    manualEntry: 'Manuell eingeben...',
    navScan: 'Scannen',
    navHistory: 'Verlauf',
    navReports: 'Meldungen',
    navSettings: 'Einstellungen',
    successTitle: 'Erledigt.',
    successSub: 'Sicher in Sekundenbruchteilen.',
  },
  wave: {
    beforeAccent:
      'Deine innere Ruhe ist keine Nebensache. Du verdienst es, deinen Einkaufswagen in voller Sicherheit zu füllen, aber mit derselben Unbeschwertheit wie alle anderen auch. ',
    accent: 'Genau dafür gibt es GlutiEnd.',
    afterAccent:
      ' Die App liest über 15 Sprachen, ist standardmäßig streng und funktioniert auch komplett offline, kostenlos.',
  },
  traffic: {
    eyebrow: 'Sicherheitsindikatoren',
    title: 'So einfach wie eine Ampel.',
    lead: 'Zutatenlisten zu lesen kann anstrengend sein. GlutiEnd verwandelt komplexe Angaben in drei klare, universelle Signale.',
    rows: {
      safe: {
        title: 'Sicher',
        desc: 'Glutenfrei-Zertifizierung, geprüfte sichere Zutaten oder von Natur aus glutenfrei.',
      },
      uncertain: {
        title: 'Unsicher',
        desc: 'Nicht zertifizierter Hafer, zweifelhafte Zusatzstoffe, widersprüchliche Etikettangaben oder Nutzermeldungen.',
      },
      forbidden: {
        title: 'Verboten',
        desc: 'Enthält glutenhaltige Zutaten oder Allergene. Mit aktivem Strengem Filter werden auch mögliche Spuren erkannt.',
      },
      unknownLabel: 'Wenn Informationen fehlen',
      unknown: {
        title: 'Unbekannt',
        desc: 'Keine verlässlichen Produktinfos vorhanden. GlutiEnd rät bei fehlenden Daten niemals ins Blaue.',
      },
    },
    previewLabels: {
      verdict: 'Bewertung',
      lactoseAlert: 'Laktose-Hinweis',
      ingredients: 'Zutaten',
    },
    lactoseCaptionHtml:
      'Wenn in den Einstellungen aktiviert, erscheint der <strong>Laktose-Hinweis</strong> als zusätzliche Karte bei der Analyse jedes milchhaltigen Produkts.',
    disclaimerHtml:
      'GlutiEnd ist ein rein informatives Werkzeug und <strong>ersetzt keinen ärztlichen Rat</strong>. Die Bewertungen basieren auf gemeinschaftlichen Daten von Open Food Facts. Du trägst die <strong>alleinige Verantwortung</strong> dafür, die physischen Etiketten vor Kauf und Verzehr selbst zu prüfen.',
    verdictData: {
      safe: {
        status: 'SICHER',
        solid: 'var(--safe-solid)',
        bg: 'var(--safe-bg)',
        iconPath: '/assets/icons/check_circle.svg',
        product: 'Glutenfreie Haferflocken',
        verdict: 'Als glutenfrei zertifiziert.',
        ingredientsHtml: '100 % Bio-Haferflocken.',
        lactose: null,
      },
      uncertain: {
        status: 'UNSICHER',
        solid: 'var(--uncertain-solid)',
        bg: 'var(--uncertain-bg)',
        iconPath: '/assets/icons/warning.svg',
        product: 'Handwerkliche Haferkekse',
        verdict: 'Kann Gluten enthalten.',
        ingredientsHtml:
          'Reismehl, <span class="pill p-warn">Haferflocken</span>, <span class="pill p-warn">modifizierte Stärke</span>, <span class="pill p-lac">Butter</span>.',
        lactose: 'Enthält Butter.',
      },
      forbidden: {
        status: 'VERBOTEN',
        solid: 'var(--unsafe-solid)',
        bg: 'var(--unsafe-bg)',
        iconPath: '/assets/icons/cancel.svg',
        product: 'Getreideriegel',
        verdict: 'Enthält Gluten.',
        ingredientsHtml:
          'Maisflocken, <span class="pill p-bad">Gerstenmalz</span>, <span class="pill p-bad">Weizenmehl</span>, <span class="pill p-lac">Molke</span>.',
        lactose: 'Enthält Molke.',
      },
      unknown: {
        status: 'UNBEKANNT',
        solid: 'var(--unknown-solid)',
        bg: 'var(--unknown-bg)',
        iconPath: '/assets/icons/help.svg',
        product: 'Unbekanntes Produkt',
        verdict: 'Unzureichende Informationen.',
        ingredientsHtml:
          'Physische Verpackung prüfen.',
        lactose: null,
      },
    },
  },
  chapters: {
    ch1: {
      eyebrow: '01 - Intelligente Analyse',
      title: 'Versteht echte Zutaten, nicht nur einfache Stichworte.',
      bodyHtml:
        'GlutiEnd schützt sichere Verbindungen wie <em>glutenfreie Weizenstärke</em> und erkennt gefährliche Zutaten präzise in über 15 Sprachen, selbst bei zusammengesetzten Begriffen wie <em>Weizenmehl</em>.',
      cardTitle: 'Mehrsprachiger Etiketten-Parser',
      cardSub: 'Sichere Derivate geschützt und echte Risiken isoliert',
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
      eyebrow: '02 - Sicherheit an erster Stelle',
      title: 'Präzise Analysen ab dem ersten Scan.',
      body: 'Verpasse keine zweifelhaften Zusatzstoffe oder Spurenhinweise. GlutiEnd startet bereits mit aktivierter Zusatzstoff-Warnung und dem Strengen Kontaminationsfilter. Für den Schutz vor Laktose genügt ein Tipp.',
      rows: [
        {
          title: 'Zusatzstoff-Warnung',
          desc: 'Kennzeichnet modifizierte Stärken oder Aromen ohne Herkunftsangabe.',
        },
        {
          title: 'Strenger Kontaminationsfilter',
          desc: 'Stuft Produkte, die Spuren von Gluten enthalten können, als Verboten ein.',
        },
        {
          title: 'Laktoseintoleranz',
          desc: 'Warnt, sobald Laktose, Butter, Milchpulver oder Molke enthalten ist.',
        },
      ],
    },
    ch3: {
      eyebrow: '03 - Auch du kannst helfen',
      title: 'Wenn Produktdaten fehlen oder ungenau sind.',
      body: 'Ist ein Produkt noch nicht erfasst, fotografierst du einfach die Vorderseite der Verpackung sowie die Zutatenliste und bestätigst ein paar Angaben, ohne persönliche Daten preiszugeben. Und falls dir ein Fehler in der Analyse auffällt, kannst du ihn melden, um die Community zu warnen.',
      cardTitle: 'Fehlendes Produkt hinzufügen',
      badgeInitial: 'Unbekannt',
      badgeDone: 'Analysiert',
      steps: [
        'Mach ein klares Foto der Verpackungsvorderseite',
        'Fotografiere die vollständige Zutatenliste',
        'Bestätige die Angaben und starte die Analyse',
      ],
    },
  },
  offline: {
    eyebrow: 'Offline-Analyse',
    title: 'Funktioniert in jedem Gang, auch ohne Empfang.',
    subtitle:
      'Lade den Katalog herunter, der am besten zum Speicherplatz deines Smartphones passt, und prüfe Produkte auch offline nach denselben Sicherheitsregeln.',
    cards: [
      {
        title: 'Nur Zöliakie',
        start: 1,
        end: 5,
        desc: 'Alle weltweit als glutenfrei zertifizierten und getaggten Produkte in einem federleichten Paket.',
        widthPct: 4,
        tier: 'Leicht',
      },
      {
        title: 'Europa Core',
        start: 260,
        end: 270,
        desc: 'Globaler Glutenfrei-Katalog plus Alltagsprodukte in IT, FR, DE, ES und UK.',
        widthPct: 56,
        tier: 'Ausgewogen',
      },
      {
        title: 'Amerika Core',
        start: 55,
        end: 65,
        desc: 'Globaler Glutenfrei-Katalog plus Alltagsprodukte in US, CA, MX, AR und BR.',
        widthPct: 14,
        tier: 'Ausgewogen',
      },
      {
        title: 'Weltweit Top',
        start: 470,
        end: 480,
        desc: 'Globaler Glutenfrei-Katalog plus die weltweit meistverkauften Artikel für volle Abdeckung.',
        widthPct: 100,
        tier: 'Komplett',
      },
    ],
    note: 'Du kannst Offline-Pakete jederzeit mit einem einzigen Tipp wieder entfernen.',
  },
  privacy: {
    eyebrow: 'Privacy by Design',
    title: 'Deine Ernährungsbedürfnisse gehören nur dir.',
    subtitle: 'Deine Gesundheitsdaten sind keine Handelsware. Kein kommerzielles Profiling.',
    cols: [
      {
        title: 'Kein Konto erforderlich',
        desc: 'Du kannst Produkte anonym scannen und alle Daten ausschließlich auf deinem Gerät behalten. Für die Cloud-Synchronisierung reicht es, ein Konto zu erstellen.',
      },
      {
        title: 'Geschützte sensible Daten',
        desc: 'Alle Cloud-Daten liegen in Europa (EU) und können jederzeit gelöscht werden. Deine Meldungen und hinzugefügten Produkte bleiben stets von deiner Identität getrennt.',
      },
      {
        title: 'Keine Tracker, keine Werbung',
        desc: 'Keine versteckten Tracking-Tools, keine Werbung. GlutiEnd wurde entwickelt, um der Zöliakie-Community weltweit zu helfen, ganz ohne kommerzielle Absichten.',
      },
    ],
  },
  faq: {
    eyebrow: 'Fragen & Antworten',
    title: 'Alles klar vor dem ersten Scan.',
    items: [
      {
        q: 'Warum sollte ich ausgerechnet GlutiEnd nutzen?',
        a: 'Es gibt schon viele Dienste, die Ähnliches tun, aber fürs Scannen muss man oft Limits, Abos und Werbung in Kauf nehmen. GlutiEnd entstand aus einem persönlichen Bedürfnis und dem Wunsch, wieder mit mehr Leichtigkeit einzukaufen. Keine Gewinne, keine Kunden, nur Menschen.',
      },
      {
        q: 'Ist es wirklich kostenlos oder gibt es Limits?',
        a: 'Keine Limits und keine versteckten Abos. Alle Funktionen, einschließlich unbegrenzter Scans, Analysefilter und Offline-Pakete, sind zu 100 % kostenlos und werbefrei.',
      },
      {
        q: 'Ist der Offline-Modus genauso sicher wie Online-Scans?',
        a: 'Ja. Mit den Offline-Paketen erhältst du exakt dieselben Glutenbewertungen wie online, nur ganz ohne Internetverbindung. Der einzige Preis ist ein wenig Speicherplatz für den passenden Katalog.',
      },
      {
        q: 'Lieber die WebApp oder die Android-APK nutzen?',
        a: 'Die WebApp startet sofort in jedem Browser und auf jedem Gerät, ganz ohne Installation. Du kannst sie auch zum Startbildschirm hinzufügen, um sie immer griffbereit zu haben. Die Android-APK bietet allerdings ein paar Extras wie die Taschenlampensteuerung und den Nur-WLAN-Schutz für automatische Updates.',
      },
    ],
  },
  about: {
    ariaCircleG: 'Zurück zur Entwicklernotiz',
    ariaCircleE: 'Hinter dem Projekt',
    frontEyebrow: 'Hinter dem Projekt',
    frontQuote:
      '„Ich bin Emanuele, Informatikstudent an der Universität Neapel Federico II. Ich habe GlutiEnd aus einem echten persönlichen Bedürfnis heraus entwickelt: Durch den Supermarkt zu gehen sollte keine Angst auslösen und weder Stunden noch Abos kosten.“',
    frontSub: 'Emanuele Ciotola - Entwickler von GlutiEnd',
    secretEyebrow: 'Für Giulia',
    secretQuote:
      '„Als bei meiner Freundin Zöliakie diagnostiziert wurde, bekam ich Angst, dass es ihr durch ein Versehen oder eine Unachtsamkeit schlecht geht. GlutiEnd ist entstanden, damit wir uns beim Einkaufen wieder frei und ohne Angst fühlen können, weil wir wissen, dass wir wirklich sicher sind.“',
    secretSub: 'GlutiEnd - Der Name kommt nicht von ungefähr!',
  },
  download: {
    eyebrow: 'Android-App laden',
    title: 'Nimm GlutiEnd einfach mit.',
    subtitle:
      'Lade die Android-APK für ein natives und noch bequemeres Erlebnis herunter. Sie braucht wenig Speicherplatz und spart dir viel Zeit. Kostenlos und werbefrei, auch offline.',
    cta: 'Android-APK herunterladen',
    legalHtml:
      'Die manuelle Installation der Android-APK (Sideloading) erfolgt vollständig auf <strong>dein eigenes Risiko</strong>. Mit dem Herunterladen oder der Nutzung von GlutiEnd akzeptierst du unsere <a href="/de/Nutzungsbedingungen.html" class="warning-link"><strong>Nutzungsbedingungen</strong></a> und die <a href="/de/Datenschutzerklaerung.html" class="warning-link"><strong>Datenschutzerklärung</strong></a>.',
  },
  footer: {
    terms: 'Nutzungsbedingungen',
    privacy: 'Datenschutzerklärung',
    attributionHtml:
      'Produktdaten von <a href="https://world.openfoodfacts.org" target="_blank" rel="noopener noreferrer" class="warning-link">Open Food Facts</a>, bereitgestellt unter der <a href="https://opendatacommons.org/licenses/odbl/" target="_blank" rel="noopener noreferrer" class="warning-link">Open Database License (ODbL)</a>.',
    copyright: '© 2026 Emanuele Ciotola. Alle Rechte vorbehalten. Made in Neapel.',
  },
};