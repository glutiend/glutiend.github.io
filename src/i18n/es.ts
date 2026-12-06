import type { LandingCopy } from './schema';

export const es: LandingCopy = {
  seo: {
    title: 'GlutiEnd — App Gratis de Alimentos Sin Gluten y Lactosa',
    description:
      'Verifica la seguridad de los productos en segundos. Escanea el código de barras para detectar gluten oculto, trazas de contaminación y lactosa. 100% gratis, incluso sin conexión, en más de 15 idiomas.',
    keywords:
      'escáner de alimentos, app celíacos, sin gluten, intolerancia a la lactosa, open food facts, escáner de ingredientes, escáner código de barras, escáner sin conexión',
    ogTitle: 'GlutiEnd — App Gratis de Alimentos Sin Gluten y Lactosa',
    ogDescription:
      'Escanea el código de barras para detectar gluten, trazas y lactosa al instante. Creada para tu salud. 100% Gratis y sin conexión.',
    twitterTitle: 'GlutiEnd — Comer Seguro, Simplificado',
    twitterDescription:
      'Verifica gluten, lactosa y aditivos en más de 15 idiomas. Modo sin conexión, cero publicidad, máxima privacidad.',
    jsonLdDescription:
      'Escanea códigos de barras de alimentos para descubrir al instante la presencia de gluten, trazas de contaminación, aditivos sospechosos o lactosa en más de 15 idiomas. Gratuita, utilizable sin conexión y sin publicidad.',
    featureList: [
      'Escaneo de códigos de barras',
      'Integración con Open Food Facts',
      'Catálogos regionales sin conexión (Gluten-Free, EuroCore, AmericaCore, GlobalTop)',
      'Análisis de ingredientes en más de 15 idiomas',
      'Filtro estricto de gluten y trazas para celíacos',
      'Detección de intolerancia a la lactosa',
      'Sistema de semáforo (Seguro, Incierto, Prohibido, Desconocido)',
      'Sin anuncios, centrada en la privacidad',
    ],
  },
  navbar: {
    toggleThemeAria: 'Cambiar modo oscuro',
    ctaFull: 'Abrir WebApp',
    ctaShort: 'WebApp',
  },
  hero: {
    titleLine1: 'El escáner de alimentos',
    titleLine2: 'creado para protegerte.',
    subtitle:
      'Comprueba al instante gluten oculto, trazas de contaminación y lactosa. Sin anuncios ni rastreo—100% gratis, incluso sin conexión.',
    ctaWebApp: 'Abrir WebApp',
    ctaDownload: 'Descargar App',
    scannerTitle: 'Escanear Producto',
    scannerSub: 'Alinea el código de barras dentro del marco.',
    orSeparator: 'O',
    manualEntry: 'Entrada manual...',
    navScan: 'Escanear',
    navHistory: 'Historial',
    navReports: 'Reportes',
    navSettings: 'Ajustes',
    successTitle: 'Listo.',
    successSub: 'Seguro en una fracción de segundo.',
  },
  wave: {
    beforeAccent:
      'La mayoría de las apps se quedan en una simple búsqueda de palabras clave. Ignoran las advertencias de trazas, se alarman con ingredientes seguros o bloquean el acceso sin conexión tras una suscripción. ',
    accent: 'GlutiEnd está diseñada de otra manera.',
    afterAccent:
      ' Lee más de 15 idiomas, es estricta por defecto y funciona completamente sin conexión—gratis para siempre.',
  },
  traffic: {
    eyebrow: 'Indicadores de Seguridad',
    title: 'Tan simple como un semáforo.',
    lead: 'Toca cualquier veredicto para ver cómo GlutiEnd resume los ingredientes—y muestra alertas de Lactosa solo cuando hay lácteos.',
    rows: {
      safe: {
        title: 'Seguro',
        desc: 'Etiqueta certificada sin gluten, ingredientes verificados limpios o categoría naturalmente segura.',
      },
      uncertain: {
        title: 'Incierto',
        desc: 'Avena no certificada, aditivos ambiguos, discrepancias en el etiquetado o reportes activos de usuarios.',
      },
      forbidden: {
        title: 'Prohibido',
        desc: 'Contiene cereales con gluten o alérgenos—y «puede contener trazas» con el Filtro Estricto activo.',
      },
      unknownLabel: 'Cuando falta información en la etiqueta',
      unknown: {
        title: 'Desconocido',
        desc: 'Texto de ingredientes o etiquetas insuficientes. GlutiEnd nunca adivina Seguro cuando faltan datos.',
      },
    },
    previewLabels: {
      verdict: 'Veredicto',
      lactoseAlert: 'Alerta de Lactosa',
      ingredients: 'Ingredientes',
    },
    lactoseCaptionHtml:
      'Cuando está activa en Ajustes, la <strong>Intolerancia a la Lactosa</strong> aparece como tarjeta adicional en cualquier veredicto si se detectan lácteos.',
    disclaimerHtml:
      'GlutiEnd es una herramienta puramente informativa y <strong>no sustituye el consejo médico</strong>. Las valoraciones se generan a partir de datos colaborativos de Open Food Facts. Eres el <strong>único responsable</strong> de verificar directamente las etiquetas físicas antes de comprar y consumir.',
    verdictData: {
      safe: {
        status: 'SEGURO',
        solid: 'var(--safe-solid)',
        bg: 'var(--safe-bg)',
        iconPath: '/assets/icons/check_circle.svg',
        product: 'Copos de Avena Sin Gluten',
        verdict: 'Apto para celíacos • Certificado GF',
        ingredientsHtml: '100% copos de avena ecológicos <span class="pill p-safe">sin gluten</span>.',
        lactose: null,
      },
      uncertain: {
        status: 'INCIERTO',
        solid: 'var(--uncertain-solid)',
        bg: 'var(--uncertain-bg)',
        iconPath: '/assets/icons/warning.svg',
        product: 'Galletas Artesanales de Avena',
        verdict: 'Avena no certificada y aditivos dudosos',
        ingredientsHtml:
          'Harina de arroz, <span class="pill p-warn">copos de avena</span>, <span class="pill p-warn">almidón modificado</span>, mantequilla.',
        lactose: 'Contiene mantequilla',
      },
      forbidden: {
        status: 'PROHIBIDO',
        solid: 'var(--unsafe-solid)',
        bg: 'var(--unsafe-bg)',
        iconPath: '/assets/icons/cancel.svg',
        product: 'Barrita de Cereales Clásica',
        verdict: 'Contiene cereales con gluten',
        ingredientsHtml:
          'Copos de maíz, <span class="pill p-bad">malta de cebada</span>, <span class="pill p-bad">harina de trigo</span>, suero lácteo.',
        lactose: 'Contiene suero de leche en polvo',
      },
      unknown: {
        status: 'DESCONOCIDO',
        solid: 'var(--unknown-solid)',
        bg: 'var(--unknown-bg)',
        iconPath: '/assets/icons/help.svg',
        product: 'Artículo No Registrado',
        verdict: 'Información de etiqueta insuficiente',
        ingredientsHtml:
          '<span class="pill p-unk">Sin ingredientes disponibles</span> — verifica el envase físico.',
        lactose: null,
      },
    },
  },
  chapters: {
    ch1: {
      eyebrow: '01 • Análisis Inteligente',
      title: 'Entiende ingredientes reales, no palabras clave ingenuas.',
      bodyHtml:
        'Antes de buscar riesgos, GlutiEnd protege compuestos seguros como el <em>almidón de trigo deglutinado</em>, el <em>trigo sarraceno</em> y la <em>malta de arroz</em>—detectando con precisión cereales ocultos en más de 15 idiomas, incluidas palabras compuestas como el alemán <em>Weizenmehl</em>.',
      cardTitle: 'Analizador Multilingüe de Etiquetas',
      cardSub: 'Derivados seguros protegidos • Riesgos reales aislados',
      badge: 'Inspeccionado',
      tokens: {
        water: 'Agua',
        wheatStarch: 'almidón de trigo deglutinado',
        buckwheat: 'harina de trigo sarraceno',
        riceMalt: 'malta de arroz',
        sunflowerOil: 'aceite de girasol',
        weizenmehl: 'Weizenmehl',
        barleyMalt: 'malta de cebada',
      },
    },
    ch2: {
      eyebrow: '02 • Prioridad Celíaca',
      title: 'Protección estricta activa desde tu primer escaneo.',
      body: 'Los escáneres genéricos suelen pasar por alto las declaraciones de trazas. GlutiEnd incluye de serie el bloqueo estricto de contaminación y alertas sobre aditivos ambiguos, además de detección opcional de Lactosa.',
      cardEyebrow: 'Reglas de Análisis',
      rows: [
        {
          title: 'Aviso de Aditivos',
          desc: 'Señala almidones modificados o aromas sin origen especificado.',
        },
        {
          title: 'Filtro Estricto de Contaminación',
          desc: 'Clasifica «puede contener trazas de gluten» como Prohibido.',
        },
        {
          title: 'Intolerancia a la Lactosa',
          desc: 'Avisa por separado de lactosa, mantequilla, leche en polvo y suero.',
        },
      ],
    },
    ch3: {
      eyebrow: '03 • Contribuciones Guiadas',
      title: '¿Falta en el catálogo? Añádelo en tres pasos.',
      body: 'Si un producto aún no está en Open Food Facts, toma dos fotos desde GlutiEnd—parte frontal y lista de ingredientes—confirma los datos y obtén un veredicto al instante sin exponer datos personales. Y si los usuarios reportan un problema, el producto pasa automáticamente a Incierto.',
      cardTitle: 'Añadir Producto Faltante',
      cardSub: 'Publicado de forma anónima en Open Food Facts',
      badgeInitial: 'Desconocido',
      badgeDone: 'Analizado',
      steps: [
        'Toma una foto clara del frente del envase',
        'Fotografía la lista completa de ingredientes y trazas',
        'Confirma los detalles y ejecuta el análisis inmediato',
      ],
    },
  },
  offline: {
    eyebrow: 'Listo Sin Conexión',
    title: 'Funciona en cada pasillo—incluso sin cobertura.',
    subtitle:
      'Descarga el catálogo regional adaptado al almacenamiento de tu teléfono. Totalmente gratis y con las mismas reglas de seguridad sin conexión.',
    cards: [
      {
        title: 'Gluten-Free',
        start: 1,
        end: 5,
        desc: 'Todos los productos certificados y etiquetados sin gluten del mundo en un paquete ultraligero.',
        widthPct: 4,
        tier: 'Ligero',
      },
      {
        title: 'EuroCore',
        start: 260,
        end: 270,
        desc: 'Catálogo global sin gluten más productos diarios en IT, FR, DE, ES y UK.',
        widthPct: 56,
        tier: 'Equilibrado',
      },
      {
        title: 'AmericaCore',
        start: 55,
        end: 65,
        desc: 'Catálogo global sin gluten más productos diarios en US, CA, MX, AR y BR.',
        widthPct: 14,
        tier: 'Equilibrado',
      },
      {
        title: 'GlobalTop',
        start: 470,
        end: 480,
        desc: 'Catálogo global sin gluten más los 800.000 artículos más escaneados del mundo.',
        widthPct: 100,
        tier: 'Completo',
      },
    ],
    note: 'Incluye control de descarga solo por Wi-Fi y un recordatorio automático de actualización cada 30 días.',
  },
  privacy: {
    eyebrow: 'Privacidad por Diseño',
    title: 'Tus necesidades alimentarias son solo tuyas.',
    subtitle: 'Diseñada en torno a la sensibilidad del Art. 9 del RGPD—sin perfilado comercial.',
    cols: [
      {
        title: 'Sin cuenta obligatoria',
        desc: 'Escanea productos y guarda tus preferencias e historial solo en tu dispositivo: nada sale de tu teléfono salvo que elijas sincronización en la nube.',
      },
      {
        title: 'Servidores en la UE y reportes anónimos',
        desc: 'La sincronización opcional con Google o Facebook reside en Fráncfort, mientras los reportes comunitarios y envíos a Open Food Facts ocultan tu identidad.',
      },
      {
        title: 'Cero rastreadores ni anuncios',
        desc: 'Sin Google Analytics, sin Crashlytics, sin redes publicitarias y sin cookies de perfilado—además de eliminación instantánea de cuenta en un toque.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas',
    title: 'Todo claro antes de escanear.',
    items: [
      {
        q: '¿Cómo gestiona GlutiEnd la avena, el almidón de trigo y la malta de cebada?',
        a: 'El almidón de trigo deglutinado, el trigo sarraceno y la malta de arroz están protegidos contra falsas alarmas. El extracto de malta de cebada solo se acepta en productos certificados sin gluten; la avena no certificada o la malta genérica activan una alerta Incierto.',
      },
      {
        q: '¿Qué pasa si un producto aún no está en Open Food Facts?',
        a: 'Los artículos sin ingredientes permanecen como Desconocidos—nunca se asumen como Seguros. Los usuarios con sesión iniciada pueden tomar dos fotos (frontal e ingredientes) en 3 pasos guiados para publicarlo y analizarlo al instante.',
      },
      {
        q: '¿El modo sin conexión ejecuta las mismas comprobaciones que en línea?',
        a: 'Sí. Los catálogos sin conexión conservan la separación completa de alérgenos y trazas para devolver veredictos idénticos sin conexión a Internet.',
      },
      {
        q: '¿Debo usar la WebApp o el APK de Android?',
        a: 'La WebApp se abre al instante en cualquier navegador sin instalación. El APK de Android ofrece escaneo nativo con cámara y soporte completo para catálogos locales sin conexión.',
      },
    ],
  },
  about: {
    ariaCircleG: 'Volver a la nota del desarrollador',
    ariaCircleE: 'Detrás del proyecto',
    frontEyebrow: 'Detrás del Proyecto',
    frontQuote:
      '“Soy Emanuele, estudiante de Informática en Nápoles. Creé GlutiEnd porque la seguridad alimentaria no debería obligarte a descifrar etiquetas diminutas en otro idioma—ni a pagar una suscripción para comprar sin ansiedad.”',
    frontSub: 'Emanuele Ciotola • Universidad de Nápoles Federico II',
    secretEyebrow: 'Para Giu',
    secretQuote:
      '“Cuando a mi novia Giu le diagnosticaron celiaquía, me daba pánico cada vez que iba a hacer la compra para ella—así que creé GlutiEnd para que ninguno de los dos volviera a comprar con miedo.”',
    secretSub: 'Giu & Emanuele • Made in Napoli',
  },
  download: {
    eyebrow: 'App Android',
    title: 'Lleva GlutiEnd al supermercado.',
    subtitle:
      'Descarga el APK de Android para disfrutar de una experiencia nativa ultrarrápida y catálogos completos sin conexión—100% gratis para siempre.',
    cta: 'Descargar APK Android',
    legalHtml:
      'La instalación manual del APK de Android (sideloading) se realiza íntegramente bajo tu <strong>propio riesgo</strong>. Al descargar o usar GlutiEnd, aceptas nuestros <a href="/es/TerminosYCondiciones.html" class="warning-link"><strong>Términos de Servicio</strong></a> y nuestra <a href="/es/PoliticaDePrivacidad.html" class="warning-link"><strong>Política de Privacidad</strong></a>.',
  },
  footer: {
    terms: 'Términos de Servicio',
    privacy: 'Política de Privacidad',
    openFoodFacts: 'Open Food Facts',
    copyright: '© 2026 Emanuele Ciotola. Todos los derechos reservados. Made in Napoli.',
  },
};
