import { useEffect, useState } from 'react';
import { Survey, type Answers } from '../components/Survey';
import { DoneIcon, WhatsAppIcon } from '../components/Icons';
import { config, type FieldKey } from '../config';
import { questions } from '../data/survey';
import { submitToActiveCampaign } from '../lib/activecampaign';
import { readLead, saveLead } from '../lib/lead';
import { track } from '../lib/tracking';
import logo from '../assets/logo-a-grande-virada.webp';
import victorAvatar from '../assets/victor-avatar.webp';

export function ThankYouPage() {
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const percent = done ? 75 : 50;

  // Conversão: dispara uma única vez por lead, só para quem veio do formulário.
  useEffect(() => {
    const lead = readLead();
    if (lead && !lead.confirmed) {
      track('gv_lead_confirmado', { event_id: lead.eventId });
      saveLead({ ...lead, confirmed: true });
    }
  }, []);

  async function sendSurvey(answers: Answers) {
    setSending(true);
    const lead = readLead();
    const values: Partial<Record<FieldKey, string>> = {};
    questions.forEach((question, index) => {
      const picked = answers[index];
      if (picked !== undefined) values[question.field] = question.options[picked];
    });

    try {
      // Sem e-mail (acesso direto à página) não há a quem vincular as respostas.
      if (lead?.email) await submitToActiveCampaign(config.activeCampaign.survey, { email: lead.email, fullname: lead.name, ...values });
    } catch (error) {
      console.error('[pesquisa] envio falhou', error);
    }

    track('gv_pesquisa_enviada', { respondidas: Object.keys(answers).length });
    setSending(false);
    setDone(true);
    if (config.whatsappGroupUrl) {
      track('gv_grupo_clique', { origem: 'pesquisa' });
      window.setTimeout(() => window.location.assign(config.whatsappGroupUrl), 700);
    }
  }

  return (
    <div className="ty">
      <header className="ty__progress">
        <div className="ty__col">
          <h1 className="ty__headline">
            <span className="gold">Atenção!</span> Sua inscrição está {percent}% confirmada.
          </h1>
          <p className="ty__sub">{done ? 'Falta apenas 1 passo:' : 'Faltam apenas 2 passos:'}</p>
          <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label="Progresso da inscrição">
            <span style={{ width: `${percent}%` }} />
          </div>
          <p className="ty__percent">PROGRESSO {percent}%</p>
        </div>
      </header>

      <main className="ty__col ty__main">
        <img className="ty__logo" src={logo} alt="A Grande Virada do Direito Previdenciário" width={1000} height={286} />

        {!done && (
          <div className="ty__intro">
            <p className="ty__intro-lead">
              Queremos entender melhor o seu momento para entregar um conteúdo de Direito Previdenciário completo, prático e
              alinhado com os seus objetivos.
            </p>
            <p className="ty__intro-ask">
              Podemos contar com a sua resposta?
              <strong className="gold">Não vai levar nem 1 minuto</strong>
            </p>
          </div>
        )}

        {!done && <Survey sending={sending} onSend={sendSurvey} />}

        {done && (
          <section className="card card--row" role="status">
            <span className="ok-ring" aria-hidden="true">
              <DoneIcon />
            </span>
            <div>
              <h2 className="card__title card__title--small">Pesquisa enviada!</h2>
              <p className="card__text">Agora falta só entrar no grupo de WhatsApp, logo abaixo.</p>
            </div>
          </section>
        )}

        <section className={`card card--center${done ? ' card--hot' : ''}`}>
          <span className="step-chip">PASSO 2 · GRUPO</span>
          <img className="ty__avatar" src={victorAvatar} alt="Professor Victor Carvalho" width={320} height={320} />
          <h2 className="card__title">Entre no grupo fechado de WhatsApp</h2>
          <p className="card__text">
            É pelo grupo que você recebe os links das aulas do Curso Gratuito de Prática Previdenciária, nos dias{' '}
            <strong className="gold">12, 13 e 14 de Janeiro, às 20 horas</strong> (horário de Brasília).
          </p>
          <a
            className="btn ty__group"
            href={config.whatsappGroupUrl || '#'}
            target={config.whatsappGroupUrl ? '_blank' : undefined}
            rel="noopener noreferrer"
            onClick={() => track('gv_grupo_clique', { origem: 'botao' })}
          >
            <WhatsAppIcon />
            ENTRAR NO GRUPO DE WHATSAPP
          </a>
        </section>

      </main>

      <footer className="footer">
        <p>Victor Carvalho | Todos os Direitos Reservados</p>
      </footer>
    </div>
  );
}
