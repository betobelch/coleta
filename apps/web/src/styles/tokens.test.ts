import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { contraste } from '@/lib/contraste';

// Lê os tokens direto do CSS: o teste falha se alguém trocar uma cor e quebrar o contraste.
const css = readFileSync(path.join(import.meta.dirname, 'tokens.css'), 'utf8');

function bloco(seletor: string): Record<string, string> {
  const inicio = css.indexOf(`${seletor} {`);
  if (inicio < 0) throw new Error(`bloco ${seletor} não encontrado`);
  const fim = css.indexOf('\n}', inicio);
  const vars: Record<string, string> = {};
  for (const m of css.slice(inicio, fim).matchAll(/(--[\w-]+):\s*([^;]+);/g)) {
    vars[m[1]!] = m[2]!.trim();
  }
  return vars;
}

const claro = bloco(':root');
const temas = {
  claro,
  escuro: { ...claro, ...bloco(":root[data-tema='escuro']") },
};

const ESTADOS = ['conferido', 'aguardando', 'atrasado', 'sem-movimento'] as const;

// [texto, fundo, mínimo]. 4.5 = texto comum; 3 = borda de campo e marcas gráficas.
const PARES: [string, string, number][] = [
  ['--cor-tinta', '--cor-papel', 4.5],
  ['--cor-tinta', '--cor-superficie', 4.5],
  ['--cor-tinta', '--cor-superficie-2', 4.5],
  ['--cor-tinta-2', '--cor-papel', 4.5],
  ['--cor-tinta-2', '--cor-superficie', 4.5],
  ['--cor-tinta-2', '--cor-superficie-2', 4.5],
  ['--cor-tinta-3', '--cor-papel', 4.5],
  ['--cor-tinta-3', '--cor-superficie', 4.5],
  ['--cor-acao', '--cor-superficie', 4.5],
  ['--cor-acao', '--cor-papel', 4.5],
  ['--cor-sobre-acao', '--cor-acao', 4.5],
  ['--cor-sobre-acao', '--cor-acao-forte', 4.5],
  ['--cor-borda-campo', '--cor-superficie', 3],
  ['--cor-borda-campo', '--cor-papel', 3],
  ['--cor-foco', '--cor-superficie', 3],
  ['--cor-a-receber-texto', '--cor-superficie', 4.5],
  ...ESTADOS.flatMap((e): [string, string, number][] => [
    [`--cor-${e}-texto`, '--cor-superficie', 4.5],
    [`--cor-${e}-texto`, '--cor-papel', 4.5],
    [`--cor-${e}-texto`, `--cor-${e}-fundo`, 4.5],
    [`--cor-${e}-sobre`, `--cor-${e}-cheio`, 4.5],
    // A célula cheia do mapa precisa se destacar do papel (marca gráfica).
    [`--cor-${e}-cheio`, '--cor-superficie', 3],
  ]),
];

describe.each(Object.entries(temas))('contraste no tema %s', (_nome, vars) => {
  it.each(PARES)('%s sobre %s ≥ %s', (texto, fundo, minimo) => {
    const a = vars[texto];
    const b = vars[fundo];
    expect(a, texto).toMatch(/^#[0-9a-f]{6}$/i);
    expect(b, fundo).toMatch(/^#[0-9a-f]{6}$/i);
    expect(contraste(a!, b!)).toBeGreaterThanOrEqual(minimo);
  });
});

describe('contraste()', () => {
  it('bate com os valores de referência da WCAG', () => {
    expect(contraste('#000000', '#ffffff')).toBeCloseTo(21, 1);
    expect(contraste('#ffffff', '#ffffff')).toBeCloseTo(1, 5);
    expect(contraste('#767676', '#ffffff')).toBeCloseTo(4.54, 2);
  });
});
