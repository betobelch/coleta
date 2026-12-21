'use client';

import { Moon, Sun } from '@phosphor-icons/react';
import { useState } from 'react';
import { Botao } from './Botao';

export type Tema = 'claro' | 'escuro';

/** Alterna claro/escuro. A escolha vai num cookie para o servidor já renderizar no tema certo. */
export function AlternarTema({ inicial }: { inicial: Tema }) {
  const [tema, setTema] = useState<Tema>(inicial);
  const trocar = () => {
    const novo: Tema = tema === 'claro' ? 'escuro' : 'claro';
    document.documentElement.dataset.tema = novo;
    document.cookie = `tema=${novo}; path=/; max-age=31536000; samesite=lax`;
    setTema(novo);
  };
  return (
    <Botao
      variante="discreto"
      onClick={trocar}
      aria-pressed={tema === 'escuro'}
      icone={tema === 'claro' ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
    >
      Modo escuro
    </Botao>
  );
}
