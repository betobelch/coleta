'use client';

import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react';
import s from './AbasPasta.module.css';

export type Aba = { id: string; rotulo: string; detalhe?: string };

/**
 * Abas de pasta com a folha de conteúdo embaixo. Teclado: setas, Home e End.
 * Para navegação entre páginas (clientes, competências), use AbasLinks.
 */
export function AbasPasta({
  abas,
  ativa,
  onTrocar,
  rotulo,
  children,
}: {
  abas: Aba[];
  ativa: string;
  onTrocar: (id: string) => void;
  rotulo: string;
  children: ReactNode;
}) {
  const base = useId();
  const botoes = useRef<(HTMLButtonElement | null)[]>([]);

  function teclado(e: KeyboardEvent, i: number) {
    const ultimo = abas.length - 1;
    const destino =
      e.key === 'ArrowRight' ? (i === ultimo ? 0 : i + 1)
      : e.key === 'ArrowLeft' ? (i === 0 ? ultimo : i - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? ultimo
      : null;
    if (destino === null) return;
    e.preventDefault();
    onTrocar(abas[destino]!.id);
    botoes.current[destino]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={rotulo} className={s.lista}>
        {abas.map((aba, i) => (
          <button
            key={aba.id}
            ref={(el) => {
              botoes.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${base}-aba-${aba.id}`}
            aria-selected={aba.id === ativa}
            aria-controls={`${base}-folha`}
            tabIndex={aba.id === ativa ? 0 : -1}
            className={s.aba}
            onClick={() => onTrocar(aba.id)}
            onKeyDown={(e) => teclado(e, i)}
          >
            {aba.rotulo}
            {aba.detalhe && <span className={s.detalhe}>{aba.detalhe}</span>}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-folha`} aria-labelledby={`${base}-aba-${ativa}`} className={s.folha} tabIndex={0}>
        {children}
      </div>
    </div>
  );
}

/** Mesmo visual, para links de navegação (marca a página atual com aria-current). */
export function AbasLinks({
  abas,
  rotulo,
  children,
}: {
  abas: (Aba & { href: string; atual?: boolean })[];
  rotulo: string;
  children: ReactNode;
}) {
  return (
    <div>
      <nav aria-label={rotulo} className={s.lista}>
        {abas.map((aba) => (
          <a key={aba.id} href={aba.href} className={s.aba} aria-current={aba.atual ? 'page' : undefined}>
            {aba.rotulo}
            {aba.detalhe && <span className={s.detalhe}>{aba.detalhe}</span>}
          </a>
        ))}
      </nav>
      <div className={s.folha}>{children}</div>
    </div>
  );
}
