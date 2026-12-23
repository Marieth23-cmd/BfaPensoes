"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, ChevronDown, FileText, Download } from "lucide-react";
import StickyPageHeader from "../Components/StickyPageHeader";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

interface DocumentoFinanceiro {
  id: string;
  titulo: string;
  subtitulo?: string;
  ano: string;
  tipo: "Relatório e Contas" | "Conselho Fiscal";
  tamanho: string;
  pdfUrl: string;
}

const documentosData: DocumentoFinanceiro[] = [
  {
    id: "rc-2026-s1",
    titulo: "Relatório e Contas 2026",
    subtitulo: "1º Semestre",
    ano: "2026",
    tipo: "Relatório e Contas",
    tamanho: "2,6 MB",
    pdfUrl: "https://bfapensoes.ao",
  },
  {
    id: "rc-2025",
    titulo: "Relatório e Contas 2025",
    subtitulo: "Exercício Anual",
    ano: "2025",
    tipo: "Relatório e Contas",
    tamanho: "4,5 MB",
    pdfUrl: "https://bfapensoes.ao",
  },
  {
    id: "rcf-2025",
    titulo: "Relatório do Conselho Fiscal 2025",
    subtitulo: "Parecer Anual",
    ano: "2025",
    tipo: "Conselho Fiscal",
    tamanho: "1,8 MB",
    pdfUrl: "https://bfapensoes.ao",
  },
  {
    id: "rc-2024",
    titulo: "Relatório e Contas 2024",
    subtitulo: "Exercício Anual",
    ano: "2024",
    tipo: "Relatório e Contas",
    tamanho: "4,2 MB",
    pdfUrl: "https://bfapensoes.ao",
  },
  {
    id: "rcf-2024",
    titulo: "Relatório do Conselho Fiscal 2024",
    subtitulo: "Parecer Anual",
    ano: "2024",
    tipo: "Conselho Fiscal",
    tamanho: "1,5 MB",
    pdfUrl: "https://bfapensoes.ao",
  },
  {
    id: "rc-2024-s1",
    titulo: "Relatório e Contas 2024",
    subtitulo: "1º Semestre",
    ano: "2024",
    tipo: "Relatório e Contas",
    tamanho: "2,1 MB",
    pdfUrl: "https://bfapensoes.ao",
  },
  {
    id: "rc-2023",
    titulo: "Relatório e Contas 2023",
    subtitulo: "Exercício Anual",
    ano: "2023",
    tipo: "Relatório e Contas",
    tamanho: "3,9 MB",
    pdfUrl: "https://bfapensoes.ao",
  },
  {
    id: "rcf-2023",
    titulo: "Relatório do Conselho Fiscal 2023",
    subtitulo: "Parecer Anual",
    ano: "2023",
    tipo: "Conselho Fiscal",
    tamanho: "1,4 MB",
    pdfUrl: "https://bfapensoes.ao",
  },
  {
    id: "rc-2022",
    titulo: "Relatório e Contas 2022",
    subtitulo: "Exercício de Constituição",
    ano: "2022",
    tipo: "Relatório e Contas",
    tamanho: "1,9 MB",
    pdfUrl: "https://bfapensoes.ao",
  },
];

const ITEMS_PER_PAGE = 6;

