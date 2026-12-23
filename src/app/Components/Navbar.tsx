"use client";
import Image from "next/image";
import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  Search,
  Menu,
  X,
  Calculator,
  MapPin,
  FileText,
  TrendingUp,
  Lightbulb,
  ShieldCheck,
  Users,
  Globe,
} from "lucide-react";

interface SubCategory {
  title: string;
  items?: { label: string; href: string }[];
  previewTitle: string;
  previewDescription?: string;
  previewCta?: { label: string; href: string };
  highlights?: { icon: React.ReactNode; label: string }[];
  image: string;
}

interface MenuSection {
  label: string;
  categories: SubCategory[];
}

const megaMenuData: MenuSection[] = [
  {
    label: "A BFA PENSÕES",
    categories: [
      {
        title: "CONHEÇA A BFA PENSÕES",
        items: [
          { label: "QUEM SOMOS", href: "/QuemSomos" },
          { label: "HISTÓRIA", href: "/NossaHistoria" },
          { label: "ÓRGÃOS SOCIAIS", href: "/OrgaosSociais" },
          { label: "BIOGRAFIA ÓRGÃOS SOCIAIS", href: "/Biografia" },
        ],
        previewTitle: "Quem Somos",
        highlights: [
          { icon: <Lightbulb className="w-5 h-5" />, label: "Inovação" },
          { icon: <ShieldCheck className="w-5 h-5" />, label: "Transparência" },
          { icon: <Users className="w-5 h-5" />, label: "Proximidade" },
          { icon: <Globe className="w-5 h-5" />, label: "Sustentabilidade" },
        ],
        image: "/images/slide2.jpg",
      },
      {
        title: "GOVERNAÇÃO CORPORATIVA",
        items: [
          { label: "ESTRUTURA ACCIONISTA", href: "/EstruturaAcionista" },
          { label: "MODELO DE GOVERNO", href: "/ModeloGov" },
          { label: "ESTRUTURA DIRECTIVA", href: "/EstruturaDiretiva" },
        ],
        previewTitle: "Governação Corporativa",
        previewDescription:
          "Rigor, ética e conformidade com as normas da CMC e do Banco Nacional de Angola.",
        image: "/images/slide1-top.jpg",
      },
      {
        title: "TRABALHAR NA BFA PENSÕES",
        items: [
          { label: "RECRUTAMENTO BFA PENSÕES", href: "/Recrutamento" },
         
        ],
        previewTitle: "Governação Corporativa",
        previewDescription:
          "Rigor, ética e conformidade com as normas da CMC e do Banco Nacional de Angola.",
        image: "/images/slide1-top.jpg",
      },

      
      {
        title: "INFORMAÇÃO FINANCEIRA",
        items: [
          { label: "INFORMAÇÃO FINANCEIRA", href: "/InformacoesFinanceira" },
          
        ],
        previewTitle: "Transparência Financeira",
        previewDescription:
          "Acompanhe a evolução histórica do Fundo BFA Sustentável de forma visual e descarregue os relatórios oficiais.",
        previewCta: { label: "VER DASHBOARD DE RENTABILIDADE", href: "#dashboard" },
        image: "/images/slide1-bottom.jpg",
      },

      {
        title: "NOTÍCIAS",
        items: [
          { label: "NOTÍCIAS", href: "#dashboard" },
          { label: "MEDIA KIT", href: "#dashboard" },
           { label: "CANAL BFA PENSÕES", href: "#dashboard" },
        ],
        previewTitle: "Transparência Financeira",
        previewDescription:
          "Acompanhe a evolução histórica do Fundo BFA Sustentável de forma visual e descarregue os relatórios oficiais.",
        previewCta: { label: "VER DASHBOARD DE RENTABILIDADE", href: "#dashboard" },
        image: "/images/slide1-bottom.jpg",
      },
    ],
  },
  {
    label: "GUIA DOS FUNDOS",
    categories: [
      {
        title: "Legislação e Normas",
        items: [
          { label: "FUNDO BFA SUSTENTÁVEL", href: "#dashboard" },
        
          { label: "BENEFÍCIOS FISCAIS", href: "#simulador" },
        ],
        previewTitle: "Planeie o Seu Futuro",
        previewDescription:
          "Comece a poupar a partir de Kz 5.000,00/mês e simule quanto vai acumular para a reforma ou ensino superior.",
        previewCta: { label: "SIMULAR RENDIMENTO AGORA", href: "#simulador" },
        highlights: [
          { icon: <Calculator className="w-5 h-5" />, label: "Simulador" },
          { icon: <TrendingUp className="w-5 h-5" />, label: "Rentabilidade" },
        ],
        image: "/images/slide2.jpg",
      },
      {
        title: "Serviços",
        items: [
         
        ],
        previewTitle: "Planeie o Seu Futuro",
        previewDescription:
          "Comece a poupar a partir de Kz 5.000,00/mês e simule quanto vai acumular para a reforma ou ensino superior.",
        previewCta: { label: "SIMULAR RENDIMENTO AGORA", href: "#simulador" },
        highlights: [
          { icon: <Calculator className="w-5 h-5" />, label: "Simulador" },
          { icon: <TrendingUp className="w-5 h-5" />, label: "Rentabilidade" },
        ],
        image: "/images/slide2.jpg",
      },

      {
        title: "FUNDOS ABERTOS ",
        items: [
          
        ],
        previewTitle: "Planeie o Seu Futuro",
        previewDescription:
          "Comece a poupar a partir de Kz 5.000,00/mês e simule quanto vai acumular para a reforma ou ensino superior.",
        previewCta: { label: "SIMULAR RENDIMENTO AGORA", href: "#simulador" },
        highlights: [
          { icon: <Calculator className="w-5 h-5" />, label: "Simulador" },
          { icon: <TrendingUp className="w-5 h-5" />, label: "Rentabilidade" },
        ],
        image: "/images/slide2.jpg",
      },
      {
        title: "FUNDOS FECHADOS",
        items: [
          
        ],
        previewTitle: "Soluções para Empresas",
        previewDescription:
          "Retenha talentos oferecendo um plano de pensões personalizado aos seus colaboradores.",
        previewCta: { label: "SOLICITAR PROPOSTA", href: "#pre-adesao" },
        image: "/images/slide1-top.jpg",
      },
    ],
  },
  {
    label: "ÁREA DO CLIENTE",
    categories: [
      {
        title: "FALE CONNOSCO",
        items: [
          { label: "CONTACTOS BFA PENSÕES", href: "#pre-adesao" },
           { label: "PROVEDOR DO CLIENTE", href: "#pre-adesao" },
            { label: "FAQS", href: "#pre-adesao" },
             { label: "GLOSSÁRIO", href: "#pre-adesao" },
        
        ],
        previewTitle: "Pré-Adesão Sem Burocracia",
        previewDescription:
          "Preencha os seus dados online e gere o formulário oficial de 3 páginas já preenchido, pronto só para assinar no balcão.",
        previewCta: { label: "INICIAR PRÉ-ADESÃO", href: "#pre-adesao" },
        highlights: [
          { icon: <FileText className="w-5 h-5" />, label: "PDF Preenchido" },
          { icon: <MapPin className="w-5 h-5" />, label: "Balcões Próximos" },
        ],
        image: "/images/slide1-bottom.jpg",
      },
      {
        title: "CENTRO DE RECLAMAÇÕES ",
        items: [
         
        ],
        previewTitle: "Encontre um Balcão BFA",
        previewDescription:
          "Pesquise por província ou município (Talatona, Maianga, Lobito, Lubango) sem precisar baixar listas em PDF.",
        previewCta: { label: "PROCURAR POSTO PRÓXIMO", href: "#localizador" },
        image: "/images/slide2.jpg",
      },

       {
        title: "CANAIS DE DENÚNCIA ",
        items: [
          { label: "LOCALIZADOR DE POSTOS POR PROXIMIDADE", href: "#localizador" },
          
        ],
        previewTitle: "Encontre um Balcão BFA",
        previewDescription:
          "Pesquise por província ou município (Talatona, Maianga, Lobito, Lubango) sem precisar baixar listas em PDF.",
        previewCta: { label: "PROCURAR POSTO PRÓXIMO", href: "#localizador" },
        image: "/images/slide2.jpg",
      },

    ],
  },
  {
    label: "SUSTENTABILIDADE",
    categories: [
      {
        title: "ESTRATÉGIA DE SUSTENTABILIDADE",
        
        previewTitle: "Sustentabilidade BFA",
        previewDescription:
          "Iniciativas de educação financeira e investimentos alinhados com o desenvolvimento sustentável de Angola.",
        image: "/images/slide2.jpg",
      },
    ],
  },
];

