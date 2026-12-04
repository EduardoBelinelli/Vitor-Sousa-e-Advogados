import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-6 py-14 text-white/50">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="font-heading text-xl font-semibold text-white">{site.name}</p>
          <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.4em] text-gold">
            {site.suffix}
          </p>
          <p className="mt-6 text-sm">
            {site.lawyer} · {site.oab}
          </p>
        </div>

        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="transition-colors duration-200 hover:text-white">
              {n.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-8 text-xs leading-relaxed">
        <p className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-white">
            Instagram @{site.instagram}
          </a>
          <span>CNPJ {site.cnpj}</span>
          <Link href="/termos-de-uso" className="transition-colors duration-200 hover:text-white">Termos de Uso</Link>
          <Link href="/privacidade" className="transition-colors duration-200 hover:text-white">Privacidade</Link>
        </p>
        <p className="mt-5">
          Este site tem caráter exclusivamente informativo, nos termos do Código
          de Ética e Disciplina da OAB e do Provimento 205/2021, e não constitui
          oferta de serviços nem promessa de resultado.
        </p>
        <p className="mt-3">
          © {site.since}–{new Date().getFullYear()} {site.name} {site.suffix}.
          Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
