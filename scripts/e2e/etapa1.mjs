// Roteiro da etapa 1, no navegador de verdade, contra o servidor em E2E_BASE (npm run build && npm start).
// Confere a referência de componentes em 1280, 768 e 375 px, nos temas claro e escuro: acessibilidade (axe),
// erros no console, rolagem horizontal, teclado nas abas e troca de tema. Salva capturas em docs/capturas.
import fs from 'node:fs';
import path from 'node:path';
import { abrirNavegador, espera } from './navegador.mjs';

const BASE = process.env.E2E_BASE ?? 'http://127.0.0.1:3200';
const RAIZ = path.resolve(import.meta.dirname, '../..');
const OUT = path.join(RAIZ, 'docs/capturas');
fs.mkdirSync(OUT, { recursive: true });
const AXE = fs.readFileSync(path.join(RAIZ, 'node_modules/axe-core/axe.min.js'), 'utf8');

const b = await abrirNavegador({ base: BASE });
const erros = [];
b.ouvir('Runtime.exceptionThrown', (p) => erros.push(p.exceptionDetails?.exception?.description ?? p.exceptionDetails?.text));
b.ouvir('Log.entryAdded', ({ entry }) => entry.level === 'error' && erros.push(`${entry.text} ${entry.url ?? ''}`));
b.ouvir('Runtime.consoleAPICalled', (p) => p.type === 'error' && erros.push(p.args.map((a) => a.value ?? a.description).join(' ')));

const resultados = [];
const ok = (nome, cond, extra = '') => {
  resultados.push({ nome, ok: Boolean(cond) });
  console.log(`${cond ? '✓' : '✗'} ${nome}${extra ? ` (${extra})` : ''}`);
};

async function definirTema(tema) {
  await b.enviar('Network.enable');
  await b.enviar('Network.setCookie', { name: 'tema', value: tema, url: BASE });
}

async function auditar(rotulo) {
  await b.avaliar(AXE);
  const r = await b.avaliar(`axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } })
    .then((r) => r.violations.map((v) => ({ id: v.id, n: v.nodes.length, alvo: v.nodes[0]?.target?.join(' ') })))`);
  ok(`axe sem violações WCAG A/AA (${rotulo})`, r.length === 0, r.map((v) => `${v.id}×${v.n} em ${v.alvo}`).join('; '));
}

const larguras = [
  { width: 1280, height: 900, nome: 'computador' },
  { width: 768, height: 1024, nome: 'tablet' },
  { width: 375, height: 812, nome: 'celular', mobile: true },
];

for (const tema of ['claro', 'escuro']) {
  await definirTema(tema);
  for (const l of larguras) {
    await b.tamanho({ width: l.width, height: l.height, mobile: Boolean(l.mobile) });
    await b.navegar('/referencia');
    const temaAplicado = await b.avaliar('document.documentElement.dataset.tema');
    ok(`tema ${tema} aplicado pelo servidor (${l.nome})`, temaAplicado === tema, temaAplicado);
    const largura = await b.avaliar('[document.documentElement.scrollWidth, window.innerWidth]');
    ok(`sem rolagem horizontal (${l.nome}, ${tema})`, largura[0] <= largura[1], `${largura[0]} de ${largura[1]} px`);
    if (l.nome !== 'tablet') await auditar(`${l.nome}, ${tema}`);
    const { buffer } = await b.capturar({ width: l.width });
    fs.writeFileSync(path.join(OUT, `referencia-${l.nome}-${tema}.png`), buffer);
  }
}

// Fontes carregadas (Newsreader, Plex Sans, Plex Mono)
await definirTema('claro');
await b.tamanho({ width: 1280, height: 900 });
await b.navegar('/referencia');
const fontes = await b.avaliar(`['Newsreader', 'IBM Plex Sans', 'IBM Plex Mono'].map((f) => document.fonts.check((f === 'Newsreader' ? '500 ' : '') + '16px "' + f + '"'))`);
ok('fontes do projeto carregadas', fontes.every(Boolean), JSON.stringify(fontes));

// Teclado nas abas de pasta: seta para a direita troca a aba e move o foco
await b.avaliar(`document.querySelector('[role=tab][aria-selected=true]').focus()`);
await b.enviar('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 });
await b.enviar('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 });
await espera(150);
const aba = await b.avaliar(`[document.querySelector('[role=tab][aria-selected=true]').textContent, document.activeElement.textContent, document.querySelector('[role=tabpanel] caption').textContent]`);
ok('seta → troca a aba e leva o foco', aba[0].startsWith('Outubro') && aba[1].startsWith('Outubro'), aba.join(' | '));
ok('folha mostra a competência escolhida', aba[2].includes('outubro'), aba[2]);

// Troca de tema pelo botão: muda na hora e grava o cookie
await b.avaliar(`[...document.querySelectorAll('button')].find((x) => x.textContent.includes('Modo escuro')).click()`);
await espera(100);
const depois = await b.avaliar(`[document.documentElement.dataset.tema, document.cookie]`);
ok('botão de tema troca para escuro e grava o cookie', depois[0] === 'escuro' && depois[1].includes('tema=escuro'), depois.join(' | '));

// Página inicial provisória
await b.navegar('/');
ok('página inicial abre', (await b.avaliar('document.querySelector("h1")?.textContent ?? ""')).length > 10);

ok('nenhum erro no console', erros.length === 0, erros.slice(0, 3).join(' || '));

await b.fechar();
const falhas = resultados.filter((r) => !r.ok);
console.log(`\n${resultados.length - falhas.length}/${resultados.length} verificações passaram.`);
process.exit(falhas.length ? 1 : 0);
