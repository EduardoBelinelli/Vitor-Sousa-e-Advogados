import { Award } from "lucide-react";
import { credentials, site, whatsappLink } from "@/lib/site";
import { Reveal } from "./Reveal";

export function Team() {
  return (
    <section id="advogado" className="relative z-10 rounded-t-[1.75rem] bg-paper py-24 shadow-[0_-30px_80px_-30px_rgb(0_0_0/0.55)] sm:rounded-t-[2.5rem] sm:py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        {/* Retrato (placeholder). Para usar foto real: coloque em /public/advogado.jpg
            e troque este bloco por <Image src="/advogado.jpg" ... /> */}
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div
              aria-hidden
              className="absolute -bottom-4 -right-4 size-full rounded-3xl border border-teal/60"
            />
            <div className="grain relative grid size-full place-items-center overflow-hidden rounded-3xl bg-gradient-to-br from-navy-2 to-ink">
              <span className="font-heading text-[8rem] font-semibold leading-none text-white/10">
                VS
              </span>
              <span className="absolute bottom-6 left-6 text-xs uppercase tracking-[0.3em] text-white/40">
                Foto do advogado
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="font-heading text-[1.75rem] font-semibold text-navy sm:text-4xl lg:text-[2.75rem]">
            {site.lawyer}
          </h2>
          <p className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-navy/50">
            {site.oab}
          </p>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-navy/70">
            À frente do escritório, o {site.lawyer} atende clientes em Salvador e
            em todo o Brasil, com foco em excelência, atendimento humanizado e
            soluções ágeis e eficazes para cada caso.
          </p>

          <ul className="mt-10 space-y-4">
            {credentials.map((c) => (
              <li key={c} className="flex items-start gap-4 text-navy/80">
                <Award size={20} className="mt-0.5 shrink-0 text-teal-deep" strokeWidth={1.6} />
                {c}
              </li>
            ))}
          </ul>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-12 bg-navy text-white [@media(hover:hover)_and_(pointer:fine)]:hover:bg-navy-2"
          >
            Conversar com o advogado
          </a>
        </Reveal>
      </div>
    </section>
  );
}
