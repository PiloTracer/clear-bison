export type Locale = "en" | "es";

export const LOCALE_STORAGE_KEY = "clearbison.lang";

export const SECURITY_OPTIONS = ["scan-fix", "repo-scan", "domain-scan", "package"] as const;
export const OPTION_IDS = [...SECURITY_OPTIONS, "stress-test"] as const;

export type OptionId = (typeof OPTION_IDS)[number];

type ContentBlock = { title: string; body: string };
type PreviewStep = {
  tab: string;
  title: string;
  body: string;
  rows: { label: string; detail: string; status: string }[];
};

export type Messages = {
  metaTitle: string;
  metaDescription: string;
  nav: {
    product: string;
    stress: string;
    options: string;
    talk: string;
    langAria: string;
    primaryAria: string;
    home: string;
    skip: string;
    news: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    secondary: string;
    assurances: string[];
  };
  preview: {
    label: string;
    example: string;
    steps: [PreviewStep, PreviewStep, PreviewStep];
  };
  security: {
    kicker: string;
    title: string;
    lead: string;
    steps: ContentBlock[];
    tour: {
      label: string;
      expand: string;
      expandAria: string;
      previous: string;
      next: string;
      pause: string;
      play: string;
      slides: { label: string; caption: string; alt: string }[];
    };
    customer: { label: string; outcome: string; pause: string; play: string };
  };
  stress: {
    name: string;
    status: string;
    title: string;
    lead: string;
    benefits: string[];
    cta: string;
    previewTitle: string;
    example: string;
    load: string;
    browser: string;
    phases: [string, string, string];
    artifacts: string[];
  };
  options: {
    kicker: string;
    title: string;
    lead: string;
    featured: string;
    items: Record<(typeof SECURITY_OPTIONS)[number], ContentBlock & { cta: string }>;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    name: string;
    email: string;
    option: string;
    optionBlank: string;
    optionLabels: Record<OptionId, string>;
    message: string;
    placeholder: string;
    submit: string;
    submitting: string;
    fail: string;
    network: string;
    success: string;
  };
  footer: { productOf: string; backTop: string; legal: string };
  news: {
    kicker: string;
    title: string;
    lead: string;
    empty: string;
    emptyHint: string;
    unavailable: string;
    topStory: string;
    favorites: string;
    summary: string;
    readOriginal: string;
    publisherFallback: string;
    methodology: string;
    about: string;
  };
};

