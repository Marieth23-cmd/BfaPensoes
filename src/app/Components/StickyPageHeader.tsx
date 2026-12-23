"use client";

import React, { useState, useEffect } from "react";

interface StickyPageHeaderProps {
  title: string;
}

export default function StickyPageHeader({ title }: StickyPageHeaderProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Aparece suavemente após rolar 220px para baixo
      setVisible(window.scrollY > 220);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-16 md:top-20 inset-x-0 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm transition-all duration-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-3.5">
        <span className="text-lg sm:text-xl md:text-3xl  font-bold text-[#333333] tracking-tight text-center block">
          {title}
        </span>
      </div>
    </div>
  );
}
