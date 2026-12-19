interface TickerProps {
  text: string;
  /** Faixa parada e centralizada, com o texto uma vez só. */
  fixed?: boolean;
}

/** Faixa do topo rodando sem pausa. A lista é duplicada para o laço não ter emenda. */
export function Ticker({ text, fixed = false }: TickerProps) {
  if (fixed) {
    return (
      <p className="ticker ticker--fixo">
        <span className="ticker__item">{text}</span>
      </p>
    );
  }
  const items = Array.from({ length: 12 }, (_, i) => i);
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {items.map((i) => (
          <span className="ticker__item" key={i}>
            ✓&nbsp; {text}
          </span>
        ))}
      </div>
    </div>
  );
}
