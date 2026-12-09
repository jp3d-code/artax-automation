import { notFound } from "next/navigation";
import { InteriorHero, LinkGrid, TechnicalLists } from "@/components/interior";
import styles from "@/components/interior.module.css";
import { CtaBand, SectionHeading } from "@/components/site";
import { products } from "@/content/products";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  return pageMetadata(product.title, product.summary, `/productos/${slug}`, product.image);
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const quoteHref = `/cotizacion?producto=${product.slug}`;
  const serviceLinks = services
    .filter((item) => product.services.includes(item.slug))
    .map((item) => ({ ...item, href: `/servicios/${item.slug}` }));

  return (
    <>
      <InteriorHero
        title={product.title}
        description={product.summary}
        image={product.image}
        alt={product.alt}
        trail={[{ title: "Productos", href: "/productos" }, { title: product.title }]}
        cta={{ href: quoteHref, label: "Consultar esta solución" }}
      />
      <section className={`section ${styles.lightSection}`} aria-labelledby="product-scope">
        <div className="container">
          <div className={styles.readingGrid}>
            <h2 className="section-title" id="product-scope">Características de la solución</h2>
            <p>{product.scope}</p>
          </div>
          <TechnicalLists
            first={{ title: "Aplicaciones habituales", items: product.uses }}
            second={{ title: "Qué definir para seleccionar", items: product.selection }}
          />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading title="Servicios para la integración" />
          <LinkGrid items={serviceLinks} />
        </div>
      </section>
      <CtaBand
        title="Revisemos las condiciones de tu aplicación"
        description="Comparte qué necesitas controlar o medir y qué equipos forman parte de tu sistema actual."
        href={quoteHref}
        label="Consultar esta solución"
      />
    </>
  );
}
