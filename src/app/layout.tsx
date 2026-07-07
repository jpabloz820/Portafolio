import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { profile } from "@/data/profile.data";
import { siteUrl } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} | ${profile.role}`,
  description:
    "Portafolio profesional de Juan Pablo Zapata Alvarez: desarrollo de software, automatizacion, APIs, observabilidad, documentos electronicos y asistentes con IA.",
  openGraph: {
    title: `${profile.name} | Portafolio profesional`,
    description:
      "Experiencia en desarrollo de software, automatizacion, APIs, observabilidad, documentos electronicos y asistentes internos con IA.",
    url: siteUrl,
    siteName: "Juan Pablo Zapata Alvarez",
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: "/images/juan-pablo-zapata-profile.webp",
        width: 1200,
        height: 1468,
        alt: "Juan Pablo Zapata Alvarez",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${profile.name} | Portafolio profesional`,
    description:
      "Desarrollador de software enfocado en herramientas internas, automatizacion y observabilidad.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
