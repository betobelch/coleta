// Situação de um documento pedido numa competência.
export type EstadoDocumento =
  | 'a_receber' // prazo ainda não venceu
  | 'aguardando' // recebido, aguardando conferência
  | 'conferido'
  | 'devolvido' // devolvido ao cliente para correção
  | 'atrasado' // prazo vencido e nada recebido
  | 'sem_movimento'; // cliente informou que não houve movimento

export const ROTULO_ESTADO: Record<EstadoDocumento, string> = {
  a_receber: 'A receber',
  aguardando: 'Aguardando conferência',
  conferido: 'Conferido',
  devolvido: 'Devolvido',
  atrasado: 'Atrasado',
  sem_movimento: 'Sem movimento',
};

/** Família de cor (tinta de carimbo) de cada situação: ver tokens.css. */
export const FAMILIA_ESTADO: Record<EstadoDocumento, 'a-receber' | 'aguardando' | 'conferido' | 'atrasado' | 'sem-movimento'> = {
  a_receber: 'a-receber',
  aguardando: 'aguardando',
  conferido: 'conferido',
  devolvido: 'atrasado',
  atrasado: 'atrasado',
  sem_movimento: 'sem-movimento',
};

/** Ordem de urgência: o que exige ação primeiro. */
export const URGENCIA: EstadoDocumento[] = ['atrasado', 'devolvido', 'aguardando', 'a_receber', 'sem_movimento', 'conferido'];

/** Situação que resume vários documentos: a mais urgente entre eles. */
export function estadoMaisUrgente(estados: EstadoDocumento[]): EstadoDocumento | null {
  for (const e of URGENCIA) if (estados.includes(e)) return e;
  return null;
}
