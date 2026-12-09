/**
 * Textos da página inicial. Tudo aqui descreve o que o Marcaí já faz de verdade; o que ainda não
 * existe (a Marcaí IA) aparece marcado como "em breve".
 */

/** Ícones de traço (24x24), no estilo dos outros ícones do site. */
export const ICONES = {
  folha: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10ZM2 21c0-3 1.85-5.36 5.08-6",
  conversa: "M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.8-.9L3 20.5l1.6-4.3A8 8 0 0 1 3 11.5a8.5 8.5 0 0 1 9-8.4 8.5 8.5 0 0 1 9 8.4Z",
  movimento: "M13 4.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0ZM7 21l3-6 3 2v5M10 15l1.5-6 3 2.5H19M11.5 9 8 10.5 6.5 14",
  som: "M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2",
  visto: "M20 6 9 17l-5-5",
};

export type Especialidade = {
  nome: string;
  icone: keyof typeof ICONES;
  texto: string;
  /** Exemplo de tabela de consultas, como aparece na página de agendar. */
  consultas: [nome: string, duracao: string, preco: string][];
  itens: string[];
};

export const ESPECIALIDADES: Especialidade[] = [
  {
    nome: "Nutrição",
    icone: "folha",
    texto: "Primeira consulta longa, retornos curtos. Cada uma com a sua duração e o seu preço.",
    consultas: [
      ["Primeira consulta", "50 min", "R$ 200,00"],
      ["Retorno", "30 min", "R$ 120,00"],
    ],
    itens: ["Sinal descontado do valor", "Expediente por dia da semana"],
  },
  {
    nome: "Psicologia",
    icone: "conversa",
    texto: "Sessões semanais no mesmo horário, com o sinal que segura a vaga.",
    consultas: [
      ["Sessão", "50 min", "R$ 150,00"],
      ["Primeira sessão", "50 min", "R$ 150,00"],
    ],
    itens: ["Folga entre um paciente e outro", "Agendamento sem criar conta"],
  },
  {
    nome: "Fisioterapia",
    icone: "movimento",
    texto: "Avaliação com sinal, sessões em sequência ao longo do dia.",
    consultas: [
      ["Avaliação", "50 min", "R$ 180,00"],
      ["Sessão", "50 min", "R$ 130,00"],
    ],
    itens: ["Horário a cada quantos minutos quiser", "Bloqueio de parte do dia"],
  },
  {
    nome: "Fonoaudiologia",
    icone: "som",
    texto: "Terapia com hora marcada e paciente avisado antes do horário.",
    consultas: [
      ["Avaliação", "1 h", "R$ 200,00"],
      ["Terapia", "40 min", "R$ 140,00"],
    ],
    itens: ["Lembrete por e-mail antes do horário", "Antecedência mínima para marcar"],
  },
];

export type Beneficio = { titulo: string; texto: string; itens: string[] };

export const BENEFICIOS: Beneficio[] = [
  {
    titulo: "A agenda se organiza sozinha",
    texto: "Você cadastra consultas e expediente uma vez. A página mostra só os horários que dá para atender.",
    itens: ["Página de agendamento própria", "Expediente em dois turnos", "Bloqueios para folga e feriado", "QR Code para a recepção"],
  },
  {
    titulo: "Dinheiro sem correria",
    texto: "O sinal cai no Pix e a reserva se confirma sozinha. No painel, você vê o que entrou e o que falta.",
    itens: ["Sinal via Pix confirmado na hora", "Sinais recebidos no período", "Quanto falta receber", "Pix atrasado não tira a vaga"],
  },
  {
    titulo: "Paciente sempre avisado",
    texto: "Quem marca recebe a confirmação na hora e um lembrete antes da consulta, sem você mandar nada.",
    itens: ["Confirmação por e-mail", "Lembrete nas 24 h antes", "Agendamento sem cadastro", "Abre no celular, sem app"],
  },
  {
    titulo: "Seguro de ponta a ponta",
    texto: "As regras ficam no banco de dados, não só na tela. Nem dois cliques ao mesmo tempo furam a agenda.",
    itens: ["Nenhum horário duplicado", "Dados separados por consultório", "Pix conferido direto na fonte", "Senha guardada com scrypt"],
  },
];

/** Números do próprio produto, não de uso: o que cada regra garante. */
export const NUMEROS = [
  { valor: "15 min", texto: "o horário fica guardado enquanto o Pix do sinal cai" },
  { valor: "4 etapas", texto: "da consulta à confirmação, sem o paciente criar conta" },
  { valor: "24 h", texto: "antes do horário, o paciente recebe o lembrete por e-mail" },
  { valor: "0", texto: "horários duplicados: quem garante é o banco de dados" },
];

export const PASSOS = [
  { titulo: "Crie sua agenda", texto: "Cadastre consultas, preços, valor do sinal e o seu horário de atendimento." },
  { titulo: "Divulgue o link", texto: "Coloque na bio do Instagram e no WhatsApp. O paciente agenda sozinho." },
  { titulo: "Receba o sinal", texto: "O Pix confirma a reserva na hora e a consulta aparece no seu painel." },
];
