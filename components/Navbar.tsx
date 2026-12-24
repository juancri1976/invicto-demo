"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const enlaces = [
    { href: "/catalogo", label: "Catálogo" },
    { href: "/crear", label: "Creá tu diseño", destacado: true },
    { href: "/tu-tienda", label: "Tu Tienda" },
    { href: "/futbol", label: "Fútbol" },
    { href: "/hockey", label: "Hockey" },
  ];

  return (
    <nav className="bg-invicto-dark text-white px-6 md:px-12 flex items-center justify-between relative z-50 border-b-2 border-black shadow-md h-20">
      
      {/* LOGO OFICIAL + LUCECITAS NAVIDEÑAS */}
      <Link
        href="/"
        onClick={() => setMenuAbierto(false)}
        className="relative flex items-center h-16 w-32 md:w-36 shrink-0 group"
      >
        <Image
          src="/images/logooficial.png"
          alt="Logo Invicto Oficial"
          fill
          className="object-contain object-left transition-transform duration-300 group-hover:scale-105"
          priority
        />

        {/* Guirnalda sutil sobre el logo (borrar en enero) */}
        <svg
          viewBox="0 0 140 34"
          aria-hidden="true"
          className="absolute -top-1 -left-1 w-[106%] h-auto pointer-events-none z-10 overflow-visible"
        >
          {/* Cable fino */}
          <path
            d="M 4 14 Q 38 2, 70 11 T 136 10"
            fill="none"
            stroke="#52525B"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Focos con halo de brillo */}
          {[
            { cx: 16, cy: 10, color: "#FDE047", delay: "0s" },
            { cx: 38, cy: 7, color: "#FF2BD6", delay: "0.4s" },
            { cx: 60, cy: 10, color: "#d4f8d7", delay: "0.8s" },
            { cx: 84, cy: 13, color: "#0d7c4e", delay: "0.2s" },
            { cx: 106, cy: 14, color: "#ff2b2b", delay: "0.6s" },
            { cx: 126, cy: 11, color: "#20617a", delay: "1s" },
          ].map((luz, i) => (
            <g key={i}>
              <circle
                cx={luz.cx}
                cy={luz.cy + 4}
                r="6.5"
                fill={luz.color}
                opacity="0.35"
                className="animate-pulse"
                style={{ animationDelay: luz.delay }}
              />
              <circle
                cx={luz.cx}
                cy={luz.cy + 4}
                r="2.8"
                fill={luz.color}
                className="animate-pulse"
                style={{ animationDelay: luz.delay }}
              />
            </g>
          ))}
        </svg>
      </Link>

      {/* Enlaces escritorio */}
      <div className="hidden md:flex items-center gap-8 font-poppins text-sm font-semibold uppercase tracking-wide">
        {enlaces.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={
              item.destacado
                ? "text-invicto-magenta border-b-2 border-invicto-magenta pb-1 hover:text-pink-400 transition-colors"
                : "hover:text-invicto-magenta transition-colors"
            }
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* Botón hamburguesa (solo celular) */}
      <button
        onClick={() => setMenuAbierto(!menuAbierto)}
        className="md:hidden p-2 rounded-lg text-white hover:text-invicto-magenta hover:bg-white/5 transition-colors cursor-pointer"
        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuAbierto}
      >
        {menuAbierto ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Menú desplegable celular */}
      {menuAbierto && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col px-6 py-4 divide-y divide-white/10 font-poppins text-sm font-semibold uppercase tracking-wide">
            {enlaces.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuAbierto(false)}
                className={
                  item.destacado
                    ? "py-4 text-invicto-magenta flex items-center justify-between"
                    : "py-4 text-white hover:text-invicto-magenta transition-colors"
                }
              >
                <span>{item.label}</span>
                {item.destacado && (
                  <span className="text-[10px] font-mono bg-invicto-magenta/15 border border-invicto-magenta/40 px-2 py-0.5 rounded-full">
                    3D
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}