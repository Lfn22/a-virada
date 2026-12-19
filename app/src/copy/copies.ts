import type { ClassicCopy, CompactCopy, Copy, EventCopy, LessonsCopy, LongCopy, ProfessorCopy } from './types';

/**
 * Todas as copys do lançamento. A chave é a letra do final da URL e é a mesma letra da
 * página no documento de copy do Drive ("Página A" ... "Página J"):
 * /a-virada-inscricao-meta-a/ usa a Página A, e assim por diante.
 * "org" é a página orgânica (/a-virada-inscricao-org/), que usa a Página C; por isso não há meta-c.
 *
 * Datas: 12, 13 e 14 de janeiro, às 20h. Para mudar, troque aqui e em src/config.ts (eventDates).
 */

const FOOTER = 'Victor Carvalho | Todos os Direitos Reservados';
const TICKER = 'Curso Gratuito de Prática Previdenciária';

const bio = (_withState: boolean): string[] => [
  'Professor Victor Carvalho é advogado, especialista em Direito Previdenciário, com 17 anos de experiência.',
  'Foi gerente do INSS por 10 anos, o que lhe deu ampla experiência na prática administrativa e a visão de quem conhece o INSS por dentro.',
  `Hoje está à frente da Carvalho Advocacia, escritório que fecha entre 300 e 400 contratos por mês no interior do Piauí.`,
  'É autor do livro "O Livro de Ouro do Advogado Previdenciarista" e organizador de um dos maiores congressos de Direito Previdenciário do país.',
  'Com mais de 50 mil alunos espalhados pelo Brasil, Victor também é o organizador do primeiro mastermind brasileiro sobre Direito Previdenciário (FAPREV GOLD).',
];

const professor: ProfessorCopy = {
  kicker: 'Sobre o Professor',
  title: 'Quem é o Professor Victor Carvalho?',
  paragraphs: bio(true),
  cta: 'INSCREVA-SE GRATUITAMENTE',
};

const chips: [string, string, string] = ['12, 13 e 14 de Janeiro', 'Às 20 horas', 'Curso Online e Gratuito'];

/** Página C do documento: a página orgânica que já está no ar. */
const org: ClassicCopy = {
  id: 'org',
  layout: 'classico',
  ticker: TICKER,
  promise: [
    'Descubra como aproveitar as oportunidades que o INSS abre em 2027 para ',
    { b: 'prospectar clientes todo mês' },
    ', ',
    { b: 'conquistar múltiplas concessões' },
    ' e ',
    { b: 'viver da sua advocacia' },
    ', ',
    { i: 'mesmo que hoje você ainda trave na prática.' },
  ],
  bullets: [
    ['Aproveite a ', 'janela do salário-maternidade', ''],
    ['Prepare-se para o ', 'pente-fino do BPC/LOAS', ''],
    ['Reverta ', 'benefícios negados', ' pelo INSS'],
    ['', 'Prospecte clientes', ' todo mês'],
  ],
  cta: 'INSCREVA-SE GRATUITAMENTE',
  chips,
  professor,
  footer: FOOTER,
};

/** Página A do documento (base anterior). */
const a: ClassicCopy = {
  fotoTopo: true,
  id: 'a',
  layout: 'classico',
  ticker: TICKER,
  promise: [
    'Descubra como transformar as mudanças do INSS em ',
    { b: 'múltiplas concessões' },
    ' e ',
    { b: 'clientes todo mês' },
    ', fazendo de 2027 o ano da Grande Virada da sua Advocacia.',
  ],
  bullets: [
    ['Aproveite a ', 'janela do salário-maternidade', ''],
    ['Prepare-se para o ', 'pente-fino do BPC', ''],
    ['Escolha a ', 'via certa', ': administrativa ou judicial'],
    ['Bastidores de um escritório de ', '300 contratos/mês', ''],
    ['Conteúdo atualizado com ', 'certificado', ''],
  ],
  ctaLead: 'Inscreva-se para receber acesso ao curso gratuito:',
  cta: 'INSCREVA-SE GRATUITAMENTE',
  chips,
  professor,
  footer: FOOTER,
};

