"use client";

import { useState } from "react";
import { Instagram, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { areas, site, whatsappLink } from "@/lib/site";
import { Orbit } from "./Orbit";
import { Reveal } from "./Reveal";

const field =
  "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-white placeholder:text-white/35 transition-[border-color,background-color] duration-200 focus:border-gold focus:bg-white/10 focus:outline-none";

export function Contact() {
  const [sent, setSent] = useState(false);

  /**
   * Sem back-end: monta a mensagem e abre o WhatsApp do escritório já preenchida.
   * Para enviar por e-mail/CRM, troque por uma rota em src/app/api.
   */
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const msg = `Olá! Meu nome é ${data.get("nome")}. Telefone: ${data.get("telefone")}. E-mail: ${data.get("email")}. Assunto: ${data.get("area")}. ${data.get("mensagem")}`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contato" className="grain relative overflow-hidden bg-ink py-28 text-white lg:py-36">
      <div
        aria-hidden
        className="absolute -left-40 top-0 size-[36rem] rounded-full bg-teal/15 blur-[140px]"
      />
      <Orbit className="-bottom-40 -right-32 size-[26rem] md:-bottom-56 md:-right-40 md:size-[40rem]" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <p className="eyebrow">Contato</p>
          <h2 className="mt-5 font-heading text-[1.75rem] font-semibold leading-tight sm:text-4xl lg:text-[2.75rem]">
            Não desista dos seus direitos.{" "}
            <em className="italic text-gold-light">Fale com um especialista.</em>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/60">
            Entre em contato pelo formulário, pelo telefone ou direto no
            WhatsApp e conte o que está acontecendo.
          </p>

          <ul className="mt-12 space-y-6 text-white/75">
            <li className="flex items-start gap-4">
              <MapPin size={20} className="mt-1 shrink-0 text-teal" strokeWidth={1.6} />
              {site.address}
            </li>
            <li className="flex items-center gap-4">
              <Phone size={20} className="shrink-0 text-teal" strokeWidth={1.6} />
              {site.phone}
            </li>
            <li className="flex items-center gap-4">
              <Mail size={20} className="shrink-0 text-teal" strokeWidth={1.6} />
              {site.email}
            </li>
            <li className="flex items-center gap-4">
              <Instagram size={20} className="shrink-0 text-teal" strokeWidth={1.6} />
              @{site.instagram}
            </li>
          </ul>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold mt-12"
          >
            <MessageCircle size={18} />
            Falar com um Advogado
          </a>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            onSubmit={onSubmit}
            className="space-y-5 rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur lg:p-10"
          >
            <div>
              <label htmlFor="nome" className="mb-2 block text-sm text-white/60">
                Nome
              </label>
              <input id="nome" name="nome" required autoComplete="name" className={field} placeholder="Seu nome completo" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="telefone" className="mb-2 block text-sm text-white/60">
                  Telefone com DDD
                </label>
                <input id="telefone" name="telefone" type="tel" required autoComplete="tel" className={field} placeholder="(71) 90000-0000" />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-white/60">
                  E-mail
                </label>
                <input id="email" name="email" type="email" required autoComplete="email" className={field} placeholder="voce@email.com" />
              </div>
            </div>
            <div>
              <label htmlFor="area" className="mb-2 block text-sm text-white/60">
                Assunto
              </label>
              <select id="area" name="area" className={field} defaultValue="Outro">
                {[...areas.map((x) => x.title), "Outro"].map((a) => (
                  <option key={a} className="text-ink">
                    {a}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="mensagem" className="mb-2 block text-sm text-white/60">
                Mensagem
              </label>
              <textarea id="mensagem" name="mensagem" required rows={4} className={`${field} resize-none`} placeholder="Descreva brevemente a sua situação" />
            </div>
            <button type="submit" className="btn btn-gold w-full">
              <Send size={16} />
              Enviar mensagem
            </button>
            <p role="status" className="min-h-5 text-center text-sm text-gold-light">
              {sent ? "Abrimos o WhatsApp com a sua mensagem. Obrigado!" : ""}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
