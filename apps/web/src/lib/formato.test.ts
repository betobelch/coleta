import { describe, expect, it } from 'vitest';
import { estadoMaisUrgente } from './estados';
import { cnpj, competenciaCurta, dataCurta, fraseProgresso, nomeCompetencia, valor } from './formato';

describe('formato', () => {
  it('nomeia competências', () => {
    expect(nomeCompetencia('2026-11')).toBe('novembro de 2026');
    expect(nomeCompetencia('2026-03', { comAno: false })).toBe('março');
    expect(competenciaCurta('2026-12')).toBe('dez/2026');
    expect(() => nomeCompetencia('2026-13')).toThrow();
    expect(() => nomeCompetencia('11/2026')).toThrow();
  });

  it('formata datas, valores e CNPJ', () => {
    expect(dataCurta('2026-12-10')).toBe('10/12/2026');
    expect(dataCurta('2026-12-10T14:00:00Z')).toBe('10/12/2026');
    expect(valor(123456)).toBe('R$ 1.234,56');
    expect(valor(0)).toBe('R$ 0,00');
    expect(cnpj('12345678000190')).toBe('12.345.678/0001-90');
    expect(cnpj('123')).toBe('123');
  });

  it('escreve a frase de progresso', () => {
    expect(fraseProgresso(2, 6, '2026-11')).toBe('Faltam 2 de 6 documentos de novembro.');
    expect(fraseProgresso(1, 6, '2026-11')).toBe('Falta 1 de 6 documentos de novembro.');
    expect(fraseProgresso(0, 6, '2026-11')).toBe('Todos os 6 documentos de novembro foram enviados.');
    expect(fraseProgresso(0, 0, '2026-11')).toBe('Nenhum documento pedido em novembro.');
  });
});

describe('estadoMaisUrgente', () => {
  it('escolhe o que exige ação primeiro', () => {
    expect(estadoMaisUrgente(['conferido', 'aguardando', 'atrasado'])).toBe('atrasado');
    expect(estadoMaisUrgente(['conferido', 'devolvido', 'aguardando'])).toBe('devolvido');
    expect(estadoMaisUrgente(['conferido', 'sem_movimento'])).toBe('sem_movimento');
    expect(estadoMaisUrgente([])).toBeNull();
  });
});
