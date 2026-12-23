"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, Building2 } from "lucide-react";
import StickyPageHeader from "../Components/StickyPageHeader";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

interface Accionista {
  id: string;
  nome: string;
  participacao: number;
  participacaoTexto: string;
  cor: string;
  descricao: string;
}

const accionistasData: Accionista[] = [
  {
    id: "bfa",
    nome: "Banco de Fomento Angola, S.A. (BFA)",
    participacao: 98.29,
    participacaoTexto: "98,29%",
    cor: "#E87722",
    descricao: "Accionista maioritário e instituição financeira de referência em Angola.",
  },
  {
    id: "bfa-gestao",
    nome: "BFA Gestão de Activos – SGOIC, S.A.",
    participacao: 1.67,
    participacaoTexto: "1,67%",
    cor: "#1C1F58",
    descricao: "Sociedade gestora de organismos de investimento colectivo do Grupo BFA.",
  },
  {
    id: "outros",
    nome: "Outros Accionistas",
    participacao: 0.04,
    participacaoTexto: "0,04%",
    cor: "#64748B",
    descricao: "Participações minoritárias residuais.",
  },
];

export default function EstruturaAccionistaSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
  <main>
    <Navbar />
    <section className="w-full bg-white py-12 md:py-20 font-sans relative">
      <StickyPageHeader title="Estrutura Accionista" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-[11px] tracking-wider uppercase text-gray-500 mb-6"
        >
          <Link
            href="/"
            className="font-bold text-[#333333] hover:text-[#E87722] transition-colors"
          >
            BFA PENSÕES
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="font-semibold text-gray-700">A BFA PENSÕES</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="font-semibold text-gray-700">
            GOVERNAÇÃO CORPORATIVA
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-400">ESTRUTURA ACCIONISTA</span>
        </nav>

        {/* Título e Subtítulo */}
        <div className="max-w-3xl">
          <h1 className="text-4xl lg:text-5xl font-bold text-[#333333] tracking-tight">
            Estrutura Accionista
          </h1>
          <p className="mt-3 text-base text-gray-600">
            Conheça a composição do capital social da BFA Pensões – SGFP, S.A.
          </p>
        </div>

        <div className="w-full h-[1px] bg-gray-200 my-10" />

        {/* Conteúdo Limpo em 2 Colunas Equilibradas (Sem foto genérica) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Esquerda: Gráfico Circular Limpo e Proporcional */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center bg-[#F6F3F0] rounded-[6px] p-8 sm:p-10">
            <div className="relative w-56 h-56 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                {/* Base cinza clara */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#E2E8F0"
                  strokeWidth="14"
                />
                {/* Fatia Maior: BFA S.A. (98,29%) */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#E87722"
                  strokeWidth={hoveredId === "bfa" ? "16" : "14"}
                  strokeDasharray="234.6 238.76"
                  className="transition-all duration-300"
                />
                {/* Fatia Secundária: BFA Gestão de Activos (1,67% + visibilidade mínima) */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#1C1F58"
                  strokeWidth={hoveredId === "bfa-gestao" ? "16" : "14"}
                  strokeDasharray="4.1 238.76"
                  strokeDashoffset="-234.6"
                  className="transition-all duration-300"
                />
              </svg>

              {/* Centro do Gráfico */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Grupo BFA
                </span>
                <span className="text-2xl font-bold text-[#333333] mt-0.5">
                  100%
                </span>
                <span className="text-[11px] text-gray-500">Capital Social</span>
              </div>
            </div>

            <p className="mt-6 text-xs text-center text-gray-600 max-w-xs leading-relaxed">
              Solidez institucional respaldada pelo Grupo Banco de Fomento
              Angola.
            </p>
          </div>

          {/* Direita: Detalhamento das Participações */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-base text-[#4A4A4A] mb-4">
              A estrutura accionista da BFA Pensões encontra-se distribuída da
              seguinte forma:
            </p>

            <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
              {accionistasData.map((item) => (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="py-5 transition-colors hover:bg-gray-50/70 px-2 rounded"
                >
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.cor }}
                      />
                      <h2 className="text-base font-bold text-[#333333]">
                        {item.nome}
                      </h2>
                    </div>

                    <span className="text-lg font-bold text-[#1C1F58] shrink-0">
                      {item.participacaoTexto}
                    </span>
                  </div>

                  {/* Barra de progresso sutil */}
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden my-2.5">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(item.participacao, 1.5)}%`,
                        backgroundColor: item.cor,
                      }}
                    />
                  </div>

                  <p className="text-sm text-gray-600">{item.descricao}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center gap-2.5 text-xs text-gray-500">
              <Building2 className="w-4 h-4 text-[#E87722] shrink-0" />
              <span>
                Entidade supervisionada pela ARSEG – Agência Angolana de
                Regulação e Supervisão de Seguros.
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
    
        <Footer/>
    </main>
  );
}
