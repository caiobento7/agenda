<div align="center">

<img src="src/app/icon.svg" alt="Marcaí" width="72" height="72">

# Marcaí

**Agendamento online com sinal via Pix para pequenos negócios de serviço.**

O cliente escolhe o horário e garante a vaga pagando o sinal no Pix. O dono abre o painel e vê o dia.

[![CI](https://github.com/caiobento7/agenda/actions/workflows/ci.yml/badge.svg)](https://github.com/caiobento7/agenda/actions/workflows/ci.yml)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-1c1210.svg)](LICENSE)
![Node.js 24](https://img.shields.io/badge/node-24-1c1210.svg)
![Next.js 16](https://img.shields.io/badge/Next.js-16-1c1210.svg)
![PostgreSQL 17](https://img.shields.io/badge/PostgreSQL-17-1c1210.svg)

[Funcionalidades](#funcionalidades) · [Destaques técnicos](#destaques-técnicos) · [Começando](#começando) · [Testes](#testes) · [Deploy](#deploy) · [Arquitetura](#arquitetura)

</div>

![Página inicial do Marcaí](docs/telas/inicio.png)

## Sobre

Barbearias, salões, estúdios e personal trainers perdem dinheiro com cliente que marca e não aparece. O Marcaí dá a cada negócio uma página de agendamento própria, pronta para a bio do Instagram e para o WhatsApp. O cliente reserva sem baixar nada e paga um **sinal via Pix** que segura o horário. Com o sinal pago, a reserva é confirmada na hora, com e-mail de confirmação e lembrete um dia antes.

| Painel do dono | Página de agendar (celular) |
| --- | --- |
| ![Painel com a agenda do dia, indicadores e a faixa de duas semanas](docs/telas/painel.png) | ![Página pública de agendamento no celular](docs/telas/agendar-celular.png) |

## Funcionalidades

**Para o cliente**
- Agendamento em quatro etapas: serviço, dia, horário e dados. Funciona no celular, sem cadastro.
- Pix com QR Code e copia e cola. O horário fica reservado por 15 minutos enquanto o pagamento não cai.
- Serviço sem sinal é confirmado na hora.
- E-mail de confirmação e lembrete na véspera.

**Para o dono do negócio**
- Painel com os indicadores do período: atendimentos de hoje, reservas da semana, sinais recebidos e o que falta receber no balcão.
- Faixa com as próximas duas semanas: clicar num dia mostra só os atendimentos dele.
- Serviços com duração, preço e valor do sinal, que pode ser zero.
- Expediente com dois turnos por dia, folga entre atendimentos, antecedência mínima e janela de dias abertos.
- Bloqueios de dia inteiro ou de parte do dia, para folgas e feriados.
- Link da página e QR Code para imprimir e deixar no balcão.

**Demonstração pronta**
- O botão "Abrir a demonstração", na tela de entrar, abre o **Consultório Exemplo** com a agenda de hoje e da semana já preenchida.
- A conta também pode ser usada digitando `demo@agenda.dev` / `demonstracao`. Ela é pública de propósito.

## Destaques técnicos

### Nenhum horário duplicado, nem com dois cliques ao mesmo tempo

Conferir no código se o horário está livre e só depois inserir deixa uma janela para duas pessoas pegarem a mesma vaga. Aqui quem garante é o PostgreSQL, com uma **constraint de exclusão** sobre o intervalo de tempo:

```sql
ALTER TABLE reservas ADD CONSTRAINT reservas_sem_sobreposicao
  EXCLUDE USING gist (negocio_id WITH =, periodo WITH &&)
  WHERE (status IN ('pendente', 'confirmada'));
```

Um teste dispara cinco reservas simultâneas para o mesmo horário: uma entra e quatro recebem "horário indisponível".

### Sinal via Pix com reserva temporária

1. A reserva nasce **pendente** e segura o horário por 15 minutos.
2. O Mercado Pago gera o QR Code pela API de Pagamentos, com `X-Idempotency-Key` igual ao id da reserva.
3. O **webhook** confere a assinatura `x-signature` (HMAC-SHA256) e, mesmo assim, **consulta o pagamento na API** antes de confirmar. O aviso só diz qual pagamento olhar; quem decide é a API.
4. A confirmação é **idempotente**: o mesmo aviso chegando várias vezes, ou ao mesmo tempo, confirma uma vez só (`SELECT ... FOR UPDATE` no pagamento).
5. Se o Pix cai **depois do prazo** e outra pessoa já pegou o horário, a reserva vira `conflito` e o pagamento fica registrado para o sinal ser devolvido. Isso roda num savepoint, que deixa a constraint falhar sem perder o resto da transação.

### Vários negócios no mesmo banco, isolados por RLS

Cada negócio é um inquilino. As telas rodam com o papel `agenda_app` e o id do negócio na sessão do PostgreSQL, e políticas de **Row Level Security** filtram toda consulta por esse id:

```sql
CREATE POLICY reservas_do_negocio ON reservas TO agenda_app
  USING (negocio_id = negocio_atual()) WITH CHECK (negocio_id = negocio_atual());
```

Mesmo que um bug mande o id de um serviço de outro negócio, a linha não existe para aquela sessão. Os testes provam que um negócio não lê, não altera e não insere dados de outro.

### Agenda com fuso horário

O expediente é cadastrado no horário local do negócio ("terça, 9h às 12h e 13h às 19h"), e as reservas são guardadas como instantes absolutos (`timestamptz`). O cálculo dos horários livres é uma **função pura** ([`horarios-livres.ts`](src/lib/agenda/horarios-livres.ts)). Ela considera vários turnos, a duração do serviço, a folga entre atendimentos, a antecedência mínima, a janela de dias, os bloqueios e as reservas. Também acerta o horário de verão: um teste confere que, no dia em que o relógio de Nova York pula das 2h para as 3h, o horário 2h30 não é oferecido.

### Lembretes que não duplicam

Um cron diário ([`vercel.json`](vercel.json)) chama `/api/cron/lembretes`. Antes do envio, cada reserva é reivindicada com `UPDATE ... RETURNING`, então duas execuções simultâneas não mandam o mesmo e-mail. Se o envio falha, a reivindicação é desfeita e a próxima rodada tenta de novo.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Aplicação | Next.js 16 (App Router, Server Components e Server Actions), React 19, TypeScript |
| Interface | Tailwind CSS 4, com Unbounded nos títulos e Manrope no texto |
| Dados | PostgreSQL 17 com Drizzle ORM; PGlite (PostgreSQL em WebAssembly) no desenvolvimento |
| Pagamentos | Mercado Pago (Pix), com um provedor simulado para desenvolvimento |
| E-mail | Resend |
| Autenticação | Senha com scrypt e sessão em cookie `httpOnly` com JWT (HS256) |
| Qualidade | Vitest, Playwright e GitHub Actions |

## Começando

### Pré-requisitos

- Node.js 24
- **Não precisa instalar banco**: sem `DATABASE_URL`, o projeto usa o [PGlite](https://pglite.dev), o PostgreSQL compilado para WebAssembly rodando dentro do Node. Ele tem a extensão `btree_gist` e RLS, como o banco de produção.

### Instalação

```bash
npm install
cp .env.example .env
npm run seed      # cria o Consultório Exemplo com consultas e reservas de exemplo
npm run dev
```

| O quê | Endereço |
| --- | --- |
| Página inicial | http://localhost:3000 |
| Página de agendar | http://localhost:3000/consultorio-exemplo |
| Painel | http://localhost:3000/entrar, botão **Abrir a demonstração** |

O Pix começa no **modo simulado**: a página do pagamento mostra o botão "Simular pagamento do Pix", que segue o mesmo caminho do webhook real.

### Variáveis de ambiente

| Variável | Obrigatória | Para quê |
| --- | --- | --- |
| `DATABASE_URL` | Em produção | PostgreSQL. Sem ela, usa o PGlite em `PGLITE_DIR`. |
| `SESSION_SECRET` | Sim | Assina o cookie de sessão. Use um valor longo e aleatório. |
| `APP_URL` | Sim | URL pública, usada nos e-mails e no webhook. |
| `PAYMENT_PROVIDER` | Não | `simulado` (padrão) ou `mercadopago`. |
| `MERCADOPAGO_ACCESS_TOKEN` | Com Mercado Pago | Token da conta do Mercado Pago. |
| `MERCADOPAGO_WEBHOOK_SECRET` | Com Mercado Pago | Segredo para conferir a assinatura do webhook. |
| `RESEND_API_KEY` | Não | Sem ela, os e-mails só aparecem no log. |
| `EMAIL_FROM` | Não | Remetente dos e-mails. |
| `CRON_SECRET` | Em produção | Protege a rota de lembretes chamada pelo cron. |

Todas estão comentadas em [`.env.example`](.env.example).

## Testes

```bash
npm test          # 64 testes (Vitest)
npm run test:e2e  # Playwright, no computador e no celular
npm run typecheck
npm run lint
```

- **Integração (Vitest):** regra de agenda, fuso horário, reservas, Pix, RLS, lembretes, conta e dados da demonstração. Localmente rodam no PGlite em memória. No CI rodam também contra um **PostgreSQL 17 de verdade**.
- **Ponta a ponta (Playwright):** sobe o build de produção e percorre os fluxos principais:
  - reservar e pagar o Pix (simulado);
  - serviço sem sinal confirmando na hora e o horário sumindo da lista;
  - login do dono e a reserva aparecendo no painel;
  - senha errada e painel protegido;
  - cadastro de um negócio novo até o serviço aparecer na página pública.

Cada pull request roda as três suítes no [GitHub Actions](.github/workflows/ci.yml).

## Deploy

O projeto está preparado para Vercel com um PostgreSQL gerenciado (Neon, Supabase ou outro):

1. Crie o banco e defina `DATABASE_URL`, `SESSION_SECRET`, `APP_URL` e `CRON_SECRET` na Vercel.
2. Rode as migrações uma vez: `DATABASE_URL=... npm run db:migrate`. Se quiser a demonstração, rode também `npm run seed`.
3. No painel do Mercado Pago, cadastre o webhook em `https://seu-dominio/api/webhooks/mercadopago`, com o evento "Pagamentos".

O cron dos lembretes já está configurado em `vercel.json`.

## Arquitetura

```text
drizzle/                           Migrações: tabelas, constraint de exclusão, papel e políticas de RLS
src/db/                            Schema do Drizzle e conexão (PostgreSQL ou PGlite): comoSistema / comoNegocio
src/lib/agenda/horarios-livres.ts  Cálculo dos horários livres (função pura)
src/lib/reservas.ts                Criar reserva, confirmar pagamento e lembretes
src/lib/pagamentos/                Mercado Pago, provedor simulado e a interface comum
src/lib/demonstracao.ts            Consultório Exemplo e reservas de exemplo
src/lib/tempo.ts                   Datas no fuso do negócio, só com Intl
src/app/[slug]/                    Página pública de agendamento e página do Pix
src/app/painel/                    Painel: agenda, serviços, expediente e bloqueios
src/app/api/                       Webhook do Mercado Pago, cron de lembretes e status da reserva
tests/  e2e/                       Vitest e Playwright
```

### Decisões de projeto

- **Dinheiro em centavos inteiros** (`integer`), nunca em ponto flutuante.
- **A chamada ao Mercado Pago fica fora da transação**, para o banco não ficar travado esperando a internet. Se o Pix não puder ser gerado, a reserva é cancelada e o horário volta a ficar livre.
- **O login confere a senha mesmo para e-mail inexistente**, para o tempo de resposta não revelar quem tem conta.
- **Server Actions pegam o negócio sempre da sessão**, nunca do formulário.
- **Na página de agendar, quem aparece é o negócio.** A plataforma fica num selo discreto no rodapé.

## Licença

Distribuído sob a licença MIT. Veja [`LICENSE`](LICENSE).

---

<div align="center">

Feito por [Caio Bento](https://caiobento.vercel.app)

</div>
