"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, X, ArrowUpRight } from "lucide-react";
import StickyPageHeader from "../Components//StickyPageHeader";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

interface Administrador {
  id: string;
  nome: string;
  cargo: string;
  nacionalidade: string;
  foto: string;
  qualificacoes: string[];
  carreira: string[];
}

const administradores: Administrador[] = [
  {
    id: "antonio-matias",
    nome: "António José Simões Matias",
    cargo: "Presidente do Conselho de Administração",
    nacionalidade: "Angolana",
    foto: "https://res.cloudinary.com/dhpa1juyr/image/upload/v1797952675/Unconfirmed_564073_nsq93v.jpg",
    qualificacoes: [
      "Licenciado em Gestão de Empresas pela Faculdade de Economia da Universidade Agostinho Neto.",
      "Pós-Graduação em Banca, Seguros e Mercados Financeiros pelo Instituto Superior de Línguas e Administração de Lisboa (ISLA).",
    ],
    carreira: [
      "Mais de 30 anos de experiência no sector financeiro.",
      "Presidente do Conselho de Administração da BFA Pensões-SGFP, S.A. - Novembro de 2022 até à presente data.",
      "Foi Administrador do Banco de Fomento Angola, entre 2005 e 2022.",
      "Presidente da Direcção do IFBA - Instituto de Formação Bancária de Angola.",
      "A par de uma carreira na área económica, possui mais de 20 anos de experiência na banca, tendo ingressado no BFA em Janeiro de 1998. No seu percurso, exerceu diversas funções na área de Crédito e na Direcção de Empresas.",
    ],
  },
  {
    id: "vera-escorcio",
    nome: "Vera Cristina Dos Anjos Tangue Escorcio",
    cargo: "Vice-Presidente do Conselho de Administração",
    nacionalidade: "Angolana",
    foto: "https://res.cloudinary.com/dhpa1juyr/image/upload/v1797952675/Unconfirmed_967208_ijn5gj.webp",
    qualificacoes: [
      "Licenciatura em Economia, com especialização em Economia de Empresas, pela Universidade Nova de Lisboa.",
      "Pós-Graduação em Gestão Bancária pela Católica Lisbon School of Business & Economics.",
      "Programa de Liderança Estratégica, Estratégia e Inovação pela Derived Vectors – The Strategy Trainers.",
      "Mestrado Executivo Avançado em Gestão pela NOVA School of Business & Economics (componente curricular).",
    ],
    carreira: [
      "Mais de 25 anos de experiência nos sectores bancário, financeiro e empresarial.",
      "Vice-Presidente do Conselho de Administração da BFA Pensões-SGFP, S.A. desde Julho de 2026.",
      "Foi Presidente do Conselho de Administração do IGAPE – Instituto de Gestão de Activos e Participações do Estado, entre 2023 e 2024.",
      "Exerceu as funções de Presidente do Conselho Fiscal da ANPG – Agência Nacional de Petróleo, Gás e Biocombustíveis, entre 2023 e 2025.",
      "Foi Administradora Executiva (CFO) do Banco de Fomento Angola, entre 2009 e 2023.",
      "Desempenhou igualmente as funções de Vice-Presidente do Conselho de Administração da BFA Gestão de Activos e da BFA Capital Markets, bem como cargos de direcção financeira e fiscalização em diversas instituições dos sectores financeiro e industrial.",
    ],
  },
  {
    id: "henda-silva",
    nome: "Henda Mondlane Ferreira da Silva",
    cargo: "Presidente da Comissão Executiva",
    nacionalidade: "Angolana",
    foto: "https://res.cloudinary.com/dhpa1juyr/image/upload/v1797952676/Unconfirmed_752899_kiee7q.jpg",
    qualificacoes: [
      "Licenciatura em Matemática pela Universidade Agostinho Neto.",
      "Mestrado em Ciências Actuariais pelo ISEG – Instituto Superior de Economia e Gestão, Portugal.",
      "MBA pela IMF Business School / Universidad Antonio Nebrija, Espanha.",
    ],
    carreira: [
      "Mais de 25 anos de experiência nos sectores segurador, actuarial, fundos de pensões e gestão de riscos.",
      "Presidente da Comissão Executiva da BFA Pensões-SGFP, S.A. desde Julho de 2026.",
      "Foi Administrador Executivo da ENSA – Seguros de Angola, entre 2015 e 2019 e entre 2022 e 2025, com responsabilidade pelas áreas de Seguros Vida e Não Vida, Actuariado, Gestão de Riscos, Auditoria Interna, Organização e Processos, Assuntos Jurídicos e Fundos de Pensões.",
      "Exerceu as funções de Director Técnico Vida e Fundos de Pensões da ENSA, entre 2008 e 2015.",
      "Foi membro da Comissão de Auditoria, Risco e Compliance do Banco Postal e Assessor da Sociedade Mineira de Catoca nas áreas de gestão de riscos e processos.",
      "Paralelamente à sua actividade executiva, é Docente Universitário desde 1999 e Presidente da Associação Angolana de Actuários desde 2020.",
    ],
  },
  {
    id: "neusa-pilartes",
    nome: "Neusa Pilartes da Silva",
    cargo: "Administradora Executiva",
    nacionalidade: "Angolana",
    foto: "https://res.cloudinary.com/dhpa1juyr/image/upload/v1797952676/Unconfirmed_227673_ggaiwh.jpg",
    qualificacoes: [
      "Licenciada em Gestão Bancária e Seguradora pelo Instituto Superior Politécnico Internacional, em Portugal.",
      "Mestre em Economia Monetária e Financeira pela Faculdade de Economia da Universidade Agostinho Neto, em parceria com o ISEG – Instituto Superior de Economia e Gestão, em Luanda.",
      "Pós-Graduação em Compliance e Combate ao Branqueamento de Capitais pelo Centro de Estudos de Ciências Jurídica-Económicas e Sociais da Universidade Agostinho Neto, em Luanda.",
      "Pós-Graduação em Gestão de Empresas pela Católica Lisbon Negócios & Economia, em Lisboa.",
      "Programa Avançado de Gestão para Executivos pela Católica Lisbon Negócios & Economia, em Lisboa.",
    ],
    carreira: [
      "Mais de 19 anos de experiência no sector financeiro.",
      "Administradora Executiva da BFA Pensões-SGFP, S.A. – Fevereiro de 2023 até à presente data.",
      "Eleita para o segundo mandato como Presidente do Conselho Fiscal da Associação Mutualista dos Trabalhadores do Instituto de Supervisão de Seguros.",
      "Desempenhou o cargo de Directora do Gabinete de Apoio ao Conselho de Administração da Agência Angolana de Regulação e Supervisão de Seguros (ARSEG), até Maio de 2023.",
      "Foi Chefe do Departamento de Supervisão de Fundos de Pensões da Agência Angolana de Regulação e Supervisão de Seguros (ARSEG), entre 2020 e 2023.",
      "Entre 2010 e 2015, foi Chefe de Secção Vida/Ramos Pessoais no Instituto de Supervisão de Seguros.",
      "Foi Gestora Sénior de Grandes Empresas no Banco Espírito Santo Angola, entre 2008 e 2009.",
    ],
  },
  {
    id: "gualter-kiffen",
    nome: "Gualter Alexandre Coelho Balsemão Kiffen",
    cargo: "Administrador Executivo",
    nacionalidade: "Angolana",
    foto: "https://res.cloudinary.com/dhpa1juyr/image/upload/v1797952677/Unconfirmed_903187_nqc0ia.jpg",
    qualificacoes: [
      "Curso Superior em Gestão Financeira pela Universidade de Brasília.",
      "Pós-Graduação em Business Management pelo ISCTE – Instituto Universitário de Lisboa.",
    ],
    carreira: [
      "Mais de 24 anos de experiência no sector financeiro e bancário.",
      "Administrador Executivo da BFA Pensões-SGFP, S.A. desde Julho de 2026.",
      "Exerceu funções de Director das Médias Empresas do Banco de Fomento Angola entre 2022 e Junho de 2026, sendo responsável pela gestão e coordenação de equipas comerciais especializadas no segmento empresarial.",
      "Foi Director Regional da Banca de Particulares e Negócios entre 2019 e 2022.",
      "Entre 2016 e 2019 integrou o Plano Estratégico do BFA, liderando iniciativas de Optimização da Rede Física e Dimensionamento das equipas comerciais, e a iniciativa da segmentação das Empresas.",
      "Ao longo da sua carreira no BFA, desempenhou ainda funções de Director de Zona, Gerente de Balcão e Gestor de Clientes, acumulando uma sólida experiência em banca comercial, desenvolvimento de negócios, gestão de equipas e relacionamento com clientes.",
    ],
  },
 
];

