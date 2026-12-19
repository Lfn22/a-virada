import { useCallback, useEffect, useRef, useState } from 'react';
import { LeadModal } from '../components/LeadModal';
import { CalendarIcon, CheckIcon, ClockIcon, MonitorIcon } from '../components/Icons';
import { IconList, Logo, Professor, RichText } from '../components/sections';
import type { LongCopy, Placeholder, TitledItem } from '../copy/types';
import { track } from '../lib/tracking';

/** Caixa tracejada para conteúdo que ainda não temos. */
function Fill({ text, inline = false }: { text: string; inline?: boolean }) {
  return (
    <span className={`fill${inline ? ' fill--inline' : ''}`}>
      <span className="fill__tag">Espaço para preencher</span>
      <span className="fill__text">{text}</span>
    </span>
  );
}

const isPlaceholder = (x: unknown): x is Placeholder => typeof x === 'object' && x !== null && 'placeholder' in x;

/**
 * Espaços para preencher (caixas tracejadas): desligados na página publicada.
 * Enquanto não houver depoimentos, bônus e as respostas que faltam, esses blocos não aparecem.
 * Para ver os espaços de novo (no canvas, por exemplo), troque para true.
 */
const MOSTRAR_ESPACOS = false;
const visiveis = <T,>(items: (T | Placeholder)[]) => (MOSTRAR_ESPACOS ? items : items.filter((item) => !isPlaceholder(item)));

function Items({ items }: { items: (TitledItem | Placeholder)[] }) {
  return (
    <ul className="lp-items">
      {items.map((item, n) =>
        isPlaceholder(item) ? (
          <li key={n} className="lp-item lp-item--fill">
            <Fill text={item.placeholder} />
          </li>
        ) : (
          <li key={n} className="lp-item">
            <CheckIcon />
            <span>
              <strong>{item.title}</strong>
              {item.text}
            </span>
          </li>
        ),
      )}
    </ul>
  );
}

function LpSection({
  title,
  kicker,
  tone,
  children,
}: {
  title: string;
  kicker?: string;
  tone?: 'alt' | 'painel' | 'biblioteca';
  children: React.ReactNode;
}) {
  return (
    <section className={`lp-sec${tone ? ` lp-sec--${tone}` : ''}`}>
      <div className="lp-sec__inner">
        {kicker && <p className="lp-sec__kicker">{kicker}</p>}
        <h2 className="lp-sec__title">{title}</h2>
        {children}
      </div>
    </section>
  );
}

