/**
 * O lead passa da captura para a página de obrigado pela sessão do navegador,
 * nunca pela URL: e-mail na URL vazaria para o GTM, o Pixel e o histórico.
 */
export interface Lead {
  email: string;
  /** Nome informado no popup; vai junto com a pesquisa para não ficar em branco no contato. */
  name?: string;
  /** Identificador do envio, usado para não contar o mesmo lead duas vezes. */
  eventId: string;
  confirmed?: boolean;
}

const STORE = 'gv27_lead';

export function saveLead(lead: Lead): void {
  try {
    sessionStorage.setItem(STORE, JSON.stringify(lead));
  } catch {
    /* sem sessionStorage: a pesquisa não será vinculada ao e-mail */
  }
}

export function readLead(): Lead | null {
  try {
    const raw = sessionStorage.getItem(STORE);
    return raw ? (JSON.parse(raw) as Lead) : null;
  } catch {
    return null;
  }
}

export function newEventId(): string {
  return `gv27-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
