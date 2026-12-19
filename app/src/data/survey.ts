import type { FieldKey } from '../config';

export interface Question {
  /** Chave do campo em config.activeCampaign.fields. */
  field: FieldKey;
  label: string;
  options: string[];
  optional?: boolean;
}

/**
 * As opções precisam ser idênticas às cadastradas nos campos do ActiveCampaign
 * (campos do tipo lista ou botão de opção só aceitam valores que já existem).
 */
export const questions: Question[] = [
  { field: 'genero', label: 'Qual é o seu gênero?', options: ['Feminino', 'Masculino'] },
  {
    field: 'idade',
    label: 'Qual é a sua idade?',
    options: ['18 a 24 anos', '25 a 34 anos', '35 a 44 anos', '45 a 54 anos', 'Mais de 55 anos'],
  },
  {
    field: 'perfil',
    label: 'Qual opção mais combina com você hoje?',
    options: [
      'Estudante de Direito',
      'Bacharel em Direito, ainda sem advogar',
      'Advogado(a), ainda sem atuar no Previdenciário',
      'Advogado(a) generalista',
      'Advogado(a) trabalhista',
      'Advogado(a) de família',
      'Advogado(a) criminalista',
      'Advogado(a) tributarista',
      'Especialista em Direito Previdenciário',
      'Não sou da área do Direito',
    ],
  },
  {
    field: 'momento',
    label: 'Qual frase descreve melhor o seu momento no Direito Previdenciário?',
    options: [
      'Tenho interesse, mas ainda não sei se quero atuar',
      'Quero começar nos próximos meses',
      'Já atuei e quero retomar ou melhorar',
      'Já atuo, mas me sinto travado(a) e preciso crescer',
      'Já atuo bem e quero escala e diferenciação',
    ],
  },
  {
    field: 'renda',
    label: 'Qual é a sua faixa salarial atual?',
    options: [
      'Menos de R$ 1.000',
      'De R$ 1.000 a R$ 2.000',
      'De R$ 2.000 a R$ 3.000',
      'De R$ 3.000 a R$ 5.000',
      'De R$ 5.000 a R$ 8.000',
      'De R$ 8.000 a R$ 10.000',
      'Acima de R$ 10.000',
    ],
  },
  {
    field: 'atuacao',
    label: 'Qual opção descreve melhor a sua atuação profissional hoje?',
    optional: true,
    options: [
      'Atuo sozinho(a), sem escritório formal',
      'Tenho escritório próprio e atuo sozinho(a)',
      'Sou sócio(a) de um escritório com outros advogados',
      'Sou colaborador(a) ou associado(a) em um escritório',
      'Ainda não atuo profissionalmente',
    ],
  },
  {
    field: 'formacao',
    label: 'Há quanto tempo você é formado(a)?',
    options: ['Ainda sou estudante', 'Formado(a), ainda sem OAB', '1 ano', 'De 2 a 4 anos', 'De 5 a 7 anos', 'De 7 a 9 anos', 'Mais de 10 anos'],
  },
  {
    field: 'curso_online',
    label: 'Você já investiu em algum curso online de Direito Previdenciário?',
    options: ['Sim, em cursos de outros professores', 'Sim, na FAPREV', 'Não'],
  },
  {
    field: 'acompanha',
    label: 'Há quanto tempo você acompanha o Professor Victor Carvalho?',
    options: ['Não conhecia', 'Menos de 6 meses', 'De 6 meses a 1 ano', 'Mais de 1 ano'],
  },
  {
    field: 'interesse',
    label: 'O que você mais gostaria de aprender neste curso gratuito?',
    options: [
      'As brechas e atualizações mais vantajosas para concessões rápidas no INSS',
      'Como planejar, cobrar honorários, atrair clientes e gerir o escritório',
      'Como aumentar as concessões na via administrativa e judicial',
      'Como me tornar referência na advocacia previdenciária com o Prof. Victor Carvalho',
      'Todas as alternativas acima',
    ],
  },
];
