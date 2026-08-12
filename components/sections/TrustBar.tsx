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
    <section className="border-y border-[#E2E8EC] bg-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="grid grid-cols-1 divide-y divide-[#E2E8EC] py-2 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
        >
          {trustItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className="flex items-center gap-4 px-4 py-5 sm:px-6 lg:px-7"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF2F5] text-[#28566F]">
                  <Icon size={17} strokeWidth={1.5} />
                </div>

                <div>
                  <h3 className="text-[12px] font-semibold text-[#123B5D]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-[10px] leading-4 text-[#7A8791]">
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