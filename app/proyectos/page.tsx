import { notFound } from "next/navigation";
import { CatalogGrid, InteriorHero } from "@/components/interior";
import styles from "@/components/interior.module.css";
import { CtaBand, SectionHeading } from "@/components/site";
import { publishedProjects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

const title = "Proyectos";
const description = "Proyectos de ingeniería, automatización e integración de sistemas de Artax Automation.";

export function generateMetadata() {
  const featured = publishedProjects[0];
  if (!featured) notFound();

  return pageMetadata(title, description, "/proyectos", featured.image);
}

export default function ProjectsPage() {
  const featured = publishedProjects[0];
  if (!featured) notFound();

  return (
    <>
      <InteriorHero
        title={title}
        description={description}
        image={featured.image}
        alt={featured.alt}
        trail={[{ title }]}
      />
      <section className={`section ${styles.lightSection}`}>
        <div className="container">
          <SectionHeading title="Proyectos documentados" />
          <CatalogGrid items={publishedProjects} path="/proyectos" action="Ver proyecto" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
