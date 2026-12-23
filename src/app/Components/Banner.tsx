"use client";

import React from "react";
import Link from "next/link";

export default function BannerDuploSection() {
  return (
    <section className="w-full relative overflow-hidden">
      {/* Fundo dividido 50% Laranja / 50% Azul Marinho no Desktop */}
      <div className="hidden lg:grid lg:grid-cols-2 absolute inset-0 pointer-events-none">
        <div className="bg-gradient-to-br from-[#F28522] to-[#E87722]" />
        <div className="bg-[#1C1F58]" />
      </div>

      {/* Conteúdo Alinhado ao Container Global (max-w-7xl) */}
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">
        {/* BLOCO ESQUERDO: LARANJA */}
        <div className="bg-gradient-to-br from-[#F28522] to-[#E87722] lg:bg-none px-6 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-between text-white">
          <div className="max-w-md">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold leading-[1.2] tracking-tight">
              Reforma tranquila, investimento inteligente
            </h2>
            <p className="mt-6 text-base text-white/95 leading-relaxed">
              Planifique o seu futuro hoje, investe com tranquilidade para
              atender as necessidades de educação e reforma.
            </p>
          </div>

          <div className="mt-10">
            <Link
              href="#simulador"
              className="inline-block bg-white hover:bg-gray-50 text-[#E87722] text-xs font-bold tracking-wider uppercase px-6 py-3.5 rounded-[4px] shadow-sm transition-all"
            >
              DESCUBRA OS FUNDOS ABERTOS
            </Link>
          </div>
        </div>

        {/* BLOCO DIREITO: AZUL MARINHO */}
        <div className="bg-[#1C1F58] lg:bg-none px-6 md:px-12 lg:pl-16 lg:pr-16 py-16 md:py-24 flex flex-col justify-between text-white">
          <div className="max-w-md">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold leading-[1.2] tracking-tight">
              Gestão personalizada de poupanças
            </h2>
            <p className="mt-6 text-base text-white/90 leading-relaxed">
              Na BFA Pensões, sabemos que as poupanças de hoje devidamente
              geridas e potenciadas fazem toda a diferença amanhã. Portanto,
              somos o parceiro certo vocacionada ajudar empresas e trabalhadores
              a potenciar poupanças de reforma.
            </p>
          </div>

          <div className="mt-10">
            <Link
              href="#pre-adesao"
              className="inline-block bg-white hover:bg-gray-50 text-[#E87722] text-xs font-bold tracking-wider uppercase px-6 py-3.5 rounded-[4px] shadow-sm transition-all"
            >
              DESCUBRA OS FUNDOS FECHADOS
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
