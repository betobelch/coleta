import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '@/lib/cx';
import s from './Botao.module.css';

export type VarianteBotao = 'primario' | 'secundario' | 'discreto' | 'perigo';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: VarianteBotao;
  grande?: boolean;
  larguraTotal?: boolean;
  carregando?: boolean;
  icone?: ReactNode;
};

export function classesBotao({
  variante = 'secundario',
  grande,
  larguraTotal,
}: Pick<Props, 'variante' | 'grande' | 'larguraTotal'>) {
  return cx(s.botao, s[variante], grande && s.grande, larguraTotal && s.larguraTotal);
}

export function Botao({
  variante = 'secundario',
  grande,
  larguraTotal,
  carregando,
  icone,
  children,
  className,
  disabled,
  type = 'button',
  ...resto
}: Props) {
  return (
    <button
      type={type}
      className={cx(classesBotao({ variante, grande, larguraTotal }), className)}
      disabled={disabled || carregando}
      aria-busy={carregando || undefined}
      {...resto}
    >
      {carregando ? <span className={s.giro} aria-hidden="true" /> : icone}
      {children}
    </button>
  );
}
