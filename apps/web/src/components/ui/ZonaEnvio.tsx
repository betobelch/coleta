'use client';

import { Camera, FileArrowUp, Files } from '@phosphor-icons/react';
import { useId, useRef, useState, type DragEvent } from 'react';
import { cx } from '@/lib/cx';
import { classesBotao } from './Botao';
import s from './ZonaEnvio.module.css';

function tamanho(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} MB`;
}

/** Só a interface: escolhe e lista os arquivos. O envio com retomada chega na etapa 4. */
export function ZonaEnvio({ aceita = 'application/pdf,image/*' }: { aceita?: string }) {
  const id = useId();
  const [arrastando, setArrastando] = useState(false);
  const [arquivos, setArquivos] = useState<File[]>([]);
  const contador = useRef(0);

  const adicionar = (lista: FileList | null) => {
    if (lista?.length) setArquivos((a) => [...a, ...Array.from(lista)]);
  };

  const soltar = (e: DragEvent) => {
    e.preventDefault();
    contador.current = 0;
    setArrastando(false);
    adicionar(e.dataTransfer.files);
  };

  return (
    <div
      className={cx(s.zona, arrastando && s.arrastando)}
      onDragEnter={(e) => {
        e.preventDefault();
        contador.current += 1;
        setArrastando(true);
      }}
      onDragOver={(e) => e.preventDefault()}
      onDragLeave={() => {
        contador.current -= 1;
        if (contador.current <= 0) setArrastando(false);
      }}
      onDrop={soltar}
    >
      <p className={s.titulo}>
        <FileArrowUp size={22} aria-hidden="true" />
        Arraste os arquivos para cá
      </p>
      <p className={s.dica}>PDF, foto ou planilha, até 25 MB cada. Pode mandar vários de uma vez.</p>
      <div className={s.botoes}>
        <label htmlFor={`${id}-arquivos`} className={classesBotao({ variante: 'secundario' })}>
          <Files size={18} aria-hidden="true" /> Escolher arquivos
        </label>
        <input
          id={`${id}-arquivos`}
          type="file"
          multiple
          accept={aceita}
          className="visualmente-oculto"
          onChange={(e) => adicionar(e.target.files)}
        />
        <label htmlFor={`${id}-camera`} className={classesBotao({ variante: 'secundario' })}>
          <Camera size={18} aria-hidden="true" /> Tirar foto
        </label>
        <input
          id={`${id}-camera`}
          type="file"
          accept="image/*"
          capture="environment"
          className="visualmente-oculto"
          onChange={(e) => adicionar(e.target.files)}
        />
      </div>
      {arquivos.length > 0 && (
        <ul className={s.arquivos} aria-label="Arquivos escolhidos">
          {arquivos.map((a, i) => (
            <li key={`${a.name}-${i}`} className={s.arquivo}>
              <span className={s.nomeArquivo}>{a.name}</span>
              <span className={s.tamanho}>{tamanho(a.size)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
