"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { SWAP_VH } from "./Hero";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Parallax entre o hero e as áreas de atuação, igual em computador, tablet e celular.
 *
 * O hero fica fixo (sticky) enquanto a seção seguinte sobe por cima dele como
 * uma folha; conforme ela sobe, o hero recua (escurece, encolhe e sobe um pouco).
 *
 * Funciona em qualquer tamanho de tela: o hero pode ser mais alto que a tela
 * (celular), então ele é fixado pela BASE, não pelo topo. `top = vh - altura`
 * (negativo quando o hero é mais alto que a tela): o visitante rola o hero
 * normalmente e, quando a base dele encosta no fim da tela, ele para e a folha
 * começa a cobri-lo. Só transform + opacity, ligados à rolagem.
 *
 * Único caso desligado: visitante com "reduzir movimento" ativo.
 */
export function ParallaxStack({
  hero,
  children,
}: {
  hero: React.ReactNode;
  children: React.ReactNode;
}) {
  const { scrollY } = useScroll();
  const pinned = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [top, setTop] = useState(0);
  const [tall, setTall] = useState(false);
  // Rolagem extra com o hero parado: é nela que o título troca de frase
  const [spacer, setSpacer] = useState(0);

  // Medidas em MotionValues: o cálculo da rolagem acompanha mudanças sem re-render
  const startMV = useMotionValue(0); // scrollY em que o hero começa a ficar fixo
  const spanMV = useMotionValue(800); // distância de rolagem do efeito

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: no-preference)");
    const measure = () => {
      const el = pinned.current;
      if (!el) return;
      const vh = window.innerHeight;
      const h = el.offsetHeight;
      setEnabled(mq.matches);
      setTop(Math.min(0, vh - h));
      setTall(h > vh);
      const sp = mq.matches ? Math.round(h * (SWAP_VH + 0.25)) : 0;
      setSpacer(sp);
      startMV.set(Math.max(0, h - vh) + sp);
      spanMV.set(vh * 0.85);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (pinned.current) ro.observe(pinned.current);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [startMV, spanMV]);

  // 0 → 1 enquanto a folha de baixo cobre o hero
  const p = useTransform([scrollY, startMV, spanMV], ([y, s, span]: number[]) =>
    clamp01((y - s) / span),
  );
  const opacity = useTransform(p, [0, 1], [1, 0.08]);
  const scale = useTransform(p, [0, 1], [1, 0.93]);
  const y = useTransform(p, [0, 1], [0, -48]);

  return (
    // bg-ink: os cantos arredondados da folha mostram o tom do hero, não o fundo da página
    <div className="relative bg-ink">
      <div
        ref={pinned}
        className={enabled ? "sticky overflow-hidden bg-ink" : "bg-ink"}
        style={enabled ? { top } : undefined}
      >
        <motion.div
          style={
            enabled
              ? { opacity, scale, y, transformOrigin: tall ? "50% 100%" : "50% 35%" }
              : undefined
          }
          className="will-change-transform"
        >
          {hero}
        </motion.div>
      </div>
      {enabled && <div aria-hidden style={{ height: spacer }} />}
      {children}
    </div>
  );
}
