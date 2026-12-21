'use client';

import { useState } from 'react';
import { AbasPasta } from '@/components/ui/AbasPasta';
import { Carimbo } from '@/components/ui/Carimbo';
import { Tabela, Td, Th } from '@/components/ui/Tabela';

const COMPETENCIAS = [
  { id: '2026-11', rotulo: 'Novembro', detalhe: '2026', pendentes: 3, prazoMes: '12/2026' },
  { id: '2026-10', rotulo: 'Outubro', detalhe: '2026', pendentes: 0, prazoMes: '11/2026' },
  { id: '2026-09', rotulo: 'Setembro', detalhe: '2026', pendentes: 0, prazoMes: '10/2026' },
];

export function AbasDemo() {
  const [ativa, setAtiva] = useState('2026-11');
  const atual = COMPETENCIAS.find((c) => c.id === ativa)!;
  return (
    <AbasPasta rotulo="Competências da Padaria Grão Exemplo" abas={COMPETENCIAS} ativa={ativa} onTrocar={setAtiva}>
      <Tabela legenda={`Competência de ${atual.rotulo.toLowerCase()} de ${atual.detalhe}`}>
        <thead>
          <tr>
            <Th>Documento</Th>
            <Th numero>Prazo</Th>
            <Th>Situação</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td>Extrato do Banco A</Td>
            <Td numero>05/{atual.prazoMes}</Td>
            <Td><Carimbo estado="conferido" /></Td>
          </tr>
          <tr>
            <Td>Extrato do Banco B</Td>
            <Td numero>05/{atual.prazoMes}</Td>
            <Td><Carimbo estado={atual.pendentes ? 'atrasado' : 'conferido'} /></Td>
          </tr>
          <tr>
            <Td>Notas fiscais de entrada</Td>
            <Td numero>08/{atual.prazoMes}</Td>
            <Td><Carimbo estado={atual.pendentes ? 'aguardando' : 'conferido'} /></Td>
          </tr>
        </tbody>
      </Tabela>
    </AbasPasta>
  );
}
