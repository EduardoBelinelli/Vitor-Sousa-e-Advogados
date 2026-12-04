"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faq } from "@/lib/site";
import { Reveal } from "./Reveal";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="duvidas" className="bg-paper py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <Reveal>
          <p className="eyebrow eyebrow-on-light">Dúvidas frequentes</p>
          <h2 className="mt-5 font-heading text-[1.75rem] font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.75rem]">
            Antes de falar conosco.
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-navy/65">
            Respostas diretas para as perguntas que mais recebemos. Não achou a
            sua? Chame no WhatsApp.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="divide-y divide-navy/10 border-y border-navy/10">
            {faq.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 py-7 text-left"
                    >
                      <span className="font-heading text-lg font-semibold text-navy sm:text-xl">
                        {item.q}
                      </span>
                      <Plus
                        size={22}
                        className={`shrink-0 text-teal-deep transition-transform duration-300 ease-[var(--ease-out)] ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  {/* grid-rows 0fr→1fr anima a altura sem medir o conteúdo em JS */}
                  <div
                    id={`faq-${i}`}
                    role="region"
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-out)] ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="max-w-xl pb-7 leading-relaxed text-navy/65">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
