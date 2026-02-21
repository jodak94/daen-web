import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
