import { CatalogGrid, InteriorHero } from "@/components/interior";
import styles from "@/components/interior.module.css";
import { CtaBand, SectionHeading } from "@/components/site";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const title = "Servicios de ingeniería y automatización";
const description = "Del levantamiento de señales al soporte en planta. Integramos control, instrumentación y comunicaciones según la operación de cada proceso.";
const image = "/images/automation.webp";

export const metadata = pageMetadata(title, description, "/servicios", image);

export default function ServicesPage() {
  return (
    <>
      <InteriorHero
        title={title}
        description={description}
        image={image}
        alt="Componentes de automatización en un gabinete industrial"
        trail={[{ title: "Servicios" }]}
        eyebrow="Ingeniería aplicada"
        cta={{ href: "/cotizacion", label: "Solicitar cotización" }}
      />
      <section className={`section ${styles.lightSection}`}>
        <div className="container">
          <SectionHeading
            title="Soluciones para cada etapa del sistema"
            description="Explora el alcance, las actividades habituales y las aplicaciones de cada servicio."
          />
          <CatalogGrid items={services} path="/servicios" action="Ver servicio" />
        </div>
      </section>
      <CtaBand
        title="¿Qué necesitas resolver en planta?"
        description="Comparte el objetivo, los equipos involucrados y las condiciones de operación para orientar el alcance."
      />
    </>
  );
}
