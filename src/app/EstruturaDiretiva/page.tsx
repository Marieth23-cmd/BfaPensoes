"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ShieldCheck,
  SearchCheck,
  Landmark,
  BarChart2,
  User,
  Users,
} from "lucide-react";
import StickyPageHeader from "../Components/StickyPageHeader";

interface AreaDirectiva {
  titulo: string;
  descricao: string;
}

interface PelouroGrupo {
  id: string;
  abaLabel: string;
  subtitulo: string;
  responsavel?: string;
  areas: AreaDirectiva[];
}

const pilares = [
  {
    label: "Integridade",
    icon: <ShieldCheck className="w-5 h-5 text-gray-700" strokeWidth={1.5} />,
  },
  {
    label: "Transparência",
    icon: <SearchCheck className="w-5 h-5 text-gray-700" strokeWidth={1.5} />,
  },
  {
    label: "Responsabilidade",
    icon: <Landmark className="w-5 h-5 text-gray-700" strokeWidth={1.5} />,
  },
  {
    label: "Eficiência",
    icon: <BarChart2 className="w-5 h-5 text-gray-700" strokeWidth={1.5} />,
  },
];

const estruturaData: PelouroGrupo[] = [
  {
    id: "apoio-ca",
    abaLabel: "Apoio ao Conselho de Administração",
    subtitulo: "Funções e Estrutura de Apoio ao Conselho de Administração",
    areas: [
      {
        titulo: "Secretário(a) da Administração",
        descricao:
          "Tem como missão assegurar o funcionamento regular de todas as reuniões dos órgãos sociais, garantir a comunicação das suas deliberações, bem como prestar apoio aos respectivos órgãos para que os seus membros tenham acesso a toda informação e esclarecimento necessário à tomada de decisões esclarecidas, lavrando as actas das respectivas reuniões.",
      },
      {
        titulo: "Comité de Investimento",
        descricao:
          "O seu propósito é garantir uma gestão eficaz e estratégica nas decisões de investimento, visando alcançar uma maior rentabilidade, solvência, transparência e liquidez. Através da análise cuidadosa dos cenários macroeconómicos, políticas e propostas de investimento, trabalha para assegurar uma alocação apropriada dos recursos financeiros, maximizando o retorno dos activos.",
      },
      {
        titulo: "Comité de Negócio",
        descricao:
          "Tem como escopo aprimorar a gestão e a tomada de decisões em todas as áreas de negócio da Sociedade. Acompanha de perto a evolução do negócio e o desempenho comercial, estabelece políticas comerciais e planos de acção e impulsiona a introdução de novos produtos no mercado.",
      },
      {
        titulo: "Centro de Reclamações",
        descricao:
          "Responsável por assegurar os procedimentos adequados no tratamento das reclamações recebidas. Tem como objectivo alcançar elevados padrões de qualidade na gestão e supervisão dos processos de reclamações, fornecendo respostas eficazes às necessidades dos participantes, ex-participantes e beneficiários.",
      },
    ],
  },
  {
    id: "pelouro-pce",
    abaLabel: "Pelouro Presidência (CE)",
    subtitulo: "Pelouro do Presidente da Comissão Executiva",
    responsavel: "Henda Mondlane Ferreira da Silva",
    areas: [
      {
        titulo: "Direcção Administrativa, Contabilidade e Finanças",
        descricao:
          "Garante a estabilidade financeira da Sociedade, gerindo de forma eficaz e eficiente os recursos financeiros, elaborando demonstrações financeiras e cumprindo as obrigações contabilísticas e fiscais. De forma complementar, estabelece relações com instituições financeiras, assegura a conformidade regulamentar e elabora o Orçamento Anual.",
      },
    ],
  },
  {
    id: "pelouro-gualter",
    abaLabel: "Pelouro Negócios e Organização",
    subtitulo: "Pelouro do Administrador Executivo",
    responsavel: "Gualter Alexandre Coelho Balsemão Kiffen",
    areas: [
      {
        titulo: "Gabinete de Desenvolvimento de Negócios",
        descricao:
          "Garante a actividade comercial junto dos Clientes e uma oferta de produtos alinhados com os objectivos da BFA Pensões. As suas incumbências incluem o desenvolvimento e pricing de planos de pensões, criação de soluções adaptadas aos parceiros, ofertas comerciais, eventos promocionais, formação sobre produtos e contributo na elaboração de contratos.",
      },
      {
        titulo: "Direcção de Organização, Património e Aprovisionamento",
        descricao:
          "Garante os consumos necessários à actividade da Sociedade, efectua compras e gere contratos, além de assegurar serviços e desenhar processos alinhados com a estratégia e objectivos da organização.",
      },
    ],
  },
  {
    id: "pelouro-neusa",
    abaLabel: "Pelouro Jurídico e Investimentos",
    subtitulo: "Pelouro da Administradora Executiva",
    responsavel: "Neusa Pilartes da Silva",
    areas: [
      {
        titulo: "Gabinete de Assessoria Jurídica",
        descricao:
          "Assegura a adequação dos processos jurídicos em conformidade com a legislação e normas aplicáveis. Presta consulta jurídica aos vários órgãos da Sociedade, patrocina acções judiciais e garante o relacionamento com as autoridades reguladoras e judiciárias sobre questões de natureza jurídica.",
      },
      {
        titulo: "Direcção de Investimento",
        descricao:
          "Aprova os pressupostos técnico-actuariais, garante a conformidade das aplicações financeiras com a Política de Investimentos e apoia o cálculo da margem de solvência. Valida relatórios de gestão, informação periódica ao regulador, Fichas Técnicas, Declaração de benefícios e relatórios actuariais anuais.",
      },
    ],
  },
];