const usefulLinks = [
  { label: "Linha de Atendimento 24h", href: "#localizador" },
  { label: "Balcões BFA", href: "#localizador" },
  { label: "Perguntas Frequentes", href: "#faq" },
  { label: "Glossário", href: "#glossario" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<"PT" | "EN">("PT");
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  // Estados do Mega Menu Desktop
  const [activeTopMenu, setActiveTopMenu] = useState<string | null>(null);
  const [activeCategoryIdx, setActiveCategoryIdx] = useState<number>(0);

  // Estados Mobile e Busca
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const currentSection = megaMenuData.find((m) => m.label === activeTopMenu);
  const currentCategory =
    currentSection?.categories[activeCategoryIdx] || currentSection?.categories[0];
  const hasSubItems = (currentCategory?.items?.length ?? 0) > 0;

  return (
    
    <header
      className="w-full sticky top-0 z-50 shadow-md font-sans "
      onMouseLeave={() => setActiveTopMenu(null)}
    >
      {/* BARRA SUPERIOR AZUL MARINHO */}
      <nav className="bg-[#1C1F58] text-white h-16 md:h-20 px-4 md:px-10 lg:px-16 flex items-center justify-between relative z-50 ">
        <div className="flex items-center space-x-8 lg:space-x-10 max-w-6xl mx-auto w-full">
          {/* Logo BFA Pensões */}
          <Link href="/" className="flex items-center space-x-2.5">
            <div className="  flex items-center justify-center rounded-[2px] shrink-0">
               <Image
                    height={100}
                    width={150}
                    src="https://res.cloudinary.com/dhpa1juyr/image/upload/v1797865210/logo-bfa-pens%C3%B5es_es28zj.svg"
                    alt="Logo BFA Pensões"
                />
            </div>
          </Link>

          {/* Links Principais Desktop */}
          <ul className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {megaMenuData.map((section) => {
              const isActive = activeTopMenu === section.label;
              return (
                <li
                  key={section.label}
                  className="py-7"
                  onMouseEnter={() => {
                    setActiveTopMenu(section.label);
                    setActiveCategoryIdx(0);
                  }}
                >
                  <button
                    onClick={() =>
                      setActiveTopMenu(isActive ? null : section.label)
                    }
                    className={`flex items-center space-x-1.5 text-xs font-bold tracking-wider uppercase transition-colors ${
                      isActive ? "text-[#FE760F]" : "text-white hover:text-[#FE760F]"
                    }`}
                  >
                    <span>{section.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isActive ? "rotate-180 text-[#FE760F]" : "opacity-80"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
                {/* Direita Desktop: Idioma + Pesquisar */}
        <div className="hidden lg:flex items-center space-x-8">
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center space-x-1 text-xs font-semibold tracking-wider uppercase hover:text-[#FE760F] transition-colors"
            >
              <span>{language}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {langDropdownOpen && (
              <div className="absolute right-0 mt-3 w-20 bg-white text-gray-800 rounded shadow-lg py-1 z-50">
                <button
                  onClick={() => {
                    setLanguage("PT");
                    setLangDropdownOpen(false);
                  }}
                  className="block w-full text-left px-3 py-1.5 text-xs font-bold hover:bg-gray-100"
                >
                  PT
                </button>
                <button
                  onClick={() => {
                    setLanguage("EN");
                    setLangDropdownOpen(false);
                  }}
                  className="block w-full text-left px-3 py-1.5 text-xs font-bold hover:bg-gray-100"
                >
                  EN
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="flex items-center space-x-2 text-xs font-semibold tracking-wider uppercase hover:text-[#FE760F] transition-colors"
          >
            <span>PESQUISAR</span>
            <Search className="w-4 h-4" />
          </button>
        </div>

        {/* Direita Mobile */}
        <div className="flex lg:hidden items-center space-x-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center space-x-2 text-xs font-bold tracking-wider uppercase"
            aria-label="Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-white" />
            ) : (
              <Menu className="w-5 h-5 text-white" />
            )}
            <span>MENU</span>
          </button>

          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-1"
            aria-label="Pesquisar"
          >
            <Search className="w-5 h-5 text-white" />
          </button>
        </div>
      </nav>

      {/* MEGA MENU DESKTOP */}
      {currentSection && currentCategory && (
        <div className="hidden lg:block absolute left-0 right-0 top-full bg-white shadow-2xl border-t border-gray-100 z-40">
          <div className="max-w-[1440px] mx-auto grid grid-cols-12 min-h-[340px]">
            {/* Coluna 1: Categorias Principais */}
            <div className="col-span-3 py-10 px-12 border-r border-gray-100 space-y-5">
              {currentSection.categories.map((cat, idx) => (
                <button
                  key={cat.title}
                  onMouseEnter={() => setActiveCategoryIdx(idx)}
                  onClick={() => setActiveCategoryIdx(idx)}
                  className={`block text-left text-xs font-bold tracking-wider uppercase transition-colors ${
                    activeCategoryIdx === idx
                      ? "text-[#1C1F58]"
                      : "text-gray-500 hover:text-[#1C1F58]"
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            {/* Coluna 2: Sub-itens da Categoria Selecionada */}
            {hasSubItems && (
            <div className="col-span-3 py-10 px-10 border-r border-gray-100 space-y-5">
              {currentCategory.items?.map((subItem, idx) => (
                <a
                  key={subItem.label}
                  href={subItem.href}
                  onClick={() => setActiveTopMenu(null)}
                  className={`block text-xs font-bold tracking-wider uppercase transition-colors ${
                    idx === 0
                      ? "text-[#FE760F]"
                      : "text-gray-700 hover:text-[#FE760F]"
                  }`}
                >
                  {subItem.label}
                </a>
              ))}
            </div>
            )}

            {/* Colunas 3 e 4: Painel Visual + Imagem Institucional */}
            <div className={`${hasSubItems ? "col-span-6" : "col-span-9"} flex flex-col justify-between`}>
              <div className="grid grid-cols-12 flex-1">
                {/* Texto / Ícones / Botão Rápido */}
                <div className="col-span-7 p-10 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-[#333333]">
                    {currentCategory.previewTitle}
                  </h3>

                  {currentCategory.highlights && (
                    <div className="flex items-center space-x-5 mt-6">
                      {currentCategory.highlights.map((hl) => (
                        <div
                          key={hl.label}
                          className="flex flex-col items-center text-center"
                        >
                          <div className="w-11 h-11 rounded-full bg-gray-100 text-gray-700 flex items-center justify-center mb-2">
                            {hl.icon}
                          </div>
                          <span className="text-[11px] font-medium text-gray-600">
                            {hl.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {currentCategory.previewDescription && (
                    <p className="mt-4 text-xs text-gray-600 leading-relaxed">
                      {currentCategory.previewDescription}
                    </p>
                  )}

                  {currentCategory.previewCta && (
                    <div className="mt-6">
                      <a
                        href={currentCategory.previewCta.href}
                        onClick={() => setActiveTopMenu(null)}
                        className="inline-block bg-[#FE760F] hover:bg-[#e5680d] text-white text-[11px] font-bold tracking-wider uppercase px-5 py-2.5 rounded-[3px] transition-colors"
                      >
                        {currentCategory.previewCta.label}
                      </a>
                    </div>
                  )}
                </div>

                {/* Foto à Direita */}
                <div className="col-span-5 h-full overflow-hidden">
                  <Image
                    height={400}
                    width={400}
                    src={currentCategory.image}
                    alt={currentCategory.previewTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Barra Inferior de Links Úteis */}
              <div className="border-t border-gray-100 px-10 py-3.5 flex items-center space-x-6 bg-gray-50/60">
                <span className="text-xs font-medium text-gray-700">
                  Links Úteis
                </span>
                <div className="flex items-center space-x-5">
                  {usefulLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setActiveTopMenu(null)}
                      className="text-xs font-medium text-[#FE760F] hover:underline"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BARRA DE PESQUISA */}
      {searchOpen && (
        <div className="bg-[#151845] px-4 md:px-16 py-3 border-t border-white/10 flex items-center justify-between">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Pesquisar fundos, balcões em Luanda, simulador..."
            className="w-full bg-transparent text-white placeholder-white/60 text-sm focus:outline-none"
            autoFocus
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="text-white/70 hover:text-white ml-3"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* MENU MOBILE */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-white z-40 overflow-y-auto flex flex-col">
          <div className="bg-[#3B3E44] text-white px-5 py-3.5 flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider uppercase">
              MENU
            </span>
            <div className="border-l border-white/30 pl-4">
              <button
                onClick={() => setLanguage(language === "PT" ? "EN" : "PT")}
                className="flex items-center space-x-1 text-xs font-semibold uppercase"
              >
                <span>{language}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="divide-y divide-gray-200 border-b border-gray-200">
            {megaMenuData.map((section) => {
              const isExpanded = expandedMobileItem === section.label;
              return (
                <div key={section.label} className="bg-white">
                  <button
                    onClick={() =>
                      setExpandedMobileItem(isExpanded ? null : section.label)
                    }
                    className="w-full px-5 py-4 flex items-center justify-between text-left"
                  >
                    <span className="text-xs font-bold tracking-wide uppercase text-gray-800">
                      {section.label}
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 text-gray-600 transition-transform ${
                        isExpanded ? "rotate-90 text-[#FE760F]" : ""
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="bg-gray-50 px-6 pb-4 pt-2 space-y-4">
                      {section.categories.map((cat) => (
                        <div key={cat.title}>
                          <p className="text-[11px] font-bold uppercase text-[#1C1F58] mb-1.5">
                            {cat.title}
                          </p>
                          {cat.items && cat.items.length > 0 && (
                          <div className="space-y-1 pl-2 border-l-2 border-[#FE760F]/40">
                            {cat.items.map((sub) => (
                              <a
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block py-1 text-sm text-gray-700 hover:text-[#FE760F]"
                              >
                                {sub.label}
                              </a>
                            ))}
                          </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Secção Inferior: Links Úteis */}
          <div className="px-5 py-6 flex-1 bg-white">
            <h3 className="text-base font-normal text-gray-800 mb-4">
              Links Úteis
            </h3>
            <ul className="space-y-3.5">
              {usefulLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-medium text-[#FE760F] hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}

         