"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  HardHat,
  Home,
  Laptop,
  Scale,
  ShieldAlert,
  Users,
  type LucideIcon,
} from "lucide-react";
import { areaGroups, areas, whatsappLink, type AreaGroupId } from "@/lib/site";
import { Reveal } from "./Reveal";

const icons: Record<string, LucideIcon> = {
  briefcase: Briefcase,
  users: Users,
  hardhat: HardHat,
  home: Home,
  shield: ShieldAlert,
  scale: Scale,
  laptop: Laptop,
};

type Area = (typeof areas)[number];
type Filter = "all" | AreaGroupId;

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/** Asterisco decorativo girando devagar (CSS puro, só transform). */
function Asterisk() {
  return (
    <svg aria-hidden viewBox="0 0 48 48" className="spin-slow size-12 shrink-0 text-teal" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      <path d="M24 4v40M6.7 14l34.6 20M6.7 34l34.6-20" />
    </svg>
  );
}

/** Emblema da área em destaque: ícone dentro de anéis girando (substitui a "lua" da referência). */
function Emblem({ area }: { area: Area }) {
  const Icon = icons[area.icon] ?? Scale;
  return (
    <div className="relative mx-auto grid size-52 place-items-center">
      <svg aria-hidden viewBox="0 0 200 200" className="absolute inset-0 size-full text-gold" fill="none">
        <circle cx="100" cy="100" r="97" stroke="currentColor" strokeOpacity=".35" strokeDasharray="2 9" strokeWidth="2" className="spin-slow" />
        <g className="spin-slow-rev">
          <circle cx="100" cy="100" r="82" stroke="#00a9a5" strokeOpacity=".5" strokeDasharray="30 16" />
          <circle cx="182" cy="100" r="4.5" fill="#00a9a5" />
        </g>
      </svg>
      <div className="absolute size-36 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgb(0_169_165/0.7),var(--color-navy)_70%)] shadow-[inset_0_0_30px_rgb(0_0_0/0.35)]" />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
  
          initial={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
          className="relative text-gold-light"
        >
          <Icon size={56} strokeWidth={1.3} />
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export function Areas() {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeTitle, setActiveTitle] = useState<string>(areas[0].title);
  const card = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Em telas estreitas o cartão fica acima da lista: ao escolher uma área,
  // ele volta para a vista para a troca ser percebida.
  const pick = (title: string) => {
    setActiveTitle(title);
    if (matchMedia("(max-width: 1023px)").matches) {
      card.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }
  };

  const visible = areas.filter((a) => filter === "all" || a.group === filter);
  const active = visible.find((a) => a.title === activeTitle) ?? visible[0];
  const index = visible.indexOf(active);

  const changeFilter = (next: Filter) => {
    setFilter(next);
    const first = areas.find((a) => next === "all" || a.group === next);
    if (first) setActiveTitle(first.title);
  };
  const go = (i: number) => {
    const target = visible[Math.max(0, Math.min(visible.length - 1, i))];
    if (target) setActiveTitle(target.title);
  };

  const pills: { id: Filter; label: string }[] = [{ id: "all", label: "Todas" }, ...areaGroups];

  return (
    <section id="atuacao" className="relative bg-ivory py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex items-start justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-[1.75rem] font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              Advogados especializados em todas as áreas.
            </h2>
          </div>
          <Asterisk />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
          {/* ---------- Cartão em destaque ---------- */}
          <Reveal className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <div ref={card} className="grain relative overflow-hidden rounded-3xl border border-white/10 bg-ink p-6 sm:p-8 text-white shadow-[0_30px_70px_-35px_rgb(0_34_46/0.7)]">
              <div className="relative">
                <Emblem area={active} />
              </div>

              {/* Texto: crossfade com blur leve; altura mínima evita o card "pular" */}
              <div className="relative mt-8 min-h-[14rem] text-center sm:min-h-[12.5rem]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={active.title}
                    initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -4, filter: "blur(4px)" }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                  >
                    <h3 className="font-heading text-2xl font-semibold">{active.title}</h3>
                    <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/45">
                      {active.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-white/65">{active.text}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navegação: setas + trilho (como o controle da referência) */}
              <div className="relative mt-6 flex items-center gap-4">
                <button
                  type="button"
                  aria-label="Área anterior"
                  onClick={() => go(index - 1)}
                  disabled={index <= 0}
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 transition-[background-color,transform,opacity] duration-200 active:scale-90 disabled:opacity-30 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/10"
                >
                  <ChevronLeft size={16} />
                </button>
                <input
                  type="range"
                  aria-label="Escolher área"
                  min={0}
                  max={Math.max(visible.length - 1, 0)}
                  value={index}
                  onChange={(e) => go(Number(e.target.value))}
                  disabled={visible.length < 2}
                  className="h-1 w-full cursor-pointer accent-[var(--color-gold)]"
                />
                <button
                  type="button"
                  aria-label="Próxima área"
                  onClick={() => go(index + 1)}
                  disabled={index >= visible.length - 1}
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 transition-[background-color,transform,opacity] duration-200 active:scale-90 disabled:opacity-30 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/10"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              <dl className="relative mt-7 grid grid-cols-3 border-t border-white/10 pt-6 text-center">
                {[
                  [String(active.services.length), "Serviços"],
                  ["Online", "Atendimento"],
                  ["Sigilo", "Profissional"],
                ].map(([v, l]) => (
                  <div key={l}>
                    <dd className="font-heading text-2xl font-semibold text-gold-light">{v}</dd>
                    <dt className="mt-1 text-[0.58rem] uppercase tracking-[0.1em] text-white/40 sm:text-[0.62rem] sm:tracking-[0.2em]">{l}</dt>
                  </div>
                ))}
              </dl>

              <a
                href={whatsappLink(`Olá! Gostaria de falar sobre ${active.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold relative mt-7 w-full"
              >
                Falar sobre este tema
              </a>
            </div>
          </Reveal>

          {/* ---------- Filtros + lista ---------- */}
          <Reveal delay={0.08} className="min-w-0">
            <div
              role="group"
              aria-label="Filtrar áreas por categoria"
              className="flex flex-wrap gap-3 border-b border-navy/20 pb-5"
            >
              {pills.map((p) => {
                const on = filter === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => changeFilter(p.id)}
                    className={`rounded-full border px-5 py-2.5 text-[0.72rem] font-bold uppercase tracking-[0.12em] transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-out)] active:scale-[0.97] ${
                      on
                        ? "border-gold bg-gold text-ink"
                        : "border-navy/20 text-navy [@media(hover:hover)_and_(pointer:fine)]:hover:border-navy/50"
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <ul className="divide-y divide-navy/10">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((a) => {
                  const on = a.title === active.title;
                  const n = areas.indexOf(a) + 1;
                  return (
                    <motion.li
                      key={a.title}
                      layout="position"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                      className="flex items-center gap-3 py-5 sm:gap-4"
                    >
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => pick(a.title)}
                        className="group flex min-w-0 flex-1 items-center gap-3 text-left sm:gap-5"
                      >
                        <span
                          className={`grid size-14 shrink-0 place-items-center sm:size-[4.5rem] rounded-2xl text-center transition-[background-color,color,transform] duration-200 ease-[var(--ease-out)] group-active:scale-[0.96] ${
                            on ? "bg-gold text-ink" : "bg-navy text-gold-light"
                          }`}
                        >
                          <span>
                            <span className="block font-heading text-xl font-semibold leading-none sm:text-2xl">
                              {String(n).padStart(2, "0")}
                            </span>
                            <span className="mt-1 block text-[0.6rem] font-bold uppercase tracking-[0.2em] opacity-70">
                              Área
                            </span>
                          </span>
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-teal-deep">
                            {areaGroups.find((g) => g.id === a.group)?.label}
                          </span>
                          <span
                            className={`mt-0.5 block font-heading text-base font-semibold leading-tight transition-colors duration-200 sm:text-2xl ${
                              on ? "text-navy" : "text-navy/80"
                            }`}
                          >
                            {a.title}
                          </span>
                          <span className="mt-1 block truncate text-sm text-navy/55">
                            {a.services.slice(0, 3).join("  ·  ")}
                            {a.services.length > 3 ? `  ·  +${a.services.length - 3}` : ""}
                          </span>
                        </span>
                      </button>

                      <div className="shrink-0 text-right">
                        <a
                          href={whatsappLink(`Olá! Gostaria de falar sobre ${a.title}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center rounded-full border-2 border-teal-deep px-4 py-2 text-xs sm:px-7 font-bold uppercase tracking-[0.12em] text-teal-deep transition-[transform,background-color,color] duration-200 active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-teal-deep [@media(hover:hover)_and_(pointer:fine)]:hover:text-white"
                        >
                          Falar
                        </a>
                        <p className="mt-2 hidden text-xs text-navy/50 sm:block">{a.services.length} serviços</p>
                      </div>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
