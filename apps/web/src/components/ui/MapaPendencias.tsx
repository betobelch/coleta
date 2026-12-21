import { cx } from '@/lib/cx';
import { ROTULO_ESTADO, URGENCIA, estadoMaisUrgente, type EstadoDocumento } from '@/lib/estados';
import { Carimbo } from './Carimbo';
import s from './MapaPendencias.module.css';

export type LinhaMapa = {
  id: string;
  cliente: string;
  responsavel?: string;
  documentos: { nome: string; estado: EstadoDocumento }[];
};

const ORDEM_LEGENDA: EstadoDocumento[] = ['atrasado', 'devolvido', 'aguardando', 'a_receber', 'sem_movimento', 'conferido'];

/** Clientes com algo urgente primeiro; empate pelo nome. */
export function ordenarPorUrgencia(linhas: LinhaMapa[]): LinhaMapa[] {
  const peso = (l: LinhaMapa) => {
    const e = estadoMaisUrgente(l.documentos.map((d) => d.estado));
    return e ? URGENCIA.indexOf(e) : URGENCIA.length;
  };
  return [...linhas].sort((a, b) => peso(a) - peso(b) || a.cliente.localeCompare(b.cliente, 'pt-BR'));
}

const resolvido = (e: EstadoDocumento) => e === 'conferido' || e === 'sem_movimento';

export function MapaPendencias({ linhas, legenda }: { linhas: LinhaMapa[]; legenda: string }) {
  const ordenadas = ordenarPorUrgencia(linhas);
  const contagem = Object.fromEntries(ORDEM_LEGENDA.map((e) => [e, 0])) as Record<EstadoDocumento, number>;
  for (const l of linhas) for (const d of l.documentos) contagem[d.estado] += 1;

  return (
    <div>
      <div className={s.rolagem} role="region" aria-label={legenda} tabIndex={0}>
        <table className={s.mapa}>
          <caption className="visualmente-oculto">{legenda}</caption>
          <thead>
            <tr>
              <th scope="col" className={s.th}>Cliente</th>
              <th scope="col" className={s.th}>Documentos</th>
              <th scope="col" className={cx(s.th, s.numero)}>Resolvidos</th>
              <th scope="col" className={s.th}>Situação</th>
            </tr>
          </thead>
          <tbody>
            {ordenadas.map((l) => {
              const urgente = estadoMaisUrgente(l.documentos.map((d) => d.estado));
              const feitos = l.documentos.filter((d) => resolvido(d.estado)).length;
              return (
                <tr key={l.id}>
                  <th scope="row" className={s.td}>
                    <span className={s.cliente}>{l.cliente}</span>
                    {l.responsavel && <span className={s.responsavel}>{l.responsavel}</span>}
                  </th>
                  <td className={s.td}>
                    <ul className={s.celulas}>
                      {l.documentos.map((d) => {
                        const rotulo = `${d.nome}: ${ROTULO_ESTADO[d.estado]}`;
                        return <li key={d.nome} className={cx(s.celula, s[d.estado])} title={rotulo} aria-label={rotulo} />;
                      })}
                    </ul>
                  </td>
                  <td className={cx(s.td, s.numero)}>
                    {feitos}/{l.documentos.length}
                  </td>
                  <td className={s.td}>
                    {urgente && <Carimbo estado={feitos === l.documentos.length ? 'conferido' : urgente} texto={feitos === l.documentos.length ? 'Em dia' : undefined} />}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <ul className={s.legenda} aria-label="Legenda">
        {ORDEM_LEGENDA.map((e) => (
          <li key={e} className={s.itemLegenda}>
            <span className={cx(s.celula, s[e])} aria-hidden="true" />
            {ROTULO_ESTADO[e]} <span className={s.contagem}>{contagem[e]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
