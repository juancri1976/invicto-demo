import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Camisetas e Indumentaria de Fútbol Personalizada para Clubes",
  description:
    "Fabricamos camisetas de fútbol sublimadas, shorts, medias, indumentaria de arquero y conjuntos para clubes y equipos. Telas Dry-Fit, reposición sin mínimos y envíos a toda Argentina.",
  alternates: {
    canonical: "/futbol",
  },
};

export default function FutbolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}