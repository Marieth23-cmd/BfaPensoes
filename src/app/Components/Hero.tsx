"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

interface Slide {
  id: number;
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  layout: "double" | "single";
  images: string[];
}

const slides: Slide[] = [
  {
    id: 0,
    title: "BFA Pensões e Kixicrédito Angola",
    description:
      "No dia 25 de Setembro de 2025, a BFA Pensões e a Kixicrédito Angola S.A. formalizaram a adesão colectiva ao Fundo de Pensões Aberto BFA Sustentável.",
    ctaText: "SAIBA MAIS",
    ctaHref: "#simulador",
    layout: "double",
    images: [
      "https://res.cloudinary.com/dhpa1juyr/image/upload/v1797604977/pridacolecao_z8ygty.png",
      "https://res.cloudinary.com/dhpa1juyr/image/upload/v1797604976/segundacolecao_tit9tq.png",
    ],
  },
  {
    id: 1,
    title: "Parceria Estratégica BFA Pensões e ISPB",
    description:
      "A BFA Pensões e ISPB oficializam parceria estratégica em prol da educação e da literacia financeira.",
    ctaText: "SAIBA MAIS",
    ctaHref: "#pre-adesao",
    layout: "single",
    images: ["https://res.cloudinary.com/dhpa1juyr/image/upload/v1797604977/sgundaimagebfa_sp3dzp.png"],
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Troca automática de slide a cada 6 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const activeData = slides[currentSlide];

  return (
    <section className="max-w-[1300px] mx-auto mb-7 md:mb-10 lg:mb-14  bg-white  overflow-hidden">
      <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 min-h-[520px] lg:h-[700px]">
        
        {/* COLUNA DE TEXTO (ESQUERDA NO DESKTOP / EMBAIXO NO MOBILE) */}
        <div className="lg:col-span-1 flex flex-col justify-between px-6 py-8 md:px-12 lg:px-16 lg:py-14 bg-white lg:bg-transparent">
          
          {/* Indicadores Horizontais (Desktop: no topo à esquerda) */}
          <div className="hidden lg:flex items-center space-x-2">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Ir para slide ${index + 1}`}
                className={`h-[6px] rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "w-32  bg-gradient-to-r from-[#E87722] to-[#F38B2B] hover:from-[#d66816]"
                    : "w-16 bg-[#dfdcda] hover:bg-gray-600"
                }`}
              />
            ))}
          </div>

          {/* Título e Descrição */}
          <div className="lg:mb-44 lg:pr-4">
            <h1 className="text-[28px] sm:text-4xl lg:text-[42px] font-bold text-[#333333] leading-[1.15] tracking-tight">
              {activeData.title}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#4A4A4A] leading-relaxed max-w-md">
              {activeData.description}
            </p>
          </div>

          {/* Botão CTA Laranja (Largo no mobile, compacto no desktop) */}
          <div className="flex gap-4 mt-7 lg:mt-10">
            <Link
              href={activeData.ctaHref}
              className="inline-block w-auto text-center bg-gradient-to-r 
              from-[#E87722] to-[#F38B2B] hover:from-[#d66816] hover:to-[#e07b1e]
               text-white text-xs sm:text-sm font-bold tracking-wider uppercase px-8 sm:px-12 py-4 lg:py-3.5
                rounded-[4px] shadow-sm transition-all"
            >
              {activeData.ctaText}
            </Link>

             <Link
              href="#simular-rendimento"
              className="inline-block w-auto text-center bg-[#333333] hover:bg-[#4A4A4A]
               text-white text-xs sm:text-sm font-bold tracking-wider uppercase px-8 sm:px-12 py-4 lg:py-3.5
                rounded-[4px] shadow-sm transition-all"
            >
              SIMULAR RENDIMENTO
            </Link>
          </div>
        </div>

        {/* COLUNA DE IMAGENS (DIREITA NO DESKTOP / TOPO NO MOBILE) */}
        <div className="lg:col-span-1 relative flex flex-col">
          {activeData.layout === "double" ? (
            <div className="grid grid-rows-2 h-[300px] sm:h-[380px] lg:h-[700px] w-full">
              <div className="relative w-full h-full overflow-hidden border-b border-white/20">
                <Image
                  src={activeData.images[0]}
                  alt="Reunião BFA Pensões e Kixicrédito"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src={activeData.images[1]}
                  alt="Assinatura de protocolo BFA Pensões"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          ) : (
            <div className="relative h-[300px] sm:h-[380px] lg:h-[700px] w-full overflow-hidden">
              <Image
                src={activeData.images[0]}
                alt="Parceria Estratégica BFA Pensões e ISPB"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          )}

          {/* Indicadores Horizontais no Mobile (Logo abaixo da foto, alinhados à direita) */}
          <div className="flex lg:hidden items-center justify-end space-x-2 px-6 pt-3 bg-white">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Ir para slide ${index + 1}`}
                className={`h-[4px] rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "w-10 bg-[#FE760F]"
                    : "w-6 bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
