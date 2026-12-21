import { UploadSimple } from '@phosphor-icons/react/dist/ssr';
import { cx } from '@/lib/cx';
import type { EstadoDocumento } from '@/lib/estados';
import { dataCurta } from '@/lib/formato';
import { Botao } from './Botao';
import { Carimbo } from './Carimbo';
import s from './ItemDocumento.module.css';

export type DocumentoCliente = {
  nome: string;
  descricao?: string;
  obrigatorio: boolean;
  prazo: string; // AAAA-MM-DD
  estado: EstadoDocumento;
  arquivo?: string; // nome do arquivo já enviado
  motivoDevolucao?: string;
};

const ROTULO_CLIENTE: Partial<Record<EstadoDocumento, string>> = {
  aguardando: 'Recebido',
  conferido: 'Recebido',
  devolvido: 'Precisa corrigir',
  atrasado: 'Atrasado',
  a_receber: 'Falta enviar',
  sem_movimento: 'Sem movimento',
};

/** Linha da lista de conferência que o cliente vê. Só apresentação: o envio fica para a etapa 4. */
export function ItemDocumento({ doc }: { doc: DocumentoCliente }) {
  const pendente = doc.estado === 'a_receber' || doc.estado === 'atrasado' || doc.estado === 'devolvido';
  return (
    <li className={s.item}>
      <div className={s.topo}>
        <div>
          <p className={s.nome}>
            {doc.nome}
            {!doc.obrigatorio && <span className={s.obrigatorio}> (se houver)</span>}
          </p>
          {doc.descricao && <p className={s.descricao}>{doc.descricao}</p>}
          <p className={cx(s.prazo, doc.estado === 'atrasado' && s.prazoVencido)}>
            {doc.estado === 'atrasado' ? 'Prazo venceu em ' : 'Enviar até '}
            <span className="numero">{dataCurta(doc.prazo)}</span>
          </p>
        </div>
        {/* No cliente, "aguardando" e "conferido" aparecem só como recebido: a conferência é interna. */}
        <Carimbo estado={doc.estado === 'aguardando' ? 'conferido' : doc.estado} texto={ROTULO_CLIENTE[doc.estado]} />
      </div>
      {doc.motivoDevolucao && (
        <p className={s.motivo}>
          <strong>Motivo da devolução:</strong> {doc.motivoDevolucao}
        </p>
      )}
      {doc.arquivo && !pendente && <p className={s.arquivo}>{doc.arquivo}</p>}
      {pendente && (
        <div className={s.acoes}>
          <Botao variante="primario" grande larguraTotal className={s.botaoEnvio} icone={<UploadSimple size={20} aria-hidden="true" />}>
            {doc.estado === 'devolvido' ? 'Enviar arquivo corrigido' : 'Enviar arquivo'}
          </Botao>
          {doc.estado !== 'devolvido' && (
            <button type="button" className={s.semMovimento}>
              Não tive movimento neste mês
            </button>
          )}
        </div>
      )}
    </li>
  );
}
