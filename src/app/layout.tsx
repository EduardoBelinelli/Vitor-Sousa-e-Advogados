import type { Metadata, Viewport } from "next";
import { Eczar, Libre_Franklin } from "next/font/google";
import { MotionConfig } from "motion/react";
import { site } from "@/lib/site";
import "./globals.css";

// Par de fontes (fontpair.co/pairings/libre-franklin-eczar):
// títulos em Libre Franklin, texto em Eczar.
const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-libre-franklin",
  display: "swap",
});
const eczar = Eczar({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-eczar",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} ${site.suffix} · Advogado em Salvador`,
  description:
    "Escritório de advocacia em Salvador/BA. Soluções ágeis e inteligentes para o seu caso. Atendimento online em todo o Brasil.",
  openGraph: {
    title: `${site.name} ${site.suffix}`,
    description: "Soluções ágeis e inteligentes para o seu caso.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#00222e",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${libreFranklin.variable} ${eczar.variable}`}>
      <body suppressHydrationWarning>
        {/* reducedMotion="user": respeita a preferência do sistema do visitante */}
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
