import type { LandingCopy } from './schema';

export const en: LandingCopy = {
  seo: {
    title: 'GlutiEnd — Safe Eating, Simplified',
    description:
      'Scan food barcodes instantly to detect hidden gluten, cross-contamination traces, and lactose. A 100% free, offline-ready, privacy-focused ingredient scanner across 15+ languages.',
    keywords:
      'gluten free food scanner, celiac barcode app, ingredient checker, lactose intolerance app, additive scanner, open food facts, free food barcode scanner, offline gluten scanner',
    ogTitle: 'GlutiEnd — Safe Eating, Simplified',
    ogDescription:
      'Instantly check food ingredients for gluten, cross-contamination traces, and lactose. 100% Free, offline-ready & zero tracking.',
    twitterTitle: 'GlutiEnd — Safe Eating, Simplified',
    twitterDescription:
      'Scan barcodes to check for gluten, lactose, and additives across 15+ languages. Offline-ready, zero ads, maximum privacy.',
    jsonLdDescription:
      'Scan food barcodes to instantly discover the presence of gluten, cross-contamination traces, suspicious additives, or lactose across 15+ languages. A totally free, offline-ready, ad-free mobile and web app.',
    featureList: [
      'Barcode ingredient scanning',
      'Open Food Facts database integration',
      'Full offline regional catalogs (Gluten-Free, EuroCore, AmericaCore, GlobalTop)',
      'Multi-language ingredient analysis across 15+ languages',
      'Celiac strict gluten and trace filter',
      'Lactose intolerance detection',
      'Traffic light rating system (Safe, Uncertain, Forbidden, Unknown)',
      'Ad-free, tracking-free privacy',
    ],
  },
  navbar: {
    toggleThemeAria: 'Toggle dark mode',
    ctaFull: 'Start WebApp',
    ctaShort: 'WebApp',
  },
  hero: {
    titleLine1: 'The food scanner',
    titleLine2: 'built to protect you.',
    subtitle:
      'Instantly check products for hidden gluten, cross-contamination traces, and lactose. No ads, no tracking—100% free, even offline.',
    ctaWebApp: 'Start WebApp',
    ctaDownload: 'Download App',
    scannerTitle: 'Scan Product',
    scannerSub: 'Align the barcode within the frame.',
    orSeparator: 'Or',
    manualEntry: 'Manual Entry...',
    navScan: 'Scan',
    navHistory: 'History',
    navReports: 'Reports',
    navSettings: 'Settings',
    successTitle: 'Done.',
    successSub: 'Safe in a split second.',
  },
  wave: {
    beforeAccent:
      'Most food apps stop at a quick keyword match. They miss cross-contamination warnings, panic on safe ingredients, or lock offline access behind a subscription. ',
    accent: 'GlutiEnd is built differently.',
    afterAccent:
      ' It reads 15+ languages, stays strict by default, and works completely offline—free forever.',
  },
  traffic: {
    eyebrow: 'Safety Indicators',
    title: 'As simple as a traffic light.',
    lead: 'Tap any verdict below to preview how GlutiEnd summarizes ingredients—and shows Lactose alerts only when dairy is present.',
    rows: {
      safe: {
        title: 'Safe',
        desc: 'Certified gluten-free label, clean verified ingredients, or naturally safe category.',
      },
      uncertain: {
        title: 'Uncertain',
        desc: 'Uncertified oats, ambiguous additives, claim discrepancies, or active shopper reports.',
      },
      forbidden: {
        title: 'Forbidden',
        desc: 'Contains gluten cereals or allergens—and "may contain traces" when Strict Filter is on.',
      },
      unknownLabel: 'When label information is missing',
      unknown: {
        title: 'Unknown',
        desc: 'Insufficient ingredient text or tags. GlutiEnd never guesses Safe when details are absent.',
      },
    },
    previewLabels: {
      verdict: 'Verdict',
      lactoseAlert: 'Lactose Alert',
      ingredients: 'Ingredients',
    },
    lactoseCaptionHtml:
      'When enabled in Settings, <strong>Lactose Intolerance</strong> appears as an extra alert card inside any verdict whenever dairy is found.',
    disclaimerHtml:
      'GlutiEnd is purely an informational tool and <strong>does not replace medical advice</strong>. Ratings are generated based on crowdsourced data from the Open Food Facts collaborative database. You are <strong>solely responsible</strong> for directly verifying the physical labels on products before purchase and consumption.',
    verdictData: {
      safe: {
        status: 'SAFE',
        solid: 'var(--safe-solid)',
        bg: 'var(--safe-bg)',
        iconPath: '/assets/icons/check_circle.svg',
        product: 'Gluten-Free Oats',
        verdict: 'Celiac friendly • Certified GF',
        ingredientsHtml: '100% <span class="pill p-safe">gluten-free</span> organic rolled oats.',
        lactose: null,
      },
      uncertain: {
        status: 'UNCERTAIN',
        solid: 'var(--uncertain-solid)',
        bg: 'var(--uncertain-bg)',
        iconPath: '/assets/icons/warning.svg',
        product: 'Artisan Oat Cookies',
        verdict: 'Uncertified oats & doubtful additives',
        ingredientsHtml:
          'Rice flour, <span class="pill p-warn">rolled oats</span>, <span class="pill p-warn">modified starch</span>, butter.',
        lactose: 'Contains butter',
      },
      forbidden: {
        status: 'FORBIDDEN',
        solid: 'var(--unsafe-solid)',
        bg: 'var(--unsafe-bg)',
        iconPath: '/assets/icons/cancel.svg',
        product: 'Classic Cereal Bar',
        verdict: 'Contains gluten cereals',
        ingredientsHtml:
          'Corn flakes, <span class="pill p-bad">barley malt</span>, <span class="pill p-bad">wheat flour</span>, whey powder.',
        lactose: 'Contains whey powder',
      },
      unknown: {
        status: 'UNKNOWN',
        solid: 'var(--unknown-solid)',
        bg: 'var(--unknown-bg)',
        iconPath: '/assets/icons/help.svg',
        product: 'Unlisted Supermarket Item',
        verdict: 'Insufficient label information',
        ingredientsHtml:
          '<span class="pill p-unk">No ingredients available</span> — verify physical packaging.',
        lactose: null,
      },
    },
  },
  chapters: {
    ch1: {
      eyebrow: '01 • Smart Analysis',
      title: 'Understands real ingredients, not naive keywords.',
      bodyHtml:
        'Before checking for risks, GlutiEnd protects safe compounds like <em>deglutinated wheat starch</em>, <em>buckwheat</em>, and <em>rice malt</em>—while accurately catching hidden cereals across 15+ languages, including compound German roots like <em>Weizenmehl</em>.',
      cardTitle: 'Multi-Language Label Parser',
      cardSub: 'Safe derivatives protected • Real risks isolated',
      badge: 'Inspected',
      tokens: {
        water: 'Water',
        wheatStarch: 'deglutinated wheat starch',
        buckwheat: 'buckwheat flour',
        riceMalt: 'rice malt',
        sunflowerOil: 'sunflower oil',
        weizenmehl: 'Weizenmehl',
        barleyMalt: 'barley malt',
      },
    },
    ch2: {
      eyebrow: '02 • Celiac-First Defaults',
      title: 'Strict protection active from your very first scan.',
      body: 'Generic scanners often overlook trace declarations. GlutiEnd ships with strict contamination blocking and ambiguous additive alerts enabled by default, plus optional Lactose detection alongside them.',
      cardEyebrow: 'Analysis Rules',
      rows: [
        {
          title: 'Additives Warning',
          desc: 'Flags modified starches or flavorings without specified origin.',
        },
        {
          title: 'Strict Contamination Filter',
          desc: 'Classifies "may contain traces of gluten" as Forbidden.',
        },
        {
          title: 'Lactose Intolerance',
          desc: 'Alerts separately for lactose, butter, milk powder, and whey.',
        },
      ],
    },
    ch3: {
      eyebrow: '03 • Guided Contributions',
      title: 'Missing from the catalog? Add it in three steps.',
      body: "If a product isn't in Open Food Facts yet, snap two photos right inside GlutiEnd—front package and ingredient list—verify the details, and get an instant verdict without exposing personal data. And if shoppers report an issue, items shift to Uncertain automatically.",
      cardTitle: 'Add Missing Product',
      cardSub: 'Published anonymously to Open Food Facts',
      badgeInitial: 'Unknown',
      badgeDone: 'Analyzed',
      steps: [
        'Take a clear photo of the front package',
        'Photograph the full ingredient & trace list',
        'Confirm details & run instant safety check',
      ],
    },
  },
  offline: {
    eyebrow: 'Offline Ready',
    title: 'Works in every aisle—even with zero signal.',
    subtitle:
      'Download the regional catalog sized for your phone storage. Completely free, with full safety rule parity offline.',
    cards: [
      {
        title: 'Gluten-Free',
        start: 1,
        end: 5,
        desc: 'Every certified and tagged gluten-free product worldwide in a featherweight package.',
        widthPct: 4,
        tier: 'Lightweight',
      },
      {
        title: 'EuroCore',
        start: 260,
        end: 270,
        desc: 'Global gluten-free catalog plus everyday groceries across IT, FR, DE, ES, and UK.',
        widthPct: 56,
        tier: 'Balanced',
      },
      {
        title: 'AmericaCore',
        start: 55,
        end: 65,
        desc: 'Global gluten-free catalog plus everyday products across US, CA, MX, AR, and BR.',
        widthPct: 14,
        tier: 'Balanced',
      },
      {
        title: 'GlobalTop',
        start: 470,
        end: 480,
        desc: 'Global gluten-free catalog plus the Top 800,000 most-scanned items worldwide.',
        widthPct: 100,
        tier: 'Complete',
      },
    ],
    note: 'Includes Wi-Fi-only download controls and an automatic 30-day freshness reminder.',
  },
  privacy: {
    eyebrow: 'Privacy by Design',
    title: 'Your dietary needs belong only to you.',
    subtitle: 'Engineered around GDPR Art. 9 sensitivity—with zero commercial profiling.',
    cols: [
      {
        title: 'No account required',
        desc: 'Scan products and keep your preferences and history strictly on your device—nothing leaves your phone unless you choose cloud sync.',
      },
      {
        title: 'EU hosting & anonymous reports',
        desc: 'Optional Google or Facebook sync resides in Frankfurt, Germany, while community reports and Open Food Facts uploads hide your identity.',
      },
      {
        title: 'Zero trackers or ads',
        desc: 'No Google Analytics, no Crashlytics, no advertising networks, and no profiling cookies—plus instant one-tap account deletion anytime.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Everything clear before you scan.',
    items: [
      {
        q: 'How does GlutiEnd handle oats, wheat starch, and barley malt?',
        a: 'Deglutinated wheat starch, buckwheat, and rice malt are protected against false alarms. Barley malt extract is accepted only on certified gluten-free products; uncertified oats or generic malt trigger an Uncertain alert.',
      },
      {
        q: "What if a product isn't in Open Food Facts yet?",
        a: 'Items without ingredient info stay Unknown—never guessed Safe. Signed-in users can snap two photos (front and ingredients) in 3 guided steps to publish the item and analyze it right away.',
      },
      {
        q: 'Does offline mode run the same checks as online scans?',
        a: 'Yes. Offline catalogs preserve full allergen and trace separation so the analyzer returns identical verdicts without an internet connection.',
      },
      {
        q: 'Should I use the WebApp or the Android APK?',
        a: 'The WebApp launches instantly in any browser with zero install. The Android APK offers native camera scanning and full support for local offline product catalogs.',
      },
    ],
  },
  about: {
    ariaCircleG: 'Return to developer note',
    ariaCircleE: 'Behind the project',
    frontEyebrow: 'Behind the Project',
    frontQuote:
      "“I'm Emanuele, a Computer Science student in Naples. I built GlutiEnd because food safety shouldn't require squinting at tiny foreign ingredients—or paying a subscription just to shop without anxiety.”",
    frontSub: 'Emanuele Ciotola • University of Naples Federico II',
    secretEyebrow: 'For Giu',
    secretQuote:
      '“When my girlfriend Giu was diagnosed with celiac disease, I was suddenly terrified every time I went grocery shopping for her—so I built GlutiEnd so neither of us would ever shop in fear again.”',
    secretSub: 'Giu & Emanuele • Made in Naples',
  },
  download: {
    eyebrow: 'Android App',
    title: 'Take GlutiEnd to the aisle.',
    subtitle:
      'Download the Android APK for a blazing-fast native experience and full offline product catalogs—100% free forever.',
    cta: 'Download Android APK',
    legalHtml:
      'Manual Android APK installation (sideloading) is performed entirely at your <strong>own risk</strong>. By downloading or using GlutiEnd, you agree to our <a href="/TermsOfService.html" class="warning-link"><strong>Terms of Service</strong></a> and <a href="/PrivacyPolicy.html" class="warning-link"><strong>Privacy Policy</strong></a>.',
  },
  footer: {
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    openFoodFacts: 'Open Food Facts',
    copyright: '© 2026 Emanuele Ciotola. All rights reserved. Made in Napoli.',
  },
};
