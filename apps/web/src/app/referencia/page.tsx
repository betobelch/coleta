import { ArrowClockwise, Plus, Trash } from '@phosphor-icons/react/dist/ssr';
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import type { ReactNode } from 'react';
import { Alerta } from '@/components/ui/Alerta';
import { AlternarTema } from '@/components/ui/AlternarTema';
import { Botao } from '@/components/ui/Botao';
import { CaixaSelecao, CampoAreaTexto, CampoSelecao, CampoTexto, Opcao } from '@/components/ui/Campo';
import { Carimbo } from '@/components/ui/Carimbo';
import { Carregando, EstadoErro, EstadoVazio } from '@/components/ui/Estados';
import { ItemDocumento } from '@/components/ui/ItemDocumento';
import { MapaPendencias } from '@/components/ui/MapaPendencias';
import { Progresso } from '@/components/ui/Progresso';
import { LinhaTotal, Tabela, Td, Th } from '@/components/ui/Tabela';
import { ZonaEnvio } from '@/components/ui/ZonaEnvio';
import type { EstadoDocumento } from '@/lib/estados';
import { cnpj, dataCurta, nomeCompetencia, valor } from '@/lib/formato';
import { AbasDemo } from './AbasDemo';
import { COMPETENCIA, DOCUMENTOS_CLIENTE, MAPA, RECEBIDOS } from './exemplos';
import s from './referencia.module.css';

export const metadata: Metadata = {
  title: 'Referência de componentes',
  robots: { index: false, follow: false },
};

const SECOES = [
  ['cores', 'Cores'],
  ['tipografia', 'Tipografia'],
  ['espaco', 'Espaço e forma'],
  ['botoes', 'Botões'],
  ['campos', 'Campos'],
  ['carimbos', 'Carimbos de situação'],
  ['abas', 'Abas de pasta'],
  ['tabela', 'Tabela livro-razão'],
  ['mapa', 'Mapa de pendências'],
  ['alertas', 'Alertas'],
  ['estados', 'Vazio, carregando e erro'],
  ['cliente', 'Área do cliente'],
] as const;

const CORES: [string, string][] = [
  ['papel', 'Fundo da página'],
  ['superficie', 'Folhas de conteúdo'],
  ['superficie-2', 'Destaque, cabeçalhos'],
  ['linha', 'Régua de 1 px'],
  ['borda-campo', 'Borda de campos'],
  ['tinta', 'Texto principal'],
  ['tinta-2', 'Texto secundário'],
  ['tinta-3', 'Metadados'],
  ['acao', 'Ação (com parcimônia)'],
];

const ESTADOS_COR: [string, string][] = [
  ['conferido', 'Recebido e conferido'],
  ['aguardando', 'Aguardando conferência'],
  ['atrasado', 'Pendente ou atrasado'],
  ['sem-movimento', 'Sem movimento'],
];

const TODOS_ESTADOS: EstadoDocumento[] = ['a_receber', 'aguardando', 'conferido', 'devolvido', 'atrasado', 'sem_movimento'];

function Secao({ id, titulo, descricao, children }: { id: string; titulo: string; descricao?: string; children: ReactNode }) {
  return (
    <section id={id} className={s.secao} aria-labelledby={`${id}-titulo`}>
      <h2 id={`${id}-titulo`} className={s.tituloSecao}>
        {titulo}
      </h2>
      {descricao && <p className={s.descricao}>{descricao}</p>}
      <div className={s.conteudo}>{children}</div>
    </section>
  );
}

