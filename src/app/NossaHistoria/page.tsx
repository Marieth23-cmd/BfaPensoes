"use client";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";


interface MarcoHistorico {
  data: string;
  descricao: string;
  destaque?: boolean;
}

const marcosHistoricos: MarcoHistorico[] = [
  {
    data: "Nov 2022",
    descricao: "Constituição da Sociedade BFA Pensões, S.A.",
  },
  {
    data: "Fev 2023",
    descricao: "Início da organização interna da BFA Pensões",
  },
  {
    data: "Mai 2023",
    descricao: "Atribuição da Licença e começo da actividade operacional",
  },
  {
    data: "Jun 2023",
    descricao: "Registo dos Órgãos Sociais",
  },
  {
    data: "Nov 2023",
    descricao: "Lançamento da Marca",
  },
  {
    data: "Mai 2024",
    descricao: "Início da gestão do primeiro Fundo de Pensões",
    destaque: true,
  },
];

export default function HistoriaSection() {
  return (
    <main>
        <Navbar />
    <section className="w-full bg-white py-12 md:py-20 font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* COLUNA ESQUERDA: Foto da Sede do BFA (Enquadramento Premium) */}
          <div className="lg:col-span-5">
            <div className="w-full h-[380px] sm:h-[460px] lg:h-[520px] overflow-hidden bg-gray-100">
              <Image
                height={520}
                width={520}
                src="https://res.cloudinary.com/dhpa1juyr/image/upload/v1797875813/Gemini_Generated_Image_a86a8a98da02730a_g0ryrb.jpg"
                alt="Edifício Sede do BFA em Luanda"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* COLUNA DIREITA: Conteúdo Editorial Limpo */}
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
                CONHEÇA A BFA PENSÕES
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-gray-400">HISTÓRIA</span>
            </nav>

            {/* Título e Subtítulo */}
            <h1 className="text-4xl lg:text-5xl font-bold text-[#333333] tracking-tight">
              História
            </h1>
            <p className="mt-3 text-base text-gray-600">
              A trajectória da BFA Pensões
            </p>

            {/* Linha Divisória Horizontal (Fiel ao Original) */}
            <div className="w-full h-[1px] bg-gray-200 my-10" />

            {/* Linha do Tempo Limpa e Padronizada */}
            <div className="relative pl-6 border-l border-gray-200 space-y-6">
              {marcosHistoricos.map((marco) => (
                <div key={marco.data} className="relative group">
                  {/* Ponto discreto na linha vertical */}
                  <span
                    className={`absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-white transition-colors ${
                      marco.destaque
                        ? "bg-[#E87722]"
                        : "bg-[#1C1F58] group-hover:bg-[#E87722]"
                    }`}
                  />

                  <p className="text-base text-[#4A4A4A] leading-relaxed">
                    <strong className="font-bold text-[#333333]">
                      {marco.data}
                    </strong>
                    <span className="mx-2 text-gray-400">-</span>
                    <span>{marco.descricao}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
    <Footer />
    </main>
  );
}
