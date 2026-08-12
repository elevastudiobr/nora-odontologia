"use client";

import { Quote } from "lucide-react";
import { motion } from "framer-motion";

import Container from "../ui/Container";

const testimonials = [
  {
    quote:
      "Desde a primeira consulta, senti que meu tratamento realmente estava sendo planejado para mim. Tudo foi explicado com muita calma e segurança.",
    name: "Mariana S.",
    treatment: "Estética Dental",
  },
  {
    quote:
      "A experiência foi muito diferente do que eu imaginava. A equipe é extremamente cuidadosa e o resultado ficou natural, exatamente como eu queria.",
    name: "Camila R.",
    treatment: "Reabilitação do Sorriso",
  },
  {
    quote:
      "O atendimento é impecável. Me senti acompanhado em cada etapa e finalmente encontrei uma clínica em que realmente confio.",
    name: "Rafael M.",
    treatment: "Ortodontia",
  },
];

export default function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="
        bg-[#F5F7F8]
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
          className="max-w-[650px]"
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
              EXPERIÊNCIAS REAIS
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
            Mais do que resultados,

            <span className="block italic text-[#28566F]">
              experiências.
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
              sm:max-w-[520px]
              sm:text-[14px]
              sm:leading-7

              lg:mt-6
              lg:text-[15px]
            "
          >
            Cuidar de um sorriso também é cuidar da confiança, da autoestima
            e da forma como cada pessoa se sente.
          </p>
        </motion.div>

        {/* =====================================================
            TESTIMONIALS
        ====================================================== */}

        <div
          className="
            mt-9
            grid
            gap-3.5

            sm:mt-11
            sm:gap-4

            lg:mt-14
            lg:grid-cols-3
            lg:gap-5
          "
        >
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="
                group
                flex
                min-h-[250px]
                flex-col
                justify-between
                rounded-[1.35rem]
                border
                border-[#123B5D]/10
                bg-white
                p-5
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-[0_20px_60px_rgba(18,59,93,0.08)]

                sm:min-h-[280px]
                sm:rounded-[1.5rem]
                sm:p-6

                lg:min-h-[330px]
                lg:rounded-[1.75rem]
                lg:p-7
              "
            >
              {/* =================================================
                  QUOTE
              ================================================== */}

              <div>
                {/* ÍCONE */}

                <div
                  className="
                    flex
                    h-8
                    w-8
                    items-center
                    justify-center
                    rounded-full
                    bg-[#EAF2F5]
                    text-[#28566F]

                    sm:h-9
                    sm:w-9

                    lg:h-10
                    lg:w-10
                  "
                >
                  <Quote
                    size={14}
                    strokeWidth={1.4}
                    className="sm:h-[15px] sm:w-[15px] lg:h-[17px] lg:w-[17px]"
                  />
                </div>

                {/* TEXTO */}

                <p
                  className="
                    mt-5
                    font-display
                    text-[16px]
                    leading-[1.4]
                    text-[#123B5D]

                    sm:mt-6
                    sm:text-[18px]

                    lg:mt-7
                    lg:text-[20px]
                  "
                >
                  “{testimonial.quote}”
                </p>
              </div>

              {/* =================================================
                  AUTHOR
              ================================================== */}

              <div
                className="
                  mt-6
                  border-t
                  border-[#123B5D]/10
                  pt-4

                  sm:mt-7
                  sm:pt-5
                "
              >
                <p
                  className="
                    text-[10px]
                    font-semibold
                    text-[#123B5D]

                    sm:text-[11px]
                  "
                >
                  {testimonial.name}
                </p>

                <p
                  className="
                    mt-1
                    text-[8px]
                    tracking-[0.12em]
                    text-[#94A3B8]

                    sm:text-[9px]
                  "
                >
                  {testimonial.treatment.toUpperCase()}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}