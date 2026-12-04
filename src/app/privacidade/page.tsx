import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `Política de Privacidade · ${site.name} ${site.suffix}` };

export default function Privacidade() {
  return (
    <LegalPage title="Política de Privacidade" updated="Última atualização: dezembro de 2026. REVISAR antes de publicar.">
      <section>
        <h2>Dados pessoais</h2>
        <p>
          Solicitamos informações pessoais, como nome, telefone e e-mail, apenas
          quando são necessárias para prestar um serviço. Fazemos isso por meios
          justos e legais, com o seu conhecimento e consentimento, e
          informamos para que os dados serão usados.
        </p>
      </section>
      <section>
        <h2>Armazenamento e proteção</h2>
        <p>
          Mantemos os dados apenas pelo tempo necessário para prestar o serviço
          solicitado e os protegemos por meios comercialmente aceitáveis, para
          evitar perdas, roubo, acesso não autorizado, divulgação, cópia, uso ou
          modificação. Não compartilhamos informações pessoais publicamente ou
          com terceiros, exceto quando a lei exigir.
        </p>
      </section>
      <section>
        <h2>Sigilo profissional</h2>
        <p>
          O sigilo é um dever do advogado. As informações que você compartilhar
          sobre o seu caso são tratadas com confidencialidade.
        </p>
      </section>
      <section>
        <h2>Links externos</h2>
        <p>
          O site pode conter links para sites externos. Não temos controle
          sobre o conteúdo nem sobre as políticas de privacidade deles, e não
          nos responsabilizamos por eles.
        </p>
      </section>
      <section>
        <h2>Sua escolha</h2>
        <p>
          Você pode recusar o fornecimento de dados pessoais, ciente de que
          alguns serviços podem não ficar disponíveis. O uso continuado do site
          indica a aceitação desta política. Para dúvidas ou para solicitar
          informações sobre os seus dados, escreva para {site.email}.
        </p>
      </section>
      <section>
        <h2>Compromisso do usuário</h2>
        <p>Ao usar o site, você se compromete a:</p>
        <ul>
          <li>não praticar atividades ilegais nem contrárias à ordem pública;</li>
          <li>não difundir conteúdo racista, xenófobo, de apostas ou pornografia ilegal;</li>
          <li>não causar danos aos sistemas do site nem espalhar vírus.</li>
        </ul>
      </section>
    </LegalPage>
  );
}
