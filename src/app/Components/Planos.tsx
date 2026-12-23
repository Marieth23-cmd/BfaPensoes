"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const planos = [
  {
    id: "fundos-abertos",
    title: "Fundos Abertos",
    description:
      "Com entrega de no mínimo Kz 5 000,00 (cinco mil kwanzas) pode dar início ao seu complemento para a reforma ou garantir o financiamento para despesas com educação (em ensino de nível superior).",
    ctaText: "FUNDOS ABERTOS",
    ctaHref: "#simulador",
    image: "https://res.cloudinary.com/dhpa1juyr/image/upload/v1797863254/group-83_whm0tr.svg",
  },
  {
    id: "fundos-fechados",
    title: "Fundos Fechados",
    description:
      "A BFA Pensões SGFP, S.A., é o parceiro ideal para empresas e trabalhadores que procuram maximizar suas poupanças para a reforma. Com uma oferta de produtos personalizada, inovadora e de excelência, a BFA Pensões-SGFP, S.A está comprometida em proporcionar benefícios significativos a todos os seus clientes.",
    ctaText: "FUNDOS FECHADOS",
    ctaHref: "#pre-adesao",
    image: "https://res.cloudinary.com/dhpa1juyr/image/upload/v1797863254/group-2_u7r07m.svg",
  },
  {
    id: "nossos-servicos",
    title: "Nossos Serviços",
    description:
      "A BFA Pensões SGFP, S.A., oferece serviços de gestão eficiente e responsável de investimentos. Com um compromisso firme com a excelência, a BFA Pensões-SGFP, S.A., propõe-se a assegurar que cada investimento seja optimizado a fim de proporcionar os melhores resultados aos seus clientes.",
    ctaText: "NOSSOS SERVIÇOS",
    ctaHref: "#dashboard",
    image: "https://res.cloudinary.com/dhpa1juyr/image/upload/v1797863254/group-1_fimgau.svg",
  },
];

export default function PlanosReformaSection() {
  return (
    <section className="w-full bg-[#F6F3F0] py-16 md:py-24 px-4 sm:px-8 lg:px-16"> 
      <div className="max-w-6xl mx-auto">
        {/* Cabeçalho com Título + Linha Horizontal à Direita */}
        <div className="flex items-center gap-6 mb-12 md:mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#333333] tracking-tight shrink-0">
            Já tem planos para a reforma?
          </h2>
          <div className="hidden sm:block h-[1px] bg-gray-300 flex-1 mt-1" />
        </div>

        {/* Grid de 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {planos.map((plano) => (
            <div
              key={plano.id}
              className="bg-white rounded-[6px] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] transition-shadow duration-300 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                {/* Topo do Card: Ícone Circular + Título Laranja */}
                <div className="flex items-center space-x-3.5 mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#FAF6F2] border border-[#EFE6DD] flex items-center justify-center shrink-0">
                    {plano.image && (
                      <span
                        aria-hidden="true"
                        className="w-6 h-6 bg-[#FE760F]"
                        style={{
                          maskImage: `url("${plano.image}")`,
                          WebkitMaskImage: `url("${plano.image}")`,
                          maskPosition: "center",
                          WebkitMaskPosition: "center",
                          maskRepeat: "no-repeat",
                          WebkitMaskRepeat: "no-repeat",
                          maskSize: "contain",
                          WebkitMaskSize: "contain",
                        }}
                      />
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-[#FE760F] leading-snug">
                    {plano.title}
                  </h3>
                </div>

                {/* Texto Descritivo */}
                <p className="text-base text-[#4A4A4A] leading-[1.65] mb-8">
                  {plano.description}
                </p>
              </div>

              {/* Botão Laranja Alinhado na Base do Card */}
              <div>
                <Link
                  href={plano.ctaHref}
                  className="inline-flex items-center space-x-2.5 bg-gradient-to-r from-[#E87722] to-[#F38B2B] hover:from-[#d66816] hover:to-[#e07b1e] text-white text-xs font-bold tracking-wider uppercase px-5 py-3 rounded-[4px] shadow-sm transition-all group"
                >
                  <span>{plano.ctaText}</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