export const messages: Record<Locale, Messages> = {
  en: {
    metaTitle: "ClearBison | Vulnerability Scanning & Remediation",
    metaDescription: "ClearBison scans authorized repositories and applications, implements agreed security fixes, and verifies the changes. Ask about the load and browser testing pilot.",
    nav: {
      product: "Security",
      stress: "Load & browser testing",
      options: "Engagements",
      talk: "Scope your assessment",
      langAria: "Language",
      primaryAria: "Primary navigation",
      home: "ClearBison home",
      skip: "Skip to content",
      news: "News",
    },
    hero: {
      eyebrow: "Vulnerability scanning & remediation",
      title: "Find vulnerabilities.",
      titleAccent: "Fix what matters.",
      lead: "ClearBison finds security issues in your code and applications, implements the fixes we agree on, and verifies the changes with targeted checks.",
      secondary: "See how it works",
      assurances: ["Authorized scope", "Reviewable changes", "Verification evidence"],
    },
    preview: {
      label: "ClearBison / Security workspace",
      example: "Illustrative workflow",
      steps: [
        {
          tab: "Assessment",
          title: "Prioritize findings",
          body: "Review what surfaced and decide what to fix first.",
          rows: [
            { label: "Access control", detail: "Account settings", status: "High" },
            { label: "Dependency advisory", detail: "Application packages", status: "Medium" },
            { label: "Security configuration", detail: "Web application", status: "Review" },
          ],
        },
        {
          tab: "Remediation",
          title: "Review proposed changes",
          body: "Follow the agreed fixes from finding to review.",
          rows: [
            { label: "Access control fix", detail: "Application change", status: "In review" },
            { label: "Dependency update", detail: "Package change", status: "In review" },
            { label: "Configuration change", detail: "Deployment settings", status: "Scoped" },
          ],
        },
        {
          tab: "Verification",
          title: "Check the fixes",
          body: "See what passed and what still needs follow-up.",
          rows: [
            { label: "Access control check", detail: "Targeted retest", status: "Passed" },
            { label: "Dependency check", detail: "Follow-up scan", status: "Passed" },
            { label: "Configuration check", detail: "Staging deployment", status: "Pending" },
          ],
        },
      ],
    },
    security: {
      kicker: "ClearBison Security",
      title: "From first finding to verified fix.",
      lead: "Start with a codebase or an authorized web target. Use ClearBison Manager to review evidence by project and compare findings across scan runs.",
      steps: [
        { title: "Scan the agreed scope", body: "Review source code, dependencies, and configuration, or assess a scoped web application you control." },
        { title: "Implement the agreed fixes", body: "We work through the prioritized findings and deliver changes your engineering team can review in its normal workflow." },
        { title: "Verify and hand over", body: "We rerun relevant checks and document what changed, what passed, and what still needs attention." },
      ],
      tour: {
        label: "ClearBison Manager tour",
        expand: "Full screenshot",
        expandAria: "Full screenshot (opens in a new tab)",
        previous: "Previous screenshot",
        next: "Next screenshot",
        pause: "Pause screenshot rotation",
        play: "Play screenshot rotation",
        slides: [
          { label: "Overview", caption: "See recent scans, run outcomes, and activity from one dashboard.", alt: "Overview dashboard with scan totals, recent runs, outcome mix, and an activity chart" },
          { label: "Findings", caption: "Filter findings by severity and compare two scan runs.", alt: "Findings workspace with scan comparison controls, severity filters and a findings table" },
          { label: "Guided setup", caption: "Review your target and selected checks before you run a scan.", alt: "Guided scan setup showing the run summary and selected checks" },
          { label: "Live activity", caption: "See scan progress and status while a run is active.", alt: "Live activity view showing an active scan and its progress indicators" },
          { label: "Reports", caption: "Reopen a saved scan report to review the summary and evidence.", alt: "Saved report in scan history with a summary and findings from an example repository" },
        ],
      },
      customer: {
        label: "Customer outcome",
        outcome: "The codebase went to production with every vulnerability identified in the scoped scan fixed.",
        pause: "Pause customer ticker",
        play: "Play customer ticker",
      },
    },
    stress: {
      name: "Pilo Stress Test",
      status: "Pilot",
      title: "Do critical journeys hold up under load?",
      lead: "Combine a load plan with browser-automated tests on an approved environment. Run key user journeys during sustained traffic and review performance and browser outcomes from the same run.",
      benefits: [
        "Bring a JMeter load plan and a Playwright test suite",
        "Check journeys such as sign-in and checkout during sustained load",
        "Keep performance results, browser evidence, and the assessment together",
      ],
      cta: "Request a pilot",
      previewTitle: "Combined test run",
      example: "Illustrative timeline",
      load: "Load test",
      browser: "Browser suite",
      phases: ["Ramp up", "Sustained load", "Ramp down"],
      artifacts: ["Performance results", "Browser evidence"],
    },
    options: {
      kicker: "Engagements",
      title: "Choose how to start.",
      lead: "We agree on the target, deliverables, and quote after a short scoping call.",
      featured: "Assessment + implementation",
      items: {
        "scan-fix": { title: "Scan & remediate", body: "A scoped security assessment, implementation of agreed fixes, and a targeted retest with a handover.", cta: "Scope scan & remediation" },
        "repo-scan": { title: "Repository assessment", body: "A prioritized report with evidence and remediation guidance for your engineering team.", cta: "Discuss repository assessment" },
        "domain-scan": { title: "Web application assessment", body: "An assessment of an authorized application or hostname, with prioritized findings and next steps.", cta: "Discuss web assessment" },
        package: { title: "Self-run package", body: "Discuss a ClearBison package if your team wants to run assessments and manage findings in-house.", cta: "Ask about the package" },
      },
    },
    faq: {
      title: "Common questions",
      items: [
        { q: "Who implements the fixes?", a: "In a scan and remediation engagement, ClearBison implements the fixes we agree on and hands them over for your review. If your team wants to implement them, choose a repository or web application assessment." },
        { q: "What can you assess?", a: "We assess repositories and web applications within the agreed scope. You need ownership or written permission for each target. Public hostnames may require proof of control before testing." },
        { q: "How is an engagement priced?", a: "We provide a quote after a short call covering the target, priorities, access, and whether you want remediation or release testing." },
        { q: "What do I need for the Pilo Stress Test pilot?", a: "Bring an authorized HTTP(S) test environment and the user journeys you want to validate. If you already have load or browser scripts, tell us which tools and versions they use." },
      ],
    },
    contact: {
      kicker: "Talk to ClearBison",
      title: "What needs securing?",
      lead: "Tell us what you want to protect, fix, or test. We’ll reply to arrange a short scoping call.",
      name: "Name",
      email: "Work email",
      option: "I’m interested in",
      optionBlank: "Help me choose",
      optionLabels: {
        "scan-fix": "Scan & remediate",
        "repo-scan": "Repository assessment",
        "domain-scan": "Web application assessment",
        package: "Self-run package",
        "stress-test": "Pilo Stress Test pilot",
      },
      message: "What are you working on?",
      placeholder: "For example, a repository assessment with fixes before release.",
      submit: "Request a scoping call",
      submitting: "Sending…",
      fail: "We couldn’t send your request. Please try again.",
      network: "We couldn’t connect. Check your connection and try again.",
      success: "Request received. We’ll reply to arrange a short scoping call.",
    },
    footer: {
      productOf: "A product by",
      backTop: "Back to top",
      legal: "Security assessments and tests are performed within an authorized scope.",
    },
    news: {
      kicker: "Cybersecurity desk",
      title: "Security news",
      lead: "Headlines and short summaries from the cybersecurity desk. Each story links to the original publisher.",
      empty: "No stories in the current window.",
      emptyHint: "Check back after the next refresh cycle.",
      unavailable: "The news cache could not be read. Try again in a moment.",
      topStory: "Top story",
      favorites: "Also leading",
      summary: "Summary",
      readOriginal: "Read original article at {publisher}",
      publisherFallback: "the publisher",
      methodology:
        "These stories are the published cybersecurity desk, in the language of this page. Summaries may contain errors. Follow the underlined link to the original publisher; it opens in a new tab.",
      about:
        "This page shows titles, summaries, and links for informational use. It is not affiliated with, endorsed by, or a substitute for the listed publishers. Full articles remain on their source sites.",
    },
  },
  es: {
    metaTitle: "ClearBison | Escaneo y remediación de vulnerabilidades",
    metaDescription: "ClearBison analiza repositorios y aplicaciones autorizados, implementa las correcciones acordadas y verifica los cambios. Consulta por el piloto de pruebas de carga y navegador.",
    nav: {
      product: "Seguridad",
      stress: "Carga y navegador",
      options: "Servicios",
      talk: "Define tu evaluación",
      langAria: "Idioma",
      primaryAria: "Navegación principal",
      home: "Inicio de ClearBison",
      skip: "Saltar al contenido",
      news: "Noticias",
    },
    hero: {
      eyebrow: "Escaneo y remediación de vulnerabilidades",
      title: "Detecta vulnerabilidades.",
      titleAccent: "Corrige lo que importa.",
      lead: "ClearBison detecta problemas de seguridad en tu código y tus aplicaciones, implementa las correcciones acordadas y verifica los cambios con pruebas específicas.",
      secondary: "Ver cómo funciona",
      assurances: ["Alcance autorizado", "Cambios revisables", "Evidencia de verificación"],
    },
    preview: {
      label: "ClearBison / Espacio de seguridad",
      example: "Flujo ilustrativo",
      steps: [
        {
          tab: "Evaluación",
          title: "Prioriza los hallazgos",
          body: "Revisa los hallazgos y decide qué corregir primero.",
          rows: [
            { label: "Control de acceso", detail: "Ajustes de cuenta", status: "Alto" },
            { label: "Aviso sobre una dependencia", detail: "Paquetes de la aplicación", status: "Medio" },
            { label: "Configuración de seguridad", detail: "Aplicación web", status: "Revisar" },
          ],
        },
        {
          tab: "Remediación",
          title: "Revisa los cambios propuestos",
          body: "Sigue las correcciones acordadas desde el hallazgo hasta la revisión.",
          rows: [
            { label: "Corrección de acceso", detail: "Cambio en la aplicación", status: "En revisión" },
            { label: "Actualización de dependencia", detail: "Cambio de paquete", status: "En revisión" },
            { label: "Cambio de configuración", detail: "Ajustes del despliegue", status: "Acordado" },
          ],
        },
        {
          tab: "Verificación",
          title: "Comprueba las correcciones",
          body: "Consulta qué pasó las pruebas y qué requiere seguimiento.",
          rows: [
            { label: "Prueba de control de acceso", detail: "Nueva prueba específica", status: "Aprobada" },
            { label: "Prueba de dependencia", detail: "Escaneo de seguimiento", status: "Aprobada" },
            { label: "Prueba de configuración", detail: "Entorno de preproducción", status: "Pendiente" },
          ],
        },
      ],
    },
    security: {
      kicker: "Seguridad con ClearBison",
      title: "Del primer hallazgo a la corrección verificada.",
      lead: "Empieza con un repositorio o un sitio web autorizado. Con ClearBison Manager puedes revisar la evidencia por proyecto y comparar los hallazgos de distintos escaneos.",
      steps: [
        { title: "Analizamos el alcance acordado", body: "Revisamos código fuente, dependencias y configuración, o evaluamos una aplicación web bajo tu control." },
        { title: "Implementamos las correcciones acordadas", body: "Atendemos los hallazgos prioritarios y entregamos cambios que tu equipo puede revisar en su flujo habitual." },
        { title: "Verificamos y entregamos los resultados", body: "Repetimos las comprobaciones pertinentes y documentamos los cambios, los resultados y lo que requiere seguimiento." },
      ],
      tour: {
        label: "Recorrido por ClearBison Manager",
        expand: "Captura completa",
        expandAria: "Captura completa (se abre en una pestaña nueva)",
        previous: "Captura anterior",
        next: "Captura siguiente",
        pause: "Pausar la rotación de capturas",
        play: "Reproducir la rotación de capturas",
        slides: [
          { label: "Resumen", caption: "Consulta los escaneos recientes, sus resultados y la actividad desde un solo panel.", alt: "Panel con totales de escaneos, ejecuciones recientes, resultados y un gráfico de actividad" },
          { label: "Hallazgos", caption: "Filtra los hallazgos por severidad y compara dos escaneos.", alt: "Espacio de hallazgos con controles de comparación, filtros de severidad y una tabla de hallazgos" },
          { label: "Configuración guiada", caption: "Revisa el objetivo y las comprobaciones seleccionadas antes de iniciar el escaneo.", alt: "Configuración guiada con el resumen del escaneo y las comprobaciones seleccionadas" },
          { label: "Actividad en vivo", caption: "Consulta el progreso y el estado del escaneo mientras está en curso.", alt: "Vista de actividad en vivo con un escaneo activo y sus indicadores de progreso" },
          { label: "Informes", caption: "Vuelve a abrir un informe guardado para consultar el resumen y la evidencia.", alt: "Informe guardado en el historial con el resumen y los hallazgos de un repositorio de ejemplo" },
        ],
      },
      customer: {
        label: "Resultado de cliente",
        outcome: "El código se desplegó en producción con todas las vulnerabilidades identificadas en el escaneo acordado corregidas.",
        pause: "Pausar la banda de resultados",
        play: "Reproducir la banda de resultados",
      },
    },
    stress: {
      name: "Pilo Stress Test",
      status: "Piloto",
      title: "¿Tus flujos críticos resisten la carga?",
      lead: "Combina un plan de carga con pruebas automatizadas de navegador en un entorno autorizado. Ejecuta flujos clave durante un período de tráfico sostenido y revisa ambos resultados en la misma ejecución.",
      benefits: [
        "Usa un plan de carga de JMeter y una suite de Playwright",
        "Comprueba flujos como iniciar sesión o finalizar una compra bajo carga sostenida",
        "Conserva los resultados de rendimiento, la evidencia del navegador y la evaluación juntos",
      ],
      cta: "Solicitar un piloto",
      previewTitle: "Ejecución combinada",
      example: "Cronograma ilustrativo",
      load: "Prueba de carga",
      browser: "Pruebas de navegador",
      phases: ["Aumento de carga", "Carga sostenida", "Reducción de carga"],
      artifacts: ["Resultados de rendimiento", "Evidencia del navegador"],
    },
    options: {
      kicker: "Servicios",
      title: "Elige cómo empezar.",
      lead: "Acordamos el objetivo, los entregables y la cotización después de una breve llamada.",
      featured: "Evaluación + implementación",
      items: {
        "scan-fix": { title: "Escaneo y remediación", body: "Evaluación de seguridad con alcance definido, implementación de las correcciones acordadas y verificación con entrega de resultados.", cta: "Definir escaneo y remediación" },
        "repo-scan": { title: "Evaluación de repositorio", body: "Un informe priorizado con evidencia y orientación para que tu equipo implemente las correcciones.", cta: "Consultar evaluación de repositorio" },
        "domain-scan": { title: "Evaluación de aplicación web", body: "Evaluación de una aplicación o dominio autorizado, con hallazgos priorizados y próximos pasos.", cta: "Consultar evaluación web" },
        package: { title: "Paquete autogestionado", body: "Consulta por un paquete de ClearBison para que tu equipo ejecute evaluaciones y gestione hallazgos internamente.", cta: "Consultar sobre el paquete" },
      },
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Quién implementa las correcciones?", a: "En un servicio de escaneo y remediación, ClearBison implementa las correcciones acordadas y las entrega para tu revisión. Si tu equipo prefiere implementarlas, elige una evaluación de repositorio o aplicación web." },
        { q: "¿Qué pueden evaluar?", a: "Evaluamos repositorios y aplicaciones web dentro del alcance acordado. Debes ser titular o tener permiso por escrito para cada objetivo. Es posible que debas demostrar el control de un dominio público antes de las pruebas." },
        { q: "¿Cómo se define el precio?", a: "Preparamos una cotización después de una breve llamada sobre el objetivo, las prioridades, el acceso y si necesitas remediación o pruebas antes de un lanzamiento." },
        { q: "¿Qué necesito para el piloto de Pilo Stress Test?", a: "Necesitas un entorno de pruebas HTTP(S) autorizado y saber qué flujos quieres validar. Si ya tienes scripts de carga o de navegador, cuéntanos qué herramientas y versiones usas." },
      ],
    },
    contact: {
      kicker: "Habla con ClearBison",
      title: "¿Qué necesitas proteger?",
      lead: "Cuéntanos qué quieres proteger, corregir o probar. Te responderemos para coordinar una breve llamada.",
      name: "Nombre",
      email: "Correo laboral",
      option: "Me interesa",
      optionBlank: "Ayúdenme a elegir",
      optionLabels: {
        "scan-fix": "Escaneo y remediación",
        "repo-scan": "Evaluación de repositorio",
        "domain-scan": "Evaluación de aplicación web",
        package: "Paquete autogestionado",
        "stress-test": "Piloto de Pilo Stress Test",
      },
      message: "¿En qué estás trabajando?",
      placeholder: "Por ejemplo, evaluar un repositorio y aplicar correcciones antes de publicarlo.",
      submit: "Solicitar una llamada",
      submitting: "Enviando…",
      fail: "No pudimos enviar tu solicitud. Inténtalo de nuevo.",
      network: "No pudimos conectar. Revisa tu conexión e inténtalo de nuevo.",
      success: "Recibimos tu solicitud. Te responderemos para coordinar una breve llamada.",
    },
    footer: {
      productOf: "Un producto de",
      backTop: "Volver arriba",
      legal: "Las evaluaciones de seguridad y las pruebas se realizan dentro de un alcance autorizado.",
    },
    news: {
      kicker: "Mesa de ciberseguridad",
      title: "Noticias de seguridad",
      lead: "Titulares y resúmenes breves de la mesa de ciberseguridad. Cada nota enlaza al medio original.",
      empty: "No hay noticias en la ventana actual.",
      emptyHint: "Vuelva tras el próximo ciclo de actualización.",
      unavailable: "No se pudo leer la caché de noticias. Inténtalo de nuevo en un momento.",
      topStory: "Historia principal",
      favorites: "También destacadas",
      summary: "Resumen",
      readOriginal: "Leer el artículo original en {publisher}",
      publisherFallback: "el medio original",
      methodology:
        "Estas noticias son la mesa de ciberseguridad publicada, en el idioma de esta página. Los resúmenes pueden contener errores. Siga el enlace subrayado hasta la publicación original; se abre en una pestaña nueva.",
      about:
        "Esta página muestra títulos, resúmenes y enlaces con fines informativos. No está afiliada a las publicaciones listadas, ni cuenta con su respaldo ni las sustituye. Los artículos completos permanecen en sus sitios de origen.",
    },
  },
};

export function isOptionId(value: string): value is OptionId {
  return (OPTION_IDS as readonly string[]).includes(value);
}

export function resolveInitialLocale(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === "en" || stored === "es") return stored;
  } catch {
    // Use the browser preference when storage is unavailable.
  }

  const preferred = navigator.languages?.[0] || navigator.language || "en";
  return preferred.toLowerCase().startsWith("es") ? "es" : "en";
}
