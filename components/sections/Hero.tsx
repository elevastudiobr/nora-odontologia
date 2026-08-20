"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import Container from "../ui/Container";
import Button from "../ui/Button";

const fadeUp = {
  initial: {
    opacity: 0,
    y: 18,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
};

const WHATSAPP_NUMBER = "5519999999999";

const whatsappMessage =
  "Olá! Conheci a NORA pelo site e gostaria de agendar uma avaliação.";

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  whatsappMessage
)}`;

export default function Hero() {
  return (
    <section
      id="inicio"
      className="
        relative
        overflow-hidden
        bg-[#F7F8F6]
        pt-[82px]
      "
    >
      {/* =====================================================
          DESKTOP — IMAGEM
      ====================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 1.025,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
        className="
          absolute
          inset-y-0
          right-0
          hidden
          w-[59%]
          lg:block
        "
      >
        <div className="relative h-full w-full">
          <Image
            src="/images/hero/hero-nora.jpg"
            alt="Atendimento odontológico NORA"
            fill
            priority
            sizes="59vw"
            className="object-cover object-[58%_center]"
          />

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-r
              from-[#F7F8F6]
              via-[#F7F8F6]/75
              via-[12%]
              via-[#F7F8F6]/25
              via-[35%]
              to-transparent
            "
          />

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-b
              from-[#F7F8F6]/10
              via-transparent
              to-[#F7F8F6]/10
            "
          />
        </div>
      </motion.div>

      {/* =====================================================
          DESKTOP — CONTEÚDO
      ====================================================== */}

      <Container className="relative z-10 hidden lg:block">
        <div className="flex min-h-[520px] items-center">
          <div className="w-[50%] max-w-[570px] py-12">

            {/* TAG */}

            <motion.div
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: "easeOut",
              }}
              className="mb-4 flex items-center gap-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#28566F]" />

              <span
                className="
                  text-[10px]
                  font-semibold
                  tracking-[0.24em]
                  text-[#64748B]
                "
              >
                ODONTOLOGIA CONTEMPORÂNEA
              </span>
            </motion.div>

            {/* TÍTULO */}

            <motion.h1
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={{
                duration: 0.7,
                delay: 0.18,
                ease: "easeOut",
              }}
              className="
                font-display
                text-[60px]
                leading-[1.02]
                tracking-[-0.025em]
                text-[#123B5D]
                xl:text-[66px]
              "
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
                duration: 0.6,
                delay: 0.3,
                ease: "easeOut",
              }}
              className="
                mt-4
                max-w-[445px]
                text-[15px]
                leading-6
                text-[#64748B]
              "
            >
              Uma experiência odontológica personalizada, unindo tecnologia,
              precisão e cuidado em cada detalhe.
            </motion.p>

            {/* BOTÕES */}

            <motion.div
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={{
                duration: 0.6,
                delay: 0.42,
                ease: "easeOut",
              }}
              className="
                mt-6
                flex
                flex-row
                gap-3
              "
            >
              <Button href={whatsappUrl}>
                Agendar avaliação
              </Button>

              <Button
                href="#clinica"
                variant="secondary"
              >
                Conhecer a clínica
              </Button>
            </motion.div>
          </div>
        </div>
      </Container>

      {/* =====================================================
          MOBILE — HERO
      ====================================================== */}

      <div
        className="
          relative
          h-[500px]
          w-full
          sm:h-[530px]
          lg:hidden
        "
      >
        {/* =================================================
            IMAGEM MOBILE
        ================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 1.025,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className="absolute inset-0"
        >
          <Image
            src="/images/hero/hero-nora.jpg"
            alt="Atendimento odontológico NORA"
            fill
            priority
            sizes="100vw"
            className="
              object-cover
              object-[62%_center]

              sm:object-[60%_center]
            "
          />

          {/* CAMADA GERAL */}

          <div className="absolute inset-0 bg-[#123B5D]/5" />

          {/* =================================================
              DEGRADÊ INFERIOR
          ================================================== */}

          <div
            className="
              absolute
              inset-x-0
              bottom-0
              h-[72%]
            "
            style={{
              background:
                "linear-gradient(to top, rgba(7,31,49,0.98) 0%, rgba(7,31,49,0.90) 24%, rgba(7,31,49,0.62) 50%, rgba(7,31,49,0.18) 76%, rgba(7,31,49,0) 100%)",
            }}
          />

          {/* =================================================
              DEGRADÊ LATERAL
          ================================================== */}

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(7,31,49,0.08) 0%, transparent 55%, rgba(7,31,49,0.04) 100%)",
            }}
          />

          {/* =================================================
              DEGRADÊ SUPERIOR
          ================================================== */}

          <div
            className="
              absolute
              inset-x-0
              top-0
              h-10
            "
            style={{
              background:
                "linear-gradient(to bottom, rgba(247,248,246,0.06), transparent)",
            }}
          />
        </motion.div>

        {/* =================================================
            CONTEÚDO MOBILE
        ================================================== */}

        <Container
          className="
            relative
            z-10
            flex
            h-full
            items-end
            pb-7

            sm:pb-8
          "
        >
          <div className="w-full">

            {/* =================================================
                TAG
            ================================================== */}

            <motion.div
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: 0.12,
                ease: "easeOut",
              }}
              className="mb-2.5"
            >
              <div
                className="
                  inline-flex
                  items-center
                  gap-1.5
                  rounded-full
                  border
                  border-white/25
                  bg-[#123B5D]/30
                  px-2.5
                  py-1.5
                  backdrop-blur-md
                "
              >
                <span
                  className="
                    h-1.5
                    w-1.5
                    shrink-0
                    rounded-full
                    bg-[#BBD8E0]
                  "
                />

                <span
                  className="
                    whitespace-nowrap
                    text-[7px]
                    font-semibold
                    leading-none
                    tracking-[0.15em]
                    text-white
                  "
                >
                  ODONTOLOGIA CONTEMPORÂNEA
                </span>
              </div>
            </motion.div>

            {/* =================================================
                TÍTULO
            ================================================== */}

            <motion.h1
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={{
                duration: 0.65,
                delay: 0.2,
                ease: "easeOut",
              }}
              className="
                max-w-[330px]
                font-display
                text-[37px]
                leading-[0.98]
                tracking-[-0.035em]
                text-white

                sm:max-w-[390px]
                sm:text-[44px]
              "
            >
              Seu sorriso,
              <br />
              em sua melhor
              <br />

              <span className="italic text-[#C5DDE4]">
                versão.
              </span>
            </motion.h1>

            {/* =================================================
                DESCRIÇÃO
            ================================================== */}

            <motion.p
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={{
                duration: 0.55,
                delay: 0.3,
                ease: "easeOut",
              }}
              className="
                mt-2.5
                max-w-[330px]
                text-[11.5px]
                leading-[1.45]
                text-white/90

                sm:max-w-[390px]
                sm:text-[13px]
              "
            >
              Uma experiência odontológica personalizada, unindo tecnologia,
              precisão e cuidado em cada detalhe.
            </motion.p>

            {/* =================================================
                BOTÕES
            ================================================== */}

            <motion.div
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={{
                duration: 0.55,
                delay: 0.4,
                ease: "easeOut",
              }}
              className="
                mt-3.5
                flex
                flex-col
                gap-2

                sm:flex-row
                sm:gap-2.5
              "
            >
              <Button
                href={whatsappUrl}
                className="w-full sm:w-auto"
              >
                Agendar avaliação
              </Button>

              <Button
                href="#clinica"
                variant="secondary"
                className="
                  w-full
                  border-white/20
                  bg-white/10
                  text-white
                  hover:bg-white/20
                  sm:w-auto
                "
              >
                Conhecer a clínica
              </Button>
            </motion.div>
          </div>
        </Container>
      </div>
    </section>
  );
}