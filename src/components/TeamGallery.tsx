import { PerspectiveGallery } from "@/components/ui/perspective-gallery";
import { lawyers } from "@/lib/site";

/** Seção "Nossa equipe": todos os advogados do escritório (dados em src/lib/site.ts). */
export function TeamGallery() {
  return (
    <div id="equipe">
      <PerspectiveGallery
        title="Conheça nossa equipe"
        items={lawyers.map((l) => ({
          title: l.name,
          subtitle: `${l.role} · ${l.oab}`,
          initials: l.initials,
          image: l.image,
        }))}
        // Seção escura: sobrescreve as variáveis de cor só dentro dela
        className="bg-ink text-white [--color-muted-foreground:rgb(255_255_255/0.6)] [--color-muted:rgb(255_255_255/0.1)] [--color-ring:var(--color-gold)] [&_h2]:font-heading [&_h2]:font-semibold [&_h2]:!text-3xl sm:[&_h2]:!text-4xl"
      />
    </div>
  );
}
