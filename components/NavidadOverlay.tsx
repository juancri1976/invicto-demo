"use client";

import { Sparkles } from "lucide-react";

export function BarraNavidad() {
  return (
    <div className="w-full bg-gradient-to-r from-[#0A0A0A] via-[#1a1408] to-[#0A0A0A] border-b border-amber-400/20 text-amber-200 py-2 px-4 text-center relative z-50">
      <p className="font-poppins text-[11px] md:text-xs tracking-wider uppercase flex items-center justify-center gap-2">
        <Sparkles size={13} className="text-amber-400 animate-pulse flex-shrink-0" />
        <span>
          Felices Fiestas de parte de <strong className="text-white">INVICTO</strong> — Reservá la temporada 2027 de tu club
        </span>
        <Sparkles size={13} className="text-amber-400 animate-pulse flex-shrink-0" />
      </p>
    </div>
  );
}

export function NieveSutil() {
  // 18 partículas livianas en posiciones fijas para no afectar rendimiento
  const copos = [
    { left: "5%", delay: "0s", dur: "12s", size: "w-1 h-1" },
    { left: "12%", delay: "3s", dur: "15s", size: "w-1.5 h-1.5" },
    { left: "20%", delay: "1s", dur: "11s", size: "w-1 h-1" },
    { left: "28%", delay: "5s", dur: "16s", size: "w-1 h-1" },
    { left: "36%", delay: "2s", dur: "13s", size: "w-1.5 h-1.5" },
    { left: "44%", delay: "6s", dur: "14s", size: "w-1 h-1" },
    { left: "52%", delay: "0.5s", dur: "12s", size: "w-1 h-1" },
    { left: "60%", delay: "4s", dur: "17s", size: "w-1.5 h-1.5" },
    { left: "68%", delay: "1.5s", dur: "13s", size: "w-1 h-1" },
    { left: "76%", delay: "7s", dur: "15s", size: "w-1 h-1" },
    { left: "84%", delay: "2.5s", dur: "11s", size: "w-1.5 h-1.5" },
    { left: "92%", delay: "4.5s", dur: "14s", size: "w-1 h-1" },
  ];

  return (
    <>
      <style jsx global>{`
        @keyframes caer-suave {
          0% {
            transform: translateY(-10vh) translateX(0);
            opacity: 0;
          }
          15% {
            opacity: 0.45;
          }
          85% {
            opacity: 0.35;
          }
          100% {
            transform: translateY(105vh) translateX(20px);
            opacity: 0;
          }
        }
        .copo-invicto {
          animation-name: caer-suave;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>

      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden z-30"
      >
        {copos.map((c, i) => (
          <span
            key={i}
            style={{
              left: c.left,
              animationDelay: c.delay,
              animationDuration: c.dur,
            }}
            className={`copo-invicto absolute -top-4 rounded-full bg-white/70 shadow-[0_0_6px_rgba(255,255,255,0.6)] ${c.size}`}
          />
        ))}
      </div>
    </>
  );
}