import { FolderOpen, WarningOctagon } from '@phosphor-icons/react/dist/ssr';
import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import s from './Estados.module.css';

type Props = { titulo: string; children?: ReactNode; acoes?: ReactNode; icone?: ReactNode };

export function EstadoVazio({ titulo, children, acoes, icone }: Props) {
  return (
    <div className={s.estado}>
      <span className={s.icone} aria-hidden="true">
        {icone ?? <FolderOpen size={24} />}
      </span>
      <div>
        <p className={s.titulo}>{titulo}</p>
        {children && <div className={s.texto}>{children}</div>}
        {acoes && <div className={s.acoes}>{acoes}</div>}
      </div>
    </div>
  );
}

export function EstadoErro({ titulo, children, acoes }: Omit<Props, 'icone'>) {
  return (
    <div className={cx(s.estado, s.erro)} role="alert">
      <span className={s.icone} aria-hidden="true">
        <WarningOctagon size={24} />
      </span>
      <div>
        <p className={s.titulo}>{titulo}</p>
        {children && <div className={s.texto}>{children}</div>}
        {acoes && <div className={s.acoes}>{acoes}</div>}
      </div>
    </div>
  );
}

/** Esqueleto de carregamento. Larguras variadas para lembrar linhas de texto. */
export function Carregando({ linhas = 4, rotulo = 'Carregando' }: { linhas?: number; rotulo?: string }) {
  return (
    <div className={s.esqueleto} role="status" aria-live="polite">
      <span className="visualmente-oculto">{rotulo}…</span>
      {Array.from({ length: linhas }, (_, i) => (
        <span key={i} className={s.linhaEsqueleto} aria-hidden="true" />
      ))}
    </div>
  );
}
