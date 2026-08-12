"use client";

import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "5519999999999";

const whatsappMessage =
  "Olá! Conheci a NORA pelo site e gostaria de agendar uma avaliação.";

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  whatsappMessage
)}`;

const navigation = [
  {
    label: "A Clínica",
    href: "#clinica",
  },
  {
    label: "Tratamentos",
    href: "#tratamentos",
  },
  {
    label: "Tecnologia",
    href: "#tecnologia",
  },
  {
    label: "Resultados",
    href: "#resultados",
  },
  {
    label: "Experiência",
    href: "#experiencia",
  },
];

function InstagramIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#0B2C44] text-white">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* MAIN FOOTER */}
        <div className="grid gap-14 py-16 sm:py-20 lg:grid-cols-[1.3fr_0.7fr_0.8fr] lg:gap-20">
          {/* BRAND */}
          <div>
            <a
              href="#"
              aria-label="NORA - voltar ao início"
              className="inline-flex items-center"
            >
              <span className="font-display text-[34px] font-medium tracking-[-0.05em]">
                NORA
              </span>
            </a>

            <p className="mt-5 max-w-[360px] text-[13px] leading-6 text-white/50">
              Odontologia contemporânea para quem busca cuidado, precisão e
              resultados naturais.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-2 text-[11px] font-semibold text-white"
            >
              <MessageCircle
                size={15}
                strokeWidth={1.6}
                className="text-[#A9CBD6]"
              />

              <span className="border-b border-white/20 pb-1 transition-colors duration-300 group-hover:border-white/70">
                Falar com a NORA
              </span>

              <ArrowUpRight
                size={13}
                strokeWidth={1.6}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* NAVEGAÇÃO */}
          <div>
            <p className="text-[9px] font-semibold tracking-[0.22em] text-white/35">
              NAVEGAÇÃO
            </p>

            <nav className="mt-6 flex flex-col gap-3">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="w-fit text-[12px] text-white/55 transition-colors duration-300 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* CONTATO */}
          <div>
            <p className="text-[9px] font-semibold tracking-[0.22em] text-white/35">
              CONTATO
            </p>

            <div className="mt-6 flex flex-col gap-4">
              {/* WHATSAPP */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-fit items-center gap-3 text-[12px] text-white/55 transition-colors duration-300 hover:text-white"
              >
                <MessageCircle
                  size={15}
                  strokeWidth={1.5}
                  className="text-[#A9CBD6]"
                />

                <span>WhatsApp</span>
              </a>

              {/* INSTAGRAM */}
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-fit items-center gap-3 text-[12px] text-white/55 transition-colors duration-300 hover:text-white"
              >
                <span className="text-[#A9CBD6]">
                  <InstagramIcon />
                </span>

                <span>Instagram</span>
              </a>

              {/* LOCALIZAÇÃO */}
              <div className="flex items-start gap-3 text-[12px] leading-5 text-white/55">
                <MapPin
                  size={15}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-[#A9CBD6]"
                />

                <span>
                  Campinas — SP
                  <br />
                  Brasil
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[9px] leading-5 text-white/30">
            © 2026 NORA Clínica Odontológica. Todos os direitos reservados.
          </p>

          <div className="flex items-center gap-5">
            <a
              href="#"
              className="text-[9px] text-white/30 transition-colors duration-300 hover:text-white/60"
            >
              Privacidade
            </a>

            <a
              href="#"
              className="text-[9px] text-white/30 transition-colors duration-300 hover:text-white/60"
            >
              Termos
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}