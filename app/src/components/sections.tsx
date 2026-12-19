import type { ReactNode } from 'react';
import type { ProfessorCopy, Rich } from '../copy/types';
import { CalendarIcon, CheckIcon, CrossIcon } from './Icons';
import logo from '../assets/logo-a-grande-virada.webp';
import logoSemLinha from '../assets/logo-a-grande-virada-sem-linha.webp';
import victorPalestra from '../assets/victor-palestra.webp';
import victorPalestraSmall from '../assets/victor-palestra-560.webp';
import victorDestaques from '../assets/victor-destaques.webp';
import hVictor from '../assets/h-victor-palestra.webp';
import hVictorSmall from '../assets/h-victor-palestra-460.webp';
import victorPalestraBege from '../assets/victor-palestra-bege.webp';
import victorPalestraBegeSmall from '../assets/victor-palestra-bege-560.webp';
import victorCadeira from '../assets/victor-cadeira.webp';
import victorFrente from '../assets/victor-frente.webp';
import victorCongresso from '../assets/victor-congresso.webp';
import victorAzul from '../assets/victor-azul.webp';
import victorAzulSmall from '../assets/victor-azul-560.webp';
import victorBegeMao from '../assets/victor-bege-mao.webp';
import victorBegeMaoSmall from '../assets/victor-bege-mao-560.webp';
import victorMarinho from '../assets/victor-marinho.webp';
import victorMarinhoSmall from '../assets/victor-marinho-560.webp';
import victorCongressoRecorte from '../assets/victor-congresso-recorte.webp';
import victorCongressoRecorteSmall from '../assets/victor-congresso-recorte-700.webp';

const FOTOS_HERO = {
  padrao: { src: victorPalestra, srcSet: `${victorPalestraSmall} 560w, ${victorPalestra} 820w`, width: 820, height: 1393 },
  'palestra-bege': { src: victorPalestraBege, srcSet: `${victorPalestraBegeSmall} 560w, ${victorPalestraBege} 929w`, width: 929, height: 1393 },
  azul: { src: victorAzul, srcSet: `${victorAzulSmall} 560w, ${victorAzul} 805w`, width: 805, height: 1393 },
  marinho: { src: victorMarinho, srcSet: `${victorMarinhoSmall} 560w, ${victorMarinho} 964w`, width: 964, height: 1393 },
  congresso: { src: victorCongressoRecorte, srcSet: `${victorCongressoRecorteSmall} 700w, ${victorCongressoRecorte} 1291w`, width: 1291, height: 1046 },
  'bege-mao': { src: victorBegeMao, srcSet: `${victorBegeMaoSmall} 560w, ${victorBegeMao} 713w`, width: 713, height: 824 },
} as const;

const FOTOS_PROFESSOR = {
  padrao: {
    src: victorDestaques,
    alt: 'Professor Victor Carvalho. Atuou como Gerente do INSS por 10 anos. Mais de 50 mil alunos. Idealizador do Maior Congresso de Direito Previdenciário do Brasil. Advogado Previdenciarista com escritório referência no Brasil.',
  },
  cadeira: { src: victorCadeira, alt: 'Professor Victor Carvalho' },
  frente: { src: victorFrente, alt: 'Professor Victor Carvalho' },
  congresso: { src: victorCongresso, alt: 'Professor Victor Carvalho no Congresso Brasileiro de Prática Previdenciária' },
} as const;

/** Fotos da seção do professor que são recortes (sem fundo). */
const RECORTES = new Set(['cadeira', 'frente']);

/** Selos dos destaques, em código, por cima de uma foto comum. */
function Selos() {
  return (
    <ul className="selos" aria-label="Destaques do professor">
      <li className="selo selo--1">Atuou como Gerente do INSS <b>por 10 anos.</b></li>
      <li className="selo selo--2">+ DE <b>50 MIL</b> ALUNOS.</li>
      <li className="selo selo--3">Idealizador do <b>Maior Congresso</b> de Direito Previdenciário do Brasil.</li>
      <li className="selo selo--4">Advogado Previdenciarista com escritório <b>referência no Brasil.</b></li>
    </ul>
  );
}


/** Texto com negritos dourados e itálicos, a partir da estrutura das copys. */
export function RichText({ parts }: { parts: Rich }) {
  return (
    <>
      {parts.map((part, index) => {
        if (typeof part === 'string') return <span key={index}>{part}</span>;
        if ('b' in part) return <strong key={index}>{part.b}</strong>;
        return <em key={index}>{part.i}</em>;
      })}
    </>
  );
}

