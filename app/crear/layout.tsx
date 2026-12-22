import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Diseñá Camisetas Deportivas Personalizadas Online",
  description:
    "Usá nuestro configurador 3D interactivo para diseñar las camisetas sublimadas de tu club en tiempo real. Elegí colores, tramas, escudos, sponsors y talles.",
  alternates: {
    canonical: "/crear",
  },
};

export default function CrearLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}