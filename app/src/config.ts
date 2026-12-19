/**
 * Configuração única do lançamento.
 * Tudo que muda entre contas (ActiveCampaign, links) fica aqui.
 * O ID do GTM fica no arquivo .env (VITE_GTM_ID), porque é lido pelo HTML.
 *
 * Como preencher: veja o README.md, seção "ActiveCampaign".
 */

export interface AcForm {
  /** Campos ocultos copiados do código "Full Embed" do formulário. */
  hidden: Record<string, string>;
}

export const config = {
  /**
   * Página de obrigado, relativa à página de captura.
   * Em https://victorcarvalhoadv.com.br/a-virada-inscricao-org/ ela fica em
   * https://victorcarvalhoadv.com.br/a-virada-inscricao-org/obrigado/
   */
  thankYouPath: 'obrigado/',

  /** Datas do curso, na frase de confirmação do formulário. As datas de cada página ficam em src/copy/copies.ts. */
  eventDates: '12, 13 e 14 de janeiro, às 20h',

  /** Início da primeira aula, com o fuso de Brasília. É o alvo do contador regressivo. */
  eventStart: '2027-01-12T20:00:00-03:00',

  /** Link do grupo de WhatsApp do lançamento. Vazio = botão sem destino. */
  whatsappGroupUrl: 'https://sndflw.com/i/a-grande-virada',

  /** Link do suporte (WhatsApp ou e-mail). */
  supportUrl: '',

  activeCampaign: {
    /** Atributo "action" do <form> no Full Embed. Ex.: https://suaconta.activehosted.com/proc.php */
    action: 'https://acadiprev17727.activehosted.com/proc.php',

    /** Formulário 1: captura (popup). */
    capture: {
      hidden: { u: '1', f: '1', s: '', c: '0', m: '0', act: 'sub', v: '2', or: '01cfa2bc-721a-411d-bee2-0f0f7bb92730' },
    } as AcForm,

    /** Formulário 2: pesquisa da página de obrigado. */
    survey: {
      hidden: { u: '3', f: '3', s: '', c: '0', m: '0', act: 'sub', v: '2', or: 'da1cc1d7-7373-4c6e-86a5-0b86d773d488' },
    } as AcForm,

    /**
     * Nome de cada campo, como aparece no atributo name="" do Full Embed.
     * Campos personalizados têm o formato field[ID]. Deixe '' para não enviar.
     */
    fields: {
      fullname: 'fullname',
      email: 'email',
      phone: 'phone',
      utm_source: 'field[10]',
      utm_medium: 'field[12]',
      utm_campaign: 'field[11]',
      utm_content: 'field[13]',
      utm_term: 'field[16]',
      /** Endereço da página em que a pessoa se inscreveu (ex.: /a-virada-inscricao-org/). */
      pagina_origem: 'field[107]',
      // Pesquisa (9 perguntas)
      genero: 'field[108]',
      idade: 'field[109]',
      perfil: 'field[110]',
      momento: 'field[111]',
      renda: 'field[112]',
      atuacao: 'field[113]',
      formacao: 'field[114]',
      curso_online: 'field[115]',
      interesse: 'field[116]',
      acompanha: 'field[117]',
    },
  },
} as const;

export type FieldKey = keyof typeof config.activeCampaign.fields;

/**
 * Página de obrigado desta página de captura. As páginas da Meta informam a delas no HTML
 * (<div id="root" data-obrigado="../a-virada-obrigado-meta/">); a orgânica usa a padrão.
 */
export function thankYouPath(): string {
  return document.getElementById('root')?.dataset.obrigado || config.thankYouPath;
}
