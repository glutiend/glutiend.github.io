import type { LandingCopy } from './schema';

export const fr: LandingCopy = {
  seo: {
    title: 'GlutiEnd — Scanner Alimentaire Sans Gluten et Lactose',
    description:
      'Scannez les codes-barres alimentaires en quelques secondes pour détecter le gluten caché, les traces de contamination et le lactose. 100% gratuit, hors ligne, dans plus de 15 langues.',
    keywords:
      'scanner alimentaire, application maladie cœliaque, sans gluten, intolérance au lactose, open food facts, scanner ingrédients, scanner code-barres, scanner hors ligne',
    ogTitle: 'GlutiEnd — Scanner Alimentaire Sans Gluten et Lactose',
    ogDescription:
      'Scannez les codes-barres pour détecter instantanément le gluten, les traces et le lactose. Conçu pour votre santé. 100% gratuit et hors ligne.',
    twitterTitle: 'GlutiEnd — Manger Sûr, Simplifié',
    twitterDescription:
      'Vérifiez le gluten, le lactose et les additifs dans plus de 15 langues. Mode hors ligne, zéro publicité, confidentialité maximale.',
    jsonLdDescription:
      'Scannez les codes-barres des aliments pour découvrir instantanément la présence de gluten, de traces de contamination, d’additifs suspects ou de lactose dans plus de 15 langues. Gratuit, hors ligne et sans publicité.',
    featureList: [
      'Scan de codes-barres',
      'Intégration base de données Open Food Facts',
      'Catalogues régionaux hors ligne (Gluten-Free, EuroCore, AmericaCore, GlobalTop)',
      'Analyse des ingrédients dans plus de 15 langues',
      'Filtre strict gluten et traces pour cœliaques',
      'Détection de l’intolérance au lactose',
      'Système de feu tricolore (Sûr, Incertain, Interdit, Inconnu)',
      'Sans publicité, zéro traceur, confidentialité maximale',
    ],
  },
  navbar: {
    toggleThemeAria: 'Basculer le mode sombre',
    ctaFull: 'Lancer la WebApp',
    ctaShort: 'WebApp',
  },
  hero: {
    titleLine1: 'Le scanner alimentaire',
    titleLine2: 'conçu pour vous protéger.',
    subtitle:
      'Vérifiez instantanément le gluten caché, les traces de contamination et le lactose. Sans publicité ni suivi—100% gratuit, même hors ligne.',
    ctaWebApp: 'Lancer la WebApp',
    ctaDownload: 'Télécharger l’App',
    scannerTitle: 'Scanner un Produit',
    scannerSub: 'Alignez le code-barres dans le cadre.',
    orSeparator: 'Ou',
    manualEntry: 'Saisie manuelle...',
    navScan: 'Scanner',
    navHistory: 'Historique',
    navReports: 'Signalements',
    navSettings: 'Paramètres',
    successTitle: 'Terminé.',
    successSub: 'Sûr en une fraction de seconde.',
  },
  wave: {
    beforeAccent:
      'La plupart des applications se limitent à une simple recherche par mots-clés. Elles ratent les mentions de traces, s’alarment sur des ingrédients sûrs ou réservent le mode hors ligne à un abonnement. ',
    accent: 'GlutiEnd est conçu autrement.',
    afterAccent:
      ' Il lit plus de 15 langues, reste strict par défaut et fonctionne entièrement hors ligne—gratuit pour toujours.',
  },
  traffic: {
    eyebrow: 'Indicateurs de Sécurité',
    title: 'Aussi simple qu’un feu tricolore.',
    lead: 'Touchez un verdict ci-dessous pour voir comment GlutiEnd résume les ingrédients—et n’affiche les alertes Lactose qu’en présence de produits laitiers.',
    rows: {
      safe: {
        title: 'Sûr',
        desc: 'Label certifié sans gluten, ingrédients vérifiés propres ou catégorie naturellement sûre.',
      },
      uncertain: {
        title: 'Incertain',
        desc: 'Avoine non certifiée, additifs ambigus, incohérences d’étiquetage ou signalements actifs.',
      },
      forbidden: {
        title: 'Interdit',
        desc: 'Contient des céréales à gluten ou allergènes—et « peut contenir des traces » avec le Filtre Strict activé.',
      },
      unknownLabel: 'Lorsque les infos d’étiquette manquent',
      unknown: {
        title: 'Inconnu',
        desc: 'Texte d’ingrédients ou tags insuffisants. GlutiEnd ne devine jamais Sûr en l’absence de données.',
      },
    },
    previewLabels: {
      verdict: 'Verdict',
      lactoseAlert: 'Alerte Lactose',
      ingredients: 'Ingrédients',
    },
    lactoseCaptionHtml:
      'Lorsqu’elle est activée dans les Paramètres, l’<strong>Intolérance au Lactose</strong> s’affiche comme carte d’alerte supplémentaire dans tout verdict contenant des produits laitiers.',
    disclaimerHtml:
      'GlutiEnd est un outil purement informatif et <strong>ne remplace pas un avis médical</strong>. Les évaluations reposent sur les données collaboratives d’Open Food Facts. Vous êtes <strong>seul responsable</strong> de la vérification directe des étiquettes physiques avant achat et consommation.',
    verdictData: {
      safe: {
        status: 'SÛR',
        solid: 'var(--safe-solid)',
        bg: 'var(--safe-bg)',
        iconPath: '/assets/icons/check_circle.svg',
        product: 'Flocons d’Avoine Sans Gluten',
        verdict: 'Adapté aux cœliaques • Certifié GF',
        ingredientsHtml: '100% flocons d’avoine bio <span class="pill p-safe">sans gluten</span>.',
        lactose: null,
      },
      uncertain: {
        status: 'INCERTAIN',
        solid: 'var(--uncertain-solid)',
        bg: 'var(--uncertain-bg)',
        iconPath: '/assets/icons/warning.svg',
        product: 'Biscuits Artisanaux à l’Avoine',
        verdict: 'Avoine non certifiée et additifs douteux',
        ingredientsHtml:
          'Farine de riz, <span class="pill p-warn">flocons d’avoine</span>, <span class="pill p-warn">amidon modifié</span>, beurre.',
        lactose: 'Contient du beurre',
      },
      forbidden: {
        status: 'INTERDIT',
        solid: 'var(--unsafe-solid)',
        bg: 'var(--unsafe-bg)',
        iconPath: '/assets/icons/cancel.svg',
        product: 'Barre de Céréales Classique',
        verdict: 'Contient des céréales avec gluten',
        ingredientsHtml:
          'Pétales de maïs, <span class="pill p-bad">malt d’orge</span>, <span class="pill p-bad">farine de blé</span>, lactosérum.',
        lactose: 'Contient du lactosérum en poudre',
      },
      unknown: {
        status: 'INCONNU',
        solid: 'var(--unknown-solid)',
        bg: 'var(--unknown-bg)',
        iconPath: '/assets/icons/help.svg',
        product: 'Produit Non Répertorié',
        verdict: 'Informations d’étiquette insuffisantes',
        ingredientsHtml:
          '<span class="pill p-unk">Aucun ingrédient disponible</span> — vérifiez l’emballage physique.',
        lactose: null,
      },
    },
  },
  chapters: {
    ch1: {
      eyebrow: '01 • Analyse Intelligente',
      title: 'Comprend les vrais ingrédients, pas des mots-clés naïfs.',
      bodyHtml:
        'Avant de chercher les risques, GlutiEnd protège les composés sûrs comme l’<em>amidon de blé déglutiné</em>, le <em>sarrasin</em> et le <em>malt de riz</em>—tout en repérant les céréales cachées dans plus de 15 langues, y compris des mots composés comme l’allemand <em>Weizenmehl</em>.',
      cardTitle: 'Analyseur d’Étiquettes Multilingue',
      cardSub: 'Dérivés sûrs protégés • Vrais risques isolés',
      badge: 'Inspecté',
      tokens: {
        water: 'Eau',
        wheatStarch: 'amidon de blé déglutiné',
        buckwheat: 'farine de sarrasin',
        riceMalt: 'malt de riz',
        sunflowerOil: 'huile de tournesol',
        weizenmehl: 'Weizenmehl',
        barleyMalt: 'malt d’orge',
      },
    },
    ch2: {
      eyebrow: '02 • Priorité Cœliaque',
      title: 'Une protection stricte dès votre tout premier scan.',
      body: 'Les scanners génériques négligent souvent les mentions de traces. GlutiEnd active par défaut le blocage strict des contaminations et les alertes sur les additifs ambigus, avec détection optionnelle du Lactose.',
      cardEyebrow: 'Règles d’Analyse',
      rows: [
        {
          title: 'Alerte Additifs',
          desc: 'Signale les amidons modifiés ou arômes sans origine précisée.',
        },
        {
          title: 'Filtre Strict de Contamination',
          desc: 'Classe « peut contenir des traces de gluten » comme Interdit.',
        },
        {
          title: 'Intolérance au Lactose',
          desc: 'Alerte séparément pour le lactose, le beurre, le lait en poudre et le lactosérum.',
        },
      ],
    },
    ch3: {
      eyebrow: '03 • Contributions Guidées',
      title: 'Absent du catalogue ? Ajoutez-le en trois étapes.',
      body: 'Si un produit n’est pas encore sur Open Food Facts, prenez deux photos dans GlutiEnd—face avant et liste des ingrédients—vérifiez les détails et obtenez un verdict immédiat sans exposer vos données personnelles. En cas de signalement, l’article passe automatiquement en Incertain.',
      cardTitle: 'Ajouter un Produit Manquant',
      cardSub: 'Publié anonymement sur Open Food Facts',
      badgeInitial: 'Inconnu',
      badgeDone: 'Analysé',
      steps: [
        'Prenez une photo nette de la face avant',
        'Photographiez la liste complète des ingrédients et traces',
        'Confirmez les détails et lancez l’analyse immédiate',
      ],
    },
  },
  offline: {
    eyebrow: 'Prêt Hors Ligne',
    title: 'Fonctionne dans chaque rayon—même sans réseau.',
    subtitle:
      'Téléchargez le catalogue régional adapté à votre stockage. Entièrement gratuit, avec les mêmes règles de sécurité hors ligne.',
    cards: [
      {
        title: 'Gluten-Free',
        start: 1,
        end: 5,
        desc: 'Tous les produits certifiés et étiquetés sans gluten dans le monde dans un format poids plume.',
        widthPct: 4,
        tier: 'Léger',
      },
      {
        title: 'EuroCore',
        start: 260,
        end: 270,
        desc: 'Catalogue mondial sans gluten plus les produits du quotidien en IT, FR, DE, ES et UK.',
        widthPct: 56,
        tier: 'Équilibré',
      },
      {
        title: 'AmericaCore',
        start: 55,
        end: 65,
        desc: 'Catalogue mondial sans gluten plus les produits du quotidien en US, CA, MX, AR et BR.',
        widthPct: 14,
        tier: 'Équilibré',
      },
      {
        title: 'GlobalTop',
        start: 470,
        end: 480,
        desc: 'Catalogue mondial sans gluten plus les 800 000 articles les plus scannés au monde.',
        widthPct: 100,
        tier: 'Complet',
      },
    ],
    note: 'Inclut le contrôle de téléchargement en Wi-Fi uniquement et un rappel automatique tous les 30 jours.',
  },
  privacy: {
    eyebrow: 'Confidentialité Native',
    title: 'Vos besoins alimentaires n’appartiennent qu’à vous.',
    subtitle: 'Conçue autour de la sensibilité de l’Art. 9 du RGPD—avec zéro profilage commercial.',
    cols: [
      {
        title: 'Aucun compte requis',
        desc: 'Scannez des produits et gardez vos préférences et votre historique uniquement sur votre appareil : rien ne quitte votre téléphone sans synchronisation cloud volontaire.',
      },
      {
        title: 'Hébergement UE & signalements anonymes',
        desc: 'La synchronisation optionnelle Google ou Facebook réside à Francfort, tandis que les signalements et envois Open Food Facts masquent votre identité.',
      },
      {
        title: 'Zéro traceur ni publicité',
        desc: 'Pas de Google Analytics, pas de Crashlytics, aucun réseau publicitaire ni cookie de profilage—avec suppression de compte instantanée en un geste.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Tout est clair avant de scanner.',
    items: [
      {
        q: 'Comment GlutiEnd gère-t-il l’avoine, l’amidon de blé et le malt d’orge ?',
        a: 'L’amidon de blé déglutiné, le sarrasin et le malt de riz sont protégés contre les fausses alertes. L’extrait de malt d’orge n’est accepté que sur les produits certifiés sans gluten ; l’avoine non certifiée ou le malt générique déclenchent une alerte Incertain.',
      },
      {
        q: 'Que faire si un produit n’est pas encore sur Open Food Facts ?',
        a: 'Les produits sans ingrédients restent Inconnus—jamais supposés Sûrs. Les utilisateurs connectés peuvent prendre deux photos (face avant et ingrédients) en 3 étapes guidées pour le publier et l’analyser immédiatement.',
      },
      {
        q: 'Le mode hors ligne effectue-t-il les mêmes vérifications qu’en ligne ?',
        a: 'Oui. Les catalogues hors ligne conservent la séparation complète des allergènes et des traces afin de fournir des verdicts identiques sans connexion Internet.',
      },
      {
        q: 'Dois-je utiliser la WebApp ou l’APK Android ?',
        a: 'La WebApp s’ouvre instantanément dans tout navigateur sans installation. L’APK Android offre le scan caméra natif et la prise en charge complète des catalogues locaux hors ligne.',
      },
    ],
  },
  about: {
    ariaCircleG: 'Revenir à la note du développeur',
    ariaCircleE: 'Derrière le projet',
    frontEyebrow: 'Derrière le Projet',
    frontQuote:
      '« Je m’appelle Emanuele, étudiant en informatique à Naples. J’ai créé GlutiEnd parce que la sécurité alimentaire ne devrait pas obliger à déchiffrer de minuscules étiquettes étrangères—ni à payer un abonnement pour faire ses courses sans angoisse. »',
    frontSub: 'Emanuele Ciotola • Université de Naples Frédéric-II',
    secretEyebrow: 'Pour Giu',
    secretQuote:
      '« Quand ma copine Giu a été diagnostiquée cœliaque, j’avais soudain peur à chaque fois que je faisais les courses pour elle—j’ai donc créé GlutiEnd pour qu’aucun de nous deux n’ait plus jamais peur en faisant ses courses. »',
    secretSub: 'Giu & Emanuele • Made in Napoli',
  },
  download: {
    eyebrow: 'App Android',
    title: 'Emmenez GlutiEnd dans les rayons.',
    subtitle:
      'Téléchargez l’APK Android pour une expérience native ultra-rapide et des catalogues complets hors ligne—100% gratuit pour toujours.',
    cta: 'Télécharger l’APK Android',
    legalHtml:
      'L’installation manuelle de l’APK Android (sideloading) s’effectue entièrement à vos <strong>propres risques</strong>. En téléchargeant ou en utilisant GlutiEnd, vous acceptez nos <a href="/fr/ConditionsDUtilisation.html" class="warning-link"><strong>Conditions d’Utilisation</strong></a> et notre <a href="/fr/PolitiqueDeConfidentialite.html" class="warning-link"><strong>Politique de Confidentialité</strong></a>.',
  },
  footer: {
    terms: 'Conditions d’Utilisation',
    privacy: 'Politique de Confidentialité',
    openFoodFacts: 'Open Food Facts',
    copyright: '© 2026 Emanuele Ciotola. Tous droits réservés. Made in Napoli.',
  },
};
