import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { company, whatsappLink } from "@/content/company";
import { navigation, quote } from "@/content/navigation";
import { services } from "@/content/services";
import { Logo } from "./logo";

export function ButtonLink({ href, children, variant = "primary", className = "" }: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light";
  className?: string;
}) {
  return (
    <Link href={href} className={`button button-${variant} ${className}`}>
      {children}<ArrowUpRight size={18} aria-hidden="true" />
    </Link>
  );
}

export function SectionHeading({ eyebrow, title, description, className = "" }: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={`section-heading ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="text-link">{children}<ArrowRight size={18} aria-hidden="true" /></Link>;
}

export function CtaBand({
  title = "Conversemos sobre tu próximo proyecto.",
  description = "Cuéntanos qué necesitas medir, controlar o integrar y definamos el alcance de la solución.",
  href = quote.href,
  label = quote.label,
}: { title?: string; description?: string; href?: string; label?: string }) {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <ButtonLink href={href} variant="light">{label}</ButtonLink>
      </div>
    </section>
  );
}

export function Footer() {
  const { email, phone, address } = company.contact;
  const chat = whatsappLink();

  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand-link" aria-label="Artax Automation · Inicio"><Logo /></Link>
            <p>{company.description}</p>
          </div>
          <div>
            <h2>Explorar</h2>
            <ul>{navigation.filter((item) => item.href !== "/").map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Servicios</h2>
            <ul>{services.map((service) => <li key={service.slug}><Link href={`/servicios/${service.slug}`}>{service.title}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Contacto</h2>
            <ul>
              <li><Link href={quote.href} className="footer-quote">{quote.label}<ArrowUpRight size={16} aria-hidden="true" /></Link></li>
              {email && <li><a href={`mailto:${email}`}><Mail size={16} aria-hidden="true" />{email}</a></li>}
              {phone && <li><a href={`tel:${phone.replace(/[^+\d]/g, "")}`}><Phone size={16} aria-hidden="true" />{phone}</a></li>}
              {address && <li><span><MapPin size={16} aria-hidden="true" />{address}</span></li>}
              {chat && <li><a href={chat}><MessageCircle size={16} aria-hidden="true" />WhatsApp</a></li>}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getUTCFullYear()} {company.name}</p>
          {company.links.length > 0 && (
            <ul aria-label="Otros enlaces">{company.links.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          )}
        </div>
      </div>
    </footer>
  );
}
