"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

import Container from "../ui/Container";
import Button from "../ui/Button";

const fadeUp = {
  initial: {
    opacity: 0,
    y: 24,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
};

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[680px] overflow-hidden bg-[#F7F8F6] pt-[82px]"
    >
      {/* =====================================================
          IMAGEM — DESKTOP
      ====================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 1.04,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1.2,
          ease: "easeOut",
        }}
        className="absolute inset-y-0 right-0 hidden w-[63%] lg:block"
      >
        <div className="relative h-full w-full">
          <Image
            src="/images/hero/hero-nora.jpg"
            alt="Atendimento odontológico NORA"
            fill
            priority
            sizes="63vw"
            className="object-cover object-center"
          />

          {/* Integração da imagem com o fundo */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7F8F6] via-[#F7F8F6]/65 via-[18%] via-[#F7F8F6]/15 via-[38%] to-transparent" />

          <div className="absolute inset-0 bg-gradient-to-b from-[#F7F8F6]/15 via-transparent to-[#F7F8F6]/10" />
        </div>
      </motion.div>

      {/* =====================================================
          CONTEÚDO
      ====================================================== */}

      <Container className="relative z-10">
        <div className="flex min-h-[598px] items-center">
          <div className="max-w-[590px] py-16 lg:w-[52%] lg:py-20">

            {/* TAG */}
            <motion.div
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={{
                duration: 0.7,
                delay: 0.15,
                ease: "easeOut",
              }}
              className="mb-5 flex items-center gap-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#28566F]" />

              <span className="text-[10px] font-semibold tracking-[0.24em] text-[#64748B]">
                ODONTOLOGIA CONTEMPORÂNEA
              </span>
            </motion.div>

            {/* TÍTULO */}
            <motion.h1
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={{
                duration: 0.8,
                delay: 0.25,
                ease: "easeOut",
              }}
              className="font-display text-[45px] leading-[1.04] tracking-[-0.025em] text-[#123B5D] sm:text-[57px] lg:text-[68px]"
            >
              Seu sorriso,
              <br />
              em sua melhor
              <br />
              <span className="italic text-[#28566F]">
                versão.
              </span>
            </motion.h1>

            {/* DESCRIÇÃO */}
            <motion.p
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={{
                duration: 0.7,
                delay: 0.4,
                ease: "easeOut",
              }}
              className="mt-6 max-w-[465px] text-[15px] leading-7 text-[#64748B] sm:text-base"
            >
              Uma experiência odontológica personalizada, unindo tecnologia,
              precisão e cuidado em cada detalhe.
            </motion.p>

            {/* BOTÕES */}
            <motion.div
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={{
                duration: 0.7,
                delay: 0.52,
                ease: "easeOut",
              }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Button href="#agendamento">
                Agendar avaliação
              </Button>

              <Button href="#clinica" variant="secondary">
                Conhecer a clínica
              </Button>
            </motion.div>

            {/* BENEFÍCIOS */}
            <motion.div
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={{
                duration: 0.7,
                delay: 0.65,
                ease: "easeOut",
              }}
              className="mt-8 flex max-w-[520px] flex-wrap gap-x-5 gap-y-3"
            >
              {[
                "Atendimento personalizado",
                "Tecnologia avançada",
                "Cuidado em cada detalhe",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-[11px] text-[#64748B]"
                >
                  <Check
                    size={13}
                    strokeWidth={2}
                    className="shrink-0 text-[#28566F]"
                  />

                  <span>{item}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </Container>

      {/* =====================================================
          IMAGEM — MOBILE
      ====================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 25,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
          delay: 0.45,
          ease: "easeOut",
        }}
        className="relative mt-2 h-[430px] w-full lg:hidden"
      >
        <Image
          src="/images/hero/hero-nora.jpg"
          alt="Atendimento odontológico NORA"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#F7F8F6] via-[#F7F8F6]/50 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F7F8F6]/30 to-transparent" />
      </motion.div>
    </section>
  );
}