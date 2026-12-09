export type ProductIcon = "cpu" | "monitor" | "gauge" | "zap" | "cable" | "panels";

export interface Product {
  slug: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  icon: ProductIcon;
  scope: string;
  uses: readonly string[];
  selection: readonly string[];
  services: readonly string[];
}

export const products: readonly Product[] = [
  {
    slug: "controladores-y-modulos",
    title: "Controladores y módulos de automatización",
    summary: "Controladores lógicos programables y módulos de señal para automatizar máquinas y procesos.",
    image: "/images/automation.webp",
    alt: "Controladores y módulos de señales montados en un tablero industrial",
    icon: "cpu",
    scope: "El controlador ejecuta secuencias, coordina equipos y adquiere las señales del proceso. La arquitectura puede combinar módulos locales y entradas y salidas distribuidas de acuerdo con la ubicación de las máquinas y los instrumentos.",
    uses: ["Control de máquinas y estaciones.", "Automatización de secuencias de bombeo o dosificación.", "Adquisición de señales en puntos distribuidos."],
    selection: ["Cantidad, tipo y ubicación de las señales.", "Ciclo de control y requisitos de expansión.", "Compatibilidad con la red, el entorno de programación y los equipos instalados."],
    services: ["automatizacion-industrial", "integracion-de-sistemas", "ingenieria-de-tableros"],
  },
  {
    slug: "interfaces-de-operacion",
    title: "Interfaces de operación",
    summary: "Paneles de operación y supervisión para visualizar estados, actuar y consultar alarmas.",
    image: "/images/integration.webp",
    alt: "Pantalla de operación montada junto a gabinetes industriales",
    icon: "monitor",
    scope: "Las interfaces humano-máquina (HMI) presentan estados y controles en el punto de operación. Cuando se necesita una visión general del proceso, pueden integrarse con un sistema de supervisión, control y adquisición de datos (SCADA).",
    uses: ["Operación local de una máquina o celda.", "Consulta de alarmas y tendencias de proceso.", "Supervisión de estaciones o áreas desde una sala de control."],
    selection: ["Tareas, roles de usuario y condiciones del lugar de operación.", "Tamaño de pantalla, ubicación y forma de montaje.", "Cantidad de variables, históricos y conectividad con el sistema de control."],
    services: ["automatizacion-industrial", "integracion-de-sistemas", "comisionamiento"],
  },
  {
    slug: "sensores-e-instrumentacion",
    title: "Sensores e instrumentación",
    summary: "Dispositivos de campo para detectar presencia y medir nivel, presión, temperatura o caudal.",
    image: "/images/instrumentation.webp",
    alt: "Dispositivos de campo instalados en un conjunto de tuberías",
    icon: "gauge",
    scope: "Una medición útil depende de que el principio de detección, el montaje y la señal sean compatibles con el proceso. Consideramos las condiciones en el punto de medida y el acceso para inspección o calibración.",
    uses: ["Seguimiento de nivel en tanques.", "Medición de temperatura, presión o caudal en líneas de proceso.", "Detección de posición, presencia o paso de piezas."],
    selection: ["Variable, rango útil y respuesta requerida.", "Características del fluido o material, ambiente y condiciones de montaje.", "Alimentación, conexión al proceso, salida de señal y acceso para calibrar."],
    services: ["instrumentacion-y-control", "automatizacion-industrial", "comisionamiento"],
  },
  {
    slug: "variadores-y-accionamientos",
    title: "Variadores y accionamientos",
    summary: "Soluciones de mando y ajuste de velocidad para motores y equipos de proceso.",
    image: "/images/equipment.webp",
    alt: "Variador de frecuencia y arrancador de motor",
    icon: "zap",
    scope: "Los accionamientos adaptan el comportamiento del motor a la carga y a la secuencia del proceso. Su selección requiere conocer las condiciones de arranque, el tipo de servicio y las señales necesarias para operarlo desde el sistema de control.",
    uses: ["Regulación de caudal mediante bombas y ventiladores.", "Ajuste de velocidad en transportadores.", "Coordinación del arranque y parada de equipos de proceso."],
    selection: ["Datos de placa, alimentación y tipo de carga.", "Perfil de velocidad, par y frecuencia de maniobras.", "Ventilación, protecciones y forma de integrarlo con el control."],
    services: ["ingenieria-de-tableros", "automatizacion-industrial", "comisionamiento"],
  },
  {
    slug: "comunicaciones-industriales",
    title: "Comunicaciones industriales",
    summary: "Equipos de red y pasarelas para conectar control, instrumentación y supervisión.",
    image: "/images/integration.webp",
    alt: "Conexiones y equipos para intercambio de datos industriales",
    icon: "cable",
    scope: "Los equipos de comunicaciones enlazan las redes de máquinas, sensores y aplicaciones de supervisión. La solución puede combinar conmutadores, pasarelas y medios físicos según la distancia, el ambiente y los protocolos existentes.",
    uses: ["Integración de controladores y estaciones remotas.", "Intercambio de datos entre equipos con protocolos distintos.", "Conexión de segmentos de planta con necesidades de diagnóstico."],
    selection: ["Topología, cantidad de nodos y distancias.", "Interfaces, protocolos y condiciones del medio físico.", "Segmentación, diagnóstico y recuperación tras una interrupción."],
    services: ["integracion-de-sistemas", "automatizacion-industrial", "mantenimiento-y-soporte"],
  },
  {
    slug: "tableros-e-integracion",
    title: "Tableros y soluciones de integración",
    summary: "Gabinetes y conjuntos de control que reúnen protecciones, alimentación, señales e interfaces.",
    image: "/images/hero.webp",
    alt: "Tablero de control con protecciones y dispositivos de automatización",
    icon: "panels",
    scope: "Un tablero reúne los componentes eléctricos y de control en una configuración trazable. El alcance se ajusta al espacio disponible, a la disposición del cableado de campo y a los requisitos de intervención y mantenimiento.",
    uses: ["Control local y protección de equipos.", "Armarios de automatización para celdas de producción.", "Conjuntos para modernizar una instalación existente."],
    selection: ["Entorno, tipo de montaje, cargas y espacio disponible.", "Cantidad de señales, alimentaciones y protecciones.", "Documentación, pruebas y condiciones de aceptación requeridas."],
    services: ["ingenieria-de-tableros", "integracion-de-sistemas", "comisionamiento"],
  },
];
