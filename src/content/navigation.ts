import { publishedProjects } from "./projects";

export const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/servicios", label: "Servicios" },
  { href: "/productos", label: "Productos" },
  { href: "/aplicaciones", label: "Aplicaciones" },
  ...(publishedProjects.length ? [{ href: "/proyectos", label: "Proyectos" }] : []),
  { href: "/contacto", label: "Contacto" },
];

export const quote = { href: "/cotizacion", label: "Solicitar cotización" };
