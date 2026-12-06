export type Locale = 'en' | 'it' | 'es' | 'de' | 'fr';

export type VerdictKey = 'safe' | 'uncertain' | 'forbidden' | 'unknown';

export interface VerdictItem {
  status: string;
  solid: string;
  bg: string;
  iconPath: string;
  product: string;
  verdict: string;
  ingredientsHtml: string;
  lactose: string | null;
}

export type VerdictMap = Record<VerdictKey, VerdictItem>;

export interface LocaleMeta {
  code: Locale;
  shortLabel: string;
  nativeName: string;
  path: string;
  ogLocale: string;
  termsUrl: string;
  privacyUrl: string;
}

export const LOCALES: Record<Locale, LocaleMeta> = {
  en: {
    code: 'en',
    shortLabel: 'EN',
    nativeName: 'English',
    path: '/',
    ogLocale: 'en_US',
    termsUrl: '/TermsOfService.html',
    privacyUrl: '/PrivacyPolicy.html',
  },
  it: {
    code: 'it',
    shortLabel: 'IT',
    nativeName: 'Italiano',
    path: '/it/',
    ogLocale: 'it_IT',
    termsUrl: '/it/TerminiDiServizio.html',
    privacyUrl: '/it/InformativaSullaPrivacy.html',
  },
  es: {
    code: 'es',
    shortLabel: 'ES',
    nativeName: 'Español',
    path: '/es/',
    ogLocale: 'es_ES',
    termsUrl: '/es/TerminosYCondiciones.html',
    privacyUrl: '/es/PoliticaDePrivacidad.html',
  },
  de: {
    code: 'de',
    shortLabel: 'DE',
    nativeName: 'Deutsch',
    path: '/de/',
    ogLocale: 'de_DE',
    termsUrl: '/de/Nutzungsbedingungen.html',
    privacyUrl: '/de/Datenschutzerklaerung.html',
  },
  fr: {
    code: 'fr',
    shortLabel: 'FR',
    nativeName: 'Français',
    path: '/fr/',
    ogLocale: 'fr_FR',
    termsUrl: '/fr/ConditionsDUtilisation.html',
    privacyUrl: '/fr/PolitiqueDeConfidentialite.html',
  },
};

export const LOCALE_ORDER: Locale[] = ['en', 'it', 'es', 'de', 'fr'];

export interface LandingCopy {
  seo: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    twitterTitle: string;
    twitterDescription: string;
    jsonLdDescription: string;
    featureList: string[];
  };
  navbar: {
    toggleThemeAria: string;
    ctaFull: string;
    ctaShort: string;
  };
  hero: {
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaWebApp: string;
    ctaDownload: string;
    scannerTitle: string;
    scannerSub: string;
    orSeparator: string;
    manualEntry: string;
    navScan: string;
    navHistory: string;
    navReports: string;
    navSettings: string;
    successTitle: string;
    successSub: string;
  };
  wave: {
    beforeAccent: string;
    accent: string;
    afterAccent: string;
  };
  traffic: {
    eyebrow: string;
    title: string;
    lead: string;
    rows: {
      safe: { title: string; desc: string };
      uncertain: { title: string; desc: string };
      forbidden: { title: string; desc: string };
      unknownLabel: string;
      unknown: { title: string; desc: string };
    };
    previewLabels: {
      verdict: string;
      lactoseAlert: string;
      ingredients: string;
    };
    lactoseCaptionHtml: string;
    disclaimerHtml: string;
    verdictData: VerdictMap;
  };
  chapters: {
    ch1: {
      eyebrow: string;
      title: string;
      bodyHtml: string;
      cardTitle: string;
      cardSub: string;
      badge: string;
      tokens: {
        water: string;
        wheatStarch: string;
        buckwheat: string;
        riceMalt: string;
        sunflowerOil: string;
        weizenmehl: string;
        barleyMalt: string;
      };
    };
    ch2: {
      eyebrow: string;
      title: string;
      body: string;
      cardEyebrow: string;
      rows: [
        { title: string; desc: string },
        { title: string; desc: string },
        { title: string; desc: string }
      ];
    };
    ch3: {
      eyebrow: string;
      title: string;
      body: string;
      cardTitle: string;
      cardSub: string;
      badgeInitial: string;
      badgeDone: string;
      steps: [string, string, string];
    };
  };
  offline: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: [
      { title: string; start: number; end: number; desc: string; widthPct: number; tier: string },
      { title: string; start: number; end: number; desc: string; widthPct: number; tier: string },
      { title: string; start: number; end: number; desc: string; widthPct: number; tier: string },
      { title: string; start: number; end: number; desc: string; widthPct: number; tier: string }
    ];
    note: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cols: [
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string }
    ];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: Array<{ q: string; a: string }>;
  };
  about: {
    ariaCircleG: string;
    ariaCircleE: string;
    frontEyebrow: string;
    frontQuote: string;
    frontSub: string;
    secretEyebrow: string;
    secretQuote: string;
    secretSub: string;
  };
  download: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    legalHtml: string;
  };
  footer: {
    terms: string;
    privacy: string;
    openFoodFacts: string;
    copyright: string;
  };
}
