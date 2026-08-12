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
      className="bg-white py-24 sm:py-28 lg:py-36"
    >
      <Container>
        {/* HEADER */}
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
          <div className="mb-5 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#28566F]" />

            <span className="text-[10px] font-semibold tracking-[0.24em] text-[#64748B]">
              TRATAMENTOS
            </span>
          </div>

          <h2 className="font-display text-[40px] leading-[1.08] tracking-[-0.02em] text-[#123B5D] sm:text-[50px] lg:text-[58px]">
            Cuidados pensados para
            <span className="block italic text-[#28566F]">
              a sua melhor versão.
            </span>
          </h2>

          <p className="mt-6 max-w-[530px] text-[14px] leading-7 text-[#64748B] sm:text-[15px]">
            Da prevenção à transformação do sorriso, combinamos planejamento,
            tecnologia e cuidado para criar tratamentos personalizados.
          </p>
        </motion.div>

        {/* GRID */}
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          
          {/* TRATAMENTO PRINCIPAL */}
          <motion.a
            href="#agendamento"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="group relative min-h-[520px] overflow-hidden rounded-[2rem] bg-[#123B5D]"
          >
            <Image
              src={treatments[0].image}
              alt={treatments[0].title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2539]/90 via-[#0B2539]/25 to-transparent" />

            {/* CONTENT */}
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <div className="flex items-end justify-between gap-6">
                <div>
                  <p className="mb-3 text-[9px] font-semibold tracking-[0.2em] text-white/60">
                    DESTAQUE
                  </p>

                  <h3 className="font-display text-[32px] text-white sm:text-[38px]">
                    {treatments[0].title}
                  </h3>

                  <p className="mt-3 max-w-[430px] text-[13px] leading-6 text-white/70">
                    {treatments[0].description}
                  </p>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-[#123B5D]">
                  <ArrowUpRight size={18} strokeWidth={1.6} />
                </div>
              </div>
            </div>
          </motion.a>

          {/* TRATAMENTOS SECUNDÁRIOS */}
          <div className="grid gap-5 sm:grid-cols-2">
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
                className="group relative min-h-[250px] overflow-hidden rounded-[1.5rem] bg-[#EAF2F5]"
              >
                <Image
                  src={treatment.image}
                  alt={treatment.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2539]/85 via-[#0B2539]/10 to-transparent" />

                {/* CONTENT */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-display text-[23px] text-white">
                        {treatment.title}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-[10px] leading-4 text-white/65">
                        {treatment.description}
                      </p>
                    </div>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-[#123B5D]">
                      <ArrowUpRight size={15} strokeWidth={1.6} />
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.7,
            delay: 0.15,
            ease: "easeOut",
          }}
          className="mt-10 flex justify-center"
        >
          <a
            href="#agendamento"
            className="group inline-flex items-center gap-3 text-[12px] font-semibold text-[#123B5D]"
          >
            <span className="border-b border-[#123B5D]/30 pb-1 transition-colors group-hover:border-[#123B5D]">
              Quero conhecer meu tratamento ideal
            </span>

            <ArrowUpRight
              size={16}
              strokeWidth={1.6}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </Container>
    </section>
  );
}