import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `Termos de Uso · ${site.name} ${site.suffix}` };

export default function Termos() {
  return (
    <LegalPage title="Termos de Uso">
      <section>
        <h2>1. Termos</h2>
        <p>
          Ao acessar este site, você concorda em cumprir estes termos de uso e
          a legislação aplicável. Se não concordar, pedimos que não utilize o
          site. Os materiais publicados são protegidos pelas leis de direitos
          autorais e de marcas.
        </p>
      </section>
      <section>
        <h2>2. Uso de licença</h2>
        <p>
          É permitido visualizar os materiais do site temporariamente, para uso
          pessoal e não comercial. Sob esta licença, você não pode:
        </p>
        <ul>
          <li>copiar ou modificar os materiais;</li>
          <li>usá-los para fins comerciais ou de exibição pública;</li>
          <li>tentar descompilar ou fazer engenharia reversa do site;</li>
          <li>remover avisos de direitos autorais ou de propriedade;</li>
          <li>espelhar os materiais em outro servidor.</li>
        </ul>
      </section>
      <section>
        <h2>3. Isenção de responsabilidade</h2>
        <p>
          O conteúdo é oferecido como está, de caráter exclusivamente
          informativo. Não há garantia quanto à exatidão dos materiais nem
          promessa de resultado em qualquer caso concreto. O conteúdo do site
          não substitui a consulta a um advogado.
        </p>
      </section>
      <section>
        <h2>4. Limitações</h2>
        <p>
          O escritório não se responsabiliza por danos decorrentes do uso ou da
          impossibilidade de uso do site, nos limites permitidos pela lei.
        </p>
      </section>
      <section>
        <h2>5. Precisão dos materiais</h2>
        <p>
          Os materiais podem conter erros técnicos, tipográficos ou
          fotográficos e podem ser alterados a qualquer momento, sem aviso
          prévio.
        </p>
      </section>
      <section>
        <h2>6. Links</h2>
        <p>
          Links para sites de terceiros não significam endosso. O escritório
          não controla esses sites, e o acesso a eles é de responsabilidade do
          usuário.
        </p>
      </section>
      <section>
        <h2>Modificações</h2>
        <p>Estes termos podem ser revistos a qualquer momento, sem aviso prévio.</p>
      </section>
      <section>
        <h2>Lei aplicável</h2>
        <p>
          Estes termos são regidos pelas leis brasileiras, com foro na comarca
          da sede do escritório ({site.city}).
        </p>
      </section>
    </LegalPage>
  );
}
