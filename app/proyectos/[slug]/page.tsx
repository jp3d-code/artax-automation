import { notFound } from "next/navigation";
import { InteriorHero, LinkGrid, TechnicalLists } from "@/components/interior";
import styles from "@/components/interior.module.css";
import { CtaBand, SectionHeading } from "@/components/site";
import { publishedProjects } from "@/content/projects";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return publishedProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = publishedProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  return pageMetadata(project.title, project.summary, `/proyectos/${slug}`, project.image);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = publishedProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  const serviceLinks = services
    .filter((item) => project.services.includes(item.slug))
    .map((item) => ({ ...item, href: `/servicios/${item.slug}` }));

  return (
    <>
      <InteriorHero
        title={project.title}
        description={project.summary}
        image={project.image}
        alt={project.alt}
        trail={[{ title: "Proyectos", href: "/proyectos" }, { title: project.title }]}
        eyebrow={project.industry}
        cta={{ href: "/cotizacion", label: "Solicitar cotización" }}
      />
      <section className={`section ${styles.lightSection}`} aria-labelledby="project-context">
        <div className="container">
          <div className={styles.readingGrid}>
            <h2 className="section-title" id="project-context">Contexto</h2>
            <p>{project.situation}</p>
          </div>
          <TechnicalLists
            first={{ title: "Alcance", items: project.scope }}
            second={{ title: "Resultados", items: project.results }}
          />
        </div>
      </section>
      {serviceLinks.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHeading title="Servicios relacionados" />
            <LinkGrid items={serviceLinks} />
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