/** Página B do documento (base anterior). */
const b: ClassicCopy = {
  fotoTopo: true,
  id: 'b',
  layout: 'classico',
  ticker: TICKER,
  promise: [
    'Descubra como ',
    { b: 'viver da sua advocacia' },
    ', ',
    { b: 'conquistar múltiplas concessões' },
    ' e ',
    { b: 'se tornar a referência da sua região' },
    ', aproveitando a Grande Virada que o Direito Previdenciário vai viver em 2027.',
  ],
  bullets: [
    ['Aproveite a ', 'janela do salário-maternidade', ''],
    ['Prepare-se para o ', 'pente-fino do BPC', ''],
    ['Reverta ', 'indeferimentos', ' com a reavaliação'],
    ['Bastidores de um escritório de ', '300 contratos/mês', ''],
    ['Conteúdo atualizado + ', 'certificado de participação', ''],
  ],
  cta: 'INSCREVA-SE GRATUITAMENTE',
  chips,
  professor,
  footer: FOOTER,
};

const d: ClassicCopy = {
  fotoTopo: true,
  id: 'd',
  layout: 'classico',
  ticker: TICKER,
  promise: [
    'Descubra como aproveitar as oportunidades que o INSS abre em 2027 para ',
    { b: 'prospectar mais clientes' },
    ', ',
    { b: 'conquistar múltiplas concessões' },
    ' e ',
    { b: 'fazer seu escritório crescer com a ajuda da IA' },
    ', ',
    // O documento traz "e por quem foi gerente do INSS por 10 anos", frase sem verbo; ajuste mínimo.
    { i: 'com quem foi gerente do INSS por 10 anos.' },
  ],
  bullets: [
    ['Aproveite a ', 'janela do salário-maternidade', ''],
    ['Prepare-se para o ', 'pente-fino do BPC/LOAS', ''],
    ['Atenda mais casos com a ajuda do ', 'Mentor\u00a0IA', ''],
    ['Bastidores de um escritório de ', '300 contratos/mês', ''],
    ['Conteúdo atualizado com ', 'certificado', ''],
  ],
  cta: 'INSCREVA-SE GRATUITAMENTE',
  chips,
  professor,
  footer: FOOTER,
};

const e: ClassicCopy = {
  fotoTopo: true,
  id: 'e',
  layout: 'classico',
  ticker: TICKER,
  logoSubtitle: 'da sua Advocacia',
  kicker: 'Curso Gratuito de Prática Previdenciária',
  promise: [
    'Descubra como aproveitar as oportunidades de 2027 para ',
    { b: 'prospectar mais clientes' },
    ', ',
    { b: 'conquistar múltiplas concessões' },
    ' e ',
    { b: 'fazer seu escritório crescer' },
    '.',
  ],
  bullets: [
    ['Aproveite a ', 'janela do salário-maternidade', ''],
    ['Prepare-se para o ', 'pente-fino do BPC/LOAS', ''],
    ['Atenda mais casos com a ajuda do ', 'Mentor\u00a0IA', ''],
    ['', 'Organize seu escritório', ' para crescer'],
    ['Bastidores de um escritório com ', '300 contratos por mês', ''],
  ],
  cta: 'INSCREVA-SE GRATUITAMENTE',
  chips: ['12, 13 e 14 de Janeiro', 'Às 20h', 'Online, gratuito e com certificado'],
  professor,
  footer: FOOTER,
};

const f: CompactCopy = {
  fotoTopo: true,
  id: 'f',
  layout: 'compacta',
  countdown: true,
  estiloTopo: 'faixa',
  phoneLabel: 'Seu WhatsApp com DDD',
  ticker: 'Inscreva-se gratuitamente e garanta seu acesso às 3 aulas ao vivo',
  kicker: 'Curso de Prática Previdenciária online e gratuito',
  date: '12, 13 e 14 de janeiro | às 20h',
  promise: [
    'Descubra como aproveitar as oportunidades que o INSS abre em 2027 para ',
    { b: 'prospectar clientes todo mês' },
    ', ',
    { b: 'conquistar múltiplas concessões' },
    ' e ',
    { b: 'sair na frente' },
    ', com quem foi gerente do INSS por 10 anos.',
  ],
  formLead: 'Preencha o formulário abaixo e inscreva-se:',
  cta: 'INSCREVA-SE GRATUITAMENTE',
  tagline: 'Prática previdenciária | Casos reais da Carvalho Advocacia',
  terms: 'Ao se inscrever, você concorda com os Termos e Condições.',
  footer: 'Victor Carvalho ® 2027. Todos os direitos reservados.',
};

