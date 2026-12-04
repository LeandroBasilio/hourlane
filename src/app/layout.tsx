import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "./globals.css";

export const dynamic = "force-dynamic";

const isPublic = process.env.SITE_LAUNCH_READY === "true";

const title = "Hourlane — Kundengewinnung, CRM & ROI-Strategie";
const description =
  "Hourlane verbindet Performance-Marketing, CRM-Implementierung und monatliche Wirtschaftlichkeitsanalyse. Für Unternehmen, die Anfragen in Aufträge verwandeln.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s | Hourlane",
  },
  description,
  robots: { index: isPublic, follow: isPublic },
  openGraph: {
    title,
    description,
    locale: "de_DE",
    type: "website",
    siteName: "Hourlane",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>
        <a className="skip-link" href="#main">
          Zum Inhalt springen
        </a>
        {children}
      </body>
    </html>
  );
}
