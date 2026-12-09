import { ButtonLink } from "@/components/site";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Error 404</p>
        <h1 className="section-title">Página no encontrada</h1>
        <p className="section-description">Verifica la dirección o vuelve al inicio para seguir explorando.</p>
        <div className="mt-8"><ButtonLink href="/">Volver al inicio</ButtonLink></div>
      </div>
    </section>
  );
}