export default async function Referencia() {
  const tema = (await cookies()).get('tema')?.value === 'escuro' ? 'escuro' : 'claro';
  const total = RECEBIDOS.reduce((t, r) => t + r.valor, 0);
  const enviados = DOCUMENTOS_CLIENTE.filter((d) => d.estado === 'conferido' || d.estado === 'aguardando').length;

  return (
    <div className={s.pagina}>
      <header className={s.cabecalho}>
        <div>
          <p className={s.marca}>Coleta · uso interno</p>
          <h1>Referência de componentes</h1>
          <p className={s.descricao}>
            Tokens e componentes do conceito “escritório de papel”. Tudo aqui usa as variáveis de{' '}
            <code>styles/tokens.css</code>; os dados são fictícios.
          </p>
        </div>
        <AlternarTema inicial={tema} />
      </header>

      <div className={s.corpo}>
        <nav className={s.indice} aria-label="Seções">
          <ol>
            {SECOES.map(([id, nome]) => (
              <li key={id}>
                <a href={`#${id}`}>{nome}</a>
              </li>
            ))}
          </ol>
        </nav>

        <main className={s.principal}>
          <Secao id="cores" titulo="Cores" descricao="Papel quente, tinta azul-petróleo e um verde-tinta para ação. Os estados imitam tinta de carimbo. Todos os pares de texto passam no AA (tokens.test.ts).">
            <ul className={s.amostras}>
              {CORES.map(([nome, papel]) => (
                <li key={nome} className={s.amostra}>
                  <span className={`${s.cor} ${s[`cor-${nome}`]}`} aria-hidden="true" />
                  <code>--cor-{nome}</code>
                  <span className={s.legendaCor}>{papel}</span>
                </li>
              ))}
            </ul>
            <ul className={s.amostras}>
              {ESTADOS_COR.map(([nome, papel]) => (
                <li key={nome} className={s.amostra}>
                  <span className={s.trioCor} aria-hidden="true">
                    <span className={`${s.cor} ${s[`cor-${nome}-cheio`]}`} />
                    <span className={`${s.cor} ${s[`cor-${nome}-fundo`]}`} />
                  </span>
                  <code>--cor-{nome}-*</code>
                  <span className={s.legendaCor}>{papel}</span>
                </li>
              ))}
            </ul>
          </Secao>

          <Secao id="tipografia" titulo="Tipografia" descricao="Newsreader nos títulos, IBM Plex Sans na interface e IBM Plex Mono, com algarismos tabulares, em números, datas, CNPJs e nomes de arquivo.">
            <div className={s.tipos}>
              <p className={s.tipoH1}>Fechamento de novembro</p>
              <p className={s.tipoH2}>Mapa de pendências</p>
              <p className={s.tipoH3}>Padaria Grão Exemplo</p>
              <p className={s.tipoCorpo}>
                Extrato de novembro recebido. Aguardando conferência. O cliente enviou o arquivo pelo celular às 14h32.
              </p>
              <p className={s.tipoSecundario}>Texto secundário, para datas relativas e explicações curtas.</p>
              <p className="numero">
                {cnpj('12345678000100')} · {valor(4831290)} · {dataCurta('2026-12-05')}
              </p>
              <p className={`numero ${s.tipoSecundario}`}>2026-11_PadariaGraoExemplo_Extrato_BancoA.pdf</p>
            </div>
            <ul className={s.escala}>
              {[
                ['3xl', '36 px · título de página'],
                ['2xl', '28 px · título de seção'],
                ['xl', '22 px · subtítulo'],
                ['lg', '18 px'],
                ['md', '16 px · leitura, área do cliente'],
                ['base', '14 px · interface do painel'],
                ['sm', '13 px · rótulos e dicas'],
                ['xs', '12 px · metadados'],
              ].map(([t, d]) => (
                <li key={t}>
                  <code>--texto-{t}</code> <span className={s.legendaCor}>{d}</span>
                </li>
              ))}
            </ul>
          </Secao>

          <Secao id="espaco" titulo="Espaço e forma" descricao="Grade de 8 px (4 px como meio passo). Cantos de 2 a 4 px, sem sombras: a separação é feita com réguas de 1 px e mudança de fundo.">
            <ul className={s.reguas}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <li key={n}>
                  <code>--esp-{n}</code>
                  <span className={`${s.regua} ${s[`esp-${n}`]}`} aria-hidden="true" />
                </li>
              ))}
            </ul>
            <div className={s.raios}>
              <span className={s.raio1}>
                <code>--raio-1</code> 2 px
              </span>
              <span className={s.raio2}>
                <code>--raio-2</code> 4 px
              </span>
            </div>
          </Secao>

          <Secao id="botoes" titulo="Botões" descricao="Um primário por tela. Verbos diretos: “Conferir”, “Devolver ao cliente”, “Enviar link”.">
            <div className={s.linha}>
              <Botao variante="primario" icone={<Plus size={16} aria-hidden="true" />}>
                Novo cliente
              </Botao>
              <Botao variante="secundario">Baixar .zip</Botao>
              <Botao variante="discreto">Cancelar</Botao>
              <Botao variante="perigo" icone={<Trash size={16} aria-hidden="true" />}>
                Excluir documento
              </Botao>
            </div>
            <div className={s.linha}>
              <Botao variante="primario" carregando>
                Enviando
              </Botao>
              <Botao variante="secundario" disabled>
                Indisponível
              </Botao>
              <Botao variante="primario" grande>
                Enviar arquivo
              </Botao>
            </div>
          </Secao>

          <Secao id="campos" titulo="Campos" descricao="Rótulo sempre visível acima do campo. O erro diz o que aconteceu e o que fazer.">
            <div className={s.grade2}>
              <CampoTexto rotulo="Razão social" placeholder="Ex.: Padaria Grão Ltda" />
              <CampoTexto rotulo="CNPJ" numero defaultValue={cnpj('12345678000100')} dica="Só números ou com pontuação." />
              <CampoSelecao rotulo="Tipo esperado" defaultValue="extrato">
                <option value="extrato">Extrato</option>
                <option value="nota">Nota fiscal</option>
                <option value="comprovante">Comprovante</option>
                <option value="folha">Folha de pagamento</option>
                <option value="guia">Guia</option>
                <option value="outro">Outro</option>
              </CampoSelecao>
              <CampoTexto rotulo="Prazo de envio" numero defaultValue="5" dica="Dia do mês seguinte à competência." />
              <CampoTexto
                rotulo="E-mail do cliente"
                type="email"
                defaultValue="financeiro@padaria"
                erro="Este e-mail está incompleto. Confira o que vem depois do @ (ex.: nome@empresa.com.br)."
              />
              <CampoTexto rotulo="Telefone para WhatsApp" opcional disabled placeholder="Disponível no plano com WhatsApp" />
            </div>
            <CampoAreaTexto rotulo="Motivo da devolução" placeholder="Ex.: O extrato enviado é de outubro. Precisamos do de novembro." />
            <fieldset className={s.grupo}>
              <legend className={s.legenda}>Opções do documento</legend>
              <CaixaSelecao rotulo="Obrigatório" defaultChecked descricao="O cliente não fecha o mês sem enviar." />
              <CaixaSelecao rotulo="Aceitar “sem movimento”" defaultChecked />
            </fieldset>
            <fieldset className={s.grupo}>
              <legend className={s.legenda}>Canal dos lembretes</legend>
              <Opcao name="canal" rotulo="E-mail" defaultChecked />
              <Opcao name="canal" rotulo="WhatsApp" />
              <Opcao name="canal" rotulo="E-mail e WhatsApp" />
            </fieldset>
          </Secao>

          <Secao id="carimbos" titulo="Carimbos de situação" descricao="Caixa alta, espaçada, borda fina na tinta do estado. “A receber” tem borda tracejada: o prazo ainda não venceu.">
            <div className={s.linha}>
              {TODOS_ESTADOS.map((e) => (
                <Carimbo key={e} estado={e} />
              ))}
            </div>
            <div className={s.linha}>
              <Carimbo estado="devolvido" texto="Devolvido: ilegível" />
              <Carimbo estado="conferido" texto="Em dia" grande />
              <Carimbo estado="atrasado" texto="3 atrasados" grande />
            </div>
          </Secao>

          <Secao id="abas" titulo="Abas de pasta" descricao="Navegação entre competências e clientes. A aba ativa abre a folha de baixo. Use as setas do teclado para trocar.">
            <AbasDemo />
          </Secao>

          <Secao id="tabela" titulo="Tabela livro-razão" descricao="Réguas finas, cabeçalho em versalete, números em mono alinhados à direita. Total com régua dupla.">
            <Tabela legenda="Documentos recebidos de novembro de 2026 · Padaria Grão Exemplo">
              <thead>
                <tr>
                  <Th>Arquivo</Th>
                  <Th>Tipo</Th>
                  <Th numero>Recebido</Th>
                  <Th numero>Valor lido</Th>
                  <Th>Situação</Th>
                </tr>
              </thead>
              <tbody>
                {RECEBIDOS.map((r) => (
                  <tr key={r.arquivo}>
                    <Td arquivo>{r.arquivo}</Td>
                    <Td secundario>{r.tipo}</Td>
                    <Td numero>{dataCurta(r.recebido)}</Td>
                    <Td numero>{valor(r.valor)}</Td>
                    <Td>
                      <Carimbo estado={r.estado} />
                    </Td>
                  </tr>
                ))}
                <LinhaTotal>
                  <Td>Total lido</Td>
                  <Td />
                  <Td />
                  <Td numero>{valor(total)}</Td>
                  <Td />
                </LinhaTotal>
              </tbody>
            </Tabela>
          </Secao>

          <Secao id="mapa" titulo="Mapa de pendências" descricao="Tela principal do painel. Uma linha por cliente, uma célula por documento pedido. Quem exige ação aparece primeiro.">
            <MapaPendencias linhas={MAPA} legenda={`Situação dos documentos de ${nomeCompetencia(COMPETENCIA)}`} />
          </Secao>

          <Secao id="alertas" titulo="Alertas">
            <Alerta tipo="info" titulo="Competência de dezembro aberta">
              As listas de 15 clientes foram copiadas para dezembro. Os lembretes começam no dia 1º.
            </Alerta>
            <Alerta tipo="sucesso">Extrato de novembro conferido.</Alerta>
            <Alerta
              tipo="atencao"
              titulo="Documento pode estar errado"
              acao={<Botao variante="secundario">Abrir</Botao>}
            >
              O extrato parece ser de outubro (confiança de 82%). Confira antes de aprovar.
            </Alerta>
            <Alerta tipo="erro" titulo="O arquivo não foi enviado">
              A conexão caiu no meio do envio. Os 60% já enviados ficaram guardados: toque em “Retomar”.
            </Alerta>
          </Secao>

          <Secao id="estados" titulo="Vazio, carregando e erro" descricao="Toda tela principal tem os três. O texto diz o que fazer a seguir.">
            <EstadoVazio
              titulo="Nenhum documento para conferir"
              acoes={<Botao variante="secundario">Ver mapa de pendências</Botao>}
            >
              Tudo o que chegou já foi conferido. Novos envios aparecem aqui.
            </EstadoVazio>
            <div className={s.cartao}>
              <Carregando linhas={5} rotulo="Carregando a fila de conferência" />
            </div>
            <EstadoErro
              titulo="Não foi possível carregar o mapa"
              acoes={
                <Botao variante="secundario" icone={<ArrowClockwise size={16} aria-hidden="true" />}>
                  Tentar de novo
                </Botao>
              }
            >
              O servidor demorou para responder. Seus dados estão salvos; tente de novo em alguns segundos.
            </EstadoErro>
          </Secao>

          <Secao id="cliente" titulo="Área do cliente" descricao="Mais simples e acolhedora, pensada para celular: lista de conferência em papel, botão de envio grande e uma frase de progresso.">
            <div className={s.celular}>
              <div className={s.escritorio}>
                <span className={s.logo} aria-hidden="true">
                  MC
                </span>
                <div>
                  <p className={s.nomeEscritorio}>Martins Contabilidade Exemplo</p>
                  <p className={s.legendaCor}>Documentos de {nomeCompetencia(COMPETENCIA)} · Padaria Grão Exemplo</p>
                </div>
              </div>
              <Progresso enviados={enviados} total={DOCUMENTOS_CLIENTE.length} competencia={COMPETENCIA} />
              <ul className={s.listaCliente}>
                {DOCUMENTOS_CLIENTE.map((d) => (
                  <ItemDocumento key={d.nome} doc={d} />
                ))}
              </ul>
              <ZonaEnvio />
            </div>
          </Secao>
        </main>
      </div>
    </div>
  );
}
