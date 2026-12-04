// ============================================================
// CONTEÚDO DO SITE — edite aqui.
// Textos adaptados de vitorsousa.adv.br (reescritos, sem imagens).
// Itens marcados com "A CONFIRMAR" não existem no site original.
// ============================================================

export const site = {
  name: "Vitor Sousa",
  suffix: "& Advogados",
  lawyer: "Dr. Vitor Sousa",
  oab: "OAB/BA 59.643",
  city: "Salvador, BA",
  address:
    "Av. Tancredo Neves, 274 · Centro Empresarial Iguatemi, Bloco B, Sala 827 — Caminho das Árvores, Salvador/BA · CEP 41.820-020",
  email: "contato@vitorsousa.adv.br",
  phone: "(71) 99144-7281",
  // Somente números, com DDI + DDD
  whatsapp: "5571991447281",
  whatsappMessage: "Olá! Gostaria de falar com um advogado sobre o meu caso.",
  instagram: "vitorsousa_advogados",
  cnpj: "4.623.852/0001-57", // A CONFIRMAR: o original traz 13 dígitos
  since: 2016,
};

export const whatsappLink = (msg = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const nav = [
  { label: "Advogado", href: "#advogado" },
  { label: "Atuação", href: "#atuacao" },
  { label: "Como trabalhamos", href: "#processo" },
  { label: "Equipe", href: "#equipe" },
  { label: "Dúvidas", href: "#duvidas" },
];

// Categorias usadas nos botões de filtro da seção "Áreas de atuação".
export const areaGroups = [
  { id: "pessoal", label: "Pessoal e família" },
  { id: "consumo", label: "Consumo e patrimônio" },
  { id: "penal", label: "Penal e digital" },
] as const;

export type AreaGroupId = (typeof areaGroups)[number]["id"];

export const areas = [
  {
    icon: "users",
    group: "pessoal",
    title: "Direito de Família",
    tagline: "Família e sucessões",
    text: "Divórcio judicial e extrajudicial, partilha de bens, inventários, reconhecimento e dissolução de união estável, pensão alimentícia, guarda, testamentos e herança.",
    services: ["Divórcio judicial e extrajudicial", "Partilha de bens", "Inventários", "União estável", "Pensão alimentícia", "Guarda", "Testamentos e herança"],
  },
  {
    icon: "hardhat",
    group: "pessoal",
    title: "Direito Previdenciário",
    tagline: "Atuação administrativa e judicial",
    text: "Atuação administrativa e judicial em auxílio-doença, auxílio-acidente, pensão por morte e revisão de aposentadoria.",
    services: ["Auxílio-doença", "Auxílio-acidente", "Pensão por morte", "Revisão de aposentadoria"],
  },
  {
    icon: "shield",
    group: "consumo",
    title: "Direito do Consumidor",
    tagline: "Indenização contra abusos",
    text: "Ações de indenização por negativações indevidas ou prescritas (SERASA, Banco Central), atrasos de voo, erro médico e responsabilidade por produtos ou serviços com defeito.",
    services: ["Negativação indevida ou prescrita", "Atraso de voo", "Erro médico", "Produtos e serviços com defeito"],
  },
  {
    icon: "home",
    group: "consumo",
    title: "Direito Imobiliário",
    tagline: "Contratos e disputas de imóveis",
    text: "Despejo, rescisão de compra e venda, vícios de construção, indenização por atraso na entrega, elaboração e revisão de contratos, cobranças indevidas de construtoras e retomada de imóveis.",
    services: ["Despejo", "Rescisão de compra e venda", "Vícios de construção", "Atraso na entrega", "Contratos", "Cobranças indevidas", "Retomada de imóveis"],
  },
  {
    icon: "scale",
    group: "penal",
    title: "Direito Criminal",
    tagline: "Defesa criminal",
    text: "Audiências de custódia, violência doméstica, crimes patrimoniais, tráfico de drogas, crimes sexuais, crimes contra a administração pública e revisão criminal.",
    services: ["Audiência de custódia", "Violência doméstica", "Crimes patrimoniais", "Tráfico de drogas", "Crimes sexuais", "Crimes contra a administração pública", "Revisão criminal"],
  },
  {
    icon: "laptop",
    group: "penal",
    title: "Direito Digital",
    tagline: "Recuperação de contas",
    text: "Recuperação de contas suspensas, bloqueadas ou invadidas no Instagram, Facebook, TikTok e Mercado Livre, com pedido de danos morais e materiais.",
    services: ["Contas suspensas", "Contas bloqueadas", "Contas invadidas", "Danos morais e materiais"],
  },
] as const;

// Sem números inventados: o original traz contadores zerados.
export type Stat = { value?: number; suffix?: string; text?: string; label: string };
export const stats: Stat[] = [
  { text: "Centenas", label: "de processos conduzidos em todo o Brasil" },
  { value: 6, label: "áreas de atuação" },
  { text: "Online", label: "atendimento para todo o Brasil" },
  { text: "Salvador", label: "sede do escritório, na Bahia" },
];

export const pillars = [
  {
    title: "Atendimento humanizado",
    text: "Cada cliente é ouvido com atenção e recebe orientação clara, sem juridiquês.",
  },
  {
    title: "Advogados especializados",
    text: "Profissionais com atuação focada em cada área do Direito, para a solução certa para o seu caso.",
  },
  {
    title: "Atendimento online",
    text: "Atendemos clientes em todo o Brasil, com a mesma proximidade de uma reunião presencial.",
  },
  {
    title: "Indenização",
    text: "Quando há direito, buscamos na Justiça a reparação por danos morais e materiais.",
  },
];

// A CONFIRMAR: o site original não descreve etapas; este fluxo é do template.
export const steps = [
  {
    title: "Conversa inicial",
    text: "Você conta o seu caso pelo WhatsApp ou em reunião, com total sigilo.",
  },
  {
    title: "Análise do caso",
    text: "Estudamos documentos e riscos para apresentar as alternativas possíveis.",
  },
  {
    title: "Estratégia e proposta",
    text: "Definimos o caminho e os honorários, tudo por escrito.",
  },
  {
    title: "Acompanhamento",
    text: "Você recebe atualizações claras até a resolução do caso.",
  },
];

export const credentials = [
  "Escritório de referência em Salvador, na Bahia",
  "Centenas de processos conduzidos em todo o Brasil",
  "Atuação em seis áreas do Direito",
  "Atendimento online para clientes de todo o país",
];

// Advogados exibidos na galeria. Para foto: `image: "/equipe/nome.jpg"` (em /public/equipe/).
// Os demais cards são espaços reservados: substitua pelos advogados reais do escritório.
export const lawyers = [
  { name: "Dr. Vitor Sousa", role: "Advogado responsável", oab: "OAB/BA 59.643", initials: "VS" },
  { name: "Advogado(a) da equipe", role: "Nome a informar", oab: "OAB/BA ———", initials: "+" },
  { name: "Advogado(a) da equipe", role: "Nome a informar", oab: "OAB/BA ———", initials: "+" },
  { name: "Advogado(a) da equipe", role: "Nome a informar", oab: "OAB/BA ———", initials: "+" },
] as { name: string; role: string; oab: string; initials: string; image?: string }[];

// O original não tem perguntas e respostas; estas se baseiam no que o site afirma.
export const faq = [
  {
    q: "Vocês atendem online?",
    a: "Sim. O atendimento online alcança clientes de todo o Brasil, e você também pode falar conosco pelo WhatsApp.",
  },
  {
    q: "Em quais áreas o escritório atua?",
    a: "Consumidor, Previdenciário, Criminal, Imobiliário, Digital e Família. Se o seu caso não estiver na lista, conte a situação e avaliamos como podemos ajudar.",
  },
  {
    q: "Meus dados pessoais ficam protegidos?",
    a: "Só coletamos dados quando necessário para prestar o serviço, com o seu conhecimento e consentimento. Eles são protegidos e não são compartilhados, exceto quando a lei exigir. Veja a Política de Privacidade.",
  },
  {
    q: "Vocês garantem o resultado do processo?",
    a: "Não. Nenhum advogado sério pode garantir resultado, que depende de fatores externos. O que oferecemos é dedicação técnica, transparência e empenho em cada caso.",
  },
];
