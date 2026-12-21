import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { CaretDown } from '@phosphor-icons/react/dist/ssr';
import { cx } from '@/lib/cx';
import s from './Campo.module.css';

type Base = {
  rotulo: string;
  dica?: ReactNode;
  erro?: string;
  opcional?: boolean;
  /** Fonte mono com algarismos tabulares (CNPJ, valores, datas). */
  numero?: boolean;
};

function Moldura({
  id,
  rotulo,
  dica,
  erro,
  opcional,
  children,
}: Base & { id: string; children: ReactNode }) {
  return (
    <div className={s.campo}>
      <label htmlFor={id} className={s.rotulo}>
        {rotulo}
        {opcional && <span className={s.opcional}> (opcional)</span>}
      </label>
      {children}
      {erro ? (
        <p id={`${id}-erro`} className={s.erro}>
          {erro}
        </p>
      ) : dica ? (
        <p id={`${id}-dica`} className={s.dica}>
          {dica}
        </p>
      ) : null}
    </div>
  );
}

function ariaDe(id: string, { erro, dica }: Pick<Base, 'erro' | 'dica'>) {
  return {
    'aria-invalid': erro ? true : undefined,
    'aria-describedby': erro ? `${id}-erro` : dica ? `${id}-dica` : undefined,
  } as const;
}

export function CampoTexto({
  rotulo,
  dica,
  erro,
  opcional,
  numero,
  id,
  className,
  ...resto
}: Base & InputHTMLAttributes<HTMLInputElement>) {
  const auto = useId();
  const campoId = id ?? auto;
  return (
    <Moldura id={campoId} rotulo={rotulo} dica={dica} erro={erro} opcional={opcional}>
      <input
        id={campoId}
        className={cx(s.controle, numero && s.numero, className)}
        {...ariaDe(campoId, { erro, dica })}
        {...resto}
      />
    </Moldura>
  );
}

export function CampoSelecao({
  rotulo,
  dica,
  erro,
  opcional,
  id,
  className,
  children,
  ...resto
}: Base & SelectHTMLAttributes<HTMLSelectElement>) {
  const auto = useId();
  const campoId = id ?? auto;
  return (
    <Moldura id={campoId} rotulo={rotulo} dica={dica} erro={erro} opcional={opcional}>
      <span className={s.selecao}>
        <select id={campoId} className={cx(s.controle, className)} {...ariaDe(campoId, { erro, dica })} {...resto}>
          {children}
        </select>
        <CaretDown className={s.seta} size={14} aria-hidden="true" />
      </span>
    </Moldura>
  );
}

export function CampoAreaTexto({
  rotulo,
  dica,
  erro,
  opcional,
  id,
  className,
  ...resto
}: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const auto = useId();
  const campoId = id ?? auto;
  return (
    <Moldura id={campoId} rotulo={rotulo} dica={dica} erro={erro} opcional={opcional}>
      <textarea id={campoId} className={cx(s.controle, className)} {...ariaDe(campoId, { erro, dica })} {...resto} />
    </Moldura>
  );
}

type PropsEscolha = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  rotulo: ReactNode;
  descricao?: ReactNode;
};

function Escolha({ tipo, rotulo, descricao, ...resto }: PropsEscolha & { tipo: 'checkbox' | 'radio' }) {
  return (
    <label className={s.escolha}>
      <input type={tipo} {...resto} />
      <span className={s.escolhaTexto}>
        <span>{rotulo}</span>
        {descricao && <span className={s.dica}>{descricao}</span>}
      </span>
    </label>
  );
}

export const CaixaSelecao = (p: PropsEscolha) => <Escolha tipo="checkbox" {...p} />;
export const Opcao = (p: PropsEscolha) => <Escolha tipo="radio" {...p} />;
