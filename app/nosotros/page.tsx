import Image from "next/image";
import { ClipboardCheck, MessagesSquare, Workflow } from "lucide-react";
import { InteriorHero } from "@/components/interior";
import styles from "@/components/interior.module.css";
import { CtaBand, SectionHeading } from "@/components/site";
import { company } from "@/content/company";
import { pageMetadata } from "@/lib/seo";

const title = "Ingeniería cerca de la operación";
const description = "En Artax Automation partimos del proceso y de las personas que lo operan para definir cómo deben trabajar juntos el control, la instrumentación y la supervisión.";
const image = "/images/about.webp";

export const metadata = pageMetadata("Nosotros", description, "/nosotros", image);

const principles = [
  {
    title: "Acordar antes de diseñar",
    description: "Revisamos con ingeniería, operaciones y mantenimiento las condiciones de uso, las interfaces y la forma de comprobar que la solución satisface el alcance.",
    icon: MessagesSquare,
  },
  {
    title: "Diseñar para integrar",
    description: "Identificamos qué necesita comunicarse, qué señales intercambia y cómo debe comportarse el sistema en los diferentes modos de operación.",
    icon: Workflow,
  },
  {
    title: "Documentar para operar",
    description: "Definimos desde el inicio los planos, respaldos y registros de prueba que las personas a cargo necesitarán después de la puesta en marcha.",
    icon: ClipboardCheck,
  },
];

export default function AboutPage() {
  return (
    <>
      <InteriorHero
        title={title}
        description={description}
        image={image}
        alt="Escena ilustrativa de dos técnicos inspeccionando un gabinete de control"
        trail={[{ title: "Nosotros" }]}
        eyebrow={company.name}
        cta={{ href: "/servicios", label: "Explorar servicios" }}
      />
      <section className={`section ${styles.lightSection}`} aria-labelledby="about-focus">
        <div className="container">
          <div className={styles.readingGrid}>
            <h2 className="section-title" id="about-focus">Del proceso a la solución</h2>
            <div className={styles.readingCopy}>
              <p>Entender cómo funciona una instalación empieza por hablar con quienes la conocen. El levantamiento reúne señales, equipos, secuencias de trabajo y restricciones. Con esa información definimos el problema, los límites de la integración y los criterios de aceptación.</p>
              <p>Esta forma de trabajo ayuda a acordar qué se entrega, cómo se prueba y qué necesita el personal para operar y mantener la solución. El alcance se construye con el cliente y se revisa cuando cambian las condiciones del proyecto.</p>
            </div>
          </div>
          <div className={styles.valueGrid}>
            {principles.map(({ title, description, icon: Icon }) => (
              <article className={styles.valueCard} key={title}>
                <Icon className={styles.valueIcon} size={30} strokeWidth={1.6} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      {company.team.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHeading title="Nuestro equipo" />
            <div className={styles.peopleGrid}>
              {company.team.map((member) => (
                <article className={styles.peopleCard} key={member.name}>
                  {member.image && (
                    <div className={styles.peopleImage}>
                      <Image src={member.image} alt={member.name} fill sizes="(max-width: 575px) 90vw, 390px" />
                    </div>
                  )}
                  <div>
                    <h3>{member.name}</h3>
                    <p className={styles.peopleRole}>{member.role}</p>
                    {member.description && <p>{member.description}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      {company.facilities.length > 0 && (
        <section className={`section ${styles.lightSection}`}>
          <div className="container">
            <SectionHeading title="Nuestras instalaciones" />
            <div className={styles.peopleGrid}>
              {company.facilities.map((facility) => (
                <article className={styles.peopleCard} key={facility.name}>
                  {facility.image && (
                    <div className={styles.peopleImage}>
                      <Image src={facility.image} alt={facility.name} fill sizes="(max-width: 575px) 90vw, 390px" />
                    </div>
                  )}
                  <div>
                    <h3>{facility.name}</h3>
                    <p>{facility.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand
        title="Conversemos sobre tu próximo proyecto"
        description="Podemos empezar con una descripción del proceso, el objetivo y las condiciones del sitio."
      />
    </>
  );
}
