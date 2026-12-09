import { ArrowRight, Check, Cpu, Factory, PanelsTopLeft, Radio } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CatalogIcon } from "@/components/catalog-icon";
import { ButtonLink, CtaBand, SectionHeading, TextLink } from "@/components/site";
import { applications } from "@/content/applications";
import { approach, hero, processSteps, technicalFocus } from "@/content/home";
import { quote } from "@/content/navigation";
import { products } from "@/content/products";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import styles from "./home.module.css";

export const metadata = pageMetadata("Artax Automation | Ingeniería y automatización industrial", hero.description, "/");

const disciplines = [
  { label: "Control e instrumentación", href: "/servicios/instrumentacion-y-control", icon: Radio },
  { label: "Tableros e integración", href: "/servicios/ingenieria-de-tableros", icon: PanelsTopLeft },
  { label: "Aplicaciones industriales", href: "/aplicaciones", icon: Factory },
];

const selectedProducts = ["controladores-y-modulos", "sensores-e-instrumentacion", "variadores-y-accionamientos"];

export default function Home() {
  return (
    <>
      <section className={`hero ${styles.hero}`}>
        <Image
          src={hero.image}
          alt={hero.alt}
          fill
          sizes="100vw"
          preload
          fetchPriority="high"
          className={styles.heroPhoto}
        />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1>{hero.title.map((line, index) => <span key={line}>{index > 0 && " "}{line}</span>)}</h1>
            <p className={styles.heroDescription}>{hero.description}</p>
            <div className={styles.heroActions}>
              <ButtonLink href={quote.href}>{quote.label}</ButtonLink>
              <ButtonLink href="/servicios" variant="outline">Explorar servicios</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <nav className={`on-dark ${styles.disciplines}`} aria-label="Accesos a soluciones">
        <div className={`container ${styles.disciplineGrid}`}>
          {disciplines.map(({ label, href, icon: Icon }) => (
            <Link key={href} href={href} className={styles.discipline}>
              <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
              <span>{label}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </nav>

      <section className="section">
        <div className={`container ${styles.aboutGrid}`}>
          <figure className={styles.aboutFigure}>
            <div className={styles.aboutPhoto}>
              <Image src={approach.image} alt={approach.alt} fill sizes="(min-width: 1000px) 47vw, (min-width: 700px) 50vw, 100vw" />
            </div>
            <figcaption>Imagen ilustrativa</figcaption>
          </figure>
          <div className={styles.aboutCopy}>
            <SectionHeading eyebrow="Nosotros" title={approach.title} description={approach.description} />
            <p>{approach.secondParagraph}</p>
            <TextLink href="/nosotros">Conoce nuestro enfoque</TextLink>
          </div>
        </div>
      </section>

      <section className={`section ${styles.services}`} id="servicios">
        <div className="container">
          <div className={styles.sectionTop}>
            <SectionHeading eyebrow="Servicios" title="Soluciones para cada etapa del control industrial" />
            <TextLink href="/servicios">Ver todos los servicios</TextLink>
          </div>
          <ul className={styles.servicesGrid}>
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/servicios/${service.slug}`} className={styles.serviceCard}>
                  <div className={styles.serviceTop}>
                    <span className={styles.cardIcon}><CatalogIcon name={service.icon} /></span>
                    <ArrowRight className={styles.serviceArrow} size={21} aria-hidden="true" />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`section on-dark ${styles.industries}`}>
        <div className="container">
          <div className={styles.sectionTop}>
            <SectionHeading
              eyebrow="Aplicaciones industriales"
              title="Control y monitoreo en planta"
              description="Explora escenarios ilustrativos de automatización en cinco sectores."
            />
            <TextLink href="/aplicaciones">Explorar aplicaciones</TextLink>
          </div>
          <ul className={styles.industryGrid}>
            {applications.map((application) => (
              <li key={application.slug}>
                <Link href={`/aplicaciones#${application.slug}`} className={styles.industryCard}>
                  <Image
                    src={application.image}
                    alt={application.alt}
                    fill
                    sizes="(min-width: 1000px) 40vw, (min-width: 600px) 45vw, 100vw"
                  />
                  <div className={styles.industryText}>
                    <h3>{application.title}</h3>
                    <p>{application.summary}</p>
                  </div>
                  <span className={styles.industryArrow}><ArrowRight size={18} aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Forma de trabajo" title="Del diagnóstico a la puesta en marcha" />
          <ol className={styles.processGrid}>
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <span className={styles.stepNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`section ${styles.products}`}>
        <div className="container">
          <div className={styles.sectionTop}>
            <SectionHeading eyebrow="Productos y soluciones" title="Equipos para medir, controlar y accionar" />
            <TextLink href="/productos">Ver el catálogo</TextLink>
          </div>
          <ul className={styles.productGrid}>
            {selectedProducts.map((slug) => products.find((item) => item.slug === slug)).filter((item) => item !== undefined).map((product) => (
              <li key={product.slug}>
                <Link href={`/productos/${product.slug}`} className={styles.productCard}>
                  <div className={styles.productPhoto}>
                    <Image src={product.image} alt={product.alt} fill sizes="(min-width: 950px) 30vw, (min-width: 650px) 45vw, 100vw" />
                  </div>
                  <div className={styles.productText}>
                    <h3>{product.title}</h3>
                    <ArrowRight size={23} aria-hidden="true" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`section ${styles.technical}`}>
        <div className={`container ${styles.technicalGrid}`}>
          <div className={`on-dark ${styles.technicalVisual}`}>
            <Image src="/images/integration.webp" alt="Panel de operación y tableros eléctricos en un entorno industrial" fill sizes="(min-width: 850px) 43vw, 100vw" />
            <div>
              <Cpu size={31} strokeWidth={1.5} aria-hidden="true" />
              <p>Enfoque técnico</p>
              <h2>Un sistema que tu equipo pueda operar y mantener</h2>
            </div>
          </div>
          <ul className={styles.technicalList}>
            {technicalFocus.map((point) => (
              <li key={point.title}>
                <span className={styles.check}><Check size={17} strokeWidth={2.2} aria-hidden="true" /></span>
                <div><h3>{point.title}</h3><p>{point.description}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
