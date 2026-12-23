"use client";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import StickyPageHeader from "../Components/StickyPageHeader";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

interface MembroOrgao {
  cargo: string;
  nome: string;
}

interface OrgaoGrupo {
  titulo: string;
  membros: MembroOrgao[];
}

const orgaosSociaisData: OrgaoGrupo[] = [
  {
    titulo: "Mesa da Assembleia",
    membros: [
      { cargo: "Presidente", nome: "Paulo Caldeira Ferreira" },
      { cargo: "Vice-Presidente", nome: "Carla Chipesse Salvador" },
      { cargo: "Secretária", nome: "Lucélia Mónica Ribeiro" },
    ],
  },
  {
    titulo: "Conselho de Administração",
    membros: [
      { cargo: "Presidente", nome: "António Simões Matias" },
      { cargo: "Vice-Presidente", nome: "Vera Tangue Escórcio" },
      {
        cargo: "Presidente da Comissão Executiva",
        nome: "Henda Mondlane da Silva",
      },
      { cargo: "Administrador Executivo", nome: "Gualter Alexandre Kiffen" },
      { cargo: "Administradora Executiva", nome: "Neusa Pilartes da Silva" },
    ],
  },
  {
    titulo: "Conselho Fiscal",
    membros: [
      { cargo: "Presidente", nome: "Catarino Eduarso César" },
      { cargo: "Vogal", nome: "Mariana Francisco Assis" },
      { cargo: "Vogal", nome: "José Henriques Sardinha" },
      { cargo: "Suplente", nome: "Laércia Neto de Oliveira" },
      { cargo: "Suplente", nome: "Sebastião Da Costa Joaquim" },
    ],
  },
];

export default function OrgaosSociaisSection() {
  return (
    <main>
      <Navbar />
    <section className="w-full bg-white py-12 md:py-20 font-sans relative">
      {/* Sub-barra fixa que aparece ao rolar (Idêntica à 2ª imagem) */}
      <StickyPageHeader title="Órgãos Sociais" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* COLUNA ESQUERDA: Foto Fixa (Sticky no Desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-36">
            <div className="w-full h-[360px] sm:h-[440px] lg:h-[480px] overflow-hidden bg-gray-100">
              <Image
                height={480}
                width={480}
                src="https://res.cloudinary.com/dhpa1juyr/image/upload/v1797949677/orgaos_m3tjbz.png"
                alt="Sala de Reuniões BFA Pensões"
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
              <span className="text-gray-400">ÓRGÃOS SOCIAIS</span>
            </nav>

            {/* Título e Subtítulo */}
            <h1 className="text-4xl lg:text-5xl font-bold text-[#333333] tracking-tight">
              Órgãos Sociais
            </h1>
            <p className="mt-3 text-base text-gray-600">
              A estrutura da BFA Pensões
            </p>

            {/* Linha Divisória Horizontal */}
            <div className="w-full h-[1px] bg-gray-200 my-10" />

            {/* Blocos de Tabelas (Mesa da Assembleia, Conselho de Administração, Conselho Fiscal) */}
            <div className="bg-[#F6F3F0] overflow-hidden">
              {orgaosSociaisData.map((orgao) => (
                <div key={orgao.titulo}>
                  {/* Cabeçalho Laranja */}
                  <div className="bg-gradient-to-r from-[#E87722] to-[#F38B2B] px-6 py-2.5 text-center">
                    <h2 className="text-sm font-semibold text-white tracking-wide">
                      {orgao.titulo}
                    </h2>
                  </div>

                  {/* Linhas de Cargo e Nome */}
                  <div className="divide-y divide-gray-200/70">
                    {orgao.membros.map((membro) => (
                      <div
                        key={`${orgao.titulo}-${membro.nome}`}
                        className="grid grid-cols-1 sm:grid-cols-12 px-6 py-3 text-sm text-[#4A4A4A] hover:bg-white/60 transition-colors gap-1 sm:gap-4"
                      >
                        <div className="sm:col-span-6 font-medium sm:font-normal text-gray-600">
                          {membro.cargo}
                        </div>
                        <div className="sm:col-span-6 text-[#333333]">
                          {membro.nome}
                        </div>
                      </div>
                    ))}
                  </div>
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
