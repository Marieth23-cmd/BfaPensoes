"use client";
import Image from "next/image";
import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ShieldCheck,
  Landmark,
  FileCheck,
  Clock,
  ArrowRight,
} from "lucide-react";
import StickyPageHeader from "../Components/StickyPageHeader";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

const pilares = [
  { label: "Transparência", icon: <ShieldCheck className="w-5 h-5 text-gray-700" strokeWidth={1.5} /> },
  { label: "Responsabilidade", icon: <Landmark className="w-5 h-5 text-gray-700" strokeWidth={1.5} /> },
  { label: "Integridade", icon: <FileCheck className="w-5 h-5 text-gray-700" strokeWidth={1.5} /> },
  { label: "Eficiência", icon: <Clock className="w-5 h-5 text-gray-700" strokeWidth={1.5} /> },
];

const orgaosResumo = [
  {
    id: "assembleia",
    titulo: "Assembleia Geral",
    descricao:
      "Órgão Social composto por todos os accionistas da Sociedade, cujo funcionamento é regido pelos Estatutos da BFA Pensões.",
    membros: [
      { cargo: "Presidente", nome: "Paulo Caldeira Ferreira" },
      { cargo: "Vice-Presidente", nome: "Carla Chipesse Salvador" },
      { cargo: "Secretária", nome: "Lucélia Mónica Ribeiro" },
    ],
  },
  {
    id: "administracao",
    titulo: "Conselho de Administração",
    descricao:
      "Detém os mais amplos poderes de gestão e representação da Sociedade, supervisionando e avaliando o desempenho da Comissão Executiva.",
    membros: [
      { cargo: "Presidente", nome: "António José Simões Matias" },
      { cargo: "Vice-Presidente", nome: "Vera Tangue Escórcio" },
      { cargo: "Presidente da Comissão Executiva", nome: "Henda Mondlane da Silva" },
      { cargo: "Administrador Executivo", nome: "Gualter Alexandre Kiffen" },
      { cargo: "Administradora Executiva", nome: "Neusa Pilartes da Silva" },
    ],
  },
  {
    id: "comissao",
    titulo: "Comissão Executiva (CECA)",
    descricao:
      "Assegura a gestão corrente da BFA Pensões, apoiada pelo Comité de Negócios e pelo Comité de Investimentos.",
    membros: [
      { cargo: "Presidente", nome: "Henda Mondlane da Silva" },
      { cargo: "Administradora Executiva", nome: "Neusa Pilartes da Silva" },
      { cargo: "Administrador Executivo", nome: "Gualter Alexandre Kiffen" },
    ],
  },
  {
    id: "fiscal",
    titulo: "Conselho Fiscal",
    descricao:
      "Órgão responsável por assegurar o cumprimento das disposições legais e normativas emitidas pelas autoridades de supervisão.",
    membros: [
      { cargo: "Presidente", nome: "Catarino Eduardo César" },
      { cargo: "Vogal", nome: "Mariana Francisco Assis" },
      { cargo: "Vogal", nome: "José Henriques Sardinha" },
      { cargo: "Suplente", nome: "Laércia Neto de Oliveira" },
      { cargo: "Suplente", nome: "Sebastião Da Costa Joaquim" },
    ],
  },
];

