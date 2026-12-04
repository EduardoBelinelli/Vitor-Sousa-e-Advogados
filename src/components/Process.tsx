"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { steps } from "@/lib/site";
import { Reveal } from "./Reveal";

/**
 * A linha que liga as etapas é desenhada pela rolagem da página (scaleX ligado
 * ao scroll, com spring leve para suavizar). Cada círculo "acende" quando a
 * linha chega nele. É explicação de um fluxo, então o movimento tem função:
 * mostra a progressão das etapas.
 */
export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const scaleY = scaleX; // mesma progressão, usada na linha vertical (empilhado)

  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    // etapa i acende quando a linha passa por ela
    const next = steps.reduce((n, _, i) => (v >= i / steps.length + 0.02 ? i + 1 : n), 0);
    setActive((prev) => (prev === next ? prev : next));
  });

  return (
    <section id="processo" className="bg-paper py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <h2 className="font-heading text-[1.75rem] font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.75rem]">
            Um caminho claro, do primeiro contato à solução.
          </h2>
        </Reveal>

        <ol ref={ref} className="relative mt-20 grid gap-12 lg:grid-cols-4 lg:gap-8">
          {/* Linha vertical (celular/tablet): passa pelo centro dos círculos */}
          <span aria-hidden className="absolute bottom-6 left-6 top-6 w-px bg-navy/10 lg:hidden" />
          <motion.span
            aria-hidden
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-teal to-gold lg:hidden"
          />
          {/* Trilho + linha desenhada pela rolagem (desktop) */}
          <span aria-hidden className="absolute left-0 right-0 top-6 hidden h-px bg-navy/10 lg:block" />
          <motion.span
            aria-hidden
            style={{ scaleX, transformOrigin: "left" }}
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-teal to-gold lg:block"
          />

          {steps.map((s, i) => {
            const lit = i < active;
            return (
              <li key={s.title} className="relative">
                <Reveal delay={i * 0.09}>
                  <span
                    className={`relative grid size-12 place-items-center rounded-full border border-teal-deep font-heading text-xl font-semibold transition-[background-color,color,transform] duration-300 ease-[var(--ease-out)] ${
                      lit ? "scale-100 border-teal bg-teal text-ink" : "scale-[0.94] bg-ivory text-teal-deep"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-6 font-heading text-xl font-semibold text-navy">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-navy/65">{s.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
