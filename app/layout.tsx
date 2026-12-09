import type { Metadata } from "next";
import "@fontsource-variable/manrope/wght.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/site";
import { company } from "@/content/company";
import { navigation, quote } from "@/content/navigation";
import { siteOrigin } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteOrigin(),
  title: { default: company.name, template: `%s | ${company.name}` },
  description: company.description,
  applicationName: company.name,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <Header links={navigation} quote={quote} />
        <main id="contenido" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
