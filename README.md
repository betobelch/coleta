# Coleta

SaaS para escritórios de contabilidade pedirem, receberem e organizarem os documentos mensais dos clientes.

> Em construção, por etapas. Este README cresce a cada etapa; a versão completa (com GIF, arquitetura e a versão em inglês) chega na etapa 9.

## O problema

Todo mês o escritório precisa de extratos, notas fiscais, comprovantes e folha de pagamento de cada cliente. Hoje cobra isso um por um por WhatsApp e e-mail, os arquivos chegam espalhados e com nomes aleatórios, e o fechamento atrasa porque alguém esqueceu de enviar.

## Andamento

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
| 9 | Landing page, modo demonstração, CI, Docker, deploy e README final | — |

## Como rodar

Requer Node 22 ou mais novo.

```bash
npm install
npm run dev          # http://localhost:3200/referencia
```

Verificações:

```bash
npm test             # unitários (inclui o contraste de todas as cores dos tokens)
npm run lint
npm run typecheck
npm run build && npm start   # em outro terminal:
npm run e2e:etapa1           # navegador de verdade: 1280/768/375 px, claro e escuro, axe, console
```

O roteiro de ponta a ponta usa o Edge ou o Chrome instalado (sem dependências extras) e salva capturas em `docs/capturas/`.

## Design: "o escritório de papel"

A interface se inspira no material de um escritório de contabilidade: papel, livro-razão, pastas com abas e carimbos.

- **Tokens** em `apps/web/src/styles/tokens.css`: cores, tipografia, espaço (grade de 8 px), raios e movimento. Nenhum componente usa cor ou medida solta.
- **Referência** em `/referencia`: botões, campos, carimbos de situação, abas de pasta, tabela livro-razão, mapa de pendências, alertas, estados vazio/carregando/erro e a área do cliente.
- **Contraste conferido por teste**: `tokens.test.ts` lê o CSS e confere 36 pares de texto e fundo em cada tema (AA: 4,5:1 para texto, 3:1 para bordas de campo e células do mapa).

Decisões:

- O ocre do briefing (#B7832F) tem 2,95:1 sobre o papel e reprova como texto. Ele ficou para bordas e marcas; o texto dos carimbos usa #8A5E1A (5,04:1) e a célula cheia do mapa, #946620.
- CSS Modules com variáveis em vez de Tailwind ou biblioteca de componentes: o visual é próprio e os tokens ficam num lugar só.
- Fontes servidas pelo próprio app (`@fontsource`), sem depender do Google Fonts no build nem no navegador do cliente.
- O tema escuro é guardado num cookie, para o servidor já entregar a página no tema certo, sem piscar.
- Itens da área do cliente usam *container queries*: o layout responde à largura da própria lista, não da janela.
- Nada de estilo inline nos componentes, para a política de segurança de conteúdo (CSP) poder ser estrita nas próximas etapas.

## Estrutura

```
apps/web/            aplicação Next.js (painel, área do cliente e landing)
  src/styles/        tokens.css, base.css
  src/components/ui/ componentes do sistema de design
  src/app/referencia página de referência (uso interno)
packages/            banco, filas e regras de negócio (a partir da etapa 2)
scripts/e2e/         roteiros de ponta a ponta no navegador
```

## Licença

[MIT](LICENSE)

---

Feito por **Roberto Belchior** · [Bit & Traço](https://any.bittracos.workers.dev)
