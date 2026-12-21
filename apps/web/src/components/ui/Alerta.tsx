import { CheckCircle, Info, Warning, WarningOctagon } from '@phosphor-icons/react/dist/ssr';
import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import s from './Alerta.module.css';

export type TipoAlerta = 'info' | 'sucesso' | 'atencao' | 'erro';

const ICONE = { info: Info, sucesso: CheckCircle, atencao: Warning, erro: WarningOctagon };

export function Alerta({
  tipo = 'info',
  titulo,
  children,
  acao,
}: {
  tipo?: TipoAlerta;
  titulo?: string;
  children?: ReactNode;
  acao?: ReactNode;
}) {
  const Icone = ICONE[tipo];
  return (
    <div className={cx(s.alerta, s[tipo])} role={tipo === 'erro' ? 'alert' : 'status'}>
      <Icone className={s.icone} size={18} aria-hidden="true" />
      <div>
        {titulo && <p className={s.titulo}>{titulo}</p>}
        {children && <div className={s.texto}>{children}</div>}
      </div>
      {acao && <div className={s.acao}>{acao}</div>}
    </div>
  );
}
