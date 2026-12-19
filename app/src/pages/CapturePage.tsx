import { useCallback, useEffect, useState } from 'react';
import { Countdown } from '../components/Countdown';
import { LeadForm } from '../components/LeadForm';
import { LeadModal } from '../components/LeadModal';
import { Ticker } from '../components/Ticker';
import { CalendarIcon, CheckIcon, ClockIcon, MonitorIcon } from '../components/Icons';
import { DateChip, HeroDestaques, HeroPhoto, IconList, Logo, Professor, RichText, Section } from '../components/sections';
import { config } from '../config';
import type { ClassicCopy, CompactCopy, Copy, EventCopy, LessonsCopy } from '../copy/types';
import { captureUtms, track } from '../lib/tracking';
import { LongPage } from './LongPage';
import victorSentado from '../assets/victor-sentado.webp';

/** Página de captura. O layout e os textos vêm da copy (src/copy/copies.ts). */
export function CapturePage({ copy }: { copy: Copy }) {
  useEffect(() => {
    captureUtms();
  }, []);

  return (
    <div className={`page page--${copy.layout}${copy.fundoTopo ? ` page--fundo-${copy.fundoTopo}` : ''}${copy.fotoTopo ? ' page--foto-topo' : ''}${(copy.layout === 'evento' || copy.layout === 'compacta') && copy.estiloTopo ? ` page--topo-${copy.estiloTopo}` : ''}${copy.fundoProfessor ? ` page--prof-${copy.fundoProfessor}` : ''}`}>
      {copy.countdown && <Countdown target={config.eventStart} />}
      {(!copy.countdown || copy.tickerStatic) && <Ticker text={copy.ticker} fixed={copy.tickerStatic} />}
      {copy.layout === 'classico' && <Classic copy={copy} />}
      {copy.layout === 'compacta' && <Compact copy={copy} />}
      {copy.layout === 'aulas' && <Lessons copy={copy} />}
      {copy.layout === 'evento' && <Event copy={copy} />}
      {copy.layout === 'longa' && <LongPage copy={copy} />}
      <footer className="footer">
        <p>{copy.footer}</p>
      </footer>
    </div>
  );
}

const ehCelular = () => window.matchMedia('(max-width: 959px)').matches;

/**
 * Inscrição nas páginas com formulário no topo (F, H, I, J): no celular o formulário do topo
 * fica escondido e todo botão abre o popup; no computador o botão leva até o formulário.
 */
function useInscricao(cta: string) {
  const [aberto, setAberto] = useState(false);
  const fechar = useCallback(() => setAberto(false), []);
  const inscrever = useCallback((origem: string) => {
    if (ehCelular()) {
      track('gv_popup_aberto', { origem });
      setAberto(true);
    } else {
      goToForm(origem);
    }
  }, []);
  const botaoCelular = (
    <button className="btn hero__cta hero__cta--celular" type="button" onClick={() => inscrever('topo')}>
      {cta}
    </button>
  );
  const modal = <LeadModal open={aberto} onClose={fechar} cta={cta} />;
  return { inscrever, botaoCelular, modal };
}

/** Leva até o formulário do topo e foca o primeiro campo. */
function goToForm(origem: string) {
  track('gv_cta_clique', { origem });
  const form = document.getElementById('inscricao');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  form?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  window.setTimeout(() => document.getElementById('topo-nome')?.focus({ preventScroll: true }), reduce ? 0 : 500);
}

