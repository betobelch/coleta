import { cx } from '@/lib/cx';
import { FAMILIA_ESTADO, ROTULO_ESTADO, type EstadoDocumento } from '@/lib/estados';
import s from './Carimbo.module.css';

export function Carimbo({
  estado,
  texto,
  grande,
}: {
  estado: EstadoDocumento;
  /** Texto no lugar do rótulo padrão (ex.: "Devolvido: ilegível"). */
  texto?: string;
  grande?: boolean;
}) {
  return (
    <span className={cx(s.carimbo, s[FAMILIA_ESTADO[estado]], grande && s.grande)}>
      {texto ?? ROTULO_ESTADO[estado]}
    </span>
  );
}