const g: ClassicCopy = {
  fotoTopo: true,
  id: 'g',
  layout: 'classico',
  countdown: true,
  ticker: TICKER,
  promise: [
    'Descubra como aproveitar as oportunidades que o INSS abre em 2027 para ',
    // O documento traz "captar"; trocado por "prospectar" (regra da OAB, feedback de 03/12).
    { b: 'prospectar clientes todo mês' },
    ', ',
    { b: 'conquistar múltiplas concessões' },
    ' e ',
    { b: 'viver da sua advocacia' },
    '.',
  ],
  bullets: [
    ['De casos pingados a ', 'clientes todo mês', ''],
    ['Do indeferimento à ', 'concessão', ''],
    ['Da teoria à ', 'prática', ', sem medo de errar'],
    ['Do trabalho solo a um ', 'escritório que cresce', ''],
    ['Conteúdo atualizado + ', 'certificado de participação', ''],
  ],
  cta: 'INSCREVA-SE GRATUITAMENTE',
  chips,
  professor,
  footer: FOOTER,
};

const h: LessonsCopy = {
  id: 'h',
  layout: 'aulas',
  countdown: true,
  ticker: 'Aulas 100% online e gratuitas',
  heroDestaques: true,
  promise: [
    'Eu vou te mostrar como aproveitar as oportunidades que o INSS abre em 2027 para ',
    { b: 'prospectar clientes todo mês' },
    ' e ',
    { b: 'conquistar múltiplas concessões' },
    '.',
  ],
  date: '3 aulas ao vivo · 12, 13 e 14/jan · 20h',
  cta: 'INSCREVA-SE GRATUITAMENTE',
  phoneLabel: 'Seu WhatsApp com DDD',
  audience: {
    title: 'Para quem é esse evento?',
    cards: [
      {
        title: 'Advogados que querem começar',
        text: 'Para você que acabou de se formar ou quer começar no previdenciário e precisa de um caminho prático para ter os primeiros clientes e as primeiras concessões.',
      },
      {
        title: 'Advogados que já atuam',
        text: 'Para quem já trabalha com previdenciário, mas vive de casos pingados e quer ter clientes todo mês e uma advocacia que não depende de um benefício só.',
      },
      {
        title: 'Advogados generalistas',
        text: 'Para quem atende de tudo um pouco e quer se tornar referência em uma área que nunca para de gerar demanda.',
      },
    ],
  },
  alsoFor: {
    title: 'A Grande Virada também é pra você que:',
    items: [
      'Está começando do zero',
      'Sabe a teoria, mas trava na prática',
      'Vive de casos pingados',
      'Tem medo de errar e prejudicar o cliente',
      'Trabalha sozinho e não sabe por onde começar',
    ],
  },
  lessons: {
    kicker: 'Aulas',
    title: 'O que você vai aprender na Grande Virada',
    items: [
      {
        label: 'Aula 1',
        text: [{ b: 'A caixa preta do INSS:' }, ' as oportunidades que 2027 abre e como transformar isso em mais clientes.'],
        date: '12/01, às 20h',
      },
      {
        label: 'Aula 2',
        text: [
          { b: 'Os benefícios de 2027 na via administrativa:' },
          ' como conquistá-los na prática previdenciária, com casos reais do meu escritório.',
        ],
        date: '13/01, às 20h',
      },
      {
        label: 'Aula 3',
        text: [{ b: 'Torne-se um advogado de ouro:' }, ' o plano para viver da advocacia previdenciária em 2027.'],
        date: '14/01, às 20h',
      },
    ],
  },
  professor: { title: 'Quem é o Professor Victor Carvalho?', paragraphs: bio(true) },
  closing: { title: 'A Grande Virada', subtitle: 'Aulas 100% online e gratuitas' },
  footer: FOOTER,
};

