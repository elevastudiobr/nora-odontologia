"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import Container from "../ui/Container";

export default function Clinic() {
  return (
    <section
      id="clinica"
      className="
        overflow-hidden
        bg-[#F7F8F6]
        py-16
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
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-20
          "
        >
          {/* =====================================================
              IMAGENS
          ====================================================== */}

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.9,
              ease: "easeOut",
            }}
            className="relative"
          >
            {/* IMAGEM PRINCIPAL */}

            <div
              className="
                relative
                aspect-[4/4.5]
                overflow-hidden
                rounded-[1.5rem]
                sm:aspect-[5/5.5]
                sm:rounded-[1.75rem]
                lg:aspect-[4/5]
                lg:rounded-[2rem]
              "
            >
              <Image
                src="/images/clinic/clinic-main.jpg"
                alt="Interior da clínica NORA Odontologia"
                fill
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover object-center"
              />

              {/* LEVE DEGRADÊ */}

              <div className="absolute inset-0 bg-gradient-to-t from-[#123B5D]/10 via-transparent to-transparent" />
            </div>

            {/* IMAGEM SECUNDÁRIA */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: "easeOut",
              }}
              className="
                absolute
                -bottom-5
                right-3
                w-[30%]
                overflow-hidden
                rounded-xl
                border-[5px]
                border-[#F7F8F6]
                shadow-sm

                sm:-bottom-6
                sm:right-4
                sm:w-[32%]
                sm:rounded-2xl
                sm:border-[6px]

                lg:-bottom-8
                lg:-right-3
                lg:w-[42%]
                lg:rounded-2xl
                lg:border-[8px]
              "
            >
              <div className="relative aspect-square">
                <Image
                  src="/images/clinic/clinic-detail.jpg"
                  alt="Detalhes da clínica NORA"
                  fill
                  sizes="300px"
                  className="object-cover"
                />
              </div>
            </motion.div>

            {/* IDENTIFICAÇÃO */}

            <div
              className="
                absolute
                left-3
                top-3
                rounded-full
                border
                border-white/50
                bg-white/75
                px-3
                py-1.5
                backdrop-blur-md

                sm:left-4
                sm:top-4
                sm:px-4
                sm:py-2
              "
            >
              <span
                className="
                  text-[8px]
                  font-semibold
                  tracking-[0.2em]
                  text-[#28566F]

                  sm:text-[10px]
                "
              >
                NORA
              </span>
            </div>
          </motion.div>

          {/* =====================================================
              TEXTO
          ====================================================== */}

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.9,
              ease: "easeOut",
            }}
            className="lg:pl-4"
          >
            {/* EYEBROW */}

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
                "
              >
                A CLÍNICA
              </span>
            </div>

            {/* TÍTULO */}

            <h2
              className="
                max-w-[540px]
                font-display
                text-[32px]
                leading-[1.08]
                tracking-[-0.025em]
                text-[#123B5D]

                sm:text-[40px]

                lg:text-[54px]
              "
            >
              Odontologia que une
              <span className="block italic text-[#28566F]">
                ciência e cuidado.
              </span>
            </h2>

            {/* TEXTO */}

            <div
              className="
                mt-5
                max-w-[500px]
                space-y-3
                text-[13px]
                leading-6
                text-[#64748B]

                sm:mt-6
                sm:space-y-4
                sm:text-[14px]
                sm:leading-7

                lg:mt-7
                lg:text-[15px]
              "
            >
              <p>
                Na NORA, acreditamos que uma experiência odontológica
                excepcional começa muito antes do procedimento.
              </p>

              <p>
                Cada detalhe foi pensado para que você se sinta seguro,
                acolhido e confiante em cada etapa do seu tratamento.
              </p>

              <p>
                Unimos tecnologia, precisão clínica e um olhar humano para
                construir resultados que valorizam a sua individualidade.
              </p>
            </div>

            {/* =================================================
                DIFERENCIAIS
            ================================================== */}

            <div
              className="
                mt-7
                grid
                max-w-[500px]
                grid-cols-2
                gap-x-5
                gap-y-5
                border-y
                border-[#DDE6EA]
                py-5

                sm:mt-8
                sm:gap-x-8
                sm:gap-y-6
                sm:py-6

                lg:mt-9
                lg:gap-x-8
                lg:gap-y-6
                lg:py-7
              "
            >
              {/* 01 */}

              <div>
                <p
                  className="
                    font-display
                    text-[20px]
                    leading-none
                    text-[#123B5D]

                    sm:text-[23px]

                    lg:text-[25px]
                  "
                >
                  01
                </p>

                <p
                  className="
                    mt-1
                    text-[9px]
                    font-medium
                    leading-4
                    text-[#64748B]

                    sm:text-[10px]

                    lg:text-[11px]
                  "
                >
                  Atendimento humano
                </p>
              </div>

              {/* 02 */}

              <div>
                <p
                  className="
                    font-display
                    text-[20px]
                    leading-none
                    text-[#123B5D]

                    sm:text-[23px]

                    lg:text-[25px]
                  "
                >
                  02
                </p>

                <p
                  className="
                    mt-1
                    text-[9px]
                    font-medium
                    leading-4
                    text-[#64748B]

                    sm:text-[10px]

                    lg:text-[11px]
                  "
                >
                  Tecnologia e precisão
                </p>
              </div>

              {/* 03 */}

              <div>
                <p
                  className="
                    font-display
                    text-[20px]
                    leading-none
                    text-[#123B5D]

                    sm:text-[23px]

                    lg:text-[25px]
                  "
                >
                  03
                </p>

                <p
                  className="
                    mt-1
                    text-[9px]
                    font-medium
                    leading-4
                    text-[#64748B]

                    sm:text-[10px]

                    lg:text-[11px]
                  "
                >
                  Planos personalizados
                </p>
              </div>

              {/* 04 */}

              <div>
                <p
                  className="
                    font-display
                    text-[20px]
                    leading-none
                    text-[#123B5D]

                    sm:text-[23px]

                    lg:text-[25px]
                  "
                >
                  04
                </p>

                <p
                  className="
                    mt-1
                    text-[9px]
                    font-medium
                    leading-4
                    text-[#64748B]

                    sm:text-[10px]

                    lg:text-[11px]
                  "
                >
                  Experiência premium
                </p>
              </div>
            </div>

            {/* LINK */}

            <a
              href="#tratamentos"
              className="
                group
                mt-6
                inline-flex
                items-center
                gap-2.5
                text-[10px]
                font-semibold
                text-[#123B5D]

                sm:mt-7
                sm:text-[11px]

                lg:mt-8
                lg:gap-3
                lg:text-[12px]
              "
            >
              <span className="border-b border-[#123B5D]/30 pb-1 transition-colors group-hover:border-[#123B5D]">
                Conheça nossos tratamentos
              </span>

              <ArrowUpRight
                size={14}
                strokeWidth={1.6}
                className="
                  transition-transform
                  duration-300
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5

                  sm:h-4
                  sm:w-4
                "
              />
            </a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}