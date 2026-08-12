"use client";

import { motion } from "framer-motion";
import {
  HeartHandshake,
  Microscope,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Container from "../ui/Container";

const trustItems = [
  {
    icon: HeartHandshake,
    title: "Atendimento personalizado",
    description: "Cada cuidado pensado para você.",
  },
  {
    icon: Microscope,
    title: "Tecnologia avançada",
    description: "Precisão em cada etapa.",
  },
  {
    icon: ShieldCheck,
    title: "Experiência segura",
    description: "Confiança do início ao fim.",
  },
  {
    icon: Sparkles,
    title: "Cuidado em cada detalhe",
    description: "Excelência além do sorriso.",
  },
];

export default function TrustBar() {
  return (
    <section
      className="
        mt-2
        border-y border-[#E2E8EC]
        bg-white

        lg:mt-0
      "
    >
      <Container className="px-0 sm:px-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.5,
            ease: "easeOut",
          }}
          className="
            grid grid-cols-2
            divide-x divide-y divide-[#E2E8EC]
            lg:grid-cols-4
            lg:divide-y-0
          "
        >
          {trustItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                }}
                className="
                  flex min-h-[48px] items-center
                  gap-2
                  px-3 py-2

                  sm:min-h-[54px]
                  sm:px-4 sm:py-2.5

                  lg:min-h-[90px]
                  lg:gap-4
                  lg:px-7 lg:py-5
                "
              >
                {/* ÍCONE */}
                <div
                  className="
                    flex h-6 w-6 shrink-0
                    items-center justify-center
                    rounded-full
                    bg-[#EAF2F5]
                    text-[#28566F]

                    sm:h-7 sm:w-7

                    lg:h-10 lg:w-10
                  "
                >
                  <Icon
                    size={12}
                    strokeWidth={1.6}
                    className="
                      sm:h-[13px] sm:w-[13px]
                      lg:h-[17px] lg:w-[17px]
                    "
                  />
                </div>

                {/* TEXTO */}
                <div className="min-w-0">
                  <h3
                    className="
                      text-[8.5px]
                      font-semibold
                      leading-[1.2]
                      text-[#123B5D]

                      sm:text-[9.5px]

                      lg:text-[12px]
                    "
                  >
                    {item.title}
                  </h3>

                  {/* DESCRIÇÃO APENAS DESKTOP */}
                  <p
                    className="
                      hidden
                      lg:mt-1
                      lg:block
                      lg:text-[10px]
                      lg:leading-4
                      lg:text-[#7A8791]
                    "
                  >
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}