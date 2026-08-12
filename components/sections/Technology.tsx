"use client";

import Image from "next/image";
import { ArrowUpRight, ScanFace, Sparkles, Target } from "lucide-react";
import { motion } from "framer-motion";

import Container from "../ui/Container";

const features = [
  {
    icon: ScanFace,
    number: "01",
    title: "Diagnóstico preciso",
    description:
      "Tecnologia para compreender cada detalhe antes de definir o melhor caminho.",
  },
  {
    icon: Target,
    number: "02",
    title: "Planejamento personalizado",
    description:
      "Cada tratamento é planejado de acordo com as necessidades e objetivos de cada paciente.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Resultados naturais",
    description:
      "Precisão clínica aliada a uma visão estética que respeita a individualidade.",
  },
];

export default function Technology() {
  return (
    <section
      id="tecnologia"
      className="
        overflow-hidden
        bg-[#123B5D]
        py-16
        text-white

        sm:py-20

        lg:py-36
      "
    >
      <Container>
        <div
          className="
            grid
            items-center
            gap-10

            sm:gap-12

            lg:grid-cols-[0.9fr_1.1fr]
            lg:gap-24
          "
        >
          {/* =====================================================
              TEXTO
          ====================================================== */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
          >
            {/* TAG */}

            <div
              className="
                mb-4
                flex
                items-center
                gap-2

                sm:mb-5

                lg:mb-6
              "
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#9CC3D1]" />

              <span
                className="
                  text-[8px]
                  font-semibold
                  tracking-[0.2em]
                  text-white/55

                  sm:text-[9px]

                  lg:text-[10px]
                  lg:tracking-[0.24em]
                "
              >
                TECNOLOGIA NORA
              </span>
            </div>

            {/* TÍTULO */}

            <h2
              className="
                max-w-[350px]
                font-display
                text-[34px]
                leading-[1.04]
                tracking-[-0.025em]

                sm:max-w-[500px]
                sm:text-[43px]

                lg:max-w-none
                lg:text-[57px]
                lg:leading-[1.08]
              "
            >
              Tecnologia que

              <span className="block italic text-[#A9CBD6]">
                enxerga além do sorriso.
              </span>
            </h2>

            {/* DESCRIÇÃO */}

            <p
              className="
                mt-4
                max-w-[340px]
                text-[11.5px]
                leading-[1.55]
                text-white/65

                sm:mt-5
                sm:max-w-[500px]
                sm:text-[13px]
                sm:leading-6

                lg:mt-7
                lg:text-[15px]
                lg:leading-7
              "
            >
              Na NORA, tecnologia e experiência clínica trabalham juntas para
              tornar cada decisão mais precisa, segura e personalizada.
            </p>

            {/* LINK */}

            <a
              href="#agendamento"
              className="
                group
                mt-6
                inline-flex
                items-center
                gap-2.5
                text-[10px]
                font-semibold
                text-white

                sm:mt-7
                sm:text-[11px]

                lg:mt-9
                lg:gap-3
                lg:text-[12px]
              "
            >
              <span
                className="
                  border-b
                  border-white/30
                  pb-1
                  transition-colors
                  group-hover:border-white
                "
              >
                Quero conhecer a NORA
              </span>

              <ArrowUpRight
                size={14}
                strokeWidth={1.6}
                className="
                  transition-transform
                  duration-300
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5

                  lg:h-4
                  lg:w-4
                "
              />
            </a>
          </motion.div>

          {/* =====================================================
              LADO DIREITO
          ====================================================== */}

          <div className="w-full">
            {/* =================================================
                IMAGEM
            ================================================== */}

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.9,
                ease: "easeOut",
              }}
              className="
                relative
                h-[220px]
                w-full
                overflow-hidden
                rounded-[1.5rem]

                sm:h-[280px]
                sm:rounded-[1.75rem]

                lg:aspect-[16/10]
                lg:h-auto
                lg:rounded-[2rem]
              "
            >
              <Image
                src="/images/technology/digital-dentistry.jpg"
                alt="Tecnologia odontológica NORA"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="
                  object-cover
                  object-[center_48%]

                  sm:object-center
                "
              />

              {/* OVERLAY */}

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-[#123B5D]/55
                  via-[#123B5D]/10
                  to-transparent
                "
              />

              {/* BADGE */}

              <div
                className="
                  absolute
                  bottom-3
                  left-3
                  rounded-full
                  border
                  border-white/20
                  bg-white/10
                  px-2.5
                  py-1.5
                  backdrop-blur-md

                  sm:bottom-4
                  sm:left-4
                  sm:px-3
                  sm:py-2

                  lg:bottom-5
                  lg:left-5
                  lg:px-4
                  lg:py-2
                "
              >
                <span
                  className="
                    text-[6.5px]
                    font-semibold
                    tracking-[0.13em]
                    text-white/80

                    sm:text-[7.5px]

                    lg:text-[9px]
                    lg:tracking-[0.18em]
                  "
                >
                  PRECISÃO • TECNOLOGIA • CUIDADO
                </span>
              </div>
            </motion.div>

            {/* =================================================
                DIFERENCIAIS
            ================================================== */}

            <div
              className="
                mt-5
                grid
                gap-0
                border-t
                border-white/15

                sm:mt-6

                lg:mt-8
                sm:grid-cols-3
              "
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.1,
                      ease: "easeOut",
                    }}
                    className="
                      border-b
                      border-white/15
                      px-0
                      py-4

                      last:border-b-0

                      sm:border-b-0
                      sm:border-r
                      sm:px-4
                      sm:py-5
                      sm:first:pl-0
                      sm:last:border-r-0
                      sm:last:pr-0

                      lg:px-5
                      lg:py-6
                    "
                  >
                    {/* ÍCONE + NÚMERO */}

                    <div className="flex items-center justify-between">
                      <Icon
                        size={16}
                        strokeWidth={1.4}
                        className="
                          text-[#A9CBD6]

                          sm:h-[17px]
                          sm:w-[17px]

                          lg:h-[18px]
                          lg:w-[18px]
                        "
                      />

                      <span
                        className="
                          text-[8px]
                          text-white/30

                          sm:text-[9px]

                          lg:text-[10px]
                        "
                      >
                        {feature.number}
                      </span>
                    </div>

                    {/* TÍTULO */}

                    <h3
                      className="
                        mt-3
                        text-[10.5px]
                        font-semibold
                        leading-4
                        text-white

                        sm:mt-4
                        sm:text-[11px]

                        lg:mt-5
                        lg:text-[12px]
                      "
                    >
                      {feature.title}
                    </h3>

                    {/* DESCRIÇÃO */}

                    <p
                      className="
                        mt-1.5
                        max-w-[330px]
                        text-[9px]
                        leading-4
                        text-white/45

                        sm:text-[9.5px]
                        sm:leading-[1.6]

                        lg:mt-2
                        lg:text-[10px]
                        lg:leading-5
                      "
                    >
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}