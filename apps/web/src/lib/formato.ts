// Formatação no padrão brasileiro: datas, competências, valores e CNPJ.

const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

/** "2026-11" → "novembro de 2026" (ou só "novembro"). */
export function nomeCompetencia(competencia: string, { comAno = true } = {}): string {
  const m = /^(\d{4})-(\d{2})$/.exec(competencia);
  if (!m) throw new Error(`competência inválida: ${competencia}`);
  const mes = MESES[Number(m[2]) - 1];
  if (!mes) throw new Error(`competência inválida: ${competencia}`);
  return comAno ? `${mes} de ${m[1]}` : mes;
}

/** "2026-11" → "nov/2026", para abas e tabelas. */
export function competenciaCurta(competencia: string): string {
  return `${nomeCompetencia(competencia, { comAno: false }).slice(0, 3)}/${competencia.slice(0, 4)}`;
}

/** Data ISO (AAAA-MM-DD) → "10/12/2026". */
export function dataCurta(iso: string): string {
  const [a, m, d] = iso.slice(0, 10).split('-');
  return `${d}/${m}/${a}`;
}

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** Centavos → "R$ 1.234,56". Valores sempre em centavos inteiros. */
export function valor(centavos: number): string {
  return moeda.format(centavos / 100).replace(/\u00a0/g, ' ');
}

/** "12345678000190" → "12.345.678/0001-90". Não valida dígitos. */
export function cnpj(digitos: string): string {
  const d = digitos.replace(/\D/g, '');
  if (d.length !== 14) return digitos;
  return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`;
}

/** Frase de progresso da área do cliente. */
export function fraseProgresso(faltam: number, total: number, competencia: string): string {
  const mes = nomeCompetencia(competencia, { comAno: false });
  if (total === 0) return `Nenhum documento pedido em ${mes}.`;
  if (faltam === 0) return `Todos os ${total} documentos de ${mes} foram enviados.`;
  if (faltam === 1) return `Falta 1 de ${total} documentos de ${mes}.`;
  return `Faltam ${faltam} de ${total} documentos de ${mes}.`;
}