export default function BiografiaOrgaosSection() {
  const [selectedAdmin, setSelectedAdmin] = useState<Administrador | null>(null);

  // Fechar modal com a tecla ESC e bloquear scroll de fundo
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedAdmin(null);
    };

    if (selectedAdmin) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedAdmin]);

  return (
    <main>
        <Navbar />
    <section className="w-full bg-white py-12 md:py-20 font-sans relative">
      <StickyPageHeader title="Biografia Órgãos Sociais" />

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
            CONHEÇA A BFA PENSÕES
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-400">BIOGRAFIA ÓRGÃOS SOCIAIS</span>
        </nav>

        {/* Título e Subtítulo */}
        <div className="max-w-2xl">
          <h1 className="text-4xl lg:text-5xl font-bold text-[#333333] tracking-tight">
            Biografia Órgãos Sociais
          </h1>
          <p className="mt-3 text-base text-gray-600">
            Conselho de Administração e Órgãos Estatutários
          </p>
        </div>

        <div className="w-full h-[1px] bg-gray-200 my-10" />

        {/* GRID LIMPO DE 6 PROFISSIONAIS (3 colunas no desktop, 2 no tablet, 1 no mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {administradores.map((admin) => (
            <button
              key={admin.id}
              onClick={() => setSelectedAdmin(admin)}
              className="group text-left bg-white border border-gray-200/80  rounded-[6px] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_28px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col focus:outline-none"
            >
              {/* Foto em proporção vertical sem distorção */}
              <div className="w-full aspect-[4/4.5]  overflow-hidden relative">
                <Image
                  height={200}
                  width={200}
                  src={admin.foto}
                  alt={admin.nome}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              {/* Nome e Cargo */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#333333] group-hover:text-[#1C1F58] transition-colors leading-snug">
                    {admin.nome}
                  </h2>
                  <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
                    {admin.cargo}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#E87722]">
                  <span>Ver biografia</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* MODAL DE BIOGRAFIA (Fundo escurecido + caixa limpa) */}
      {selectedAdmin && (
        <div
          onClick={() => setSelectedAdmin(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-3xl rounded-[6px] shadow-2xl overflow-hidden my-auto relative animate-fadeIn"
          >
            {/* Botão Fechar no Canto Superior Direito */}
            <button
              onClick={() => setSelectedAdmin(null)}
              aria-label="Fechar biografia"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-gray-100 hover:bg-[#1C1F58] text-gray-700 hover:text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 max-h-[85vh] overflow-y-auto">
              {/* Coluna Esquerda do Modal: Foto + Nacionalidade */}
              <div className="md:col-span-5 bg-[#F6F3F0] p-6 sm:p-8 flex flex-col justify-between">
                <div className="w-full aspect-[4/4.8] bg-white rounded-[4px] overflow-hidden shadow-sm">
                  <Image
                    src={selectedAdmin.foto}
                    alt={selectedAdmin.nome}
                    height={200}
                    width={200}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200/80">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    Nacionalidade
                  </span>
                  <span className="text-sm font-semibold text-[#333333]">
                    {selectedAdmin.nacionalidade}
                  </span>
                </div>
              </div>

              {/* Coluna Direita do Modal: Currículo Completo */}
              <div className="md:col-span-7 p-6 sm:p-8 md:pr-12 space-y-6">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#E87722]">
                    {selectedAdmin.cargo}
                  </span>
                  <h2 className="text-2xl font-bold text-[#333333] mt-1 leading-snug">
                    {selectedAdmin.nome}
                  </h2>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#1C1F58] mb-2.5">
                    Qualificações
                  </h3>
                  <ul className="space-y-2 text-sm text-[#4A4A4A] leading-relaxed list-disc pl-4">
                    {selectedAdmin.qualificacoes.map((q, idx) => (
                      <li key={idx}>{q}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#1C1F58] mb-2.5">
                    Resumo da Carreira
                  </h3>
                  <div className="space-y-2.5 text-sm text-[#4A4A4A] leading-relaxed">
                    {selectedAdmin.carreira.map((c, idx) => (
                      <p key={idx}>{c}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
    <Footer />
    </main>
  );
}
