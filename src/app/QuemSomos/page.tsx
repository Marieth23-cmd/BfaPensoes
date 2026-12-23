"use client";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import {
  Lightbulb,
  BarChart3,
  UserCheck,
  Globe,
  ChevronRight,
} from "lucide-react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const valores = [
  {
    id: "inovacao",
    label: "Inovação",
    description:
      "Busca constante por soluções criativas e avançadas para atender às necessidades dos participantes e se adaptar às mudanças do mercado, garantindo uma gestão proactiva e adaptativa dos recursos.",
    icon: <Lightbulb className="w-5 h-5 text-gray-700" strokeWidth={1.5} />,
  },
  {
    id: "transparencia",
    label: "Transparência",
    description:
      "Fornecer informações completas e acessíveis aos participantes, investidores e outras partes interessadas, garantindo que todas as operações e decisões sejam compreensíveis e auditáveis.",
    icon: <BarChart3 className="w-5 h-5 text-gray-700" strokeWidth={1.5} />,
  },
  {
    id: "proximidade",
    label: "Proximidade",
    description:
      "Compromisso em manter um relacionamento próximo e personalizado com os participantes dos fundos de pensões, compreendendo suas necessidades e expectativas.",
    icon: <UserCheck className="w-5 h-5 text-gray-700" strokeWidth={1.5} />,
  },
  {
    id: "sustentabilidade",
    label: "Sustentabilidade",
    description:
      "Envolve a integração de critérios sustentáveis nas decisões de investimento para promover o desenvolvimento económico responsável e reduzir riscos associados a práticas não sustentáveis.",
    icon: <Globe className="w-5 h-5 text-gray-700" strokeWidth={1.5} />,
  },
];

export default function QuemSomosSection() {
  return (
    <main>
        <Navbar />
    <section className="w-full bg-white py-12 md:py-20 font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* COLUNA ESQUERDA: Foto Fixa */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="w-full h-[380px] sm:h-[480px] lg:h-[600px] overflow-hidden bg-gray-100">
              <Image
                height={600}
                width={600}
                src="https://res.cloudinary.com/dhpa1juyr/image/upload/v1797873550/QuemSomos_mp1mc2.png"
                alt="BFA Pensões"
                className="w-full h-full object-cover object-center"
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
              <Link href="/" className="font-bold text-[#333333] hover:text-[#E87722]">
                BFA PENSÕES
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="font-semibold text-gray-700">A BFA PENSÕES</span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="font-semibold text-gray-700">
                CONHEÇA A BFA PENSÕES
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-gray-400">QUEM SOMOS</span>
            </nav>

            {/* Título e Subtítulo */}
            <h1 className="text-4xl lg:text-5xl font-bold text-[#333333] tracking-tight">
              Quem Somos
            </h1>
            <p className="mt-3 text-base text-gray-600">
              Conheça o propósito organizacional da BFA Pensões
            </p>

            {/* 4 Ícones Circulares (Âncoras suaves para cada valor) */}
            <div className="mt-8 mb-10 flex flex-wrap items-center gap-7 sm:gap-9">
              {valores.map((valor) => (
                <a
                  key={valor.id}
                  href={`#${valor.id}`}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-gray-100 group-hover:bg-[#F6F3F0] flex items-center justify-center transition-colors">
                    {valor.icon}
                  </div>
                  <span className="mt-2.5 text-xs text-gray-600 group-hover:text-[#E87722] transition-colors">
                    {valor.label}
                  </span>
                </a>
              ))}
            </div>

            {/* Texto Institucional */}
            <div className="space-y-5 text-base text-[#4A4A4A] leading-relaxed">
              <p>
                A BFA Pensões é uma Sociedade Gestora de Fundos de Pensões,
                constituída por escritura pública de 21 de Novembro de 2022,
                lavrada junto do Cartório Notarial do Guiché Único de Empresas,
                ao abrigo do Despacho n.º 4869/22, de 25 de Outubro, do Ministro
                das Finanças, publicado no Diário da República n.º 161, IIª
                Série.
              </p>

              <p>
                A Sociedade dedica-se a desenvolver as actividades relativas à
                constituição, gestão e representação de fundos de pensões e
                outras actividades conexas e/ou complementares a estas,
                nomeadamente a elaboração de estudos sobre planos de pensões e
                planos técnicos actuariais, prestação de serviços de consultoria
                actuarial e ainda outras actividades compatíveis com o seu
                objecto e natureza permitida por lei.
              </p>

              <p>
                A visão, missão, valores e compromissos da BFA Pensões
                constituem os princípios fundamentais da sua abordagem de
                actuação no mercado.
              </p>

              {/* Missão */}
              <div className="pt-3">
                <h2 className="text-xl md:text-2xl font-bold text-[#333333] mb-2">
                  Missão
                </h2>
                <p>
                  Desenvolver soluções complementares de reforma, que promovam um
                  relacionamento duradouro com os seus clientes, prestando um
                  serviço personalizado, inovador e transparente, contribuindo
                  para a sustentabilidade de Angola.
                </p>
              </div>

              {/* Visão */}
              <div className="pt-3">
                <h2 className="text-xl md:text-2xl font-bold text-[#333333] mb-2">
                  Visão
                </h2>
                <p>
                  Ser referência na prestação de serviços de excelência no
                  mercado de gestão de Fundos de Pensões em Angola.
                </p>
              </div>

              {/* Enquadramento Legal (Com a frase corrigida) */}
              <p className="pt-2">
                A BFA Pensões é uma sociedade financeira constituída nos termos
                do direito angolano e para os efeitos do Decreto Executivo n.º
                16/03 de 21 de Fevereiro e do Decreto n.º 25/98 de 7 de Agosto,
                ao abrigo do Despacho n.º 4869/22 de 25 de Outubro, do
                Ministério das Finanças, legalmente autorizada a exercer a
                actividade de gestão de fundos de pensões em Angola.
              </p>

              {/* Valores */}
              <div className="pt-3">
                <h2 className="text-xl md:text-2xl font-bold text-[#333333] mb-4">
                  Valores
                </h2>
                <ul className="space-y-4">
                  {valores.map((valor) => (
                    <li key={valor.id} id={valor.id} className="scroll-mt-28">
                      <strong className="text-[#333333] font-bold">
                        {valor.label}:
                      </strong>{" "}
                      {valor.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <Footer/>
    </main>
  );
}
