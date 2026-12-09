import { ArrowRight, Check, ChevronRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { company, whatsappLink } from "@/content/company";
import type { InquiryOption } from "@/lib/inquiry";
import { interestGroups } from "@/lib/inquiry-options";
import { InquiryForm } from "./inquiry-form";
import styles from "./inquiry.module.css";

export const inquiryPages = {
  contact: {
    crumb: "Contacto",
    title: "Hablemos de tu operación.",
    description: "Consulta sobre automatización, instrumentación, integración de sistemas o soporte para tu operación industrial.",
    image: "/images/about.webp",
    asideTitle: "¿En qué podemos ayudarte?",
    topics: [
      "Evaluar una necesidad de control o monitoreo.",
      "Orientar la selección de equipos industriales.",
      "Revisar una falla o una oportunidad de mejora.",
    ],
    action: { href: "/cotizacion", label: "Solicitar cotización" },
  },
  quote: {
    crumb: "Cotización",
    title: "Solicita una cotización.",
    description: "Cuéntanos el alcance de lo que necesitas cotizar. Con esa información podremos revisar los requerimientos de tu operación.",
    image: "/images/integration.webp",
    asideTitle: "Datos para definir el alcance",
    topics: [
      "Área o proceso que quieres intervenir.",
      "Equipos instalados y condiciones de operación.",
      "Plazos y ventanas de parada disponibles.",
    ],
    action: { href: "/servicios", label: "Explorar servicios" },
  },
} as const;

export function InquiryPage({ mode, initialInterest }: { mode: keyof typeof inquiryPages; initialInterest?: InquiryOption }) {
  const content = inquiryPages[mode];
  const { email, phone, address } = company.contact;
  const whatsapp = whatsappLink(initialInterest?.label);
  const hasContactDetails = email || phone || address || whatsapp;

  return (
    <>
      <section className={styles.hero} aria-labelledby="inquiry-title">
        <div className={styles.heroImage} aria-hidden="true">
          <Image src={content.image} alt="" fill sizes="(max-width: 650px) 100vw, 58vw" preload />
        </div>
        <div className={`container ${styles.heroInner}`}>
          <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
            <ol>
              <li><Link href="/">Inicio</Link></li>
              <li><ChevronRight size={13} aria-hidden="true" /><span aria-current="page">{content.crumb}</span></li>
            </ol>
          </nav>
          <h1 id="inquiry-title">{content.title}</h1>
          <p>{content.description}</p>
        </div>
      </section>

      <div className={styles.body}>
        <div className={`container ${styles.layout}`}>
          <InquiryForm key={initialInterest?.value ?? mode} quote={mode === "quote"} initialInterest={initialInterest} interestGroups={interestGroups} />

          <aside className={styles.aside} aria-labelledby="inquiry-aside-title">
            <div className={styles.asideContent}>
              <h2 id="inquiry-aside-title">{content.asideTitle}</h2>
              <ul className={styles.topics}>
                {content.topics.map((topic) => <li key={topic}><Check size={18} aria-hidden="true" />{topic}</li>)}
              </ul>
              <Link className={styles.textLink} href={content.action.href}>
                {content.action.label} <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>

            {hasContactDetails && (
              <div className={styles.contact}>
                <h3>Canales de contacto</h3>
                <ul>
                  {email && <li><Mail size={18} aria-hidden="true" /><a href={`mailto:${email}`}>{email}</a></li>}
                  {phone && <li><Phone size={18} aria-hidden="true" /><a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a></li>}
                  {address && <li><MapPin size={18} aria-hidden="true" /><span>{address}</span></li>}
                  {whatsapp && <li><MessageCircle size={18} aria-hidden="true" /><a href={whatsapp}>Escribir por WhatsApp</a></li>}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </>
  );
}
