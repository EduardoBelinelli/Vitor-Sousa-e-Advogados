"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

interface SpotlightConfig {
  /** Raio do brilho, em px. */
  radius?: number;
  /** Opacidade no centro do brilho (0–1). */
  brightness?: number;
  /** Cor em hex (#rrggbb). */
  color?: string;
  /** Quanto o brilho persegue o mouse a cada quadro (0–1; 1 = sem atraso). */
  smoothing?: number;
}

const hexToRgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
};

/**
 * Brilho que segue o cursor, restrito ao elemento pai (que precisa ser
 * `position: relative`). Só liga em dispositivos com mouse e quando o
 * visitante não pediu menos movimento.
 */
export function SpotlightCursor({
  config = {},
  className = "",
  ...rest
}: HTMLAttributes<HTMLCanvasElement> & { config?: SpotlightConfig }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { radius = 200, brightness = 0.15, color = "#ffffff", smoothing = 0.15 } = config;

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rgb = hexToRgb(color);
    let raf = 0;
    let w = 0;
    let h = 0;
    let target: { x: number; y: number } | null = null;
    let pos: { x: number; y: number } | null = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      schedule();
    };

    const draw = () => {
      raf = 0;
      ctx.clearRect(0, 0, w, h);
      if (!target || !pos) return;
      pos.x += (target.x - pos.x) * smoothing;
      pos.y += (target.y - pos.y) * smoothing;

      const g = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, radius);
      g.addColorStop(0, `rgba(${rgb},${brightness})`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(pos.x - radius, pos.y - radius, radius * 2, radius * 2);

      // continua até alcançar o mouse
      if (Math.abs(target.x - pos.x) > 0.5 || Math.abs(target.y - pos.y) > 0.5) schedule();
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      target = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (!pos) pos = { ...target };
      schedule();
    };

    const onLeave = () => {
      target = pos = null;
      schedule();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    return () => {
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [radius, brightness, color, smoothing]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 size-full ${className}`}
      {...rest}
    />
  );
}
