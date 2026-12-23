"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, User, ShoppingCart } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-invicto-dark text-white px-6 md:px-12 flex items-center justify-between relative z-40 border-b-2 border-black shadow-md h-20">
      
      {/* LOGO OFICIAL + LUCECITAS NAVIDEÑAS */}
      <Link
        href="/"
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

      {/* Enlaces centrales */}
      <div className="hidden md:flex items-center gap-8 font-poppins text-sm font-semibold uppercase tracking-wide">
        <Link href="/catalogo" className="hover:text-invicto-magenta transition-colors">
          Catálogo
        </Link>
        <Link href="/crear" className="text-invicto-magenta border-b-2 border-invicto-magenta pb-1">
          Creá tu diseño
        </Link>
        <Link href="/tu-tienda" className="hover:text-invicto-magenta transition-colors">
          Tu Tienda
        </Link>
        <Link href="/futbol" className="hover:text-invicto-magenta transition-colors">
          Fútbol
        </Link>
        <Link href="/hockey" className="hover:text-invicto-magenta transition-colors">
          Hockey
        </Link>
      </div>

      {/* Iconos de acción derecha */}
      <div className="flex items-center gap-6 shrink-0">
        <button className="hover:text-invicto-magenta transition-colors cursor-pointer" aria-label="Buscar">
          <Search size={20} />
        </button>
        <button className="hover:text-invicto-magenta transition-colors cursor-pointer" aria-label="Perfil de usuario">
          <User size={20} />
        </button>
        <button className="hover:text-invicto-magenta transition-colors cursor-pointer relative" aria-label="Carrito de compras">
          <ShoppingCart size={20} />
          <span className="absolute -top-1.5 -right-1.5 bg-invicto-magenta text-invicto-dark font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
            0
          </span>
        </button>
      </div>
      
    </nav>
  );
}