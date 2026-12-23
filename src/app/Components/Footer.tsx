"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, X } from "lucide-react";

const siteMapData = {
  bfaPensoesCol1: [
    { label: "Quem Somos", href: "#sobre" },
    { label: "História", href: "#sobre" },
    { label: "Órgãos Sociais", href: "#sobre" },
    { label: "Biografia Órgãos Sociais", href: "#sobre" },
    { label: "Informação Financeira", href: "#dashboard" },
    { label: "Legislação e Normas", href: "#sobre" },
    { label: "Estrutura Accionista", href: "#sobre" },
    { label: "Modelo de Governo", href: "#sobre" },
    { label: "Estrutura Directiva", href: "#sobre" },
    { label: "Controlo Interno", href: "#sobre" },
  ],
  bfaPensoesCol2: [
    { label: "Recrutamento BFA Pensões", href: "#carreiras" },
    { label: "Comunicados de Imprensa", href: "#noticias" },
    { label: "Canal BFA Pensões", href: "#canal" },
    { label: "Media Kit", href: "#mediakit" },
    { label: "Notícias", href: "#noticias" },
  ],
  fundosSobGestao: [
    { label: "Fundos Abertos", href: "#simulador" },
    { label: "Simulador de Pensões", href: "#simulador" },
    { label: "Fundos Fechados", href: "#pre-adesao" },
    { label: "Nossos Serviços", href: "#dashboard" },
  ],
  apoioAoCliente: [
    { label: "Pré-Adesão Digital", href: "#pre-adesao" },
    { label: "Localizador de Postos", href: "#localizador" },
    { label: "Contactos BFA Pensões", href: "#localizador" },
    { label: "Centro de Reclamações", href: "#reclamacoes" },
    { label: "Provedor do Cliente", href: "#reclamacoes" },
    { label: "Perguntas Frequentes", href: "#faq" },
    { label: "Glossário", href: "#glossario" },
  ],
  sustentabilidade: [
    { label: "Estratégia de Sustentabilidade", href: "#sustentabilidade" },
    { label: "Literacia Financeira", href: "#simulador" },
  ],
};

