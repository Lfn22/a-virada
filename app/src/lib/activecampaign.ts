import { config, type AcForm, type FieldKey } from '../config';

export class AcNotConfiguredError extends Error {}

function isConfigured(form: AcForm): boolean {
  const { action } = config.activeCampaign;
  return !action.includes('SUACONTA') && Boolean(form.hidden.u) && Boolean(form.hidden.f);
}

/**
 * Envia para um formulário nativo do ActiveCampaign, com os mesmos campos do
 * código "Full Embed". Nenhuma chave de API é usada no navegador.
 *
 * O envio é "no-cors": o navegador não deixa ler a resposta, então só dá para
 * saber se a requisição saiu. Erros de rede rejeitam a promessa.
 */
export async function submitToActiveCampaign(
  form: AcForm,
  values: Partial<Record<FieldKey, string>>,
): Promise<void> {
  if (!isConfigured(form)) {
    if (import.meta.env.DEV) {
      console.warn('[ActiveCampaign] formulário não configurado em src/config.ts. Envio simulado:', values);
      await new Promise((resolve) => setTimeout(resolve, 700));
      return;
    }
    throw new AcNotConfiguredError('ActiveCampaign não configurado em src/config.ts');
  }

  const body = new URLSearchParams();
  Object.entries(form.hidden).forEach(([name, value]) => body.append(name, value));

  const names = config.activeCampaign.fields;
  (Object.keys(values) as FieldKey[]).forEach((key) => {
    const name = names[key];
    const value = values[key];
    if (name && value) body.append(name, value);
  });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    await fetch(config.activeCampaign.action, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      body,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
}