/* ---------- Layout da página que já está no ar: botão abre o popup ---------- */
function Classic({ copy }: { copy: ClassicCopy }) {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = (origem: 'topo' | 'professor') => {
    track('gv_popup_aberto', { origem });
    setModalOpen(true);
  };
  const closeModal = useCallback(() => setModalOpen(false), []);
  const chipIcons = [<CalendarIcon key="c" />, <ClockIcon key="h" />, <MonitorIcon key="m" />];
  const bulletsList = (
    <ul className="bullets">
      {copy.bullets.map(([before, bold, after]) => (
        <li key={bold}>
          <CheckIcon />
          <span>
            {before}
            <strong>{bold}</strong>
            {after}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <header className="hero">
        <div className="hero__inner">
          <div className="hero__copy">
            <h1 className="sr-only">A GRANDE VIRADA {copy.logoSubtitle ?? 'do Direito Previdenciário'}</h1>
            <Logo subtitle={copy.logoSubtitle} priority />
            {copy.kicker && <p className="hero__kicker">{copy.kicker}</p>}
            <p className="hero__promise">
              <RichText parts={copy.promise} />
            </p>
            {bulletsList}
            {copy.ctaLead && <p className="hero__cta-lead">{copy.ctaLead}</p>}
            <button className="btn hero__cta" type="button" onClick={() => openModal('topo')}>
              {copy.cta}
            </button>
            <ul className="chips">
              {copy.chips.map((chip, index) => (
                <li className="chip" key={chip}>
                  {chipIcons[index]}
                  {chip}
                </li>
              ))}
            </ul>
          </div>
          <HeroPhoto foto={copy.fotoHero} />
        </div>
      </header>

      <main>{copy.professor && <Professor copy={copy.professor} foto={copy.fotoProfessor} onCta={() => openModal('professor')} />}</main>

      <LeadModal open={modalOpen} onClose={closeModal} cta={copy.cta} />
    </>
  );
}

/* ---------- Uma tela só, com o formulário na página (Página F) ---------- */
function Compact({ copy }: { copy: CompactCopy }) {
  const { botaoCelular, modal } = useInscricao(copy.cta);
  return (
    <main className="hero hero--form hero--only">
      <div className="hero__inner">
        <div className="hero__copy">
          <h1 className="sr-only">A GRANDE VIRADA do Direito Previdenciário</h1>
          <Logo priority />
          {copy.estiloTopo === 'faixa' ? (
            <>
              <p className="hero__faixa">
                <span>{copy.kicker}</span>
              </p>
              <p className="hero__promise hero__promise--forte">
                <RichText parts={copy.promise} />
              </p>
              <DateChip text={copy.date} />
              <div className="hero__form hero__form--aberto" id="inscricao">
                <LeadForm idPrefix="topo" cta={copy.cta} ctaSub={copy.ctaSub} phoneLabel={copy.phoneLabel} variant="pagina" />
              </div>
              {botaoCelular}
            </>
          ) : (
            <>
              <p className="hero__kicker">{copy.kicker}</p>
              <DateChip text={copy.date} />
              <p className="hero__promise">
                <RichText parts={copy.promise} />
              </p>
              <div className="hero__form" id="inscricao">
                <p className="hero__form-lead">{copy.formLead}</p>
                <LeadForm idPrefix="topo" cta={copy.cta} variant="pagina" />
              </div>
              <p className="hero__tagline">{copy.tagline}</p>
              <p className="hero__terms">{copy.terms}</p>
            </>
          )}
        </div>
        <HeroPhoto foto={copy.fotoHero} />
      </div>
      {modal}
    </main>
  );
}

/* ---------- Página longa com as três aulas (Página H) ---------- */
function Lessons({ copy }: { copy: LessonsCopy }) {
  const { inscrever, botaoCelular, modal } = useInscricao(copy.cta);
  return (
    <>
      <header className="hero hero--form">
        <div className="hero__inner">
          <div className="hero__copy">
            <h1 className="sr-only">A GRANDE VIRADA do Direito Previdenciário</h1>
            {copy.heroDestaques && <HeroDestaques />}
            <Logo priority />
            <DateChip text={copy.date} />
            <p className="hero__promise">
              <RichText parts={copy.promise} />
            </p>
            {copy.note && <p className="hero__note">{copy.note}</p>}
            <div className="hero__form" id="inscricao">
              <LeadForm idPrefix="topo" cta={copy.cta} ctaSub={copy.ctaSub} phoneLabel={copy.phoneLabel} variant="pagina" />
            </div>
            {botaoCelular}
          </div>
          {copy.heroDestaques ? <HeroDestaques desktop /> : <HeroPhoto foto={copy.fotoHero} />}
        </div>
      </header>

      <main>
        <Section title={copy.audience.title}>
          <ul className="cards">
            {copy.audience.cards.map((card) => (
              <li className="tcard" key={card.title}>
                <h3 className="tcard__title">{card.title}</h3>
                <p className="tcard__text">{card.text}</p>
              </li>
            ))}
          </ul>
          <button className="btn sec__cta" type="button" onClick={() => inscrever('para-quem')}>
            {copy.cta}
          </button>
        </Section>

        <Section title={copy.alsoFor.title} tone="alt">
          <IconList items={copy.alsoFor.items} />
        </Section>

        <Section title={copy.lessons.title} kicker={copy.lessons.kicker}>
          <ol className="cards">
            {copy.lessons.items.map((lesson) => (
              <li className="tcard tcard--aula" key={lesson.label}>
                <p className="tcard__label">{lesson.label}</p>
                <p className="tcard__text">
                  <RichText parts={lesson.text} />
                </p>
                <p className="tcard__date">
                  <CalendarIcon size={18} />
                  {lesson.date}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        {copy.professor && <Professor copy={copy.professor} foto={copy.fotoProfessor} />}

        <section className="closing">
          <div className="closing__inner">
            <h2 className="closing__title">{copy.closing.title}</h2>
            <p className="closing__sub">{copy.closing.subtitle}</p>
            <button className="btn sec__cta" type="button" onClick={() => inscrever('fim')}>
              {copy.cta}
            </button>
          </div>
        </section>
      </main>
      {modal}
    </>
  );
}

/* ---------- Página longa do evento ao vivo (Páginas I e J) ---------- */
function Event({ copy }: { copy: EventCopy }) {
  const { inscrever, botaoCelular, modal } = useInscricao(copy.cta);
  return (
    <>
      <header className="hero hero--form">
        <div className="hero__inner">
          <div className="hero__copy">
            <Logo priority />
            {copy.estiloTopo === 'faixa' ? (
              <>
                {copy.seloTopo && <p className="hero__pill">{copy.seloTopo}</p>}
                <h1 className="hero__faixa">
                  <span>{copy.headline}</span>
                </h1>
                <p className="hero__promise hero__promise--forte">
                  <RichText parts={copy.promise} />
                </p>
                <DateChip text={copy.date} />
                <div className="hero__form hero__form--aberto" id="inscricao">
                  <LeadForm idPrefix="topo" cta={copy.cta} phoneLabel={copy.phoneLabel} variant="pagina" />
                </div>
                {botaoCelular}
                <p className="hero__note">{copy.note}</p>
              </>
            ) : (
              <>
                <h1 className="hero__headline">{copy.headline}</h1>
                <p className="hero__promise">
                  <RichText parts={copy.promise} />
                </p>
                <div className="hero__meta">
                  <DateChip text={copy.date} />
                  <p className="hero__badge">{copy.badge}</p>
                </div>
                <div className="hero__form" id="inscricao">
                  <LeadForm idPrefix="topo" cta={copy.cta} phoneLabel={copy.phoneLabel} variant="pagina" />
                  <p className="hero__note">{copy.note}</p>
                </div>
                {botaoCelular}
              </>
            )}
          </div>
          <HeroPhoto foto={copy.fotoHero} />
        </div>
      </header>

      <main>
        <Section title={copy.audience.title}>
          <IconList items={copy.audience.items} columns />
        </Section>

        <Section title={copy.area.title} tone="alt">
          <div className="duo">
            <div className="duo__col">
              <h3 className="duo__title">{copy.area.notTitle}</h3>
              <IconList items={copy.area.not} kind="cross" />
            </div>
            <div className="duo__col">
              <h3 className="duo__title">{copy.area.yesTitle}</h3>
              <IconList items={copy.area.yes} />
            </div>
          </div>
          <button className="btn sec__cta" type="button" onClick={() => inscrever('area')}>
            {copy.area.cta}
          </button>
        </Section>

        <section className="letter">
          <div className="letter__inner">
            <img className="letter__photo" src={victorSentado} alt="Victor Carvalho" width={720} height={1082} loading="lazy" />
            <div className="letter__body">
              <h2 className="letter__title">{copy.letter.title}</h2>
              {copy.letter.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <button className="btn sec__cta" type="button" onClick={() => inscrever('carta')}>
                {copy.letter.cta}
              </button>
            </div>
          </div>
        </section>

        {copy.professor && <Professor copy={copy.professor} foto={copy.fotoProfessor} />}

        <section className="closing closing--form">
          <div className="closing__inner">
            <h2 className="closing__lead">{copy.closing}</h2>
            <div className="hero__form">
              <LeadForm idPrefix="fim" cta={copy.cta} variant="pagina" />
            </div>
          </div>
        </section>
      </main>
      {modal}
    </>
  );
}