export default function InformacaoFinanceiraSection() {
  const [selectedYear, setSelectedYear] = useState<string>("Todos");
  const [selectedType, setSelectedType] = useState<string>("Todos");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const filteredDocs = documentosData.filter((doc) => {
    const matchYear = selectedYear === "Todos" || doc.ano === selectedYear;
    const matchType = selectedType === "Todos" || doc.tipo === selectedType;
    return matchYear && matchType;
  });

  const totalResults = filteredDocs.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedDocs = filteredDocs.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleFilterChange = (year: string, type: string) => {
    setSelectedYear(year);
    setSelectedType(type);
    setCurrentPage(1);
  };

  return (
    <main>
        <Navbar />
    <section className="w-full bg-[#F6F3F0] py-12 md:py-20 font-sans relative min-h-[70vh]">
      <StickyPageHeader title="Informação Financeira" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-[11px] tracking-wider uppercase text-gray-500 mb-8"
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
          <span className="text-gray-400">INFORMAÇÃO FINANCEIRA</span>
        </nav>

        {/* Cabeçalho com Título + 2 Dropdowns à Direita */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#333333] tracking-tight">
            Informação Financeira
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            {/* Dropdown Ano */}
            <div className="relative">
              <select
                value={selectedYear}
                onChange={(e) =>
                  handleFilterChange(e.target.value, selectedType)
                }
                aria-label="Filtrar por ano"
                className="appearance-none bg-white border border-gray-200/90 rounded-[4px] pl-4 pr-10 py-3 text-xs font-medium text-gray-700 shadow-[0_2px_8px_rgba(0,0,0,0.02)] focus:outline-none focus:border-[#E87722] cursor-pointer min-w-[155px]"
              >
                <option value="Todos">Filtrar por ano</option>
                <option value="2026">2026</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Dropdown Tipo de Documento */}
            <div className="relative">
              <select
                value={selectedType}
                onChange={(e) =>
                  handleFilterChange(selectedYear, e.target.value)
                }
                aria-label="Filtrar por documento"
                className="appearance-none bg-white border border-gray-200/90 rounded-[4px] pl-4 pr-10 py-3 text-xs font-medium text-gray-700 shadow-[0_2px_8px_rgba(0,0,0,0.02)] focus:outline-none focus:border-[#E87722] cursor-pointer min-w-[175px]"
              >
                <option value="Todos">Tipo de documento</option>
                <option value="Relatório e Contas">Relatório e Contas</option>
                <option value="Conselho Fiscal">Conselho Fiscal</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Linha Divisória Horizontal */}
        <div className="w-full h-[1px] bg-gray-200/90 my-8" />

        {/* Grid de Cards */}
        {paginatedDocs.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paginatedDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white rounded-[6px] p-7 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-shadow flex flex-col justify-between min-h-[190px]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-xl font-bold text-[#333333]">
                        {doc.titulo}
                      </h2>
                      <span className="text-[11px] font-medium text-gray-400 shrink-0 mt-1">
                        PDF · {doc.tamanho}
                      </span>
                    </div>

                    {doc.subtitulo && (
                      <p className="mt-2 text-sm text-gray-500">
                        {doc.subtitulo}
                      </p>
                    )}
                  </div>

                  {/* Rodapé do Card */}
                  <div className="mt-8 flex items-center justify-between">
                    <a
                      href={doc.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#E87722] border-b border-[#E87722] pb-0.5 hover:text-[#c96012] transition-colors"
                    >
                      <FileText className="w-4 h-4 fill-[#E87722]/15" />
                      <span>Abrir PDF</span>
                    </a>

                    <a
                      href={doc.pdfUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-[#1C1F58] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Baixar</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* BARRA DE PAGINAÇÃO INFERIOR (Idêntica à imagem enviada) */}
            <div className="mt-14">
              <div className="border-t border-b border-gray-200/90 py-5 flex items-center justify-between px-4 sm:px-16">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={safePage === 1}
                  className={`text-xs font-bold tracking-wider uppercase transition-colors ${
                    safePage === 1
                      ? "text-gray-300 cursor-not-allowed"
                      : "text-[#333333] hover:text-[#E87722]"
                  }`}
                >
                  ANTERIOR
                </button>
                                    {/* Números das Páginas */}
                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => {
                      const isCurrent = pageNum === safePage;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
                            isCurrent
                              ? "bg-[#333333] text-white"
                              : "text-gray-600 hover:text-[#E87722]"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    }
                  )}
                </div>

                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={safePage === totalPages}
                  className={`text-xs font-bold tracking-wider uppercase transition-colors ${
                    safePage === totalPages
                      ? "text-gray-300 cursor-not-allowed"
                      : "text-[#333333] hover:text-[#E87722]"
                  }`}
                >
                  SEGUINTE
                </button>
              </div>

              <p className="mt-4 text-center text-xs text-gray-500">
                Total de {totalResults}{" "}
                {totalResults === 1 ? "resultado" : "resultados"}
              </p>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-[6px] p-10 text-center text-gray-500 text-sm">
            Nenhum documento encontrado para os filtros seleccionados.
          </div>
        )}
      </div>
    </section>
    <Footer />
    </main>
  );
}

              