/** Página longa no estilo de página de vendas (Página K). Todos os botões abrem o popup de inscrição. */
export function LongPage({ copy }: { copy: LongCopy }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const closeModal = useCallback(() => setModalOpen(false), []);
  const open = (origem: string) => {
    track('gv_popup_aberto', { origem });
    setModalOpen(true);
  };

  // A barra fixa de baixo só aparece depois que o topo sai da tela.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([entry]) => setSticky(!entry.isIntersecting), { threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  const badgeIcons = [<CalendarIcon key="c" />, <ClockIcon key="h" />, <MonitorIcon key="m" />, <CheckIcon key="k" size={20} />];
  const CtaButton = ({ origem }: { origem: string }) => (
    <button className="btn lp-cta" type="button" onClick={() => open(origem)}>
      {copy.cta}
    </button>
  );

  return (
    <>
      <header className="lp-hero" ref={heroRef}>
        <div className="lp-hero__photo" aria-hidden="true" />
        <div className="lp-hero__inner">
          <div className="lp-hero__copy">
            <ul className="lp-tags">
              {copy.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <Logo priority />
            <h1 className="lp-hero__headline">{copy.headline}</h1>
            <p className="lp-hero__promise">
              <RichText parts={copy.promise} />
            </p>
            <ul className="lp-badges">
              {copy.badges.map((badge, n) => (
                <li key={badge}>
                  {badgeIcons[n]}
                  <span>{badge}</span>
                </li>
              ))}
            </ul>
            <CtaButton origem="topo" />
          </div>
        </div>
      </header>

      <main>
        <LpSection title={copy.lessons.title} kicker="Programação">
          <ol className="lp-lessons">
            {copy.lessons.items.map((lesson, n) => (
              <li key={lesson.label} className="lp-lesson">
                <span className="lp-lesson__num">{String(n + 1).padStart(2, '0')}</span>
                <div className="lp-lesson__body">
                  <p className="lp-lesson__meta">
                    {lesson.label} · {lesson.date}
                  </p>
                  <p className="lp-lesson__text">
                    <RichText parts={lesson.text} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </LpSection>

        <LpSection title={copy.live.title} tone="painel">
          <ul className="lp-stats">
            {copy.live.stats.map((stat) => (
              <li key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
          <IconList items={copy.live.items} />
        </LpSection>

        {visiveis(copy.extras.items).length > 0 && (
          <LpSection title={copy.extras.title}>
            <Items items={visiveis(copy.extras.items)} />
          </LpSection>
        )}

        {visiveis(copy.bonus.items).length > 0 && (
          <LpSection title={copy.bonus.title} tone="alt" kicker="Bônus">
            <Items items={visiveis(copy.bonus.items)} />
          </LpSection>
        )}

        <LpSection title={copy.audience.title} tone="painel">
          <IconList items={copy.audience.items} columns />
        </LpSection>

        <LpSection title={copy.pitch.title} tone="alt">
          <div className="lp-pitch">
            {copy.pitch.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <CtaButton origem="meio" />
        </LpSection>

        {MOSTRAR_ESPACOS && (
        <LpSection title={copy.testimonials.title} kicker="Depoimentos">
          <ul className="lp-testimonials">
            {Array.from({ length: copy.testimonials.count }, (_, n) => (
              <li key={n} className="lp-testimonial">
                <div className="lp-testimonial__video">
                  <span className="lp-testimonial__play" aria-hidden="true" />
                  <Fill text={`Vídeo do depoimento ${n + 1}`} inline />
                </div>
                <Fill text="Nome, cidade/estado e frase de destaque" inline />
              </li>
            ))}
          </ul>
        </LpSection>
        )}

        {copy.professor && <Professor copy={copy.professor} />}

        <LpSection title={copy.summary.title} tone="painel">
          <div className="lp-summary">
            <ul className="lp-summary__list">
              {copy.summary.items.map((item) => (
                <li key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </li>
              ))}
            </ul>
            <p className="lp-summary__note">{copy.summary.note}</p>
            <CtaButton origem="resumo" />
          </div>
        </LpSection>

        <LpSection title={copy.faq.title}>
          <div className="lp-faq">
            {copy.faq.items.filter((item) => MOSTRAR_ESPACOS || !isPlaceholder(item.a)).map((item) => (
              <details key={item.q} className="lp-faq__item">
                <summary>{item.q}</summary>
                {isPlaceholder(item.a) ? <Fill text={item.a.placeholder} /> : <p>{item.a}</p>}
              </details>
            ))}
          </div>
        </LpSection>

        <section className="lp-closing">
          <div className="lp-closing__inner">
            <h2 className="lp-closing__title">{copy.closing.title}</h2>
            <CtaButton origem="fim" />
            {MOSTRAR_ESPACOS && <Fill text={copy.closing.whatsapp.placeholder} />}
          </div>
        </section>
      </main>

      <div className={`lp-sticky${sticky ? ' lp-sticky--on' : ''}`} aria-hidden={!sticky}>
        <p className="lp-sticky__text">{copy.stickyText}</p>
        <button className="btn lp-sticky__btn" type="button" tabIndex={sticky ? 0 : -1} onClick={() => open('barra')}>
          INSCREVA-SE GRATUITAMENTE
        </button>
      </div>

      <LeadModal open={modalOpen} onClose={closeModal} cta={copy.cta} />
    </>
  );
}
