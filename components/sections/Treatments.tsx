"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import Container from "../ui/Container";

const treatments = [
  {
    title: "Estética Dental",
    description:
      "Procedimentos pensados para valorizar a harmonia e a naturalidade do seu sorriso.",
    image: "/images/treatments/aesthetic.jpg",
    size: "large",
  },
  {
    title: "Implantes",
    description:
      "Reabilitação funcional e estética com planejamento personalizado.",
    image: "/images/treatments/implants.jpg",
    size: "small",
  },
  {
    title: "Ortodontia",
    description:
      "Mais equilíbrio, conforto e confiança através de um sorriso alinhado.",
    image: "/images/treatments/orthodontics.jpg",
    size: "small",
  },
  {
    title: "Clínica Geral",
    description:
      "Prevenção e cuidados completos para manter sua saúde bucal.",
    image: "/images/treatments/general.jpg",
    size: "small",
  },
  {
    title: "Harmonização",
    description:
      "Equilíbrio facial com resultados sutis, naturais e personalizados.",
    image: "/images/treatments/harmonization.jpg",
    size: "small",
  },
];

export default function Treatments() {
  return (
    <section
      id="tratamentos"
      className="
        bg-white
        py-16
        sm:py-20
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
          className="max-w-[650px]"
        >
          {/* TAG */}

          <div className="mb-4 flex items-center gap-2 sm:mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#28566F]" />

            <span
              className="
                text-[9px]
                font-semibold
                tracking-[0.22em]
                text-[#64748B]

                sm:text-[10px]
              "
            >
              TRATAMENTOS
            </span>
          </div>

          {/* TÍTULO */}

          <h2
            className="
              font-display
              text-[34px]
              leading-[1.05]
              tracking-[-0.025em]
              text-[#123B5D]

              sm:text-[44px]

              lg:text-[58px]
              lg:leading-[1.08]
            "
          >
            Cuidados pensados para

            <span className="block italic text-[#28566F]">
              a sua melhor versão.
            </span>
          </h2>

          {/* DESCRIÇÃO */}

          <p
            className="
              mt-4
              max-w-[500px]
              text-[12.5px]
              leading-6
              text-[#64748B]

              sm:mt-5
              sm:text-[14px]
              sm:leading-7

              lg:mt-6
              lg:text-[15px]
            "
          >
            Da prevenção à transformação do sorriso, combinamos planejamento,
            tecnologia e cuidado para criar tratamentos personalizados.
          </p>
        </motion.div>

        {/* =====================================================
            GRID
        ====================================================== */}

        <div
          className="
            mt-9
            grid
            gap-3

            lg:mt-14
            lg:grid-cols-2
            lg:gap-5
          "
        >
          {/* =================================================
              TRATAMENTO PRINCIPAL
          ================================================== */}

          <motion.a
            href="#agendamento"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="
              group
              relative
              h-[300px]
              overflow-hidden
              rounded-[1.5rem]
              bg-[#123B5D]

              sm:h-[340px]
              sm:rounded-[1.75rem]

              lg:min-h-[520px]
              lg:h-auto
              lg:rounded-[2rem]
            "
          >
            <Image
              src={treatments[0].image}
              alt={treatments[0].title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="
                object-cover
                object-[58%_center]
                transition-transform
                duration-700
                group-hover:scale-[1.04]

                sm:object-[55%_center]

                lg:object-center
              "
            />

            {/* OVERLAY */}

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-t
                from-[#0B2539]/95
                via-[#0B2539]/30
                to-transparent
              "
            />

            {/* CONTENT */}

            <div
              className="
                absolute
                inset-x-0
                bottom-0
                p-4

                sm:p-6

                lg:p-9
              "
            >
              <div className="flex items-end justify-between gap-4 sm:gap-6">
                <div className="min-w-0">
                  <p
                    className="
                      mb-1.5
                      text-[7.5px]
                      font-semibold
                      tracking-[0.2em]
                      text-white/60

                      sm:mb-2.5
                      sm:text-[9px]
                    "
                  >
                    DESTAQUE
                  </p>

                  <h3
                    className="
                      font-display
                      text-[25px]
                      leading-none
                      text-white

                      sm:text-[31px]

                      lg:text-[38px]
                    "
                  >
                    {treatments[0].title}
                  </h3>

                  <p
                    className="
                      mt-1.5
                      max-w-[340px]
                      text-[10px]
                      leading-4
                      text-white/70

                      sm:mt-2.5
                      sm:text-[12px]
                      sm:leading-5

                      lg:text-[13px]
                      lg:leading-6
                    "
                  >
                    {treatments[0].description}
                  </p>
                </div>

                {/* ÍCONE */}

                <div
                  className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/30
                    bg-white/10
                    text-white
                    backdrop-blur-md
                    transition-all
                    duration-300

                    sm:h-10
                    sm:w-10

                    lg:h-11
                    lg:w-11

                    group-hover:bg-white
                    group-hover:text-[#123B5D]
                  "
                >
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.6}
                    className="sm:h-[17px] sm:w-[17px] lg:h-[18px] lg:w-[18px]"
                  />
                </div>
              </div>
            </div>
          </motion.a>

          {/* =================================================
              TRATAMENTOS SECUNDÁRIOS
          ================================================== */}

          <div
            className="
              grid
              gap-3

              sm:grid-cols-2
              sm:gap-3

              lg:gap-5
            "
          >
            {treatments.slice(1).map((treatment, index) => (
              <motion.a
                key={treatment.title}
                href="#agendamento"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className="
                  group
                  relative
                  h-[155px]
                  overflow-hidden
                  rounded-[1.25rem]
                  bg-[#EAF2F5]

                  sm:h-[175px]
                  sm:rounded-[1.4rem]

                  lg:min-h-[250px]
                  lg:h-auto
                  lg:rounded-[1.5rem]
                "
              >
                <Image
                  src={treatment.image}
                  alt={treatment.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="
                    object-cover
                    object-center
                    transition-transform
                    duration-700
                    group-hover:scale-[1.05]
                  "
                />

                {/* OVERLAY */}

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-[#0B2539]/90
                    via-[#0B2539]/15
                    to-transparent
                  "
                />

                {/* CONTENT */}

                <div
                  className="
                    absolute
                    inset-x-0
                    bottom-0
                    p-3.5

                    sm:p-4

                    lg:p-5
                  "
                >
                  <div className="flex items-end justify-between gap-2.5">
                    <div className="min-w-0">
                      <h3
                        className="
                          font-display
                          text-[19px]
                          leading-none
                          text-white

                          sm:text-[22px]

                          lg:text-[23px]
                        "
                      >
                        {treatment.title}
                      </h3>

                      <p
                        className="
                          mt-1
                          line-clamp-2
                          text-[8.5px]
                          leading-3
                          text-white/65

                          sm:text-[9.5px]
                          sm:leading-4

                          lg:text-[10px]
                        "
                      >
                        {treatment.description}
                      </p>
                    </div>

                    {/* ÍCONE */}

                    <div
                      className="
                        flex
                        h-7
                        w-7
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-white/30
                        bg-white/10
                        text-white
                        backdrop-blur-md
                        transition-all
                        duration-300

                        sm:h-8
                        sm:w-8

                        lg:h-9
                        lg:w-9

                        group-hover:bg-white
                        group-hover:text-[#123B5D]
                      "
                    >
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.6}
                        className="sm:h-[14px] sm:w-[14px]"
                      />
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* =====================================================
            CTA
        ====================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.7,
            delay: 0.15,
            ease: "easeOut",
          }}
          className="
            mt-7
            flex
            justify-center

            sm:mt-9

            lg:mt-10
          "
        >
          <a
            href="#agendamento"
            className="
              group
              inline-flex
              items-center
              gap-2.5
              text-[11px]
              font-semibold
              text-[#123B5D]

              sm:text-[12px]
              sm:gap-3
            "
          >
            <span
              className="
                border-b
                border-[#123B5D]/30
                pb-1
                transition-colors
                group-hover:border-[#123B5D]
              "
            >
              Quero conhecer meu tratamento ideal
            </span>

            <ArrowUpRight
              size={15}
              strokeWidth={1.6}
              className="
                transition-transform
                duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />
          </a>
        </motion.div>
      </Container>
    </section>
  );
}