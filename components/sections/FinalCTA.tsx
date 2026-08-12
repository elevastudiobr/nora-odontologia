"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

import Container from "../ui/Container";

const WHATSAPP_NUMBER = "5519999999999";

const whatsappMessage =
  "Olá! Conheci a NORA pelo site e gostaria de agendar uma avaliação.";

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  whatsappMessage
)}`;

export default function BookingCTA() {
  return (
    <section
      id="agendamento"
      className="relative overflow-hidden bg-[#123B5D] py-24 sm:py-28 lg:py-36"
    >
      {/* ELEMENTOS DECORATIVOS */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-white/5" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full border border-white/5" />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="relative mx-auto max-w-[850px] text-center"
        >
          {/* LABEL */}
          <div className="mb-6 flex items-center justify-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A9CBD6]" />

            <span className="text-[10px] font-semibold tracking-[0.24em] text-white/50">
              AVALIAÇÃO NORA
            </span>

            <span className="h-1.5 w-1.5 rounded-full bg-[#A9CBD6]" />
          </div>

          {/* TITLE */}
          <h2 className="font-display text-[42px] leading-[1.05] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[70px]">
            Seu próximo sorriso
            <span className="block italic text-[#A9CBD6]">
              começa aqui.
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-7 max-w-[570px] text-[14px] leading-7 text-white/60 sm:text-[15px]">
            Conte para nossa equipe o que você busca e descubra o melhor
            caminho para cuidar do seu sorriso com planejamento e
            naturalidade.
          </p>

          {/* CTA */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-3.5 text-[11px] font-semibold text-[#123B5D] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_40px_rgba(0,0,0,0.18)]"
            >
              <MessageCircle size={16} strokeWidth={1.7} />

              Agendar pelo WhatsApp

              <ArrowUpRight
                size={15}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* MICROCOPY */}
          <p className="mt-5 text-[9px] tracking-[0.08em] text-white/30">
            Atendimento personalizado • Planejamento individual • Cuidado em
            cada etapa
          </p>
        </motion.div>
      </Container>
    </section>
  );
}