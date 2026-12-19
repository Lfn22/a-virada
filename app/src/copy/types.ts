/** Texto com trechos em destaque: string simples, { b } negrito dourado, { i } itálico cinza. */
export type Rich = (string | { b: string } | { i: string })[];

/** Bullet: [antes, trecho em negrito, depois]. */
export type Bullet = [string, string, string];

export interface ProfessorCopy {
  kicker?: string;
  title: string;
  paragraphs: string[];
  /** Botão no fim da seção; sem ele a seção fecha no texto. */
  cta?: string;
}

interface CopyBase {
  /** Letra da copy; aparece nos eventos de rastreamento. */
  id: string;
  /** Texto da faixa do topo. */
  ticker: string;
  /** Faixa parada e centralizada em vez de rolando. */
  tickerStatic?: boolean;
  /** Contador regressivo no topo. Entra no lugar da faixa rolando; a faixa parada continua abaixo dele. */
  countdown?: boolean;
  /** Fundo próprio da dobra do topo (no lugar do fundo padrão). */
  fundoTopo?: 'brilho-dourado';
  /** Teste: foto do Victor no topo da primeira dobra (só no celular). */
  fotoTopo?: boolean;
  /** Foto do topo (recorte sem fundo) no lugar da foto padrão. */
  fotoHero?: 'palestra-bege' | 'azul' | 'bege-mao' | 'congresso' | 'marinho';
  /** Foto da seção do professor no lugar da arte dos destaques. */
  fotoProfessor?: 'cadeira' | 'frente' | 'congresso';
  /** Fundo próprio da seção do professor. */
  fundoProfessor?: 'painel-dourado';
  professor?: ProfessorCopy;
  footer: string;
}

/** Layout da página que já está no ar: promessa, bullets, botão que abre o popup. */
export interface ClassicCopy extends CopyBase {
  layout: 'classico';
  /** Subtítulo em texto no lugar da linha "do Direito Previdenciário" da logo. */
  logoSubtitle?: string;
  kicker?: string;
  promise: Rich;
  bullets: Bullet[];
  /** Linha curta acima do botão. */
  ctaLead?: string;
  cta: string;
  chips: [string, string, string];
}

/** Uma tela só, com o formulário na página. */
export interface CompactCopy extends CopyBase {
  layout: 'compacta';
  kicker: string;
  /** "faixa": subtítulo numa faixa dourada, formulário sem caixa, sem linha de termos. */
  estiloTopo?: 'faixa';
  phoneLabel?: string;
  ctaSub?: string;
  date: string;
  promise: Rich;
  formLead: string;
  cta: string;
  tagline: string;
  terms: string;
}

export interface AudienceCard {
  title: string;
  text: string;
}

export interface Lesson {
  label: string;
  text: Rich;
  date: string;
}

/** Página longa com as três aulas. */
export interface LessonsCopy extends CopyBase {
  layout: 'aulas';
  promise: Rich;
  date: string;
  note?: string;
  cta: string;
  /** Linha pequena dentro do botão do formulário do topo. */
  ctaSub?: string;
  /** Texto do campo de telefone. */
  phoneLabel?: string;
  /** Arte do Victor com os destaques no topo (em vez da foto palestrando). */
  heroDestaques?: boolean;
  audience: { title: string; cards: AudienceCard[] };
  alsoFor: { title: string; items: string[] };
  lessons: { kicker: string; title: string; items: Lesson[] };
  closing: { title: string; subtitle: string };
}

/** Página longa do evento ao vivo, com carta do Victor e formulário no topo e no fim. */
export interface EventCopy extends CopyBase {
  layout: 'evento';
  headline: string;
  /** "faixa": título numa faixa dourada, data e "exclusivo" numa linha só, formulário sem caixa. */
  estiloTopo?: 'faixa';
  /** Texto do campo de telefone. */
  phoneLabel?: string;
  /** Selo acima da faixa (estilo "faixa"). */
  seloTopo?: string;
  promise: Rich;
  badge: string;
  date: string;
  cta: string;
  note: string;
  audience: { title: string; items: string[] };
  area: {
    title: string;
    notTitle: string;
    not: string[];
    yesTitle: string;
    yes: string[];
    cta: string;
  };
  letter: { title: string; paragraphs: string[]; cta: string };
  closing: string;
}

/** Item com título em negrito e texto curto. */
export interface TitledItem {
  title: string;
  text: string;
}

/** Espaço reservado para conteúdo que ainda não temos: aparece na página como caixa tracejada. */
export interface Placeholder {
  placeholder: string;
}

/** Página longa no estilo de página de vendas (Página K). */
export interface LongCopy extends CopyBase {
  layout: 'longa';
  tags: string[];
  headline: string;
  promise: Rich;
  badges: [string, string, string, string];
  cta: string;
  lessons: { title: string; items: Lesson[] };
  live: { title: string; stats: { value: string; label: string }[]; items: string[] };
  extras: { title: string; items: (TitledItem | Placeholder)[] };
  bonus: { title: string; items: (TitledItem | Placeholder)[] };
  audience: { title: string; items: string[] };
  pitch: { title: string; paragraphs: string[] };
  testimonials: { title: string; count: number };
  summary: { title: string; items: { label: string; value: string }[]; note: string };
  faq: { title: string; items: { q: string; a: string | Placeholder }[] };
  closing: { title: string; whatsapp: Placeholder };
  stickyText: string;
}

export type Copy = ClassicCopy | CompactCopy | LessonsCopy | EventCopy | LongCopy;
