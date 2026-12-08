/**
 * Textos da página inicial. Tudo aqui descreve o que o Marcaí já faz de verdade; o que ainda não
 * existe (a Marcaí IA) aparece marcado como "em breve".
 */

/** Ícones de traço (24x24), no estilo dos outros ícones do site. */
export const ICONES = {
  tesoura: "M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12",
  brilho: "M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2ZM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9Z",
  pena: "M12 19l7-7 3 3-7 7-3-3ZM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5ZM2 2l7.586 7.586M11 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  folha: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10ZM2 21c0-3 1.85-5.36 5.08-6",
  haltere: "M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11",
  estetoscopio: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1M8 15v1a6 6 0 0 0 12 0v-3M20 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  visto: "M20 6 9 17l-5-5",
};

export type Segmento = {
  nome: string;
  icone: keyof typeof ICONES;
  texto: string;
  /** Exemplo de tabela de preços, como aparece na página de agendar. */
  servicos: [nome: string, duracao: string, preco: string][];
  itens: string[];
};

export const SEGMENTOS: Segmento[] = [
  {
    nome: "Barbearia",
    icone: "tesoura",
    texto: "O cliente marca pelo link da bio, paga o sinal e não fura. Você acompanha a fila do dia pelo celular.",
    servicos: [
      ["Corte", "45 min", "R$ 60,00"],
      ["Barba", "30 min", "R$ 40,00"],
      ["Corte + barba", "75 min", "R$ 90,00"],
    ],
    itens: ["Sinal via Pix por serviço", "Folga entre um cliente e outro", "Lembrete por e-mail antes do horário"],
  },
  {
    nome: "Salão de beleza",
    icone: "brilho",
    texto: "Serviço longo pede sinal maior, serviço rápido pode não ter sinal. Cada um com a sua duração e o seu preço.",
    servicos: [
      ["Escova", "50 min", "R$ 80,00"],
      ["Coloração", "2 h", "R$ 220,00"],
      ["Manicure", "40 min", "R$ 45,00"],
    ],
    itens: ["Duração e preço por serviço", "Sinal só onde faz sentido", "Manhã e tarde com intervalo"],
  },
  {
    nome: "Estúdios",
    icone: "pena",
    texto: "Tatuagem, sobrancelha e cílios: uma sessão longa ocupa a tarde toda, e o sinal garante que ela não fica vazia.",
    servicos: [
      ["Design de sobrancelha", "40 min", "R$ 55,00"],
      ["Extensão de cílios", "1h30", "R$ 180,00"],
      ["Tatuagem fine line", "2 h", "R$ 350,00"],
    ],
    itens: ["Antecedência mínima para marcar", "Bloqueio de dias de folga", "Página com o nome do estúdio"],
  },
  {
    nome: "Clínica de estética",
    icone: "folha",
    texto: "Procedimentos com hora marcada e cliente avisado: confirmação na hora e lembrete por e-mail antes do horário.",
    servicos: [
      ["Limpeza de pele", "1 h", "R$ 150,00"],
      ["Drenagem linfática", "50 min", "R$ 120,00"],
      ["Peeling", "40 min", "R$ 180,00"],
    ],
    itens: ["Confirmação por e-mail", "Agenda aberta até 180 dias à frente", "Bloqueio de parte do dia"],
  },
  {
    nome: "Personal trainer",
    icone: "haltere",
    texto: "Aluno escolhe o horário livre sozinho, sem troca de mensagem. Avaliação com sinal, aula avulsa sem.",
    servicos: [
      ["Aula avulsa", "1 h", "R$ 90,00"],
      ["Avaliação física", "40 min", "R$ 70,00"],
      ["Aula em dupla", "1 h", "R$ 140,00"],
    ],
    itens: ["Horário a cada quantos minutos quiser", "Folga entre um aluno e outro", "Agendamento sem o aluno criar conta"],
  },
  {
    nome: "Consultórios",
    icone: "estetoscopio",
    texto: "Nutrição, psicologia, fisioterapia: consulta marcada com antecedência e o sinal que segura a vaga.",
    servicos: [
      ["Primeira consulta", "50 min", "R$ 200,00"],
      ["Retorno", "30 min", "R$ 120,00"],
      ["Sessão", "50 min", "R$ 150,00"],
    ],
    itens: ["Sinal descontado do valor", "Expediente por dia da semana", "Dados de cada consultório separados"],
  },
];

export type Beneficio = { titulo: string; texto: string; itens: string[] };

export const BENEFICIOS: Beneficio[] = [
  {
    titulo: "A agenda se organiza sozinha",
    texto: "Você cadastra serviços e expediente uma vez. A página mostra só os horários que dá para atender.",
    itens: ["Página de agendamento própria", "Expediente em dois turnos", "Bloqueios para folga e feriado", "QR Code para o balcão"],
  },
  {
    titulo: "Dinheiro sem correria",
    texto: "O sinal cai no Pix e a reserva se confirma sozinha. No painel, você vê o que entrou e o que falta.",
    itens: [
      "Sinal via Pix confirmado na hora",
      "Sinais recebidos no período",
      "Quanto falta receber no balcão",
      "Pix atrasado não tira a vaga de ninguém",
    ],
  },
  {
    titulo: "Cliente sempre avisado",
    texto: "Quem marca recebe a confirmação na hora e um lembrete antes do atendimento, sem você mandar nada.",
    itens: ["Confirmação por e-mail", "Lembrete nas 24 h antes do horário", "Agendamento sem cadastro", "Abre no celular, sem baixar app"],
  },
  {
    titulo: "Seguro de ponta a ponta",
    texto: "As regras que importam ficam no banco de dados, não só na tela. Nem dois cliques ao mesmo tempo furam a agenda.",
    itens: ["Nenhum horário duplicado", "Dados separados por negócio", "Pix conferido direto na fonte", "Senha guardada com scrypt"],
  },
];

/** Números do próprio produto, não de uso: o que cada regra garante. */
export const NUMEROS = [
  { valor: "15 min", texto: "o horário fica guardado enquanto o Pix do sinal cai" },
  { valor: "4 etapas", texto: "do serviço à confirmação, sem o cliente criar conta" },
  { valor: "24 h", texto: "antes do horário, o cliente recebe o lembrete por e-mail" },
  { valor: "0", texto: "horários duplicados: quem garante é o banco de dados" },
];

export const PASSOS = [
  { titulo: "Crie sua agenda", texto: "Cadastre serviços, preços, valor do sinal e o seu horário de atendimento." },
  { titulo: "Divulgue o link", texto: "Coloque na bio do Instagram e no WhatsApp. O cliente agenda sozinho." },
  { titulo: "Receba o sinal", texto: "O Pix confirma a reserva na hora e o horário aparece no seu painel." },
];
