/**
 * Eventos enviados ao dataLayer do GTM. Nenhum dado pessoal (e-mail, telefone)
 * entra aqui: o Pixel da Meta e as demais tags são configurados dentro do GTM.
 */
export type TrackEvent =
  | 'gv_popup_aberto'
  | 'gv_cta_clique'
  | 'gv_lead_enviado'
  | 'gv_lead_confirmado'
  | 'gv_pesquisa_etapa'
  | 'gv_pesquisa_enviada'
  | 'gv_grupo_clique'
  | 'gv_suporte_clique';

export function track(event: TrackEvent, params: Record<string, unknown> = {}): void {
  window.dataLayer = window.dataLayer || [];
  const root = document.getElementById('root');
  const context: Record<string, string> = {};
  if (root?.dataset.canal) context.canal = root.dataset.canal;
  if (root?.dataset.copy) context.copy = root.dataset.copy;
  window.dataLayer.push({ event, ...context, ...params });

  // Pixel instalado direto no código (VITE_META_PIXEL_ID): a conversão é o Lead confirmado.
  if (event === 'gv_lead_confirmado' && typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', {}, { eventID: String(params.event_id ?? '') });
  }
}

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
export type UtmKey = (typeof UTM_KEYS)[number];
export type Utms = Partial<Record<UtmKey, string>>;

const UTM_STORE = 'gv27_utm';

/** Lê as UTMs da URL e guarda na sessão, para sobreviverem até o envio do formulário. */
export function captureUtms(): void {
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Utms = {};
    UTM_KEYS.forEach((key) => {
      const value = params.get(key);
      if (value) found[key] = value.slice(0, 200);
    });
    if (Object.keys(found).length > 0) sessionStorage.setItem(UTM_STORE, JSON.stringify(found));
  } catch {
    /* navegador sem sessionStorage: segue sem UTMs */
  }
}

export function getUtms(): Utms {
  try {
    return JSON.parse(sessionStorage.getItem(UTM_STORE) || '{}') as Utms;
  } catch {
    return {};
  }
}
