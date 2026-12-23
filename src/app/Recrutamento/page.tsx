"use client";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import {
  Lightbulb,
  BarChart3,
  UserCheck,
  Landmark,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import StickyPageHeader from "../Components/StickyPageHeader";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const pilaresCarreira = [
  {
    label: "Inovação",
    icon: <Lightbulb className="w-5 h-5 text-gray-700" strokeWidth={1.5} />,
  },
  {
    label: "Transparência",
    icon: <BarChart3 className="w-5 h-5 text-gray-700" strokeWidth={1.5} />,
  },
  {
    label: "Proximidade",
    icon: <UserCheck className="w-5 h-5 text-gray-700" strokeWidth={1.5} />,
  },
  {
    label: "Fortaleza",
    icon: <Landmark className="w-5 h-5 text-gray-700" strokeWidth={1.5} />,
  },
];

export default function RecrutamentoSection() {
  return (
    <main>
      <Navbar />
    <section className="w-full bg-white py-12 md:py-20 font-sans relative">
      <StickyPageHeader title="Recrutamento BFA Pensões" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* COLUNA ESQUERDA: Foto Fixa */}
          <div className="lg:col-span-5 lg:sticky lg:top-36">
            <div className="w-full h-[380px] sm:h-[460px] lg:h-[520px] overflow-hidden bg-gray-100">
              <Image
                height={520}
                width={520}
                src="/images/recrutamento.jpg"
                alt="Equipa BFA Pensões"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* COLUNA DIREITA: Conteúdo Limpo e Alinhado */}
          <div className="lg:col-span-7">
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
                TRABALHAR NA BFA PENSÕES
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-gray-400">RECRUTAMENTO BFA PENSÕES</span>
            </nav>

            {/* Título e Subtítulo */}
            <h1 className="text-4xl lg:text-5xl font-bold text-[#333333] tracking-tight leading-[1.15]">
              Recrutamento BFA Pensões
            </h1>
            <p className="mt-3 text-base text-gray-600">
              Quer juntar-se à Família BFA?
            </p>

            {/* 4 Ícones Circulares */}
            <div className="mt-8 flex flex-wrap items-center gap-7 sm:gap-9">
              {pilaresCarreira.map((pilar) => (
                <div
                  key={pilar.label}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center">
                    {pilar.icon}
                  </div>
                  <span className="mt-2.5 text-xs text-gray-600">
                    {pilar.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Linha Divisória Padrão (Logo abaixo dos ícones, igual às outras páginas) */}
            <div className="w-full h-[1px] bg-gray-200 my-10" />

            {/* Texto Institucional */}
            <div className="space-y-5 text-base text-[#4A4A4A] leading-relaxed">
              <p>
                A BFA Pensões é regida por valores como a Inovação,
                Transparência, Proximidade e Sustentabilidade, que guiam uma
                permanente vontade de ser e fazer melhor.
              </p>

              <p>
                Através do contínuo investimento na capacitação e desenvolvimento
                dos colaboradores, contribui de forma activa e constante para o
                progresso e aquisição de conhecimentos e aprendizagens do
                capital humano, o que lhes permitirá desempenhar as suas funções
                de forma eficaz e alinhada com os objectivos estratégicos da
                Sociedade.
              </p>

              <p>
                A BFA Pensões entende que o capital humano é um factor de
                extrema importância para alcançar o sucesso e o seu principal
                diferencial competitivo no mercado.
              </p>

              <p>
                Para isso, o Grupo BFA dispõe de uma plataforma de selecção e
                recrutamento que permite aos candidatos aceder a um modelo mais
                simples e eficiente nos seus processos de candidaturas.
              </p>
            </div>

            {/* Botões de Ação Diretos (Sem linha extra) */}
            <div className="mt-8">
              <p className="text-base font-semibold text-[#333333] mb-4">
                Quer juntar-se à Família BFA Pensões?
              </p>

                         {/* Botão Único de Ação (Leva ao Portal Oficial com Vagas, Estágios e Candidatura Espontânea) */}
            <div className="mt-8">
             
              <a
                href="https://bfa.ao"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#E87722] to-[#F38B2B] hover:from-[#d66816] hover:to-[#e07b1e] text-white text-xs font-bold tracking-wider uppercase px-6 py-3.5 rounded-[4px] shadow-sm transition-all"
              >
                <span>CANDIDATAR-SE NO PORTAL DE CARREIRAS BFA</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            </div>
          </div>

        </div>
      </div>
    </section>
    <Footer />
    </main>
  );
}
