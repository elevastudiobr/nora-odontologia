"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import Container from "../ui/Container";

const results = [
  {
    title: "Transformação do sorriso",
    category: "ESTÉTICA DENTAL",
    image: "/images/results/result-aesthetic.jpg",
  },
  {
    title: "Reabilitação estética",
    category: "REABILITAÇÃO",
    image: "/images/results/result-rehabilitation.jpg",
  },
  {
    title: "Alinhamento do sorriso",
    category: "ORTODONTIA",
    image: "/images/results/result-orthodontics.jpg",
  },
];

export default function Results() {
  return (
    <section
      id="resultados"
      className="
        bg-[#F5F7F8]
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
          className="
            flex
            flex-col
            justify-between
            gap-6

            sm:gap-7

            lg:flex-row
            lg:items-end
            lg:gap-8
          "
        >
          <div className="max-w-[650px]">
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
                RESULTADOS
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
                sm:leading-[1.08]

                lg:text-[58px]
              "
            >
              Sorrisos que

              <span className="block italic text-[#28566F]">
                falam por si.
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
              Cada transformação começa com um planejamento cuidadoso e
              termina em um resultado que respeita a individualidade de cada
              paciente.
            </p>
          </div>

          {/* CTA */}

          <a
            href="#agendamento"
            className="
              group
              inline-flex
              w-fit
              items-center
              gap-2.5
              text-[10px]
              font-semibold
              text-[#123B5D]

              sm:text-[11px]
              sm:gap-3

              lg:text-[12px]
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
              Quero transformar meu sorriso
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
            RESULTS GRID
        ====================================================== */}

        <div
          className="
            mt-9
            grid
            gap-3

            sm:mt-10
            sm:gap-4

            lg:mt-14
            lg:grid-cols-12
            lg:gap-5
          "
        >
          {/* =================================================
              RESULTADO PRINCIPAL
          ================================================== */}

          <motion.article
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
              h-[250px]
              overflow-hidden
              rounded-[1.5rem]
              bg-[#DDE7EA]

              sm:h-[300px]
              sm:rounded-[1.75rem]

              lg:col-span-7
              lg:min-h-[500px]
              lg:h-auto
              lg:rounded-[2rem]
            "
          >
            <Image
              src={results[0].image}
              alt={results[0].title}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="
                object-cover
                object-[center_45%]
                transition-transform
                duration-700
                group-hover:scale-[1.03]

                sm:object-center
              "
            />

            {/* OVERLAY */}

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-t
                from-[#0B2539]/85
                via-[#0B2539]/10
                to-transparent
              "
            />

            {/* CONTENT */}

            <div
              className="
                absolute
                bottom-0
                left-0
                right-0
                p-4

                sm:p-6

                lg:p-9
              "
            >
              <span
                className="
                  text-[7px]
                  font-semibold
                  tracking-[0.18em]
                  text-white/60

                  sm:text-[8px]

                  lg:text-[9px]
                  lg:tracking-[0.2em]
                "
              >
                {results[0].category}
              </span>

              <h3
                className="
                  mt-1
                  max-w-[300px]
                  font-display
                  text-[24px]
                  leading-[1.05]
                  text-white

                  sm:mt-1.5
                  sm:text-[30px]

                  lg:mt-2
                  lg:text-[36px]
                "
              >
                {results[0].title}
              </h3>
            </div>
          </motion.article>

          {/* =================================================
              RESULTADOS MENORES
          ================================================== */}

          <div
            className="
              grid
              gap-3

              sm:grid-cols-2
              sm:gap-4

              lg:col-span-5
              lg:grid-cols-1
              lg:gap-5
            "
          >
            {results.slice(1).map((result, index) => (
              <motion.article
                key={result.title}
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
                  relative
                  h-[145px]
                  overflow-hidden
                  rounded-[1.25rem]
                  bg-[#DDE7EA]

                  sm:h-[180px]
                  sm:rounded-[1.5rem]

                  lg:min-h-[238px]
                  lg:h-auto
                "
              >
                <Image
                  src={result.image}
                  alt={result.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="
                    object-cover
                    object-center
                    transition-transform
                    duration-700
                    group-hover:scale-[1.04]
                  "
                />

                {/* OVERLAY */}

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-[#0B2539]/85
                    via-[#0B2539]/10
                    to-transparent
                  "
                />

                {/* CONTENT */}

                <div
                  className="
                    absolute
                    bottom-0
                    left-0
                    right-0
                    p-3.5

                    sm:p-5
                  "
                >
                  <span
                    className="
                      text-[6.5px]
                      font-semibold
                      tracking-[0.16em]
                      text-white/60

                      sm:text-[7.5px]

                      lg:text-[8px]
                      lg:tracking-[0.18em]
                    "
                  >
                    {result.category}
                  </span>

                  <h3
                    className="
                      mt-1
                      font-display
                      text-[18px]
                      leading-[1.05]
                      text-white

                      sm:text-[21px]

                      lg:text-[23px]
                    "
                  >
                    {result.title}
                  </h3>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* =====================================================
            DISCLAIMER
        ====================================================== */}

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
          }}
          className="
            mt-4
            max-w-[500px]
            text-[8.5px]
            leading-4
            text-[#94A3B8]

            sm:mt-5
            sm:text-[9px]

            lg:mt-6
            lg:text-[10px]
            lg:leading-5
          "
        >
          Resultados podem variar de acordo com as características e
          necessidades individuais de cada paciente.
        </motion.p>
      </Container>
    </section>
  );
}