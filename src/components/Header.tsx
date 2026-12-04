"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { nav, site, whatsappLink } from "@/lib/site";
import { LogoMark } from "./LogoMark";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    // O menu só aparece quando a seção 2 (advogado responsável) chega ao topo
    const onScroll = () => {
      const sec = document.getElementById("advogado");
      setScrolled(sec ? sec.getBoundingClientRect().top <= 80 : window.scrollY > 24);

      // Item ativo: a última seção do menu cujo topo já passou de 40% da tela
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const item of nav) {
        const el = document.querySelector(item.href);
        if (el && el.getBoundingClientRect().top <= line) current = item.href;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu mobile com Esc e trava o scroll enquanto aberto
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter,transform,opacity] duration-300 ease-[var(--ease-out)] ${
        scrolled || open
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-full opacity-0"
      } ${
        // Sem fundo; só o menu mobile aberto ganha fundo, para o texto ser legível
        open ? "bg-ink/95 backdrop-blur-xl lg:bg-transparent lg:backdrop-blur-none" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href="#topo" className="flex shrink-0 items-center gap-3 whitespace-nowrap" aria-label={site.name}>
          <LogoMark />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-xl font-semibold text-white">
              {site.name}
            </span>
            <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.4em] text-gold">
              {site.suffix}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-ink/75 p-1 shadow-lg shadow-black/20 backdrop-blur-xl lg:flex" aria-label="Principal">
          {nav.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
                  isActive ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {/* Fundo só no item da seção atual; desliza entre os itens */}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    aria-hidden
                    className="absolute inset-0 -z-10 rounded-full bg-white/15"
                    transition={{ type: "spring", duration: 0.45, bounce: 0.15 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold hidden !px-5 !py-2.5 sm:inline-flex"
          >
            Agendar conversa
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-white lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-[var(--ease-out)] lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <nav className="min-h-0" aria-label="Menu mobile">
          <div className="flex flex-col gap-1 px-6 pb-8 pt-2">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 font-heading text-xl font-semibold text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold mt-6"
            >
              Agendar conversa
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
