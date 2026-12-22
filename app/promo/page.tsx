"use client";

import Navbar from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Trophy, CalendarCheck, ShieldCheck, Sparkles } from "lucide-react";

export default function PromoTemporada2027Page() {
  const contactarWhatsApp = () => {
    const numeroDeVentas = "549XXXXXXXXX"; // <-- REEMPLAZÁ CON TU WHATSAPP
    const texto = encodeURIComponent(
      "¡Hola Invicto! Vengo de la web y quiero consultar para reservar la indumentaria de la TEMPORADA 2027 para mi club."
    );
    window.open(`https://wa.me/${numeroDeVentas}?text=${texto}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-poppins pb-20">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-12 py-12 relative z-10">
        {/* ENCABEZADO */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-teal-400/10 border border-teal-400/30 text-teal-300 px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-widest mb-5">
            <CalendarCheck size={14} />
            Pretemporada Abierta
          </div>
          <h1 className="font-oswald text-5xl md:text-7xl font-black uppercase tracking-tight leading-none mb-4">
            TEMPORADA <span className="text-teal-400">2027</span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            Tu club, tus colores. Vestí tu pasión con indumentaria profesional sublimada y asegurá fecha de entrega antes del inicio del torneo.
          </p>
        </div>

        {/* SPLIT LAYOUT */}
        <div className="flex flex-col lg:flex-row gap-8 items-stretch">
          
          {/* COLUMNA IZQUIERDA: IMAGEN 2027.JPG */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="relative w-full max-w-lg aspect-[4/5] rounded-3xl overflow-hidden border border-teal-400/25 shadow-[0_0_45px_rgba(45,212,191,0.15)] bg-black group">
              <Image
                src="/images/2027.png"
                alt="Invicto Temporada 2027 - Tu club, tus colores"
                fill
                className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                priority
              />
            </div>
          </div>

          {/* COLUMNA DERECHA: PROPUESTA + CONTACTO */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6 justify-between">
            
            {/* Beneficios Temporada 2027 */}
            <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-10 space-y-7 flex-1">
              <h2 className="font-oswald text-3xl font-bold uppercase text-white">
                Equipá a tu plantel completo
              </h2>

              <div className="flex gap-4 items-start">
                <div className="w-11 h-11 rounded-2xl bg-teal-400/10 border border-teal-400/20 text-teal-400 flex items-center justify-center flex-shrink-0">
                  <Trophy size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white mb-1">
                    Prioridad de producción
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Reservando en pretemporada asegurás tu lugar en fábrica para llegar con toda la indumentaria lista a la primera fecha.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-11 h-11 rounded-2xl bg-teal-400/10 border border-teal-400/20 text-teal-400 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white mb-1">
                    Personalización sin límites
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Escudos, sponsors, nombres, números y moldería profesional Dry-Fit para todas las categorías del club.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/crear"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-invicto-magenta hover:text-pink-400 transition-colors"
                >
                  <Sparkles size={16} />
                  ¿Querés ir probando colores? Entrá al Laboratorio 3D →
                </Link>
              </div>
            </div>

            {/* CAJA DE CONTACTO WHATSAPP */}
            <div className="bg-gradient-to-br from-teal-500/15 via-[#0f0f0f] to-black border border-teal-400/30 rounded-3xl p-8 md:p-10 text-center shadow-2xl relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-44 h-44 bg-teal-400/15 rounded-full blur-3xl pointer-events-none" />

              <h3 className="font-oswald text-2xl md:text-3xl font-bold uppercase text-white mb-3 relative z-10">
                Reservá tu fecha 2027
              </h3>
              <p className="text-gray-300 text-sm mb-7 max-w-md mx-auto relative z-10">
                Escribinos ahora para cotizar camisetas, conjuntos de viaje y equipamiento completo para tu institución.
              </p>

              <button
                onClick={contactarWhatsApp}
                className="w-full bg-teal-400 hover:bg-teal-300 text-black font-oswald font-bold text-xl py-4 px-6 rounded-xl transition-all duration-300 shadow-[0_0_25px_rgba(45,212,191,0.35)] hover:shadow-[0_0_35px_rgba(45,212,191,0.55)] flex items-center justify-center gap-3 uppercase cursor-pointer relative z-10"
              >
                <MessageCircle size={24} />
                Contactar por WhatsApp
              </button>

              <span className="block mt-4 text-[11px] text-gray-500 font-mono uppercase tracking-widest relative z-10">
                Atención directa para clubes y equipos
              </span>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}