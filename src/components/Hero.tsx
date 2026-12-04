"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SpotlightCursor } from "@/components/ui/spotlight-cursor";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/** Fração da altura da tela rolada para o título trocar por completo. */
export const SWAP_VH = 0.1;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

const titleClass =
  "col-start-1 row-start-1 text-center font-heading font-extrabold uppercase " +
  "leading-[0.95] tracking-[-0.02em] text-white " +
  "text-[clamp(1.9rem,8.6vw,4.5rem)] sm:text-[clamp(3.5rem,10vw,6.5rem)] lg:text-[clamp(4rem,6.4vw,7.5rem)]";

/**
 * Hero em tela cheia: só o título sobre a Dama da Justiça.
 *
 * Ao rolar, "Advogados especializados" é substituído por "em Salvador":
 * a primeira frase sobe e achata enquanto some, a segunda sobe de baixo e
 * se abre até a altura normal. A página fica parada (o ParallaxStack segura
 * o hero) durante a troca; depois a folha das áreas sobe por cima.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const video = useRef<HTMLVideoElement>(null);
  const section = useRef<HTMLElement>(null);

  // 0 → 1 durante a troca do título
  // Usa a altura do próprio hero (100svh, estável) como unidade, e só começa
  // quando o hero já está fixo (em telas baixas, ex.: celular deitado, ele é
  // mais alto que a tela e rola um pouco antes de parar).
  const q = useTransform(scrollY, (y) => {
    const h = section.current?.offsetHeight ?? 800;
    const start = Math.max(0, h - (typeof window === "undefined" ? 0 : window.innerHeight));
    return clamp01((y - start) / (h * SWAP_VH));
  });

  // Frase 1: sai
  const aOpacity = useTransform(q, [0, 0.5], [1, 0]);
  const aY = useTransform(q, [0, 0.55], ["0%", "-55%"]);
  const aScaleY = useTransform(q, [0, 0.55], [1, 0.45]);
  const aBlur = useTransform(q, [0, 0.5], ["blur(0px)", "blur(6px)"]);
  // Frase 2: entra
  const bOpacity = useTransform(q, [0.35, 0.8], [0, 1]);
  const bY = useTransform(q, [0.3, 0.9], ["60%", "0%"]);
  const bScaleY = useTransform(q, [0.3, 0.9], [0.45, 1]);
  const bBlur = useTransform(q, [0.35, 0.8], ["blur(6px)", "blur(0px)"]);

  // Vídeo só toca quando o hero está visível e o visitante aceita movimento
  useEffect(() => {
    const v = video.current;
    const s = section.current;
    if (!v || !s) return;
    if (reduce) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.05 },
    );
    io.observe(s);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <section
      id="topo"
      ref={section}
      className="relative isolate flex h-[100svh] min-h-[32rem] items-center justify-center overflow-hidden bg-ink text-white"
    >
      {/* Fundo: Dama da Justiça (estático durante a troca do título) */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 lg:bg-[radial-gradient(ellipse_at_50%_8%,#001118,#00080c_60%)]"
      >
        {/* No desktop a imagem inteira cabe na tela, um pouco abaixo do topo,
            para a ponta da espada aparecer; o fundo do contêiner imita o da imagem. */}
        <video
          ref={video}
          className="size-full object-cover object-[50%_45%] lg:object-contain lg:object-bottom lg:pt-[8vh]"
          src="/hero/justice.mp4"
          poster="/hero/justice.jpg"
          muted
          loop
          playsInline
          autoPlay={!reduce}
          preload="auto"
        />
      </div>
      {/* Escurece para o título ter contraste e as bordas se fundirem ao azul */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,34,46,0.35)_0%,rgba(0,34,46,0.8)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-gradient-to-t from-ink to-transparent"
      />
      {/* Brilho dourado que segue o cursor (só no hero, só com mouse) */}
      <SpotlightCursor
        className="-z-[5]"
        config={{ color: "#EDAD25", radius: 280, brightness: 0.18 }}
      />

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: EASE_OUT }}
        className="grid w-full max-w-[96rem] grid-cols-[minmax(0,1fr)] place-items-center px-5 sm:px-8"
      >
        {reduce ? (
          // Sem animação: as duas frases aparecem juntas, uma sobre a outra
          <span className="col-start-1 row-start-1 flex flex-col items-center gap-2">
            <span className={titleClass.replace("col-start-1 row-start-1 ", "")}>
              Advogados especializados
            </span>
            <span className={titleClass.replace("col-start-1 row-start-1 ", "") + " text-white"}>
              em Salvador
            </span>
          </span>
        ) : (
          <>
            <motion.span
              aria-hidden
              style={{ opacity: aOpacity, y: aY, scaleY: aScaleY, filter: aBlur }}
              className={titleClass + " origin-bottom"}
            >
              Advogados especializados
            </motion.span>
            <motion.span
              aria-hidden
              style={{ opacity: bOpacity, y: bY, scaleY: bScaleY, filter: bBlur }}
              className={titleClass + " origin-top text-white"}
            >
              em Salvador
            </motion.span>
          </>
        )}
        {/* Leitores de tela leem a frase completa */}
        <span className="sr-only">Advogados especializados em Salvador</span>
      </motion.h1>

      {/* Indicador de rolagem (sem texto): contorno de mouse com a "roda" descendo.
          Fica visível até a seção 2 subir e cobrir o hero. */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1, ease: EASE_OUT }}
        className="pointer-events-none absolute inset-x-0 bottom-[max(2rem,env(safe-area-inset-bottom))] flex justify-center"
      >
        <div
          className="flex h-11 w-7 justify-center rounded-full border-2 border-white/60 pt-2"
        >
          <motion.span
            className="block h-2 w-1 rounded-full bg-gold"
            animate={reduce ? undefined : { y: [0, 12], opacity: [1, 0] }}
            transition={{ duration: 1.4, ease: "easeIn", repeat: Infinity, repeatDelay: 0.3 }}
          />
        </div>
      </motion.div>
    </section>
  );
}
