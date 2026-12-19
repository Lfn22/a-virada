import { useLayoutEffect, useRef } from 'react';
import { montarContador } from '../lib/contador';

interface CountdownProps {
  /** Início do evento, com o fuso de Brasília. Ex.: 2027-01-12T20:00:00-03:00 */
  target: string;
}

type CountdownHost = HTMLDivElement & { gvParar?: () => void };

/** Barra do topo com a contagem regressiva até o início do evento. */
export function Countdown({ target }: CountdownProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Monta antes da primeira pintura, para a barra não empurrar a página depois de aparecer.
  useLayoutEffect(() => {
    const slot = ref.current;
    if (!slot) return;
    const host: CountdownHost = document.createElement('div');
    host.setAttribute('data-gv-contador', '');
    host.dataset.alvo = target;
    host.dataset.unidades = 'dhms';
    host.dataset.link = '';
    host.dataset.fixo = 'nao';
    host.dataset.fonte = 'nao';
    host.textContent = 'A Grande Virada';
    slot.appendChild(host);
    montarContador(host);
    return () => {
      host.gvParar?.();
      host.remove();
    };
  }, [target]);

  return <div className="contador" ref={ref} />;
}