export default function Footer() {
  const [siteMapOpen, setSiteMapOpen] = useState(false);

  return (
    <footer className="w-full bg-[#1C1F58] text-white font-sans relative">
      {/* CONTEÚDO PRINCIPAL DO FOOTER AZUL MARINHO */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* COLUNA 1: Fale Connosco */}
          <div>
            <h3 className="text-base font-bold text-white mb-4">
              Fale Connosco
            </h3>
            <p className="text-sm text-white/85 leading-relaxed max-w-xs">
              Disponível 24h por dia. Se tem dúvidas, sugestões ou reclamações,
              fale connosco.
            </p>
            <div className="mt-4">
              <Link
                href="#localizador"
                className="text-xs font-bold uppercase tracking-wider text-[#E87722] hover:underline"
              >
                Encontrar Posto Próximo →
              </Link>
            </div>
          </div>

          {/* COLUNA 2: Informações Úteis + Reguladores */}
          <div className="space-y-10">
            <div>
              <h3 className="text-base font-bold text-white mb-4">
                Informações Úteis
              </h3>
              <ul className="space-y-3 text-sm text-white/85">
                <li>
                  <Link href="#faq" className="hover:text-[#E87722] transition-colors">
                    Perguntas Frequentes
                  </Link>
                </li>
                <li>
                  <Link href="#glossario" className="hover:text-[#E87722] transition-colors">
                    Glossário
                  </Link>
                </li>
                <li>
                  <Link href="#carreiras" className="hover:text-[#E87722] transition-colors">
                    Ser colaborador BFA Pensões
                  </Link>
                </li>
                <li>
                  <Link href="#reclamacoes" className="hover:text-[#E87722] transition-colors">
                    Centro de Reclamações
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-base font-bold text-white mb-4">
                Reguladores
              </h3>
              <ul className="space-y-3 text-sm text-white/85">
                <li>
                  <a
                    href="https://arseg.ao"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E87722] transition-colors"
                  >
                    ARSEG
                  </a>
                </li>
                <li>
                  <a
                    href="https://bna.ao"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E87722] transition-colors"
                  >
                    Banco Nacional de Angola
                  </a>
                </li>
                <li>
                  <a
                    href="https://cmc.ao"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E87722] transition-colors"
                  >
                    Comissão do Mercado de Capitais
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* COLUNA 3: Redes Sociais + Grupo BFA */}
          <div className="space-y-10">
            <div>
              <h3 className="text-base font-bold text-white mb-4">
                Redes Sociais
              </h3>
              <div className="flex items-center space-x-3.5">
                <a
                  href="#facebook"
                  aria-label="Facebook BFA Pensões"
                  className="w-9 h-9 rounded-full bg-white text-[#1C1F58] flex items-center justify-center hover:bg-[#E87722] hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>
                <a
                  href="#youtube"
                  aria-label="YouTube BFA Pensões"
                  className="w-9 h-9 rounded-full bg-white text-[#1C1F58] flex items-center justify-center hover:bg-[#E87722] hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href="#linkedin"
                  aria-label="LinkedIn BFA Pensões"
                  className="w-9 h-9 rounded-full bg-white text-[#1C1F58] flex items-center justify-center hover:bg-[#E87722] hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                  </svg>
                </a>
                <a
                  href="#instagram"
                  aria-label="Instagram BFA Pensões"
                  className="w-9 h-9 rounded-full bg-white text-[#1C1F58] flex items-center justify-center hover:bg-[#E87722] hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>

                        <div>
              <h3 className="text-base font-bold text-white mb-4">
                Grupo BFA
              </h3>
              <ul className="space-y-3 text-sm text-white/85">
                <li>
                  <a
                    href="https://bfa.ao"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E87722] transition-colors"
                  >
                    Banco BFA
                  </a>
                </li>
                <li>
                  <a
                    href="#bfa-gestao"
                    className="hover:text-[#E87722] transition-colors"
                  >
                    BFA Gestão de Activos - SGOIC. S.A.
                  </a>
                </li>
                <li>
                  <a
                    href="#bfa-capital"
                    className="hover:text-[#E87722] transition-colors"
                  >
                    BFA Capital Markets - SDVM, S.A.
                  </a>
                </li>
                <li>
                  <Link
                    href="/"
                    className="hover:text-[#E87722] transition-colors"
                  >
                    BFA Pensões - SGFP, S.A.
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* BARRA INFERIOR DE COPYRIGHT + BOTÃO BRANCO "ABRIR MAPA DO SITE" */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/75 py-5 text-center sm:text-left">
            BFA Pensões 2026. Todos os direitos reservados.{" "}
            <Link
              href="#termos"
              className="underline hover:text-white transition-colors"
            >
              Termos e condições
            </Link>
          </p>

          <button
            onClick={() => setSiteMapOpen(!siteMapOpen)}
            className="w-full sm:w-auto bg-white text-[#1C1F58] hover:bg-gray-100 text-xs font-bold tracking-wider uppercase px-8 py-5 flex items-center justify-center sm:justify-between gap-8 transition-colors shadow-sm"
          >
            <span>
              {siteMapOpen ? "FECHAR MAPA DO SITE" : "ABRIR MAPA DO SITE"}
            </span>
            {siteMapOpen ? (
              <X className="w-4 h-4 text-[#1C1F58]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#1C1F58]" />
            )}
          </button>
        </div>
      </div>

      {/* PAINEL BRANCO DO MAPA DO SITE */}
      {siteMapOpen && (
        <div className="w-full bg-white text-gray-800 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-12 grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Bloco 1: A BFA Pensões + Sustentabilidade */}
            <div className="md:col-span-6 space-y-8">
              <div>
                <h4 className="text-sm font-bold text-[#1C1F58] mb-4">
                  A BFA Pensões
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <ul className="space-y-2.5 text-xs text-gray-600">
                    {siteMapData.bfaPensoesCol1.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setSiteMapOpen(false)}
                          className="hover:text-[#E87722] transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-2.5 text-xs text-gray-600">
                    {siteMapData.bfaPensoesCol2.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setSiteMapOpen(false)}
                          className="hover:text-[#E87722] transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <h4 className="text-sm font-bold text-[#1C1F58] mb-3">
                  Sustentabilidade
                </h4>
                <ul className="space-y-2.5 text-xs text-gray-600">
                  {siteMapData.sustentabilidade.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setSiteMapOpen(false)}
                        className="hover:text-[#E87722] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bloco 2: Fundos Sob Gestão */}
            <div className="md:col-span-3">
              <h4 className="text-sm font-bold text-[#1C1F58] mb-4">
                Fundos Sob Gestão
              </h4>
              <ul className="space-y-2.5 text-xs text-gray-600">
                {siteMapData.fundosSobGestao.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setSiteMapOpen(false)}
                      className="hover:text-[#E87722] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bloco 3: Apoio ao Cliente */}
            <div className="md:col-span-3">
              <h4 className="text-sm font-bold text-[#1C1F58] mb-4">
                Apoio ao Cliente
              </h4>
              <ul className="space-y-2.5 text-xs text-gray-600">
                {siteMapData.apoioAoCliente.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setSiteMapOpen(false)}
                      className="hover:text-[#E87722] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