/** Logo do lançamento. Com subtítulo, troca a linha "do Direito Previdenciário" por texto. */
export function Logo({ subtitle, priority = false }: { subtitle?: string; priority?: boolean }) {
  if (subtitle) {
    return (
      <div className="hero__logo hero__logo--sub">
        <img src={logoSemLinha} alt="" aria-hidden="true" width={1000} height={259} fetchPriority={priority ? 'high' : undefined} />
        <p className="hero__logo-sub" aria-hidden="true">
          <span>{subtitle}</span>
        </p>
      </div>
    );
  }
  return <img className="hero__logo" src={logo} alt="" aria-hidden="true" width={1000} height={286} fetchPriority={priority ? 'high' : undefined} />;
}

/** Foto do Victor palestrando, no fim da primeira dobra (celular) ou à direita (desktop). */
/** Topo da página H: Victor palestrando sobre o fundo de tribunal, com dois destaques. */
export function HeroDestaques({ desktop = false }: { desktop?: boolean }) {
  return (
    <div className={`hero__palco${desktop ? ' hero__palco--desktop' : ' hero__palco--celular'}`}>
      <img
        className="hero__palco-foto"
        src={hVictorSmall}
        srcSet={`${hVictorSmall} 460w, ${hVictor} 762w`}
        sizes={desktop ? '420px' : '210px'}
        alt={desktop ? '' : 'Professor Victor Carvalho palestrando'}
        aria-hidden={desktop ? true : undefined}
        width={762}
        height={1300}
        fetchPriority={desktop ? undefined : 'high'}
      />
      <p className="hero__palco-selo hero__palco-selo--1" aria-hidden={desktop ? true : undefined}>
        Atuou como Gerente do INSS <strong>por 10 anos.</strong>
      </p>
      <p className="hero__palco-selo hero__palco-selo--2" aria-hidden={desktop ? true : undefined}>
        + DE <strong>50 MIL</strong> ALUNOS.
      </p>
    </div>
  );
}

export function HeroPhoto({ foto }: { foto?: keyof typeof FOTOS_HERO }) {
  const f = FOTOS_HERO[foto ?? 'padrao'];
  return (
    <div className={`hero__photo${f.width / f.height > 0.75 ? ' hero__photo--larga' : ''}`}>
      <img
        src={f.src}
        srcSet={f.srcSet}
        sizes="(min-width: 960px) 470px, 210px"
        alt="Professor Victor Carvalho palestrando"
        width={f.width}
        height={f.height}
      />
    </div>
  );
}

export function DateChip({ text }: { text: string }) {
  return (
    <p className="chip chip--date">
      <CalendarIcon />
      {text}
    </p>
  );
}

/** Lista com ícone de "sim" (dourado) ou de "não" (vermelho). */
export function IconList({ items, kind = 'check', columns = false }: { items: string[]; kind?: 'check' | 'cross'; columns?: boolean }) {
  return (
    <ul className={`icon-list${columns ? ' icon-list--cols' : ''}`}>
      {items.map((item) => (
        <li key={item}>
          {kind === 'check' ? <CheckIcon /> : <CrossIcon />}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Seção sobre o professor, com a arte dos destaques. */
export function Professor({ copy, onCta, foto }: { copy: ProfessorCopy; onCta?: () => void; foto?: keyof typeof FOTOS_PROFESSOR }) {
  const f = FOTOS_PROFESSOR[foto ?? 'padrao'];
  return (
    <section className="prof">
      <div className="prof__inner">
        {copy.kicker && <p className="prof__kicker">{copy.kicker}</p>}
        <h2 className="prof__title">{copy.title}</h2>
        {foto === 'congresso' ? (
          <div className="prof__photo prof__photo--selos">
            <img src={f.src} alt={f.alt} width={1086} height={1448} loading="lazy" />
            <Selos />
          </div>
        ) : (
          <img
            className={`prof__photo${foto && RECORTES.has(foto) ? ' prof__photo--recorte' : ''}`}
            src={f.src}
            alt={f.alt}
            width={1086}
            height={1448}
            loading="lazy"
          />
        )}
        <div className="prof__bio">
          {copy.paragraphs.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? 'prof__lead' : undefined}>
              {paragraph}
            </p>
          ))}
        </div>
        {copy.cta && onCta && (
          <button className="btn prof__cta" type="button" onClick={onCta}>
            {copy.cta}
          </button>
        )}
      </div>
    </section>
  );
}

/** Seção de conteúdo das páginas longas: título centralizado e o que vier dentro. */
export function Section({ title, kicker, tone, children }: { title: string; kicker?: string; tone?: 'alt'; children: ReactNode }) {
  return (
    <section className={`sec${tone === 'alt' ? ' sec--alt' : ''}`}>
      <div className="sec__inner">
        {kicker && <p className="sec__kicker">{kicker}</p>}
        <h2 className="sec__title">{title}</h2>
        {children}
      </div>
    </section>
  );
}
