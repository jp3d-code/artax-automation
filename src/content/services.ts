export type ServiceIcon = "cpu" | "gauge" | "panels" | "network" | "clipboard" | "wrench";

export interface Service {
  slug: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  icon: ServiceIcon;
  scope: string;
  needs: readonly string[];
  deliverables: readonly string[];
  applications: readonly string[];
  related: readonly string[];
  cta: string;
}

export const services: readonly Service[] = [
  {
    slug: "automatizacion-industrial",
    title: "Automatización industrial",
    summary: "Lógica de control, secuencias y supervisión para coordinar máquinas y procesos.",
    image: "/images/automation.webp",
    alt: "Equipos de automatización instalados en un gabinete industrial",
    icon: "cpu",
    scope: "Traducimos la operación de una máquina o proceso en funciones de control. Definimos secuencias, modos de operación y condiciones de alarma, y diseñamos cómo se coordinan los controladores lógicos programables (PLC), las interfaces humano-máquina (HMI) y los sistemas de supervisión, control y adquisición de datos (SCADA).",
    needs: [
      "Coordinar máquinas que operan con secuencias independientes.",
      "Recuperar visibilidad sobre estados, paradas y alarmas.",
      "Modernizar controles obsoletos durante ventanas de intervención planificadas.",
    ],
    deliverables: [
      "Descripción funcional, lista de entradas y salidas y matriz de condiciones de operación.",
      "Programación de PLC, pantallas de operación y configuración de alarmas.",
      "Protocolos de prueba, respaldos y documentación de la solución acordada.",
    ],
    applications: ["manufactura", "alimentos-y-bebidas", "agua-y-saneamiento"],
    related: ["instrumentacion-y-control", "integracion-de-sistemas", "comisionamiento"],
    cta: "Define el alcance de tu automatización",
  },
  {
    slug: "instrumentacion-y-control",
    title: "Instrumentación y control de procesos",
    summary: "Medición, adquisición de señales y lazos de control para variables de proceso.",
    image: "/images/instrumentation.webp",
    alt: "Instrumentación de medición montada en tuberías de proceso",
    icon: "gauge",
    scope: "Partimos de la variable, el rango de trabajo y las condiciones del proceso para definir qué conviene medir y dónde. Consideramos el montaje, la compatibilidad de señal y el recorrido hasta el sistema de control para que el dato pueda interpretarse y verificarse en operación.",
    needs: [
      "Estabilizar el control de nivel, presión, temperatura o caudal.",
      "Reemplazar una medición inestable o con un rango inadecuado.",
      "Incorporar nuevas variables a las alarmas y tendencias del proceso.",
    ],
    deliverables: [
      "Lista de instrumentos y criterios de selección según las condiciones de servicio.",
      "Diagramas de lazo, arquitectura de señales y criterios de alarma.",
      "Comprobación de señales en campo y ajuste de lazos según el alcance.",
    ],
    applications: ["agua-y-saneamiento", "alimentos-y-bebidas", "energia"],
    related: ["automatizacion-industrial", "comisionamiento", "mantenimiento-y-soporte"],
    cta: "Conversemos sobre tus puntos de medición",
  },
  {
    slug: "ingenieria-de-tableros",
    title: "Ingeniería de tableros eléctricos y de control",
    summary: "Diseño de gabinetes, circuitos e interfaces de campo con criterios de mantenimiento.",
    image: "/images/hero.webp",
    alt: "Interior de un tablero con protecciones y componentes de control",
    icon: "panels",
    scope: "Definimos la arquitectura eléctrica y de control del tablero a partir de las cargas, señales, entorno de instalación y requisitos del sitio. El diseño contempla distribución de equipos, acceso al cableado, separación de circuitos y espacio para futuras intervenciones.",
    needs: [
      "Integrar un nuevo equipo de control a una instalación existente.",
      "Ordenar circuitos e identificar puntos de conexión para diagnóstico.",
      "Especificar un gabinete considerando las condiciones del lugar de montaje.",
    ],
    deliverables: [
      "Diagramas unifilares, esquemas de control y planos de disposición.",
      "Listas de materiales, borneras, cableado y rotulado.",
      "Criterios de inspección y documentación conforme a la configuración final.",
    ],
    applications: ["manufactura", "mineria", "energia"],
    related: ["automatizacion-industrial", "integracion-de-sistemas", "comisionamiento"],
    cta: "Revisemos los requisitos de tu tablero",
  },
  {
    slug: "integracion-de-sistemas",
    title: "Integración de sistemas y redes industriales",
    summary: "Conectividad entre máquinas, controladores, equipos de campo y plataformas de supervisión.",
    image: "/images/integration.webp",
    alt: "Componentes y conexiones empleados en una red industrial",
    icon: "network",
    scope: "Levantamos las interfaces existentes y definimos cómo se intercambiarán los datos: qué equipo los origina, cuál los consume y cómo debe reaccionar el sistema ante una pérdida de comunicación. Evaluamos protocolos compatibles, segmentación, topología y medios físicos.",
    needs: [
      "Vincular equipos de diferentes generaciones o protocolos.",
      "Centralizar estados o variables dispersos en varios sistemas.",
      "Facilitar el diagnóstico de cortes y errores de comunicación.",
    ],
    deliverables: [
      "Topología de red y ficha de interfaces, direccionamiento y señales.",
      "Configuración de equipos y pasarelas para el intercambio acordado.",
      "Pruebas de comunicación, recuperación y disponibilidad de datos.",
    ],
    applications: ["manufactura", "mineria", "energia"],
    related: ["automatizacion-industrial", "ingenieria-de-tableros", "mantenimiento-y-soporte"],
    cta: "Planifiquemos la integración de tus sistemas",
  },
  {
    slug: "comisionamiento",
    title: "Comisionamiento y puesta en marcha",
    summary: "Verificación progresiva de señales, equipos y secuencias antes de entregar el sistema a operación.",
    image: "/images/about.webp",
    alt: "Técnicos junto a un gabinete de control en una escena ilustrativa",
    icon: "clipboard",
    scope: "Organizamos la transición entre la instalación y la operación. Acordamos responsables, criterios de aceptación y condiciones de prueba, y avanzamos desde las verificaciones por componente hasta las pruebas funcionales del conjunto.",
    needs: [
      "Poner en servicio un tablero, una máquina o una secuencia modificada.",
      "Identificar diferencias entre planos, cableado y comportamiento real.",
      "Entregar al personal de operación un sistema probado y documentado.",
    ],
    deliverables: [
      "Plan de pruebas, comprobación de entradas y salidas y registro de hallazgos.",
      "Pruebas de fábrica (FAT) o en sitio (SAT), según los hitos acordados.",
      "Registro de resultados, pendientes, respaldos y transferencia a operación.",
    ],
    applications: ["manufactura", "agua-y-saneamiento", "energia"],
    related: ["instrumentacion-y-control", "ingenieria-de-tableros", "mantenimiento-y-soporte"],
    cta: "Coordinemos las pruebas y la puesta en servicio",
  },
  {
    slug: "mantenimiento-y-soporte",
    title: "Mantenimiento, soporte y optimización",
    summary: "Diagnóstico de fallas, recuperación de respaldos y mejoras planificadas al sistema de control.",
    image: "/images/equipment.webp",
    alt: "Componentes industriales utilizados en sistemas de control",
    icon: "wrench",
    scope: "Revisamos registros, versiones y condiciones de falla para acotar posibles causas. Con el personal de mantenimiento definimos intervenciones que se pueden verificar, documentar y revertir cuando sea necesario. Priorizamos las acciones según su efecto sobre la continuidad operativa.",
    needs: [
      "Investigar fallas repetitivas, alarmas o pérdidas de comunicación.",
      "Recuperar control sobre versiones, respaldos y parámetros.",
      "Planificar una migración o mejora con intervención por etapas.",
    ],
    deliverables: [
      "Informe de diagnóstico y priorización de acciones.",
      "Respaldos identificados, registro de parámetros y control de cambios.",
      "Pruebas posteriores a la intervención y plan de seguimiento acordado.",
    ],
    applications: ["manufactura", "mineria", "alimentos-y-bebidas"],
    related: ["automatizacion-industrial", "integracion-de-sistemas", "comisionamiento"],
    cta: "Cuéntanos qué necesita tu operación",
  },
];
