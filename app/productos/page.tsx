import { CatalogGrid, InteriorHero } from "@/components/interior";
import styles from "@/components/interior.module.css";
import { CtaBand, SectionHeading } from "@/components/site";
import { products } from "@/content/products";
import { pageMetadata } from "@/lib/seo";

const title = "Productos y soluciones";
const description = "Categorías de equipos para medir, controlar y conectar procesos industriales. Consulta qué solución encaja con tu aplicación.";
const image = "/images/equipment.webp";

export const metadata = pageMetadata(title, description, "/productos", image);

export default function ProductsPage() {
  return (
    <>
      <InteriorHero
        title={title}
        description={description}
        image={image}
        alt="Componentes para control e integración industrial"
        trail={[{ title: "Productos" }]}
        eyebrow="Catálogo de categorías"
      />
      <section className={`section ${styles.lightSection}`}>
        <div className="container">
          <SectionHeading
            title="Equipos para tu sistema de control"
            description="Encuentra aplicaciones habituales y criterios para seleccionar cada categoría."
          />
          <CatalogGrid items={products} path="/productos" action="Ver solución" />
        </div>
      </section>
      <CtaBand
        title="Seleccionemos la solución adecuada para tu proceso"
        description="Comparte las condiciones de servicio y la arquitectura instalada para definir los requisitos de integración."
        label="Consultar una solución"
        href="/cotizacion"
      />
    </>
  );
}
