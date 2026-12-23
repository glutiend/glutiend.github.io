import type { LandingCopy } from './schema';

export const fr: LandingCopy = {
  seo: {
    title: 'GlutiEnd - Scanner Alimentaire Gratuit Sans Gluten et Sans Lactose',
    description:
      'Vérifiez la sécurité des produits en quelques secondes. Scannez le code-barres pour détecter le gluten caché, les traces de contamination et le lactose. 100 % gratuit, même hors ligne, dans plus de 15 langues.',
    keywords:
      'scanner alimentaire, application maladie coeliaque, sans gluten, intolérance au lactose, open food facts, scanner ingrédients, scanner code-barres, scanner hors ligne sans gluten',
    ogTitle: 'GlutiEnd - Scanner Alimentaire Gratuit Sans Gluten et Sans Lactose',
    ogDescription:
      'Scannez le code-barres pour repérer immédiatement le gluten, les traces de contamination ou le lactose. Conçu pour votre santé. 100 % gratuit, même hors ligne.',
    twitterTitle: 'GlutiEnd - Manger Sûr, Simplement',
    twitterDescription:
      'Vérifiez gluten, lactose et additifs dans plus de 15 langues. Mode hors ligne, gratuit et sans publicité.',
    jsonLdDescription:
      'Scannez les codes-barres alimentaires pour détecter instantanément la présence de gluten, de traces de contamination, d’additifs suspects ou de lactose dans plus de 15 langues. Gratuit, utilisable hors ligne et sans publicité.',
    featureList: [
      'Scan de codes-barres alimentaires',
      'Intégration de la base de données Open Food Facts',
      'Catalogues régionaux hors ligne complets (Sans Gluten Uniquement, Europe Core, Amériques Core, Monde Top)',
      'Analyse multilingue des ingrédients dans plus de 15 langues',
      'Filtre strict gluten et traces pour les personnes cœliaques',
      'Détection de l’intolérance au lactose',
      'Évaluation par feu tricolore (Sûr, Incertain, Interdit, Inconnu)',
      'Zéro publicité et confidentialité maximale',
    ],
  },
  navbar: {
    toggleThemeAria: 'Changer le thème sombre',
    ctaFull: 'Lancer la WebApp',
    ctaShort: 'WebApp',
  },
  hero: {
    titleLine1: 'Le scanner alimentaire',
    titleLine2: 'pensé pour vous protéger.',
    subtitle:
      'Vérifiez instantanément si un produit contient du gluten, des additifs suspects ou du lactose. Sans publicité, sans suivi. 100 % gratuit, même hors ligne.',
    ctaWebApp: 'Lancer la WebApp',
    ctaDownload: 'Télécharger l’App',
    scannerTitle: 'Scanner un produit',
    scannerSub: 'Alignez le code-barres dans le cadre.',
    orSeparator: 'Ou',
    manualEntry: 'Saisie manuelle...',
    navScan: 'Scanner',
    navHistory: 'Historique',
    navReports: 'Signalements',
    navSettings: 'Paramètres',
    successTitle: 'C’est fait.',
    successSub: 'Sûr en une fraction de seconde.',
  },
  wave: {
    beforeAccent:
      'Votre tranquillité d’esprit n’est pas un détail. Vous méritez de remplir votre panier en toute sécurité, mais avec la même légèreté que n’importe qui d’autre. ',
    accent: 'GlutiEnd est là pour ça.',
    afterAccent:
      ' Il lit plus de 15 langues, est strict par défaut et fonctionne entièrement même lorsque vous êtes hors ligne, gratuitement.',
  },
  traffic: {
    eyebrow: 'Indicateurs de Sécurité',
    title: 'Aussi simple qu’un feu tricolore.',
    lead: 'Lire les listes d’ingrédients peut vite devenir épuisant. GlutiEnd transforme des données complexes en trois indicateurs clairs et universels.',
    rows: {
      safe: {
        title: 'Sûr',
        desc: 'Certification sans gluten, ingrédients vérifiés et sûrs, ou naturellement sans gluten.',
      },
      uncertain: {
        title: 'Incertain',
        desc: 'Avoine non certifiée, additifs douteux, mentions contradictoires sur l’étiquette ou signalements des utilisateurs.',
      },
      forbidden: {
        title: 'Interdit',
        desc: 'Contient des ingrédients ou allergènes avec gluten. Avec le Filtre Strict activé, détecte aussi les traces éventuelles.',
      },
      unknownLabel: 'Lorsque les informations manquent',
      unknown: {
        title: 'Inconnu',
        desc: 'Aucune information fiable sur le produit. GlutiEnd ne devine jamais en l’absence de données.',
      },
    },
    previewLabels: {
      verdict: 'Évaluation',
      lactoseAlert: 'Alerte Lactose',
      ingredients: 'Ingrédients',
    },
    lactoseCaptionHtml:
      'Si elle est activée dans les Paramètres, l’<strong>Alerte Lactose</strong> s’affiche comme une fiche supplémentaire lors de l’analyse de tout produit contenant des produits laitiers.',
    disclaimerHtml:
      'GlutiEnd est un outil purement informatif et <strong>ne remplace pas un avis médical</strong>. Les évaluations reposent sur les données collaboratives de la base Open Food Facts. Vous restez <strong>seul responsable</strong> de la vérification directe des étiquettes physiques avant achat et consommation.',
    verdictData: {
      safe: {
        status: 'SÛR',
        solid: 'var(--safe-solid)',
        bg: 'var(--safe-bg)',
        iconPath: '/assets/icons/check_circle.svg',
        product: 'Flocons d’Avoine Sans Gluten',
        verdict: 'Certifié Sans Gluten.',
        ingredientsHtml: '100 % flocons d’avoine biologiques.',
        lactose: null,
      },
      uncertain: {
        status: 'INCERTAIN',
        solid: 'var(--uncertain-solid)',
        bg: 'var(--uncertain-bg)',
        iconPath: '/assets/icons/warning.svg',
        product: 'Biscuits Artisanaux à l’Avoine',
        verdict: 'Peut contenir du gluten.',
        ingredientsHtml:
          'Farine de riz, <span class="pill p-warn">flocons d’avoine</span>, <span class="pill p-warn">amidon modifié</span>, <span class="pill p-lac">beurre</span>.',
        lactose: 'Contient du beurre.',
      },
      forbidden: {
        status: 'INTERDIT',
        solid: 'var(--unsafe-solid)',
        bg: 'var(--unsafe-bg)',
        iconPath: '/assets/icons/cancel.svg',
        product: 'Barre aux Céréales',
        verdict: 'Contient du gluten.',
        ingredientsHtml:
          'Flocons de maïs, <span class="pill p-bad">malt d’orge</span>, <span class="pill p-bad">farine de blé</span>, <span class="pill p-lac">lactosérum</span>.',
        lactose: 'Contient du lactosérum.',
      },
      unknown: {
        status: 'INCONNU',
        solid: 'var(--unknown-solid)',
        bg: 'var(--unknown-bg)',
        iconPath: '/assets/icons/help.svg',
        product: 'Produit Inconnu',
        verdict: 'Informations insuffisantes.',
        ingredientsHtml:
          'Vérifiez l’emballage physique.',
        lactose: null,
      },
    },
  },
  chapters: {
    ch1: {
      eyebrow: '01 - Analyse Intelligente',
      title: 'Comprend les vrais ingrédients, pas de simples mots-clés.',
      bodyHtml:
        'GlutiEnd protège les composés sûrs comme l’<em>amidon de blé sans gluten</em> et repère avec précision les ingrédients à risque dans plus de 15 langues, y compris les mots composés comme l’allemand <em>Weizenmehl</em>.',
      cardTitle: 'Analyseur d’Étiquettes Multilingue',
      cardSub: 'Dérivés sûrs protégés et vrais risques isolés',
      tokens: {
        water: 'Eau',
        wheatStarch: 'amidon de blé sans gluten',
        buckwheat: 'farine de sarrasin',
        riceMalt: 'malt de riz',
        sunflowerOil: 'huile de tournesol',
        weizenmehl: 'Weizenmehl',
        barleyMalt: 'malt d’orge',
      },
    },
    ch2: {
      eyebrow: '02 - Priorité à la Sécurité',
      title: 'Des analyses précises dès le premier scan.',
      body: 'Ne passez plus à côté d’additifs douteux ou de mentions sur les traces. GlutiEnd intègre dès le départ l’Alerte Additifs et le Filtre Strict Contaminations déjà activés. Pour vous protéger du lactose, un seul geste suffit.',
      rows: [
        {
          title: 'Alerte Additifs',
          desc: 'Signale les amidons modifiés ou arômes sans origine précisée.',
        },
        {
          title: 'Filtre Strict Contaminations',
          desc: 'Classe comme Interdits les produits pouvant contenir des traces de gluten.',
        },
        {
          title: 'Intolérance au Lactose',
          desc: 'Avertit dès qu’il détecte lactose, beurre, lait en poudre ou lactosérum.',
        },
      ],
    },
    ch3: {
      eyebrow: '03 - Vous Aussi, Vous Pouvez Aider',
      title: 'Lorsque les données d’un produit manquent ou sont inexactes.',
      body: 'Si un produit n’est pas encore référencé, il vous suffit de photographier l’avant de l’emballage, la liste des ingrédients et de confirmer quelques détails, sans exposer aucune donnée personnelle. Et si vous repérez une erreur dans l’analyse, vous pouvez la signaler pour prévenir la communauté.',
      cardTitle: 'Ajouter un Produit Manquant',
      badgeInitial: 'Inconnu',
      badgeDone: 'Analysé',
      steps: [
        'Prenez une photo nette de l’avant de l’emballage',
        'Photographiez toute la liste des ingrédients',
        'Confirmez les détails et lancez l’analyse',
      ],
    },
  },
  offline: {
    eyebrow: 'Analyse Hors Ligne',
    title: 'Fonctionne dans chaque rayon, même sans réseau.',
    subtitle:
      'Téléchargez le catalogue le mieux adapté à l’espace disponible sur votre téléphone et analysez les produits selon les mêmes règles de sécurité, même hors ligne.',
    cards: [
      {
        title: 'Sans Gluten Uniquement',
        start: 1,
        end: 5,
        desc: 'Tous les produits certifiés et étiquetés sans gluten dans le monde, dans un pack ultraléger.',
        widthPct: 4,
        tier: 'Léger',
      },
      {
        title: 'Europe Core',
        start: 260,
        end: 270,
        desc: 'Catalogue mondial sans gluten plus les produits du quotidien en IT, FR, DE, ES et UK.',
        widthPct: 56,
        tier: 'Équilibré',
      },
      {
        title: 'Amériques Core',
        start: 55,
        end: 65,
        desc: 'Catalogue mondial sans gluten plus les produits du quotidien en US, CA, MX, AR et BR.',
        widthPct: 14,
        tier: 'Équilibré',
      },
      {
        title: 'Monde Top',
        start: 470,
        end: 480,
        desc: 'Catalogue mondial sans gluten plus les articles les plus vendus au monde, pour une couverture complète.',
        widthPct: 100,
        tier: 'Complet',
      },
    ],
    note: 'Vous pouvez supprimer les packs hors ligne à tout moment d’un simple toucher.',
  },
  privacy: {
    eyebrow: 'Privacy by Design',
    title: 'Vos besoins alimentaires n’appartiennent qu’à vous.',
    subtitle: 'Vos données de santé ne sont pas une marchandise. Aucun profilage commercial.',
    cols: [
      {
        title: 'Aucun compte requis',
        desc: 'Vous pouvez scanner des produits de manière anonyme et conserver toutes vos informations uniquement sur votre appareil. Pour tout synchroniser dans le cloud, il vous suffira de créer un compte.',
      },
      {
        title: 'Données sensibles protégées',
        desc: 'Toutes les données cloud sont hébergées en Europe (UE) et vous pouvez les supprimer à tout moment. Vos signalements et les produits ajoutés restent toujours dissociés de votre identité.',
      },
      {
        title: 'Zéro traceur, zéro publicité',
        desc: 'Aucun outil de suivi caché, aucune publicité. GlutiEnd a été créé pour aider la communauté cœliaque dans le monde entier, sans aucun but commercial.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions et Réponses',
    title: 'Tout est clair avant de scanner.',
    items: [
      {
        q: 'Pourquoi utiliser GlutiEnd ?',
        a: 'De nombreux services font déjà la même chose, mais pour scanner il faut souvent composer avec des limites, des abonnements et de la publicité. GlutiEnd est né d’un besoin personnel et de l’envie de retrouver le plaisir de faire ses courses avec légèreté. Pas de profit, pas de clients, juste des personnes.',
      },
      {
        q: 'Est-ce vraiment gratuit ou y a-t-il des limites ?',
        a: 'Aucune limite et aucun abonnement caché. Toutes les fonctionnalités, y compris les scans illimités, les filtres d’analyse et les packs hors ligne, sont 100 % gratuites et sans publicité.',
      },
      {
        q: 'Le mode hors ligne est-il aussi fiable que les scans en ligne ?',
        a: 'Oui. Les packs hors ligne permettent d’obtenir des évaluations gluten identiques à celles effectuées en ligne, mais sans connexion Internet. Le seul coût est un peu d’espace de stockage pour télécharger le catalogue adapté à vos besoins.',
      },
      {
        q: 'Vaut-il mieux utiliser la WebApp ou l’APK Android ?',
        a: 'La WebApp se lance instantanément sur n’importe quel navigateur et appareil, sans installation. Vous pouvez même l’ajouter à votre écran d’accueil pour l’avoir toujours sous la main. L’APK Android offre toutefois quelques options supplémentaires, comme le contrôle de la lampe torche et la protection Wi-Fi uniquement pour les mises à jour automatiques.',
      },
    ],
  },
  about: {
    ariaCircleG: 'Revenir à la note du développeur',
    ariaCircleE: 'Derrière le projet',
    frontEyebrow: 'Derrière le Projet',
    frontQuote:
      '« Je suis Emanuele, étudiant en informatique à l’Université de Naples Federico II. J’ai créé GlutiEnd pour répondre à un vrai besoin personnel : parcourir les rayons du supermarché ne devrait ni générer d’angoisse, ni prendre des heures ou coûter un abonnement. »',
    frontSub: 'Emanuele Ciotola - Créateur de GlutiEnd',
    secretEyebrow: 'Pour Giulia',
    secretQuote:
      '« Quand ma copine a été diagnostiquée cœliaque, j’ai commencé à avoir peur de la rendre malade à cause d’une étourderie ou d’une inattention. GlutiEnd est né pour nous permettre de faire nos courses librement, sans angoisse, avec la certitude d’être vraiment en sécurité. »',
    secretSub: 'GlutiEnd - Ce nom n’est pas un hasard !',
  },
  download: {
    eyebrow: 'Télécharger l’App Android',
    title: 'Emportez GlutiEnd avec vous.',
    subtitle:
      'Téléchargez l’APK Android pour une expérience native encore plus fluide et pratique. Il prend peu de place et vous fait gagner un temps précieux. Gratuit et sans publicité, même hors ligne.',
    cta: 'Télécharger l’APK Android',
    legalHtml:
      'L’installation manuelle de l’APK Android (sideloading) se fait entièrement <strong>à vos propres risques</strong>. En téléchargeant ou en utilisant GlutiEnd, vous acceptez nos <a href="/fr/ConditionsDUtilisation.html" class="warning-link"><strong>Conditions d’Utilisation</strong></a> et notre <a href="/fr/PolitiqueDeConfidentialite.html" class="warning-link"><strong>Politique de Confidentialité</strong></a>.',
  },
  footer: {
    terms: 'Conditions d’Utilisation',
    privacy: 'Politique de Confidentialité',
    attributionHtml:
      'Données produits provenant d’<a href="https://world.openfoodfacts.org" target="_blank" rel="noopener noreferrer" class="warning-link">Open Food Facts</a>, mises à disposition sous licence <a href="https://opendatacommons.org/licenses/odbl/" target="_blank" rel="noopener noreferrer" class="warning-link">Open Database License (ODbL)</a>.',
    copyright: '© 2026 Emanuele Ciotola. Tous droits réservés. Made in Naples.',
  },
};