<div align="center">

# Coleta

**SaaS para escritórios de contabilidade pedirem, receberem e organizarem os documentos mensais dos clientes, sem cobrança um por um no WhatsApp.**

[![Demo ao vivo](https://img.shields.io/badge/demo-ao%20vivo-1F4D3A?style=flat-square)](https://any.bittracos.workers.dev/demos/coleta/referencia/)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-149ECA?style=flat-square&logo=react&logoColor=white)
![WCAG AA](https://img.shields.io/badge/contraste-WCAG%20AA-2EA043?style=flat-square)
[![CI](https://github.com/betobelch/coleta/actions/workflows/ci.yml/badge.svg)](https://github.com/betobelch/coleta/actions/workflows/ci.yml)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue?style=flat-square)](LICENSE)

🇧🇷 Português · [🇺🇸 English](README.en.md)

**[Abrir a referência de componentes](https://any.bittracos.workers.dev/demos/coleta/referencia/)**

</div>

![Mapa de pendências: uma linha por cliente fictício, uma célula colorida por documento pedido (atrasado, devolvido, aguardando conferência, a receber, sem movimento, conferido), a contagem de resolvidos e um carimbo com a situação](docs/mapa-de-pendencias.webp)

> **Em construção, por etapas.** A etapa 1 (sistema de design e referência de componentes) está pronta. Escritórios, clientes, CNPJs e valores da demonstração são fictícios.

## O problema

Todo mês o escritório de contabilidade precisa de extratos, notas fiscais, comprovantes e folha de pagamento de cada
cliente. Hoje isso é cobrado um por um, por WhatsApp e e-mail. Os arquivos chegam espalhados, com nomes aleatórios,
às vezes do mês errado, e o fechamento atrasa porque alguém esqueceu de enviar. Ninguém sabe, numa olhada, quem já
mandou tudo e quem está travando o mês.

## A solução

Cada cliente recebe uma lista do que mandar no mês e um link para enviar pelo celular, sem criar senha. O escritório
acompanha tudo num **mapa de pendências**: uma linha por cliente, uma célula por documento, com quem exige ação no topo.
Lembretes saem sozinhos, os arquivos são renomeados e guardados por competência, e o que parece errado é sinalizado
antes da conferência.

O visual segue o conceito **"escritório de papel"**: papel quente, tinta azul-petróleo, tabelas de livro-razão, abas
de pasta e carimbos de situação, em vez do painel genérico de SaaS.

### Andamento

| Etapa | Conteúdo | Situação |
| --- | --- | --- |
| 1 | Tokens de design e página de referência de componentes | Pronta |
| 2 | Autenticação, escritórios, membros, clientes e isolamento de dados | — |
| 3 | Listas de documentos, modelos e abertura automática de competências | — |
| 4 | Área do cliente: link seguro, código de acesso, envio com verificação | — |
| 5 | Painel: mapa de pendências, fila de conferência, ficha do cliente | — |
| 6 | Lembretes por e-mail e WhatsApp com régua configurável | — |
| 7 | OCR, classificação com IA e sinalização de documentos suspeitos | — |
| 8 | Planos, cobrança, teste grátis e painel administrativo | — |
| 9 | Landing page, modo demonstração, Docker, deploy e README final | — |

![Área do cliente no celular: a frase "Faltam 3 de 4 documentos de novembro", a lista de documentos com carimbos, o motivo de uma devolução, botões grandes de envio e a mesma tela no modo escuro](docs/area-do-cliente.webp)

## Tecnologias

- **Next.js 16** (App Router) e **React 19**, em **TypeScript** estrito, num monorepo com npm workspaces.
- **CSS Modules** com variáveis em `apps/web/src/styles/tokens.css`: cores, tipografia, grade de 8 px, raios e movimento.
- **Fontes servidas pelo próprio app** (`@fontsource`): Newsreader nos títulos, IBM Plex Sans na interface e IBM Plex Mono em números, datas, CNPJs e nomes de arquivo.
- **Ícones** Phosphor.
- **Testes:** Vitest (unitários) e um roteiro de ponta a ponta próprio, que controla o Edge ou o Chrome pelo DevTools Protocol e roda o **axe-core**.
- Próximas etapas: Prisma e PostgreSQL, BullMQ e Redis, MinIO e ClamAV, tudo em Docker Compose.

Decisões:

- O ocre do briefing (#B7832F) tem 2,95:1 sobre o papel e reprova como texto. Ficou para bordas e marcas; o texto dos carimbos usa #8A5E1A (5,04:1) e a célula cheia do mapa, #946620.
- CSS Modules com variáveis em vez de Tailwind ou biblioteca de componentes: o visual é próprio e os tokens ficam num lugar só.
- Fontes no próprio app, sem depender do Google Fonts no build nem no navegador do cliente.
- O tema escuro fica num cookie, para o servidor já entregar a página no tema certo, sem piscar.
- Itens da área do cliente usam *container queries*: o layout responde à largura da própria lista, não da janela.
- Nada de estilo inline, para a política de segurança de conteúdo (CSP) poder ser estrita. A versão publicada no portfólio roda com `script-src 'self'` e `style-src 'self'`.

## Resultado

Medido na etapa 1:

- **77 testes unitários**, entre eles a conferência de contraste de **36 pares de texto e fundo em cada tema** (AA: 4,5:1 para texto, 3:1 para bordas de campo e células do mapa).
- **22 verificações no navegador** a 1280, 768 e 375 px, no tema claro e no escuro: nenhuma violação WCAG A/AA no axe, nenhum erro no console, nenhuma rolagem horizontal, abas navegáveis pelas setas e troca de tema.
- **A cada push, o GitHub repete essas verificações**, além de lint, tipos e da geração da versão estática.

## Como rodar

Requer Node 22 ou mais novo.

```bash
npm install
npm run dev          # http://localhost:3200/referencia
```

Verificações:

```bash
npm test             # unitários
npm run lint
npm run typecheck
npm run build && npm start   # em outro terminal:
npm run e2e:etapa1           # navegador de verdade: 1280/768/375 px, claro e escuro, axe, console
```

O roteiro de ponta a ponta usa o Edge ou o Chrome instalado e salva capturas em `docs/capturas/`.

Versão estática (a da demonstração no portfólio, sem servidor):

```bash
npm run exportar:demo        # gera apps/web/out, servida em /demos/coleta
```

## Estrutura

```
apps/web/              aplicação Next.js (painel, área do cliente e landing)
  src/styles/          tokens.css, base.css
  src/components/ui/   componentes do sistema de design
  src/app/referencia/  página de referência de componentes
packages/              banco, filas e regras de negócio (a partir da etapa 2)
scripts/e2e/           roteiros de ponta a ponta no navegador
scripts/exportar-demo.mjs  versão estática para o portfólio
```

## Licença

[MIT](LICENSE)

---

Feito por **Roberto Belchior** · [Bit & Traço](https://any.bittracos.workers.dev)