const eventBase: Omit<EventCopy, 'id' | 'promise'> = {
  layout: 'evento',
  ticker: 'Ao vivo | Gratuito',
  headline: 'O melhor momento da história do Direito Previdenciário',
  badge: 'Evento exclusivo para advogados.',
  date: '12, 13 e 14 de janeiro, às 20h',
  cta: 'INSCREVA-SE GRATUITAMENTE',
  note: 'Evento online, totalmente gratuito, com emissão de certificado.',
  audience: {
    title: 'Para quem é esse evento?',
    items: [
      'Para quem quer começar no previdenciário do zero, mesmo sem experiência.',
      'Para quem já atua, mas vive de casos pingados e quer prospectar clientes todo mês.',
      'Para quem quer finalmente viver da advocacia e ter a estabilidade financeira que tanto busca.',
      'Para generalistas e servidores que querem migrar para uma área que nunca para de gerar demanda.',
      'Para quem quer atender mais casos em menos tempo, com a ajuda da IA.',
      'Para quem quer se tornar referência em Direito Previdenciário na sua região.',
    ],
  },
  area: {
    title: 'Essa área é pra você?',
    notTitle: 'Alguns detalhes sobre a advocacia previdenciária em 2027:',
    not: [
      'Não precisa esperar anos no judicial: muitos casos se resolvem na via administrativa.',
      'Não precisa morar em cidade grande para ter clientes.',
      'Não precisa depender de um benefício só.',
      'Não precisa saber tudo sozinho: o Mentor IA está ao seu lado.',
    ],
    yesTitle: 'Uma área em plena virada e cheia de oportunidades:',
    yes: [
      'Mais de 1 milhão de beneficiários do BPC convocados para reavaliação em 2027.',
      'Salário-maternidade, BPC e auxílio por incapacidade com oportunidades abertas ao mesmo tempo.',
      'E você pode ser o advogado preparado para atender essa demanda.',
    ],
    cta: 'INSCREVA-SE GRATUITAMENTE',
  },
  letter: {
    title: 'Por que estou abrindo essa oportunidade para você?',
    paragraphs: [
      'Meu nome é Victor Carvalho. Trabalhei 10 anos como gerente do INSS e hoje comando a Carvalho Advocacia, um escritório que fecha entre 300 e 400 contratos por mês no interior do Piauí.',
      'Estou chamando 2027 de "o melhor momento da história do Direito Previdenciário", porque nunca houve tantas oportunidades abertas ao mesmo tempo, e nunca as regras do INSS mudaram tão rápido.',
      'O problema é que a maioria dos advogados ainda olha para essas mudanças com medo. Enquanto isso, milhares de pessoas vão precisar de um advogado preparado para defender o BPC, reverter um auxílio negado ou garantir o salário-maternidade.',
      'Todo mês eu recebo advogados de todo o Brasil no meu escritório para mostrar como fazemos isso na prática. Agora resolvi abrir esse passo a passo de forma gratuita, para que mais advogados saiam na frente em 2027.',
    ],
    cta: 'INSCREVA-SE GRATUITAMENTE',
  },
  professor: { kicker: 'Mentor', title: 'Victor Carvalho', paragraphs: bio(false) },
  closing: 'A virada de 2027 já começou. Faça seu cadastro gratuito e saia na frente.',
  footer: FOOTER,
};

const i: EventCopy = {
  ...eventBase,
  fotoTopo: true,
  id: 'i',
  estiloTopo: 'faixa',
  seloTopo: 'Evento exclusivo para advogados',
  phoneLabel: 'Seu WhatsApp com DDD',
  promise: [
    'Você está a 1 passo de descobrir como transformar as oportunidades que o INSS abre em 2027 em ',
    { b: 'clientes todo mês' },
    ' e ',
    { b: 'múltiplas concessões' },
    '.',
  ],
};

const j: EventCopy = {
  ...eventBase,
  fotoTopo: true,
  id: 'j',
  estiloTopo: 'faixa',
  phoneLabel: 'Seu WhatsApp com DDD',
  date: '12, 13 e 14/jan · 20h · Exclusivo para advogados',
  promise: [
    'Descubra como aproveitar as oportunidades que o INSS abre em 2027 para ',
    { b: 'prospectar clientes todo mês' },
    ' e ',
    { b: 'conquistar múltiplas concessões' },
    ', com quem foi gerente do INSS por 10 anos.',
  ],
};

