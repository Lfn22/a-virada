import { useEffect, useRef, useState, type FormEvent } from 'react';
import { config, thankYouPath } from '../config';
import { submitToActiveCampaign } from '../lib/activecampaign';
import { newEventId, saveLead } from '../lib/lead';
import { isValidEmail, isValidPhone, maskPhone, toE164 } from '../lib/phone';
import { getUtms, track } from '../lib/tracking';

type Status = 'idle' | 'sending' | 'success' | 'failed';

interface LeadFormProps {
  /** Prefixo dos ids dos campos; cada formulário da página precisa de um próprio. */
  idPrefix: string;
  /** Texto do botão. */
  cta: string;
  /** "popup": rótulos acima dos campos. "pagina": rótulos dentro dos campos, formulário compacto. */
  variant: 'popup' | 'pagina';
  /** Foca o primeiro campo ao aparecer (usado pelo popup). */
  autoFocus?: boolean;
  /** Avisa quando o envio começa e termina, para o popup travar o fechamento. */
  onBusyChange?: (busy: boolean) => void;
  /** Texto do campo de telefone (padrão: "Seu telefone com DDD"). */
  phoneLabel?: string;
  /** Linha pequena dentro do botão, abaixo do texto principal. */
  ctaSub?: string;
}

/** Formulário de inscrição: nome, telefone e e-mail. Usado no popup e direto na página. */
export function LeadForm({ idPrefix, cta, variant, autoFocus = false, onBusyChange, phoneLabel = 'Seu telefone com DDD', ctaSub }: LeadFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [status, setStatus] = useState<Status>('idle');
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const busy = status === 'sending' || status === 'success';
  const inPage = variant === 'pagina';

  useEffect(() => {
    if (autoFocus) nameRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    onBusyChange?.(busy);
  }, [busy, onBusyChange]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;

    const cleanName = name.trim().replace(/\s+/g, ' ');
    const next: { name?: string; phone?: string; email?: string } = {};
    if (cleanName.length < 2) next.name = 'Digite seu nome.';
    if (!isValidPhone(phone)) next.phone = 'Digite um telefone válido, com DDD.';
    if (!isValidEmail(email)) next.email = 'Digite um e-mail válido.';
    setErrors(next);
    if (next.name) return nameRef.current?.focus();
    if (next.phone) return phoneRef.current?.focus();
    if (next.email) return emailRef.current?.focus();

    setStatus('sending');
    try {
      await submitToActiveCampaign(config.activeCampaign.capture, {
        fullname: cleanName,
        email: email.trim().toLowerCase(),
        phone: toE164(phone),
        pagina_origem: window.location.pathname,
        ...getUtms(),
      });
      const eventId = newEventId();
      saveLead({ email: email.trim().toLowerCase(), name: cleanName, eventId });
      track('gv_lead_enviado', { event_id: eventId, formulario: variant });
      setStatus('success');
      window.setTimeout(() => window.location.assign(new URL(thankYouPath(), window.location.href).toString()), 900);
    } catch (error) {
      console.error('[inscrição] envio falhou', error);
      setStatus('failed');
    }
  }

  const labelClass = inPage ? 'sr-only' : 'field__label';

  return (
    <form className={`lead-form${inPage ? ' lead-form--pagina' : ''}`} onSubmit={handleSubmit} noValidate>
      <div className={`field${busy ? ' field--off' : ''}`}>
        <label className={labelClass} htmlFor={`${idPrefix}-nome`}>
          Seu nome
        </label>
        <input
          ref={nameRef}
          className={`field__input${errors.name ? ' field__input--error' : ''}`}
          id={`${idPrefix}-nome`}
          name="nome"
          type="text"
          autoComplete="name"
          autoCapitalize="words"
          placeholder={inPage ? 'Seu nome' : undefined}
          value={name}
          disabled={busy}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? `${idPrefix}-nome-erro` : undefined}
          onChange={(event) => {
            setName(event.target.value);
            if (errors.name) setErrors((current) => ({ ...current, name: undefined }));
          }}
        />
        {errors.name && (
          <p className="field__error" id={`${idPrefix}-nome-erro`}>
            {errors.name}
          </p>
        )}
      </div>

      <div className={`field${busy ? ' field--off' : ''}`}>
        <label className={labelClass} htmlFor={`${idPrefix}-telefone`}>
          {phoneLabel}
        </label>
        <input
          ref={phoneRef}
          className={`field__input${errors.phone ? ' field__input--error' : ''}`}
          id={`${idPrefix}-telefone`}
          name="telefone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder={inPage ? phoneLabel : undefined}
          value={phone}
          disabled={busy}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? `${idPrefix}-telefone-erro` : undefined}
          onChange={(event) => {
            setPhone(maskPhone(event.target.value));
            if (errors.phone) setErrors((current) => ({ ...current, phone: undefined }));
          }}
        />
        {errors.phone && (
          <p className="field__error" id={`${idPrefix}-telefone-erro`}>
            {errors.phone}
          </p>
        )}
      </div>

      <div className={`field${busy ? ' field--off' : ''}`}>
        <label className={labelClass} htmlFor={`${idPrefix}-email`}>
          Seu melhor e-mail
        </label>
        <input
          ref={emailRef}
          className={`field__input${errors.email ? ' field__input--error' : ''}`}
          id={`${idPrefix}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder={inPage ? 'Seu melhor e-mail' : undefined}
          value={email}
          disabled={busy}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? `${idPrefix}-email-erro` : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            if (errors.email) setErrors((current) => ({ ...current, email: undefined }));
          }}
        />
        {errors.email && (
          <p className="field__error" id={`${idPrefix}-email-erro`}>
            {errors.email}
          </p>
        )}
      </div>

      <button className={`btn lead-form__btn${busy ? ' btn--busy' : ''}`} type="submit" disabled={busy}>
        {status === 'sending' && (
          <>
            <span className="btn__spinner" aria-hidden="true" />
            ENVIANDO...
          </>
        )}
        {status === 'success' && 'INSCRIÇÃO FEITA!'}
        {(status === 'idle' || status === 'failed') && (ctaSub ? (
          <span className="lead-form__btn-txt">
            {cta}
            <small className="lead-form__btn-sub">{ctaSub}</small>
          </span>
        ) : cta)}
      </button>

      <p className="lead-form__status" role="status" aria-live="polite">
        {status === 'success' && `Inscrição feita! Guarde a data: ${config.eventDates}.`}
        {status === 'failed' && (
          <span className="lead-form__status--error">Não foi possível concluir sua inscrição. Confira a conexão e tente de novo.</span>
        )}
      </p>
    </form>
  );
}
