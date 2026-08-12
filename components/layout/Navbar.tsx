"use client";

import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

import Container from "../ui/Container";
import Button from "../ui/Button";

const WHATSAPP_NUMBER = "5519999999999";

const whatsappMessage =
  "Olá! Conheci a NORA pelo site e gostaria de agendar uma avaliação.";

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  whatsappMessage
)}`;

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
      {/* =====================================================
          NAVBAR
      ====================================================== */}

      <header
        className={`fixed inset-x-0 top-0 z-[100] w-full border-b transition-all duration-500 ${
          isScrolled
            ? "border-[#DDE6EA]/60 bg-[#F7F8F6]/85 backdrop-blur-xl"
            : "border-white/20 bg-white/10 backdrop-blur-md"
        }`}
      >
        <Container>
          <nav className="flex h-[82px] items-center justify-between">
            {/* =================================================
                LOGO
            ================================================== */}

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

            {/* =================================================
                MENU DESKTOP
            ================================================== */}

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

            {/* =================================================
                CTA DESKTOP
            ================================================== */}

            <div className="hidden lg:block">
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 text-[13px]"
              >
                Agendar avaliação
              </Button>
            </div>

            {/* =================================================
                MENU MOBILE BUTTON
            ================================================== */}

            <button
              type="button"
              onClick={() => setIsOpen((current) => !current)}
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isOpen}
              className="
                relative
                z-[110]
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-[#123B5D]/10
                bg-white/40
                text-[#123B5D]
                backdrop-blur-sm
                transition-all
                duration-300

                lg:hidden
              "
            >
              {isOpen ? (
                <X size={20} strokeWidth={1.6} />
              ) : (
                <Menu size={20} strokeWidth={1.6} />
              )}
            </button>
          </nav>
        </Container>
      </header>

      {/* =====================================================
          MOBILE MENU
      ====================================================== */}

      <div
        className={`
          fixed
          left-3
          right-3
          top-[90px]
          z-[90]
          origin-top
          lg:hidden

          transition-all
          duration-300
          ease-out

          ${
            isOpen
              ? "visible translate-y-0 scale-100 opacity-100"
              : "pointer-events-none invisible -translate-y-3 scale-[0.98] opacity-0"
          }
        `}
      >
        <div
          className="
            overflow-hidden
            rounded-[1.5rem]
            border
            border-[#DDE6EA]
            bg-[#F7F8F6]/95
            shadow-[0_20px_60px_rgba(18,59,93,0.14)]
            backdrop-blur-xl
          "
        >
          <Container className="px-5">
            {/* =================================================
                HEADER DO MENU
            ================================================== */}

            <div className="flex items-center justify-between border-b border-[#DDE6EA] py-4">
              <div>
                <p className="text-[8px] font-semibold tracking-[0.22em] text-[#64748B]">
                  NAVEGAÇÃO
                </p>

                <p className="mt-1 text-[10px] text-[#94A3B8]">
                  NORA Odontologia
                </p>
              </div>

              <span className="text-[9px] tracking-[0.15em] text-[#94A3B8]">
                MENU
              </span>
            </div>

            {/* =================================================
                LINKS
            ================================================== */}

            <div className="py-1">
              {navigation.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="
                    group
                    flex
                    items-center
                    justify-between
                    border-b
                    border-[#DDE6EA]
                    py-3.5

                    last:border-b-0
                  "
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[8px] font-medium tracking-[0.15em] text-[#A0ADB5]">
                      0{index + 1}
                    </span>

                    <span
                      className="
                        font-display
                        text-[20px]
                        leading-none
                        text-[#123B5D]
                        transition-colors
                        duration-300
                        group-hover:text-[#28566F]
                      "
                    >
                      {item.label}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    className="
                      text-[#94A3B8]
                      transition-all
                      duration-300
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                      group-hover:text-[#28566F]
                    "
                  />
                </a>
              ))}
            </div>

            {/* =================================================
                CTA
            ================================================== */}

            <div className="border-t border-[#DDE6EA] py-4">
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 text-[11px]"
                onClick={closeMenu}
              >
                Agendar avaliação
              </Button>
            </div>

            {/* =================================================
                FOOTER
            ================================================== */}

            <div className="border-t border-[#DDE6EA] py-3.5">
              <p className="text-[8px] font-semibold tracking-[0.2em] text-[#64748B]">
                NORA ODONTOLOGIA
              </p>

              <p className="mt-1 text-[9px] text-[#94A3B8]">
                Seu sorriso, em sua melhor versão.
              </p>
            </div>
          </Container>
        </div>
      </div>
    </>
  );
}