/** Como achar e falar com a loja: aparece no topo da página de agendar. */
export type ContatoLoja = {
  endereco: string;
  bairroCidade: string;
  /** Ponto no mapa. */
  latitude: number;
  longitude: number;
  /** Só dígitos, com DDI e DDD (5521...). */
  whatsapp: string;
  /** Sem o @. */
  instagram: string;
  /** Dados inventados, para mostrar como a página fica: não viram links. */
  exemplo: boolean;
};

/**
 * Por enquanto só o Studio Exemplo tem contato, e é de mentira: serve para ver como a página fica.
 * Quando endereço, WhatsApp e Instagram forem para o cadastro do negócio, isto passa a vir do banco.
 */
const CONTATO_DE_EXEMPLO: Record<string, ContatoLoja> = {
  "studio-exemplo": {
    endereco: "Rua Voluntários da Pátria, 190",
    bairroCidade: "Botafogo, Rio de Janeiro",
    latitude: -22.9519,
    longitude: -43.1867,
    whatsapp: "5521999990000",
    instagram: "studioexemplo",
    exemplo: true,
  },
};

export function contatoDaLoja(slug: string): ContatoLoja | null {
  return CONTATO_DE_EXEMPLO[slug] ?? null;
}

export function formatarWhatsapp(numero: string) {
  const m = /^55(\d{2})(\d{4,5})(\d{4})$/.exec(numero);
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : numero;
}

function enderecoCompleto(c: Pick<ContatoLoja, "endereco" | "bairroCidade">) {
  return `${c.endereco}, ${c.bairroCidade}`;
}

/**
 * Mapa do Google Maps embutido, sem chave de API, com o pino vermelho no endereço. Aponta direto
 * para /maps/embed: o endereço curto (/maps?output=embed) redireciona com X-Frame-Options e o
 * navegador pode recusar o iframe.
 */
export function mapaEmbutido(c: Pick<ContatoLoja, "endereco" | "bairroCidade">) {
  const busca = encodeURIComponent(enderecoCompleto(c));
  return `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${busca}!6i16!3m1!1spt-BR!5m1!1spt-BR`;
}

export function comoChegar(c: Pick<ContatoLoja, "endereco" | "bairroCidade">) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(enderecoCompleto(c))}`;
}
