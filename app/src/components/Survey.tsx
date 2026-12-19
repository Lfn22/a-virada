import { useEffect, useRef, useState } from 'react';
import { questions } from '../data/survey';
import { track } from '../lib/tracking';

export type Answers = Record<number, number>;

interface SurveyProps {
  sending: boolean;
  onSend: (answers: Answers) => void;
}

/** Pesquisa em etapas: uma pergunta por vez, avanço automático ao tocar na opção. */
export function Survey({ sending, onSend }: SurveyProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const timer = useRef<number>();
  const total = questions.length;
  const current = questions[step];
  const chosen = answers[step];
  const last = step === total - 1;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function go(next: number) {
    window.clearTimeout(timer.current);
    setStep(Math.max(0, Math.min(total - 1, next)));
  }

  function pick(index: number) {
    if (sending) return;
    setAnswers((prev) => ({ ...prev, [step]: index }));
    track('gv_pesquisa_etapa', { pergunta: step + 1, total });
    window.clearTimeout(timer.current);
    if (!last) timer.current = window.setTimeout(() => go(step + 1), 320);
  }

  return (
    <section className="card survey" aria-label="Pesquisa">
      <div className="survey__head">
        <span className="step-chip">PASSO 1 · PESQUISA</span>
        <p className="sr-only">
          Pergunta {step + 1} de {total}
        </p>
      </div>

      {/* A key troca a cada pergunta para a animação de entrada recomeçar. */}
      <div className="survey__question" key={step} aria-live="polite">
        <h2 className="survey__title">{current.label}</h2>
        <div className="survey__options">
          {current.options.map((label, i) => (
            <button
              key={label}
              type="button"
              className={`option${chosen === i ? ' option--on' : ''}`}
              aria-pressed={chosen === i}
              onClick={() => pick(i)}
            >
              <span className="option__dot" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {last && (
        <button
          className={`btn${sending ? ' btn--busy' : ''}${chosen === undefined ? ' btn--off' : ''}`}
          type="button"
          disabled={chosen === undefined || sending}
          onClick={() => onSend(answers)}
        >
          {sending ? (
            <>
              <span className="btn__spinner" aria-hidden="true" />
              ENVIANDO...
            </>
          ) : (
            'ENVIAR E ENTRAR NO GRUPO'
          )}
        </button>
      )}

      <div className="survey__foot">
        {step > 0 && (
          <button className="link-btn" type="button" onClick={() => go(step - 1)} disabled={sending}>
            ← Voltar
          </button>
        )}
        {!last && !current.optional && <p className="survey__hint">Toque em uma opção para avançar</p>}
        {!last && current.optional && (
          <button className="link-btn link-btn--right" type="button" onClick={() => go(step + 1)}>
            Pular esta pergunta
          </button>
        )}
      </div>
    </section>
  );
}