/**
 * Página K: página longa no estilo de página de vendas, com os textos-base das outras copys.
 * O que ainda não tem texto ou material de referência está como { placeholder }: aparece na
 * página como uma caixa tracejada "Espaço para preencher" até alguém escrever o conteúdo.
 */
const k: LongCopy = {
  id: 'k',
  layout: 'longa',
  ticker: TICKER,
  tags: ['Curso gratuito', '3 aulas ao vivo', 'Exclusivo para advogados'],
  headline: 'O melhor momento da história do Direito Previdenciário',
  promise: org.promise,
  badges: ['12, 13 e 14 de janeiro', 'Às 20h, ao vivo', '100% online e gratuito', 'Com certificado'],
  cta: 'INSCREVA-SE GRATUITAMENTE',
  lessons: { title: 'A Grande Virada em 3 aulas ao vivo', items: h.lessons.items },
  live: {
    title: 'Ao vivo, com quem foi gerente do INSS por 10 anos',
    stats: [
      { value: '3', label: 'aulas ao vivo' },
      { value: '20h', label: 'nos dias 12, 13 e 14 de janeiro' },
      { value: '10 anos', label: 'como gerente do INSS' },
    ],
    items: [
      'Casos reais da Carvalho Advocacia, escritório que fecha entre 300 e 400 contratos por mês.',
      'Oportunidades de 2027: salário-maternidade, pente-fino do BPC/LOAS e benefícios negados.',
      'Grupo no WhatsApp com os avisos e os links das aulas.',
    ],
  },
  extras: {
    title: 'Além das 3 aulas, o que mais você recebe',
    items: [
      { title: 'Certificado de participação', text: 'Para quem acompanhar o curso.' },
      { title: 'Grupo exclusivo no WhatsApp', text: 'Avisos, links das aulas e lembretes.' },
      { placeholder: 'Material de apoio das aulas (nome e descrição)' },
      { placeholder: 'Outro item incluso (nome e descrição)' },
    ],
  },
  bonus: {
    title: 'Bônus para quem participar ao vivo',
    items: [{ placeholder: 'Bônus: nome, o que é e quando é liberado' }],
  },
  audience: { title: 'Para quem a Grande Virada foi feita', items: eventBase.audience.items },
  pitch: { title: eventBase.letter.title, paragraphs: eventBase.letter.paragraphs },
  testimonials: { title: 'O que dizem os alunos do Victor', count: 4 },
  summary: {
    title: 'Tudo o que você recebe na Grande Virada',
    items: [
      { label: '3 aulas ao vivo com o Victor Carvalho', value: '12, 13 e 14/01' },
      { label: 'Certificado de participação', value: 'Incluso' },
      { label: 'Grupo exclusivo no WhatsApp', value: 'Incluso' },
    ],
    note: 'Inscrição gratuita. Vagas para advogados.',
  },
  faq: {
    title: 'Perguntas frequentes',
    items: [
      { q: 'O curso é gratuito?', a: 'Sim. A inscrição na Grande Virada é 100% gratuita.' },
      { q: 'Quando são as aulas?', a: 'Nos dias 12, 13 e 14 de janeiro, às 20h, ao vivo e online.' },
      { q: 'Tem certificado?', a: 'Sim. O curso tem certificado de participação.' },
      {
        q: 'Sou iniciante. Posso participar?',
        a: 'Sim. O curso é para quem quer começar no previdenciário do zero e também para quem já atua e quer ter clientes todo mês.',
      },
      { q: 'Como recebo o link das aulas?', a: { placeholder: 'Resposta: por onde o link chega (WhatsApp, e-mail) e quando' } },
      { q: 'As aulas ficam gravadas?', a: { placeholder: 'Resposta: se há replay e por quanto tempo' } },
    ],
  },
  closing: {
    title: 'A virada de 2027 já começou. Faça seu cadastro gratuito e saia na frente.',
    whatsapp: { placeholder: 'Botão "Tire sua dúvida no WhatsApp" (link de suporte)' },
  },
  stickyText: 'Curso gratuito · 12, 13 e 14/01 às 20h',
  professor: { kicker: 'Sobre o Professor', title: 'Victor Carvalho, gerente do INSS por 10 anos', paragraphs: bio(true) },
  footer: FOOTER,
};

export const copies: Record<string, Copy> = { org, a, b, d, e, f, g, h, i, j, k };
