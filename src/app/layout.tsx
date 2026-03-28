import type { Metadata } from "next";
import { Figtree, DM_Sans } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DAEN Lab — Laboratorio de Análisis Clínicos",
  description:
    "DAEN Lab: análisis clínicos de alta precisión. Hemograma, bioquímica, microbiología, hormonas y más. Resultados confiables para tu salud.",
  keywords: "laboratorio análisis clínicos, hemograma, bioquímica, análisis de sangre, DAEN Lab",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${figtree.variable} ${dmSans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
