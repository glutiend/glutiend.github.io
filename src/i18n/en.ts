import type { LandingCopy } from './schema';

export const en: LandingCopy = {
  seo: {
    title: 'GlutiEnd - Free Gluten & Lactose Food Scanner',
    description:
      'Check food safety in seconds. Scan any barcode to detect hidden gluten, cross-contamination traces, and lactose. 100% free, works offline, and supports 15+ languages.',
    keywords:
      'gluten free food scanner, celiac barcode app, ingredient checker, lactose intolerance app, open food facts, offline celiac scanner, hidden gluten detector, free barcode scanner',
    ogTitle: 'GlutiEnd - Free Gluten & Lactose Food Scanner',
    ogDescription:
      'Scan barcodes to instantly check for gluten, cross-contamination traces, or lactose. Built for your health. 100% free, even offline.',
    twitterTitle: 'GlutiEnd - Safe Eating, Simplified',
    twitterDescription:
      'Check for gluten, lactose, and additives in 15+ languages. Offline mode, completely free, and zero ads.',
    jsonLdDescription:
      'Scan food barcodes to instantly detect gluten, cross-contamination traces, questionable additives, or lactose across 15+ languages. Completely free, works offline, and has zero ads.',
    featureList: [
      'Food barcode scanning',
      'Open Food Facts database integration',
      'Full regional offline catalogs (Gluten-Free Only, Europe Core, Americas Core, Global Top)',
      'Multilingual ingredient analysis in 15+ languages',
      'Strict gluten and trace filter for celiacs',
      'Lactose intolerance detection',
      'Traffic-light safety rating (Safe, Uncertain, Forbidden, Unknown)',
      'Zero ads and maximum privacy',
    ],
  },
  navbar: {
    toggleThemeAria: 'Toggle dark mode',
    ctaFull: 'Launch WebApp',
    ctaShort: 'WebApp',
  },
  hero: {
    titleLine1: 'The food scanner',
    titleLine2: 'built to protect you.',
    subtitle:
      'Instantly check whether products contain gluten, questionable additives, or lactose. No ads, no tracking. 100% free, even offline.',
    ctaWebApp: 'Launch WebApp',
    ctaDownload: 'Download App',
    scannerTitle: 'Scan Product',
    scannerSub: 'Align the barcode inside the frame.',
    orSeparator: 'Or',
    manualEntry: 'Manual entry...',
    navScan: 'Scan',
    navHistory: 'History',
    navReports: 'Reports',
    navSettings: 'Settings',
    successTitle: 'Done.',
    successSub: 'Safe in a split second.',
  },
  wave: {
    beforeAccent:
      'Your peace of mind isn’t a minor detail. You deserve to fill your cart safely, yet with the exact same ease as anyone else. ',
    accent: 'That’s what GlutiEnd is here for.',
    afterAccent:
      ' It reads 15+ languages, stays strict by default, and works fully even when you’re offline, for free.',
  },
  traffic: {
    eyebrow: 'Safety Indicators',
    title: 'As simple as a traffic light.',
    lead: 'Reading ingredient lists can be exhausting. GlutiEnd turns complex label data into three clear, universal signals.',
    rows: {
      safe: {
        title: 'Safe',
        desc: 'Certified gluten-free, verified safe ingredients, or naturally gluten-free.',
      },
      uncertain: {
        title: 'Uncertain',
        desc: 'Uncertified oats, questionable additives, conflicting label info, or user reports.',
      },
      forbidden: {
        title: 'Forbidden',
        desc: 'Contains gluten ingredients or allergens. With Strict Filter enabled, it also flags possible traces.',
      },
      unknownLabel: 'When information is missing',
      unknown: {
        title: 'Unknown',
        desc: 'No reliable product information available. GlutiEnd never guesses when data is missing.',
      },
    },
    previewLabels: {
      verdict: 'Assessment',
      lactoseAlert: 'Lactose Alert',
      ingredients: 'Ingredients',
    },
    lactoseCaptionHtml:
      'When enabled in Settings, the <strong>Lactose Alert</strong> appears as an extra card when analyzing any product containing dairy.',
    disclaimerHtml:
      'GlutiEnd is purely an informational tool and <strong>does not replace medical advice</strong>. Assessments rely on crowdsourced data from the Open Food Facts database. You remain <strong>solely responsible</strong> for checking physical product labels before buying or consuming.',
    verdictData: {
      safe: {
        status: 'SAFE',
        solid: 'var(--safe-solid)',
        bg: 'var(--safe-bg)',
        iconPath: '/assets/icons/check_circle.svg',
        product: 'Gluten-Free Oat Flakes',
        verdict: 'Certified Gluten-Free.',
        ingredientsHtml: '100% organic oat flakes.',
        lactose: null,
      },
      uncertain: {
        status: 'UNCERTAIN',
        solid: 'var(--uncertain-solid)',
        bg: 'var(--uncertain-bg)',
        iconPath: '/assets/icons/warning.svg',
        product: 'Artisan Oat Cookies',
        verdict: 'May contain gluten.',
        ingredientsHtml:
          'Rice flour, <span class="pill p-warn">oat flakes</span>, <span class="pill p-warn">modified starch</span>, <span class="pill p-lac">butter</span>.',
        lactose: 'Contains butter.',
      },
      forbidden: {
        status: 'FORBIDDEN',
        solid: 'var(--unsafe-solid)',
        bg: 'var(--unsafe-bg)',
        iconPath: '/assets/icons/cancel.svg',
        product: 'Cereal Bar',
        verdict: 'Contains gluten.',
        ingredientsHtml:
          'Corn flakes, <span class="pill p-bad">barley malt</span>, <span class="pill p-bad">wheat flour</span>, <span class="pill p-lac">whey</span>.',
        lactose: 'Contains whey.',
      },
      unknown: {
        status: 'UNKNOWN',
        solid: 'var(--unknown-solid)',
        bg: 'var(--unknown-bg)',
        iconPath: '/assets/icons/help.svg',
        product: 'Unknown Product',
        verdict: 'Insufficient information.',
        ingredientsHtml:
          'Check the physical packaging.',
        lactose: null,
      },
    },
  },
  chapters: {
    ch1: {
      eyebrow: '01 - Smart Analysis',
      title: 'Understands real ingredients, not just simple keywords.',
      bodyHtml:
        'GlutiEnd protects safe compounds like <em>gluten-free wheat starch</em> and accurately catches risky ingredients across 15+ languages, including compound words like the German <em>Weizenmehl</em>.',
      cardTitle: 'Multilingual Label Parser',
      cardSub: 'Safe derivatives protected and real risks isolated',
      tokens: {
        water: 'Water',
        wheatStarch: 'gluten-free wheat starch',
        buckwheat: 'buckwheat flour',
        riceMalt: 'rice malt',
        sunflowerOil: 'sunflower oil',
        weizenmehl: 'Weizenmehl',
        barleyMalt: 'barley malt',
      },
    },
    ch2: {
      eyebrow: '02 - Safety First',
      title: 'Accurate checks from your very first scan.',
      body: 'Never miss questionable additives or trace warnings. GlutiEnd ships with Additive Warnings and the Strict Contamination Filter already enabled. Lactose protection is just one tap away.',
      rows: [
        {
          title: 'Additive Warning',
          desc: 'Flags modified starches or flavorings without a stated origin.',
        },
        {
          title: 'Strict Contamination Filter',
          desc: 'Marks products that may contain traces of gluten as Forbidden.',
        },
        {
          title: 'Lactose Intolerance',
          desc: 'Alerts you whenever lactose, butter, milk powder, or whey is present.',
        },
      ],
    },
    ch3: {
      eyebrow: '03 - You Can Help Too',
      title: 'When product info is missing or inaccurate.',
      body: 'If a product isn’t listed yet, just snap a photo of the front of the package, capture the ingredient list, and confirm a few details without exposing personal data. Spot an error in the analysis? Flag it to alert the community.',
      cardTitle: 'Add Missing Product',
      badgeInitial: 'Unknown',
      badgeDone: 'Analyzed',
      steps: [
        'Take a clear photo of the front of the package',
        'Capture the full ingredient list',
        'Confirm the details and run the analysis',
      ],
    },
  },
  offline: {
    eyebrow: 'Offline Analysis',
    title: 'Works in every aisle, even without signal.',
    subtitle:
      'Download the catalog that best fits your phone’s storage and scan products using the exact same safety rules offline.',
    cards: [
      {
        title: 'Gluten-Free Only',
        start: 1,
        end: 5,
        desc: 'Every certified and tagged gluten-free product worldwide, in one ultra-light package.',
        widthPct: 4,
        tier: 'Light',
      },
      {
        title: 'Europe Core',
        start: 260,
        end: 270,
        desc: 'Global gluten-free catalog plus everyday items across IT, FR, DE, ES, and the UK.',
        widthPct: 56,
        tier: 'Balanced',
      },
      {
        title: 'Americas Core',
        start: 55,
        end: 65,
        desc: 'Global gluten-free catalog plus everyday items across the US, CA, MX, AR, and BR.',
        widthPct: 14,
        tier: 'Balanced',
      },
      {
        title: 'Global Top',
        start: 470,
        end: 480,
        desc: 'Global gluten-free catalog plus the world’s top-selling items, for complete coverage.',
        widthPct: 100,
        tier: 'Complete',
      },
    ],
    note: 'You can remove offline packs anytime with a single tap.',
  },
  privacy: {
    eyebrow: 'Privacy by Design',
    title: 'Your dietary needs belong only to you.',
    subtitle: 'Your health data isn’t a commodity. Zero commercial profiling.',
    cols: [
      {
        title: 'No account required',
        desc: 'Scan products anonymously and keep all your info strictly on your device. To sync everything with the cloud, simply create an account.',
      },
      {
        title: 'Protected sensitive data',
        desc: 'All cloud data resides in Europe (EU) and can be deleted at any time. The reports and products you submit always remain unlinked from your identity.',
      },
      {
        title: 'Zero trackers or ads',
        desc: 'No hidden tracking tools, no ads. GlutiEnd was created to help the celiac community worldwide, with zero commercial motives.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions & Answers',
    title: 'Everything clear before you scan.',
    items: [
      {
        q: 'Why should I choose GlutiEnd?',
        a: 'Plenty of services do the same thing, yet scanning often means putting up with limits, subscriptions, and ads. GlutiEnd grew out of a personal need and the wish to make grocery shopping feel light again. No profits, no customers, just people.',
      },
      {
        q: 'Is it really free, or are there limits?',
        a: 'No limits and no hidden subscriptions. Every feature, including unlimited scans, analysis filters, and offline packs, is 100% free and ad-free.',
      },
      {
        q: 'Is offline mode just as reliable as online scans?',
        a: 'Yes. Offline packs deliver the exact same gluten assessments as online scans, without needing an internet connection. The only trade-off is a bit of storage space for the catalog that fits your needs.',
      },
      {
        q: 'Should I use the WebApp or the Android APK?',
        a: 'The WebApp launches instantly in any browser on any device, with no installation needed. You can also add it to your home screen for quick access. The Android APK adds a few extras, like flashlight control and Wi-Fi-only protection for automatic updates.',
      },
    ],
  },
  about: {
    ariaCircleG: 'Back to the developer note',
    ariaCircleE: 'Behind the project',
    frontEyebrow: 'Behind the Project',
    frontQuote:
      '“I’m Emanuele, a Computer Science student at the University of Naples Federico II. I built GlutiEnd out of a real personal need: walking down supermarket aisles shouldn’t cause anxiety or cost you hours and subscriptions.”',
    frontSub: 'Emanuele Ciotola - Creator of GlutiEnd',
    secretEyebrow: 'For Giulia',
    secretQuote:
      '“When my girlfriend was diagnosed with celiac disease, I started worrying that a tiny slip or oversight could make her sick. GlutiEnd was born so we could both feel free to shop without anxiety, knowing she’s truly safe.”',
    secretSub: 'GlutiEnd - The name is no coincidence!',
  },
  download: {
    eyebrow: 'Download the Android App',
    title: 'Bring GlutiEnd with you.',
    subtitle:
      'Download the Android APK for an even smoother native experience. Takes up little space and saves you plenty of time. Free and ad-free, even offline.',
    cta: 'Download Android APK',
    legalHtml:
      'Manual installation of the Android APK (sideloading) is entirely at <strong>your own risk</strong>. By downloading or using GlutiEnd, you agree to our <a href="/TermsOfService.html" class="warning-link"><strong>Terms of Service</strong></a> and <a href="/PrivacyPolicy.html" class="warning-link"><strong>Privacy Policy</strong></a>.',
  },
  footer: {
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    attributionHtml:
      'Product data from <a href="https://world.openfoodfacts.org" target="_blank" rel="noopener noreferrer" class="warning-link">Open Food Facts</a>, made available under the <a href="https://opendatacommons.org/licenses/odbl/" target="_blank" rel="noopener noreferrer" class="warning-link">Open Database License (ODbL)</a>.',
    copyright: '© 2026 Emanuele Ciotola. All rights reserved. Made in Naples.',
  },
};