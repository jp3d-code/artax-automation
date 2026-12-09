import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { CheckList, InteriorHero } from "@/components/interior";
import styles from "@/components/interior.module.css";
import { CtaBand, TextLink } from "@/components/site";
import { applications } from "@/content/applications";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const title = "Aplicaciones industriales";
const description = "Escenarios ilustrativos para explorar cómo el control, la medición y la integración pueden responder a necesidades de distintos procesos.";
const image = "/images/manufacturing.webp";

export const metadata = pageMetadata(title, description, "/aplicaciones", image);

export default function ApplicationsPage() {
  return (
    <>
      <InteriorHero
        title={title}
        description={description}
        image={image}
        alt="Estaciones de trabajo en una línea de manufactura"
        trail={[{ title: "Aplicaciones" }]}
        eyebrow="Soluciones por sector"
      />
      <div className={`section ${styles.lightSection}`}>
        <div className={`container ${styles.stack}`}>
          <nav className={styles.sectorNav} aria-label="Sectores industriales">
            <ul>
              {applications.map(({ slug, title }) => (
                <li key={slug}>
                  <a href={`#${slug}`}>
                    {title}<ArrowDownRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {applications.map((application) => {
            const related = services.find((service) => service.slug === application.service);

            return (
              <section
                id={application.slug}
                key={application.slug}
                className={styles.application}
                aria-labelledby={`${application.slug}-title`}
              >
                <div className={styles.applicationMedia}>
                  <Image
                    src={application.image}
                    alt={application.alt}
                    fill
                    sizes="(max-width: 800px) calc(100vw - 40px), (max-width: 1280px) 45vw, 570px"
                  />
                </div>
                <div>
                  <h2 id={`${application.slug}-title`}>{application.title}</h2>
                  <h3>{application.scenario}</h3>
                  <p>{application.approach}</p>
                  <CheckList items={application.needs} />
                  {related && (
                    <TextLink href={`/servicios/${related.slug}`}>
                      Ver {related.title.toLocaleLowerCase("es")}
                    </TextLink>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
      <CtaBand
        title="Exploremos qué necesita tu proceso"
        description="Describe el sistema actual, las variables que necesitas controlar y qué esperas mejorar."
      />
    </>
  );
}
