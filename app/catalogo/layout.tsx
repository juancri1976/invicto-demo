import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catálogo de Indumentaria Deportiva Personalizada",
  description:
    "Explorá el catálogo de indumentaria deportiva personalizada para clubes y equipos: camisetas y conjuntos sublimados de fútbol, básquet, vóley, hockey, entrenamiento y streetwear.",
  alternates: {
    canonical: "/catalogo",
  },
};

export default function CatalogoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}