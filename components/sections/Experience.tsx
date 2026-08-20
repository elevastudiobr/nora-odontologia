"use client";

import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import Container from "../ui/Container";

const steps = [
  {
    number: "01",
    title: "Converse com nossa equipe",
    description:
      "Conte o que você busca e tire suas primeiras dúvidas com quem entende do assunto.",
  },
  {
    number: "02",
    title: "Faça sua avaliação",
    description:
      "Conhecemos você, suas necessidades e seus objetivos para entender o melhor caminho.",
  },
  {
    number: "03",
    title: "Receba seu planejamento",
    description:
      "Criamos uma estratégia personalizada, com clareza sobre cada etapa do seu tratamento.",
  },
  {
    number: "04",
    title: "Comece seu tratamento",
    description:
      "Com tudo planejado, você começa sua transformação com segurança e acompanhamento.",
  },
];

export default function Experience() {
  return (
    <section
      id="experiencia"
      className="
        bg-white
        pt-12
        pb-16

        sm:pt-16
        sm:pb-20

        lg:py-36
      "
    >
      <Container>
        {/* =====================================================
            HEADER
        ====================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="
            max-w-[680px]
          "
        >
          {/* TAG */}

          <div
            className="
              mb-4
              flex
              items-center
              gap-2

              sm:mb-5
            "
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#28566F]" />

            <span
              className="
                text-[9px]
                font-semibold
                tracking-[0.22em]
                text-[#64748B]

                sm:text-[10px]
                sm:tracking-[0.24em]
              "
            >
              EXPERIÊNCIA NORA
            </span>
          </div>

          {/* TÍTULO */}

          <h2
            className="
              max-w-[360px]
              font-display
              text-[34px]
              leading-[1.05]
              tracking-[-0.025em]
              text-[#123B5D]

              sm:max-w-[600px]
              sm:text-[44px]
              sm:leading-[1.08]

              lg:max-w-none
              lg:text-[58px]
            "
          >
            Um cuidado que começa

            <span className="block italic text-[#28566F]">
              antes do tratamento.
            </span>
          </h2>

          {/* DESCRIÇÃO */}

          <p
            className="
              mt-4
              max-w-[360px]
              text-[12.5px]
              leading-6
              text-[#64748B]

              sm:mt-5
              sm:max-w-[560px]
              sm:text-[14px]
              sm:leading-7

              lg:mt-6
              lg:text-[15px]
            "
          >
            Cada etapa foi pensada para que você se sinta seguro, bem
            orientado e acompanhado durante toda a sua jornada.
          </p>
        </motion.div>

        {/* =====================================================
            STEPS
        ====================================================== */}

        <div
          className="
            mt-9
            border-t
            border-[#123B5D]/10

            sm:mt-11

            lg:mt-16
          "
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: "easeOut",
              }}
              className="
                group
                grid
                gap-2.5
                border-b
                border-[#123B5D]/10
                py-5

                sm:gap-4
                sm:py-7

                lg:grid-cols-[80px_1fr_1.2fr_auto]
                lg:items-center
                lg:gap-8
                lg:py-9
              "
            >
              {/* =================================================
                  NUMBER
              ================================================== */}

              <span
                className="
                  text-[8px]
                  font-medium
                  tracking-[0.18em]
                  text-[#94A3B8]

                  sm:text-[9px]

                  lg:text-[11px]
                "
              >
                {step.number}
              </span>

              {/* =================================================
                  TITLE
              ================================================== */}

              <h3
                className="
                  max-w-[330px]
                  font-display
                  text-[21px]
                  leading-[1.08]
                  text-[#123B5D]
                  transition-colors
                  duration-300
                  group-hover:text-[#28566F]

                  sm:text-[25px]

                  lg:text-[29px]
                "
              >
                {step.title}
              </h3>

              {/* =================================================
                  DESCRIPTION
              ================================================== */}

              <p
                className="
                  max-w-[350px]
                  text-[10px]
                  leading-5
                  text-[#64748B]

                  sm:max-w-[430px]
                  sm:text-[11px]
                  sm:leading-6

                  lg:text-[12px]
                "
              >
                {step.description}
              </p>

              {/* =================================================
                  ICON — LEVA PARA CTA
              ================================================== */}

              <a
                href="#agendamento"
                aria-label={`Agendar avaliação — ${step.title}`}
                className="
                  hidden
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#123B5D]/10
                  text-[#123B5D]
                  transition-all
                  duration-300

                  sm:flex

                  group-hover:border-[#28566F]
                  group-hover:bg-[#123B5D]
                  group-hover:text-white
                "
              >
                <ArrowRight
                  size={16}
                  strokeWidth={1.5}
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-0.5
                  "
                />
              </a>
            </motion.div>
          ))}
        </div>

        {/* =====================================================
            CTA CARD
        ====================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.8,
            delay: 0.1,
            ease: "easeOut",
          }}
          className="
            mt-7
            overflow-hidden
            rounded-[1.5rem]
            bg-[#123B5D]
            px-4
            py-5

            sm:mt-9
            sm:rounded-[1.75rem]
            sm:px-7
            sm:py-7

            lg:mt-12
            lg:rounded-[2rem]
            lg:px-10
            lg:py-11
          "
        >
          <div
            className="
              flex
              flex-col
              gap-5

              sm:gap-6

              lg:flex-row
              lg:items-center
              lg:justify-between
              lg:gap-7
            "
          >
            {/* =================================================
                CTA TEXT
            ================================================== */}

            <div className="flex items-start gap-3">
              {/* ÍCONE */}

              <div
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/15
                  bg-white/10
                  text-[#A9CBD6]

                  sm:h-10
                  sm:w-10

                  lg:h-11
                  lg:w-11
                "
              >
                <Sparkles
                  size={15}
                  strokeWidth={1.4}
                  className="sm:h-[17px] sm:w-[17px] lg:h-[18px] lg:w-[18px]"
                />
              </div>

              <div>
                <h3
                  className="
                    max-w-[300px]
                    font-display
                    text-[20px]
                    leading-[1.08]
                    text-white

                    sm:max-w-[500px]
                    sm:text-[24px]

                    lg:text-[28px]
                  "
                >
                  Seu sorriso merece um plano feito para você.
                </h3>

                <p
                  className="
                    mt-1.5
                    max-w-[330px]
                    text-[9.5px]
                    leading-4
                    text-white/55

                    sm:mt-2
                    sm:max-w-[520px]
                    sm:text-[11px]
                    sm:leading-5

                    lg:text-[12px]
                    lg:leading-6
                  "
                >
                  Fale com nossa equipe e descubra como podemos começar sua
                  jornada.
                </p>
              </div>
            </div>

            {/* =================================================
                BUTTON
            ================================================== */}

            <a
              href="#agendamento"
              className="
                inline-flex
                w-full
                shrink-0
                items-center
                justify-center
                gap-2
                rounded-full
                bg-white
                px-5
                py-2.5
                text-[10px]
                font-semibold
                text-[#123B5D]
                transition-transform
                duration-300
                hover:-translate-y-0.5

                sm:w-fit
                sm:px-6
                sm:py-3
                sm:text-[11px]

                lg:text-[11px]
              "
            >
              Agendar avaliação

              <MessageCircle
                size={14}
                strokeWidth={1.7}
              />
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}