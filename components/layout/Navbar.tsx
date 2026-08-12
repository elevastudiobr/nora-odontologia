"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import Container from "../ui/Container";
import Button from "../ui/Button";

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "A clínica", href: "#clinica" },
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Depoimentos", href: "#depoimentos" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
            <header
            className={`fixed inset-x-0 top-0 z-[100] w-full border-b transition-all duration-500 ${
                isScrolled
                ? "border-[#DDE6EA]/60 bg-[#F7F8F6]/75 backdrop-blur-xl"
                : "border-white/20 bg-white/10 backdrop-blur-md"
            }`}
            >
                    <Container>
          <nav className="flex h-[82px] items-center justify-between">
            
            {/* LOGO */}
            <a
              href="#inicio"
              onClick={closeMenu}
              aria-label="NORA Odontologia"
              className="relative z-[110] flex shrink-0 items-center"
            >
              <Image
                src="/logo/nora-logo.jpg"
                alt="NORA Odontologia"
                width={150}
                height={52}
                priority
                className="h-auto w-[118px] object-contain sm:w-[132px]"
              />
            </a>

            {/* MENU DESKTOP */}
            <div className="hidden items-center gap-8 lg:flex xl:gap-10">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group relative py-2 text-[13px] font-medium text-[#52616D] transition-colors duration-300 hover:text-[#123B5D]"
                >
                  {item.label}

                  <span className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-[#123B5D] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* CTA DESKTOP */}
            <div className="hidden lg:block">
              <Button
                href="#agendamento"
                className="px-5 py-3 text-[13px]"
              >
                Agendar avaliação
              </Button>
            </div>

            {/* MENU MOBILE */}
            <button
              type="button"
              onClick={() => setIsOpen((current) => !current)}
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isOpen}
              className="relative z-[110] flex h-10 w-10 items-center justify-center text-[#123B5D] lg:hidden"
            >
              {isOpen ? (
                <X size={22} strokeWidth={1.6} />
              ) : (
                <Menu size={22} strokeWidth={1.6} />
              )}
            </button>
          </nav>
        </Container>
      </header>

      {/* MENU MOBILE */}
      <div
        className={`fixed inset-0 z-[90] bg-[#F7F8F6] transition-all duration-500 lg:hidden ${
          isOpen
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        <Container className="flex h-full flex-col pt-28">
          
          <div className="flex flex-1 flex-col">
            <span className="mb-7 text-[10px] font-semibold tracking-[0.25em] text-[#64748B]">
              NAVEGAÇÃO
            </span>

            <div className="flex flex-col">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="group flex items-center justify-between border-b border-[#DDE6EA] py-5"
                >
                  <span className="font-display text-[28px] text-[#123B5D]">
                    {item.label}
                  </span>

                  <span className="text-[#64748B] transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              ))}
            </div>

            <Button
              href="#agendamento"
              className="mt-8 w-full"
              onClick={closeMenu}
            >
              Agendar avaliação
            </Button>
          </div>

          <div className="border-t border-[#DDE6EA] py-6">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#64748B]">
              NORA ODONTOLOGIA
            </p>

            <p className="mt-1 text-xs text-[#94A3B8]">
              Seu sorriso, em sua melhor versão.
            </p>
          </div>
        </Container>
      </div>
    </>
  );
}