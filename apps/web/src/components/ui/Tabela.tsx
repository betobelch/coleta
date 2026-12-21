import type { ReactNode, TdHTMLAttributes, ThHTMLAttributes } from 'react';
import { cx } from '@/lib/cx';
import s from './Tabela.module.css';

export function Tabela({ legenda, rotulo, children }: { legenda?: ReactNode; rotulo?: string; children: ReactNode }) {
  // A área rola de lado em telas estreitas: precisa de foco e nome para o teclado alcançá-la.
  const nome = rotulo ?? (typeof legenda === 'string' ? legenda : 'Tabela');
  return (
    <div className={s.rolagem} role="region" aria-label={nome} tabIndex={0}>
      <table className={s.tabela}>
        {legenda && <caption className={s.legenda}>{legenda}</caption>}
        {children}
      </table>
    </div>
  );
}

type Coluna = { numero?: boolean; secundario?: boolean; arquivo?: boolean };

export function Th({ numero, className, ...resto }: Coluna & ThHTMLAttributes<HTMLTableCellElement>) {
  return <th scope="col" className={cx(s.th, numero && s.numero, className)} {...resto} />;
}

export function Td({ numero, secundario, arquivo, className, ...resto }: Coluna & TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cx(s.td, numero && s.numero, secundario && s.secundario, arquivo && s.arquivo, className)} {...resto} />;
}

export function LinhaTotal({ children }: { children: ReactNode }) {
  return <tr className={s.total}>{children}</tr>;
}