export default function EstruturaDirectivaSection() {
  const [activeTab, setActiveTab] = useState<string>("apoio-ca");

  const currentGroup =
    estruturaData.find((g) => g.id === activeTab) || estruturaData[0];

  return (
    <section className="w-full bg-white py-12 md:py-20 font-sans relative">
      <StickyPageHeader title="Estrutura Directiva" />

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
          <span className="text-gray-400">ESTRUTURA DIRECTIVA</span>
        </nav>

        {/* Cabeçalho + 4 Pilares */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold text-[#333333] tracking-tight">
              Estrutura Directiva
            </h1>
            <p className="mt-3 text-base text-gray-600">
              Conheça a estrutura funcional e os pelouros da BFA Pensões
            </p>
          </div>

          {/* 4 Ícones Circulares Alinhados à Direita */}
          <div className="flex flex-wrap items-center gap-6">
            {pilares.map((pilar) => (
              <div
                key={pilar.label}
                className="flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                  {pilar.icon}
                </div>
                <span className="mt-2 text-xs text-gray-600">{pilar.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full h-[1px] bg-gray-200 my-10" />

        {/* ORGANOGRAMA INTERATIVO NÍTIDO (Substitui a imagem ilegível) */}
        <div className="bg-[#F6F3F0] rounded-[6px] p-6 sm:p-8 mb-12">
          <div className="flex flex-col items-center">
            {/* Topo: Conselho de Administração */}
            <div className="bg-[#1C1F58] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-[4px] text-center shadow-sm">
              Conselho de Administração
            </div>

            <div className="w-[1px] h-5 bg-gray-300" />

            {/* Nível 2: Apoio e Comissão Executiva */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
              <button
                onClick={() => setActiveTab("apoio-ca")}
                className={`p-3.5 rounded-[4px] border text-xs font-bold uppercase tracking-wider transition-all text-center ${
                  activeTab === "apoio-ca"
                    ? "bg-[#E87722] text-white border-[#E87722] shadow-sm"
                    : "bg-white text-[#333333] border-gray-200 hover:border-[#E87722]"
                }`}
              >
                Comités & Apoio ao CA
              </button>

              <div className="bg-white border border-gray-300 text-[#1C1F58] p-3.5 rounded-[4px] text-xs font-bold uppercase tracking-wider text-center">
                Comissão Executiva (3 Pelouros)
              </div>
            </div>

            <div className="w-[1px] h-5 bg-gray-300" />

                       {/* Nível 3: Os 3 Pelouros Executivos Clicáveis */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
              {estruturaData.slice(1).map((pelouro) => {
                const isSelected = activeTab === pelouro.id;
                return (
                  <button
                    key={pelouro.id}
                    onClick={() => setActiveTab(pelouro.id)}
                    className={`p-4 rounded-[4px] border text-left transition-all ${
                      isSelected
                        ? "bg-[#E87722] text-white border-[#E87722] shadow-sm"
                        : "bg-white text-[#333333] border-gray-200 hover:border-[#E87722]"
                    }`}
                  >
                    <span
                      className={`block text-[10px] font-bold uppercase tracking-wider ${
                        isSelected ? "text-white/85" : "text-[#E87722]"
                      }`}
                    >
                      {pelouro.subtitulo}
                    </span>
                    <span className="block text-xs font-bold mt-1 leading-snug">
                      {pelouro.responsavel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-center text-xs text-gray-500 mt-5">
            Clique num bloco do organograma acima para consultar as respectivas
            direcções e competências.
          </p>
        </div>

        {/* DETALHAMENTO LIMPO DO PELOURO / COMITÉ SELECIONADO */}
        <div className="max-w-4xl">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E87722]">
              {currentGroup.subtitulo}
            </span>
            {currentGroup.responsavel ? (
              <h2 className="text-2xl font-bold text-[#1C1F58] mt-1 flex items-center gap-2">
                <User className="w-5 h-5 text-[#E87722]" />
                <span>{currentGroup.responsavel}</span>
              </h2>
            ) : (
              <h2 className="text-2xl font-bold text-[#1C1F58] mt-1 flex items-center gap-2">
                <Users className="w-5 h-5 text-[#E87722]" />
                <span>Órgãos de Apoio e Comités Estatutários</span>
              </h2>
            )}
          </div>

          <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
            {currentGroup.areas.map((area) => (
              <div key={area.titulo} className="py-6">
                <h3 className="text-lg font-bold text-[#333333] mb-2">
                  {area.titulo}
                </h3>
                <p className="text-base text-[#4A4A4A] leading-relaxed">
                  {area.descricao}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
