import { notFound } from "next/navigation";
import { InteriorHero, LinkGrid, TechnicalLists } from "@/components/interior";
import styles from "@/components/interior.module.css";
import { CtaBand, SectionHeading } from "@/components/site";
import { applications } from "@/content/applications";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return pageMetadata(service.title, service.summary, `/servicios/${slug}`, service.image);
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const quoteHref = `/cotizacion?servicio=${service.slug}`;
  const applicationLinks = applications
    .filter((item) => service.applications.includes(item.slug))
    .map((item) => ({ ...item, href: `/aplicaciones#${item.slug}` }));
  const serviceLinks = services
    .filter((item) => service.related.includes(item.slug))
    .map((item) => ({ ...item, href: `/servicios/${item.slug}` }));

  return (
    <>
      <InteriorHero
        title={service.title}
        description={service.summary}
        image={service.image}
        alt={service.alt}
        trail={[{ title: "Servicios", href: "/servicios" }, { title: service.title }]}
        cta={{ href: quoteHref, label: "Cotizar este servicio" }}
      />
      <section className={`section ${styles.lightSection}`} aria-labelledby="service-scope">
        <div className="container">
          <div className={styles.readingGrid}>
            <h2 id="service-scope" className="section-title">Alcance del servicio</h2>
            <p>{service.scope}</p>
          </div>
          <TechnicalLists
            first={{ title: "Necesidades que puede atender", items: service.needs }}
            second={{ title: "Actividades y entregables", items: service.deliverables }}
          />
        </div>
      </section>
      <div className="section">
        <div className={`container ${styles.stack}`}>
          <section>
            <SectionHeading title="Aplicaciones relacionadas" />
            <LinkGrid items={applicationLinks} />
          </section>
          <section>
            <SectionHeading title="Servicios complementarios" />
            <LinkGrid items={serviceLinks} />
          </section>
        </div>
      </div>
      <CtaBand title={service.cta} href={quoteHref} label="Cotizar este servicio" />
    </>
  );
}
