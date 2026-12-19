import { useEffect, useRef, useState } from 'react';
import { CloseIcon } from './Icons';
import { LeadForm } from './LeadForm';

interface LeadModalProps {
  open: boolean;
  onClose: () => void;
  /** Texto do botão de envio. */
  cta?: string;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"])';

/** Popup de inscrição: o mesmo formulário da página, dentro de um diálogo. */
export function LeadModal({ open, onClose, cta = 'INSCREVA-SE GRATUITAMENTE' }: LeadModalProps) {
  const [busy, setBusy] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Abre: trava a rolagem e devolve o foco ao fechar. O formulário foca o primeiro campo.
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.classList.add('modal-open');
    return () => {
      document.body.classList.remove('modal-open');
      previous?.focus();
    };
  }, [open]);

  // Esc fecha; Tab fica preso dentro do popup.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !busy) onClose();
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, busy, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !busy) onClose();
      }}
    >
      <div className="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="modal-titulo" ref={dialogRef}>
        <button className="modal__close" type="button" aria-label="Fechar" onClick={onClose} disabled={busy}>
          <CloseIcon />
        </button>
        <h2 className="modal__title" id="modal-titulo">
          Preencha com seus dados para se inscrever gratuitamente:
        </h2>

        <LeadForm idPrefix="lead" cta={cta} variant="popup" autoFocus onBusyChange={setBusy} />

        <p className="modal__note">
          <strong>Importante:</strong> O endereço de e-mail informado deve ser válido para que você possa ter acesso ao conteúdo.
        </p>
      </div>
    </div>
  );
}
