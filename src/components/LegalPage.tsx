import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { site } from "@/lib/site";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-paper text-navy">
      <header className="bg-ink px-6 py-6 text-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link href="/" className="font-heading text-xl font-semibold">
            {site.name} <span className="text-gold">{site.suffix}</span>
          </Link>
          <Link href="/" className="flex items-center gap-2 text-sm text-white/70 transition-colors duration-200 hover:text-white">
            <ArrowLeft size={16} /> Voltar ao site
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
        <h1 className="font-heading text-3xl font-semibold leading-tight sm:text-4xl">{title}</h1>
        {updated && <p className="mt-3 text-sm text-navy/55">{updated}</p>}
        <div className="mt-12 space-y-10 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-semibold [&_p]:mt-3 [&_p]:leading-relaxed [&_p]:text-navy/75 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:text-navy/75">
          {children}
        </div>
      </main>

      <footer className="border-t border-navy/10 px-6 py-8 text-center text-xs text-navy/50">
        © {site.since}–{new Date().getFullYear()} {site.name} {site.suffix}. {site.oab}.
      </footer>
    </div>
  );
}
