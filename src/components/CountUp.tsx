"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/** Número que sobe até o valor final quando entra na tela (uma única vez). */
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) {
      el.textContent = to.toLocaleString("pt-BR") + suffix;
      return;
    }
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => {
        el.textContent = Math.round(v).toLocaleString("pt-BR") + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, to, suffix]);

  // tabular-nums evita que a largura "pule" durante a contagem
  return (
    <span ref={ref} className="lining-nums tabular-nums">
      {to.toLocaleString("pt-BR") + suffix}
    </span>
  );
}
