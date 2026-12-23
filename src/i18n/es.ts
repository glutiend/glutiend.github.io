import type { LandingCopy } from './schema';

export const es: LandingCopy = {
  seo: {
    title: 'GlutiEnd - Escáner Gratis de Alimentos Sin Gluten y Lactosa',
    description:
      'Comprueba si un producto es seguro en segundos. Escanea el código de barras para detectar gluten oculto, trazas de contaminación y lactosa. 100% gratis, incluso sin conexión, en más de 15 idiomas.',
    keywords:
      'escáner de alimentos, app celíacos, sin gluten, intolerancia a la lactosa, open food facts, escáner de ingredientes, escáner código de barras, escáner sin conexión celiaquía',
    ogTitle: 'GlutiEnd - Escáner Gratis de Alimentos Sin Gluten y Lactosa',
    ogDescription:
      'Escanea el código de barras para detectar al instante gluten, trazas de contaminación o lactosa. Creada para tu salud. 100% gratis, incluso sin conexión.',
    twitterTitle: 'GlutiEnd - Comer Seguro, Simplificado',
    twitterDescription:
      'Verifica gluten, lactosa y aditivos en más de 15 idiomas. Modo sin conexión, gratis y sin publicidad.',
    jsonLdDescription:
      'Escanea códigos de barras de alimentos para detectar al instante la presencia de gluten, trazas de contaminación, aditivos sospechosos o lactosa en más de 15 idiomas. Gratuita, usable sin conexión y sin publicidad.',
    featureList: [
      'Escaneo de códigos de barras de alimentos',
      'Integración con la base de datos Open Food Facts',
      'Catálogos regionales sin conexión completos (Solo Celiaquía, Europa Core, Américas Core, Mundial Top)',
      'Análisis de ingredientes en más de 15 idiomas',
      'Filtro estricto de gluten y trazas para celíacos',
      'Detección de intolerancia a la lactosa',
      'Evaluación tipo semáforo (Seguro, Incierto, Prohibido, Desconocido)',
      'Cero publicidad y máxima privacidad',
    ],
  },
  navbar: {
    toggleThemeAria: 'Cambiar tema oscuro',
    ctaFull: 'Abrir WebApp',
    ctaShort: 'WebApp',
  },
  hero: {
    titleLine1: 'El escáner de alimentos',
    titleLine2: 'pensado para protegerte.',
    subtitle:
      'Comprueba al instante si un producto contiene gluten, aditivos sospechosos o lactosa. Sin publicidad, sin rastreo. 100% gratis, incluso sin conexión.',
    ctaWebApp: 'Abrir WebApp',
    ctaDownload: 'Descargar App',
    scannerTitle: 'Escanear Producto',
    scannerSub: 'Alinea el código de barras dentro del recuadro.',
    orSeparator: 'O',
    manualEntry: 'Introducir manualmente...',
    navScan: 'Escanear',
    navHistory: 'Historial',
    navReports: 'Reportes',
    navSettings: 'Ajustes',
    successTitle: 'Listo.',
    successSub: 'Seguro en una fracción de segundo.',
  },
  wave: {
    beforeAccent:
      'Tu tranquilidad no es un detalle menor. Mereces elegir qué pones en el carrito con total seguridad, pero con la misma ligereza que cualquier otra persona. ',
    accent: 'GlutiEnd está aquí para eso.',
    afterAccent:
      ' Lee más de 15 idiomas, es estricto por defecto y funciona por completo incluso cuando estás sin conexión, gratis.',
  },
  traffic: {
    eyebrow: 'Indicadores de Seguridad',
    title: 'Tan simple como un semáforo.',
    lead: 'Leer las listas de ingredientes puede ser agotador. GlutiEnd convierte datos complejos en tres indicadores claros y universales.',
    rows: {
      safe: {
        title: 'Seguro',
        desc: 'Certificado sin gluten, ingredientes verificados y seguros o naturalmente libre de gluten.',
      },
      uncertain: {
        title: 'Incierto',
        desc: 'Avena no certificada, aditivos dudosos, información contradictoria en la etiqueta o reportes de usuarios.',
      },
      forbidden: {
        title: 'Prohibido',
        desc: 'Contiene ingredientes o alérgenos con gluten. Con el Filtro Estricto activo también detecta posibles trazas.',
      },
      unknownLabel: 'Cuando falta información',
      unknown: {
        title: 'Desconocido',
        desc: 'Sin información fiable sobre el producto. GlutiEnd nunca adivina cuando faltan datos.',
      },
    },
    previewLabels: {
      verdict: 'Valoración',
      lactoseAlert: 'Aviso de Lactosa',
      ingredients: 'Ingredientes',
    },
    lactoseCaptionHtml:
      'Si lo activas en Ajustes, el <strong>Aviso de Lactosa</strong> aparece como tarjeta adicional al analizar cualquier producto que contenga lácteos.',
    disclaimerHtml:
      'GlutiEnd es una herramienta meramente informativa y <strong>no sustituye el consejo médico</strong>. Las valoraciones se basan en los datos colaborativos de Open Food Facts. Eres <strong>el único responsable</strong> de revisar directamente las etiquetas físicas antes de comprar y consumir.',
    verdictData: {
      safe: {
        status: 'SEGURO',
        solid: 'var(--safe-solid)',
        bg: 'var(--safe-bg)',
        iconPath: '/assets/icons/check_circle.svg',
        product: 'Copos de Avena Sin Gluten',
        verdict: 'Certificado Sin Gluten.',
        ingredientsHtml: '100% copos de avena ecológicos.',
        lactose: null,
      },
      uncertain: {
        status: 'INCIERTO',
        solid: 'var(--uncertain-solid)',
        bg: 'var(--uncertain-bg)',
        iconPath: '/assets/icons/warning.svg',
        product: 'Galletas Artesanales de Avena',
        verdict: 'Puede contener gluten.',
        ingredientsHtml:
          'Harina de arroz, <span class="pill p-warn">copos de avena</span>, <span class="pill p-warn">almidón modificado</span>, <span class="pill p-lac">mantequilla</span>.',
        lactose: 'Contiene mantequilla.',
      },
      forbidden: {
        status: 'PROHIBIDO',
        solid: 'var(--unsafe-solid)',
        bg: 'var(--unsafe-bg)',
        iconPath: '/assets/icons/cancel.svg',
        product: 'Barrita de Cereales',
        verdict: 'Contiene gluten.',
        ingredientsHtml:
          'Copos de maíz, <span class="pill p-bad">malta de cebada</span>, <span class="pill p-bad">harina de trigo</span>, <span class="pill p-lac">suero de leche</span>.',
        lactose: 'Contiene suero de leche.',
      },
      unknown: {
        status: 'DESCONOCIDO',
        solid: 'var(--unknown-solid)',
        bg: 'var(--unknown-bg)',
        iconPath: '/assets/icons/help.svg',
        product: 'Producto Desconocido',
        verdict: 'Información insuficiente.',
        ingredientsHtml:
          'Revisa el envase físico.',
        lactose: null,
      },
    },
  },
  chapters: {
    ch1: {
      eyebrow: '01 - Análisis Inteligente',
      title: 'Entiende los ingredientes reales, no simples palabras clave.',
      bodyHtml:
        'GlutiEnd protege compuestos seguros como el <em>almidón de trigo sin gluten</em> e identifica con precisión los ingredientes peligrosos en más de 15 idiomas, incluidas palabras compuestas como el alemán <em>Weizenmehl</em>.',
      cardTitle: 'Analizador de Etiquetas Multilingüe',
      cardSub: 'Derivados seguros protegidos y riesgos reales aislados',
      tokens: {
        water: 'Agua',
        wheatStarch: 'almidón de trigo sin gluten',
        buckwheat: 'harina de trigo sarraceno',
        riceMalt: 'malta de arroz',
        sunflowerOil: 'aceite de girasol',
        weizenmehl: 'Weizenmehl',
        barleyMalt: 'malta de cebada',
      },
    },
    ch2: {
      eyebrow: '02 - Prioridad a la Seguridad',
      title: 'Análisis precisos desde tu primer escaneo.',
      body: 'No pases por alto aditivos dudosos ni avisos de trazas. GlutiEnd viene con el Aviso de Aditivos y el Filtro Estricto de Contaminación ya activados. Para protegerte de la lactosa basta un toque.',
      rows: [
        {
          title: 'Aviso de Aditivos',
          desc: 'Señala almidones modificados o aromas sin origen especificado.',
        },
        {
          title: 'Filtro Estricto de Contaminación',
          desc: 'Clasifica como Prohibidos los productos que pueden contener trazas de gluten.',
        },
        {
          title: 'Intolerancia a la Lactosa',
          desc: 'Avisa cuando detecta lactosa, mantequilla, leche en polvo o suero.',
        },
      ],
    },
    ch3: {
      eyebrow: '03 - Tú También Puedes Ayudar',
      title: 'Cuando faltan datos de un producto o son imprecisos.',
      body: 'Si un producto aún no está registrado, solo tendrás que fotografiar el frontal del envase, la lista de ingredientes y confirmar algunos detalles, sin exponer datos personales. Y si ves un error en el análisis, podrás reportarlo para avisar a la comunidad.',
      cardTitle: 'Añadir Producto Faltante',
      badgeInitial: 'Desconocido',
      badgeDone: 'Analizado',
      steps: [
        'Haz una foto nítida del frontal del envase',
        'Fotografía la lista completa de ingredientes',
        'Confirma los detalles e inicia el análisis',
      ],
    },
  },
  offline: {
    eyebrow: 'Análisis Sin Conexión',
    title: 'Funciona en cada pasillo, incluso sin cobertura.',
    subtitle:
      'Descarga el catálogo que mejor se adapte al espacio de tu teléfono y analiza productos con las mismas reglas de seguridad, incluso sin conexión.',
    cards: [
      {
        title: 'Solo Celiaquía',
        start: 1,
        end: 5,
        desc: 'Todos los productos certificados y etiquetados sin gluten del mundo, en un paquete ultraligero.',
        widthPct: 4,
        tier: 'Ligero',
      },
      {
        title: 'Europa Core',
        start: 260,
        end: 270,
        desc: 'Catálogo global sin gluten más los productos de uso diario en IT, FR, DE, ES y UK.',
        widthPct: 56,
        tier: 'Equilibrado',
      },
      {
        title: 'Américas Core',
        start: 55,
        end: 65,
        desc: 'Catálogo global sin gluten más los productos de uso diario en US, CA, MX, AR y BR.',
        widthPct: 14,
        tier: 'Equilibrado',
      },
      {
        title: 'Mundial Top',
        start: 470,
        end: 480,
        desc: 'Catálogo global sin gluten más los artículos más vendidos del mundo, para una cobertura completa.',
        widthPct: 100,
        tier: 'Completo',
      },
    ],
    note: 'Puedes eliminar los paquetes sin conexión en cualquier momento con un solo toque.',
  },
  privacy: {
    eyebrow: 'Privacidad por Diseño',
    title: 'Tus necesidades alimentarias son solo tuyas.',
    subtitle: 'Tus datos de salud no son moneda de cambio. Cero perfilado comercial.',
    cols: [
      {
        title: 'Sin cuenta obligatoria',
        desc: 'Puedes escanear productos de forma anónima y guardar toda la información solo en tu dispositivo. Si quieres sincronizarlo todo en la nube, solo tendrás que crear una cuenta.',
      },
      {
        title: 'Datos sensibles protegidos',
        desc: 'Todos los datos en la nube residen en Europa (UE) y puedes eliminarlos en cualquier momento. Los reportes y productos que añades permanecen siempre desvinculados de tu identidad.',
      },
      {
        title: 'Cero rastreadores ni publicidad',
        desc: 'Ninguna herramienta de rastreo oculta, cero anuncios. GlutiEnd se creó para ayudar a la comunidad celíaca de todo el mundo, sin fines comerciales.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas y Respuestas',
    title: 'Todo claro antes de escanear.',
    items: [
      {
        q: '¿Por qué debería usar GlutiEnd?',
        a: 'Ya existen muchos servicios que hacen lo mismo, pero para escanear a menudo tienes que lidiar con límites, suscripciones y publicidad. GlutiEnd nace de una necesidad personal y de las ganas de volver a hacer la compra con más ligereza. Sin beneficios, sin clientes, solo personas.',
      },
      {
        q: '¿De verdad es gratis o hay límites?',
        a: 'Sin límites ni suscripciones ocultas. Todas las funciones, incluidos escaneos ilimitados, filtros de análisis y paquetes sin conexión, son 100% gratuitas y sin publicidad.',
      },
      {
        q: '¿El modo sin conexión es tan seguro como los escaneos online?',
        a: 'Sí. Los paquetes sin conexión permiten obtener valoraciones de gluten idénticas a las online, pero sin conexión a Internet. El único coste es un poco de espacio para descargar el catálogo que mejor se adapte a tus necesidades.',
      },
      {
        q: '¿Es mejor usar la WebApp o el APK de Android?',
        a: 'La WebApp se abre al instante en cualquier navegador y dispositivo, sin instalación. También puedes añadirla a la pantalla de inicio para tenerla siempre a mano. Sin embargo, el APK de Android ofrece algunas funciones extra, como el control de la linterna y la protección Solo Wi-Fi para las actualizaciones automáticas.',
      },
    ],
  },
  about: {
    ariaCircleG: 'Volver a la nota del desarrollador',
    ariaCircleE: 'Detrás del proyecto',
    frontEyebrow: 'Detrás del Proyecto',
    frontQuote:
      '“Soy Emanuele, estudiante de Informática en la Universidad de Nápoles Federico II. Creé GlutiEnd por una necesidad personal real: recorrer los pasillos del supermercado no debería causar ansiedad ni exigir horas o suscripciones.”',
    frontSub: 'Emanuele Ciotola - Creador de GlutiEnd',
    secretEyebrow: 'Para Giulia',
    secretQuote:
      '“Cuando a mi novia le diagnosticaron celiaquía, empecé a tener miedo de hacerla enfermar por un descuido o una distracción. GlutiEnd nació para devolvernos la libertad de hacer la compra sin ansiedad, sabiendo que estamos realmente a salvo.”',
    secretSub: 'GlutiEnd - ¡El nombre no es ninguna casualidad!',
  },
  download: {
    eyebrow: 'Descarga la App de Android',
    title: 'Lleva GlutiEnd contigo.',
    subtitle:
      'Descarga el APK de Android para una experiencia nativa aún más cómoda. Ocupa poco espacio y te ahorra muchísimo tiempo. Gratuita y sin publicidad, incluso sin conexión.',
    cta: 'Descargar APK Android',
    legalHtml:
      'La instalación manual del APK de Android (sideloading) se realiza enteramente bajo <strong>tu propio riesgo</strong>. Al descargar o usar GlutiEnd, aceptas nuestros <a href="/es/TerminosYCondiciones.html" class="warning-link"><strong>Términos y Condiciones</strong></a> y la <a href="/es/PoliticaDePrivacidad.html" class="warning-link"><strong>Política de Privacidad</strong></a>.',
  },
  footer: {
    terms: 'Términos y Condiciones',
    privacy: 'Política de Privacidad',
    attributionHtml:
      'Datos de productos de <a href="https://world.openfoodfacts.org" target="_blank" rel="noopener noreferrer" class="warning-link">Open Food Facts</a>, disponibles bajo la <a href="https://opendatacommons.org/licenses/odbl/" target="_blank" rel="noopener noreferrer" class="warning-link">Open Database License (ODbL)</a>.',
    copyright: '© 2026 Emanuele Ciotola. Todos los derechos reservados. Hecho en Nápoles.',
  },
};