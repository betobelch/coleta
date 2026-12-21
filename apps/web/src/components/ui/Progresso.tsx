import { cx } from '@/lib/cx';
import { fraseProgresso } from '@/lib/formato';
import s from './Progresso.module.css';

export function Progresso({ enviados, total, competencia }: { enviados: number; total: number; competencia: string }) {
  const frase = fraseProgresso(total - enviados, total, competencia);
  return (
    <div className={s.progresso}>
      <p className={s.frase}>{frase}</p>
      <div
        className={s.marcas}
        role="progressbar"
        aria-label="Documentos enviados"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={enviados}
        aria-valuetext={frase}
      >
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={cx(s.marca, i < enviados && s.feita)} />
        ))}
      </div>
    </div>
  );
}