export default function ModeloGovernoSection() {
  const [selectedOrgao, setSelectedOrgao] = useState<string>("administracao");

  const activeOrgao =
    orgaosResumo.find((o) => o.id === selectedOrgao) || orgaosResumo[1];

  return (
    <main>
        <Navbar />
    <section className="w-full bg-white py-12 md:py-20 font-sans relative">
      <StickyPageHeader title="Modelo de Governo" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* COLUNA ESQUERDA: Foto Fixa */}
          <div className="lg:col-span-5 lg:sticky lg:top-36">
            <div className="w-full h-[380px] sm:h-[460px] lg:h-[520px] overflow-hidden bg-gray-100">
              <Image
                height={520}
                width={520}
                src="/images/modelo-governo.jpg"
                alt="Governação Corporativa BFA Pensões"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* COLUNA DIREITA: Conteúdo Estruturado */}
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
              <span className="font-semibold text-gray-700">GOVERNAÇÃO CORPORATIVA</span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-gray-400">MODELO DE GOVERNO</span>
            </nav>

            {/* Título e Subtítulo */}
            <h1 className="text-4xl lg:text-5xl font-bold text-[#333333] tracking-tight">
              Modelo de Governo
            </h1>
            <p className="mt-3 text-base text-gray-600">
              Conheça a nossa Estrutura de Governação
            </p>

            {/* 4 Ícones Circulares */}
            <div className="mt-8 mb-10 flex flex-wrap items-center gap-7">
              {pilares.map((pilar) => (
                <div key={pilar.label} className="flex flex-col items-center text-center">
                  <div className="w-13 h-13 w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                    {pilar.icon}
                  </div>
                  <span className="mt-2 text-xs text-gray-600">{pilar.label}</span>
                </div>
              ))}
            </div>

            {/* Texto Institucional Introdutório */}
            <div className="space-y-4 text-base text-[#4A4A4A] leading-relaxed">
              <p>
                Ao abrigo da legislação em vigor, os Órgãos de Administração e
                Fiscalização têm a responsabilidade de garantir o cumprimento
                das disposições legais, regulamentares e administrativas
                aplicáveis, devendo possuir um Sistema de Governação eficaz, que
                garanta uma gestão sã e prudente das suas actividades.
              </p>
              <p>
                Os membros dos órgãos de governação possuem competência técnica,
                experiência profissional e idoneidade adequada, estando vinculados
                a estritos deveres de confidencialidade e prevenção de conflitos
                de interesse.
              </p>
            </div>

            <div className="w-full h-[1px] bg-gray-200 my-10" />

            {/* Navegação Limpa pelos 4 Órgãos (Evita repetir 4 tabelas enormes) */}
            <div>
              <h2 className="text-xl font-bold text-[#333333] mb-4">
                Órgãos Sociais e Comités
              </h2>

              {/* Abas dos Órgãos */}
              <div className="flex flex-wrap gap-2 mb-6">
                {orgaosResumo.map((orgao) => (
                  <button
                    key={orgao.id}
                    onClick={() => setSelectedOrgao(orgao.id)}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-[4px] transition-colors ${
                      selectedOrgao === orgao.id
                        ? "bg-[#E87722] text-white"
                        : "bg-[#F6F3F0] text-gray-700 hover:bg-gray-200/70"
                    }`}
                  >
                    {orgao.titulo}
                  </button>
                ))}
              </div>

              {/* Conteúdo do Órgão Seleccionado */}
              <div className="bg-[#F6F3F0] p-6 rounded-[4px]">
                <h3 className="text-lg font-bold text-[#1C1F58] mb-2">
                  {activeOrgao.titulo}
                </h3>
                <p className="text-sm text-[#4A4A4A] leading-relaxed mb-5">
                  {activeOrgao.descricao}
                </p>

                <div className="divide-y divide-gray-200/80 border-t border-gray-200/80">
                  {activeOrgao.membros.map((m) => (
                    <div
                      key={`${activeOrgao.id}-${m.nome}`}
                      className="py-2.5 flex flex-col sm:flex-row sm:justify-between text-sm gap-1"
                    >
                      <span className="text-gray-600">{m.cargo}</span>
                      <span className="font-medium text-[#333333]">{m.nome}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 pt-3 border-t border-gray-200/80 flex justify-end">
                  <Link
                    href="/biografia-orgaos-sociais"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E87722] hover:underline"
                  >
                    <span>Ver biografias completas</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="w-full h-[1px] bg-gray-200 my-10" />

                      {/* Auditoria Externa (Com selo discreto da KPMG em vez de logo gigante) */}
            <div className="space-y-4 text-base text-[#4A4A4A] leading-relaxed">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-[#333333]">
                  Auditoria Externa
                </h2>
                <span className="px-3.5 py-1.5 border border-gray-200 rounded text-sm font-extrabold tracking-widest text-[#1C1F58]">
                  KPMG
                </span>
              </div>

              <p>
                A auditoria externa da BFA Pensões é assegurada pela{" "}
                <strong className="text-[#333333]">KPMG Angola</strong>, de
                acordo com a legislação em vigor.
              </p>
              <p>
                A Sociedade defende e garante que os seus auditores são
                independentes no cumprimento dos requisitos regulamentares e
                profissionais aplicáveis, e que a sua objectividade não se
                encontra comprometida.
              </p>
              <p>
                Neste sentido, a BFA Pensões tem incorporado nas suas práticas e
                políticas de governo diversos mecanismos que acautelam a
                independência dos auditores.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <Footer />
    </main>
  );
}
