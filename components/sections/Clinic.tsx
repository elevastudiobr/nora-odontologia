"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import Container from "../ui/Container";

export default function Clinic() {
  return (
    <section
      id="clinica"
      className="overflow-hidden bg-[#F7F8F6] py-24 sm:py-28 lg:py-36"
    >
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

          {/* IMAGENS */}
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
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/6]">
              <Image
                src="/images/clinic/clinic-main.jpg"
                alt="Interior da clínica NORA Odontologia"
                fill
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover"
              />
            </div>

            {/* IMAGEM SECUNDÁRIA */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: "easeOut",
              }}
              className="absolute -bottom-8 -right-3 hidden w-[42%] overflow-hidden rounded-2xl border-[8px] border-[#F7F8F6] shadow-sm sm:block"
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

            {/* NÚMERO */}
            <div className="absolute left-5 top-5 rounded-full border border-white/50 bg-white/75 px-4 py-2 backdrop-blur-md">
              <span className="text-[10px] font-semibold tracking-[0.2em] text-[#28566F]">
                NORA
              </span>
            </div>
          </motion.div>

          {/* TEXTO */}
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
            <div className="mb-5 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#28566F]" />

              <span className="text-[10px] font-semibold tracking-[0.24em] text-[#64748B]">
                A CLÍNICA
              </span>
            </div>

            {/* TÍTULO */}
            <h2 className="max-w-[540px] font-display text-[38px] leading-[1.08] tracking-[-0.02em] text-[#123B5D] sm:text-[48px] lg:text-[54px]">
              Odontologia que une
              <span className="block italic text-[#28566F]">
                ciência e cuidado.
              </span>
            </h2>

            {/* TEXTO */}
            <div className="mt-7 max-w-[500px] space-y-4 text-[14px] leading-7 text-[#64748B] sm:text-[15px]">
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

            {/* DIFERENCIAIS */}
            <div className="mt-9 grid max-w-[500px] grid-cols-2 gap-x-8 gap-y-6 border-y border-[#DDE6EA] py-7">
              <div>
                <p className="font-display text-[25px] text-[#123B5D]">
                  01
                </p>

                <p className="mt-1 text-[11px] font-medium text-[#64748B]">
                  Atendimento humano
                </p>
              </div>

              <div>
                <p className="font-display text-[25px] text-[#123B5D]">
                  02
                </p>

                <p className="mt-1 text-[11px] font-medium text-[#64748B]">
                  Tecnologia e precisão
                </p>
              </div>

              <div>
                <p className="font-display text-[25px] text-[#123B5D]">
                  03
                </p>

                <p className="mt-1 text-[11px] font-medium text-[#64748B]">
                  Planos personalizados
                </p>
              </div>

              <div>
                <p className="font-display text-[25px] text-[#123B5D]">
                  04
                </p>

                <p className="mt-1 text-[11px] font-medium text-[#64748B]">
                  Experiência premium
                </p>
              </div>
            </div>

            {/* LINK */}
            <a
              href="#tratamentos"
              className="group mt-8 inline-flex items-center gap-3 text-[12px] font-semibold text-[#123B5D]"
            >
              <span className="border-b border-[#123B5D]/30 pb-1 transition-colors group-hover:border-[#123B5D]">
                Conheça nossos tratamentos
              </span>

              <ArrowUpRight
                size={16}
                strokeWidth={1.6}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}