export interface Application {
  slug: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  scenario: string;
  approach: string;
  needs: readonly string[];
  service: string;
}

export const applications: readonly Application[] = [
  {
    slug: "manufactura",
    title: "Manufactura",
    summary: "Coordinación de estaciones, registro de paradas y supervisión de secuencias de producción.",
    image: "/images/manufacturing.webp",
    alt: "Estaciones de una línea de manufactura",
    scenario: "Integración de una línea de producción",
    approach: "Relacionar las señales de disponibilidad, acumulación y bloqueo entre estaciones permite coordinar el flujo de piezas y ubicar el punto donde se interrumpe una secuencia.",
    needs: ["Intercambio de estados entre máquinas.", "Registro del origen y la duración de las paradas.", "Pantallas de diagnóstico para operación y mantenimiento."],
    service: "automatizacion-industrial",
  },
  {
    slug: "mineria",
    title: "Minería",
    summary: "Monitoreo de variables y estados de equipos en zonas de operación distribuidas.",
    image: "/images/mining.webp",
    alt: "Equipos e infraestructura de una operación minera",
    scenario: "Monitoreo de variables industriales",
    approach: "Concentrar señales de nivel, presión y operación de equipos permite a una sala de control seguir tendencias, detectar desviaciones y reconocer dónde se pierde la comunicación.",
    needs: ["Adquisición de señales en áreas separadas.", "Alarmas con ubicación y estado del equipo.", "Registro histórico de variables y eventos."],
    service: "integracion-de-sistemas",
  },
  {
    slug: "energia",
    title: "Energía",
    summary: "Supervisión de sistemas auxiliares, alarmas e integración de equipos de distintas generaciones.",
    image: "/images/energy.webp",
    alt: "Infraestructura industrial para generación o distribución de energía",
    scenario: "Modernización de un sistema de control",
    approach: "Inventariar señales y dependencias permite diseñar una migración por etapas. Los respaldos, las pruebas y los criterios para volver a la configuración previa ayudan a planificar cada intervención.",
    needs: ["Inventario de señales, equipos e interfaces existentes.", "Migración planificada según ventanas de intervención.", "Validación de estados, alarmas y comunicación tras el cambio."],
    service: "mantenimiento-y-soporte",
  },
  {
    slug: "agua-y-saneamiento",
    title: "Agua y saneamiento",
    summary: "Control de bombeo, medición de caudal y seguimiento del nivel en tanques y estaciones.",
    image: "/images/water.webp",
    alt: "Equipos de bombeo y tuberías de una instalación de agua",
    scenario: "Control de bombeo",
    approach: "La combinación de sensores de nivel y presión, lógica de alternancia y variadores permite ajustar la secuencia de bombeo. La supervisión muestra estados de marcha, fallas y niveles de alarma.",
    needs: ["Alternancia y secuenciación de bombas.", "Lectura de nivel, presión y caudal.", "Alarmas de operación y visualización local o remota."],
    service: "instrumentacion-y-control",
  },
  {
    slug: "alimentos-y-bebidas",
    title: "Alimentos y bebidas",
    summary: "Seguimiento de lotes, condiciones de proceso y secuencias de preparación o envasado.",
    image: "/images/food.webp",
    alt: "Maquinaria de proceso en una planta de alimentos o bebidas",
    scenario: "Supervisión de un proceso por lotes",
    approach: "Registrar temperaturas, tiempos y estados de etapa permite organizar la información de cada lote y consultar desviaciones. La interfaz de operación puede mostrar el progreso de la secuencia y orientar la intervención del operador.",
    needs: ["Seguimiento de las etapas de preparación.", "Registro de temperatura, tiempo y eventos.", "Alarmas cuando una variable se aparta del rango definido."],
    service: "automatizacion-industrial",
  },
];
