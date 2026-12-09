import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { CatalogIcon } from "@/components/catalog-icon";
import { ButtonLink } from "@/components/site";
import styles from "./interior.module.css";

interface Crumb {
  title: string;
  href?: string;
}

interface InteriorHeroProps {
  title: string;
  description: string;
  image: string;
  alt: string;
  trail: readonly Crumb[];
  eyebrow?: string;
  cta?: { href: string; label: string };
}

export function InteriorHero({
  title,
  description,
  image,
  alt,
  trail,
  eyebrow,
  cta,
}: InteriorHeroProps) {
  const breadcrumbs: readonly Crumb[] = [{ title: "Inicio", href: "/" }, ...trail];

  return (
    <div className={`on-dark ${styles.hero}`}>
      <div className={`container ${styles.heroInner}`}>
        <nav className={styles.breadcrumbs} aria-label="Ruta de navegación">
          <ol>
            {breadcrumbs.map((item, index) => (
              <li key={item.title}>
                {index > 0 && <ChevronRight size={14} aria-hidden="true" />}
                {item.href ? (
                  <Link href={item.href}>{item.title}</Link>
                ) : (
                  <span aria-current="page">{item.title}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1>{title}</h1>
            <p className={styles.heroDescription}>{description}</p>
            {cta && <ButtonLink href={cta.href}>{cta.label}</ButtonLink>}
          </div>
          <div className={styles.heroMedia}>
            <Image
              src={image}
              alt={alt}
              fill
              preload
              sizes="(max-width: 800px) calc(100vw - 40px), (max-width: 1280px) 45vw, 570px"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export interface CatalogItem {
  slug: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  icon?: string;
}

interface CatalogGridProps {
  items: readonly CatalogItem[];
  path: string;
  action: string;
}

export function CatalogGrid({ items, path, action }: CatalogGridProps) {
  return (
    <div className={styles.catalogGrid}>
      {items.map((item) => (
        <Link className={styles.catalogCard} key={item.slug} href={`${path}/${item.slug}`}>
          <div className={styles.cardMedia}>
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 575px) calc(100vw - 40px), (max-width: 950px) 46vw, (max-width: 1280px) 30vw, 400px"
            />
          </div>
          <div className={styles.cardContent}>
            {item.icon && (
              <span className={styles.cardIcon}><CatalogIcon name={item.icon} size={24} /></span>
            )}
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <span className={styles.cardAction}>
              {action}<ArrowRight size={18} aria-hidden="true" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function TechnicalLists({
  first,
  second,
}: {
  first: { title: string; items: readonly string[] };
  second: { title: string; items: readonly string[] };
}) {
  return (
    <div className={styles.technicalGrid}>
      {[first, second].map(({ title, items }) => (
        <section key={title} className={styles.technicalCard}>
          <h2>{title}</h2>
          <CheckList items={items} />
        </section>
      ))}
    </div>
  );
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className={styles.checkList}>
      {items.map((item) => (
        <li key={item}>
          <Check size={19} strokeWidth={2} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

interface LinkItem {
  href: string;
  title: string;
  summary: string;
}

export function LinkGrid({ items }: { items: readonly LinkItem[] }) {
  return (
    <div className={styles.linkGrid}>
      {items.map((item) => (
        <Link key={item.href} className={styles.linkCard} href={item.href}>
          <h3>{item.title}</h3>
          <p>{item.summary}</p>
          <ArrowRight size={19} aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}
