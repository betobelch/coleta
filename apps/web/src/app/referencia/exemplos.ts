// Dados fictícios da página de referência. Nomes terminam em "Exemplo"; CNPJs com dígito verificador inválido.
import type { DocumentoCliente } from '@/components/ui/ItemDocumento';
import type { LinhaMapa } from '@/components/ui/MapaPendencias';

export const COMPETENCIA = '2026-11';

export const MAPA: LinhaMapa[] = [
  {
    id: 'c1', cliente: 'Padaria Grão Exemplo', responsavel: 'Ana (contadora)',
    documentos: [
      { nome: 'Extrato Banco A', estado: 'conferido' },
      { nome: 'Extrato Banco B', estado: 'atrasado' },
      { nome: 'Notas fiscais de entrada', estado: 'aguardando' },
      { nome: 'Notas fiscais de saída', estado: 'conferido' },
      { nome: 'Folha de pagamento', estado: 'conferido' },
      { nome: 'Guia do Simples', estado: 'a_receber' },
    ],
  },
  {
    id: 'c2', cliente: 'Oficina Roda Exemplo', responsavel: 'Bruno (assistente)',
    documentos: [
      { nome: 'Extrato bancário', estado: 'conferido' },
      { nome: 'Notas fiscais de serviço', estado: 'conferido' },
      { nome: 'Comprovantes de despesas', estado: 'sem_movimento' },
      { nome: 'Folha de pagamento', estado: 'conferido' },
    ],
  },
  {
    id: 'c3', cliente: 'Clínica Sorriso Exemplo', responsavel: 'Ana (contadora)',
    documentos: [
      { nome: 'Extrato bancário', estado: 'devolvido' },
      { nome: 'Notas fiscais de serviço', estado: 'aguardando' },
      { nome: 'Recibos de autônomos', estado: 'aguardando' },
      { nome: 'Folha de pagamento', estado: 'conferido' },
      { nome: 'Guia do INSS', estado: 'a_receber' },
    ],
  },
  {
    id: 'c4', cliente: 'Mercado Bairro Exemplo', responsavel: 'Carla (sócia)',
    documentos: [
      { nome: 'Extrato Banco A', estado: 'atrasado' },
      { nome: 'Extrato Banco B', estado: 'atrasado' },
      { nome: 'Notas fiscais de entrada', estado: 'atrasado' },
      { nome: 'Notas fiscais de saída', estado: 'aguardando' },
      { nome: 'Folha de pagamento', estado: 'a_receber' },
      { nome: 'Fechamento do caixa', estado: 'a_receber' },
      { nome: 'Contrato de aluguel novo', estado: 'a_receber' },
    ],
  },
  {
    id: 'c5', cliente: 'Estúdio Traço Exemplo', responsavel: 'Bruno (assistente)',
    documentos: [
      { nome: 'Extrato bancário', estado: 'a_receber' },
      { nome: 'Notas fiscais de serviço', estado: 'a_receber' },
      { nome: 'Pró-labore', estado: 'a_receber' },
    ],
  },
  {
    id: 'c6', cliente: 'Transportes Rota Exemplo', responsavel: 'Carla (sócia)',
    documentos: [
      { nome: 'Extrato bancário', estado: 'conferido' },
      { nome: 'CT-e emitidos', estado: 'conferido' },
      { nome: 'Abastecimentos', estado: 'conferido' },
      { nome: 'Folha de pagamento', estado: 'conferido' },
      { nome: 'Guia do INSS', estado: 'conferido' },
    ],
  },
];

export const RECEBIDOS = [
  { arquivo: '2026-11_PadariaGraoExemplo_Extrato_BancoA.pdf', tipo: 'Extrato', recebido: '2026-12-03', valor: 4831290, estado: 'conferido' as const },
  { arquivo: '2026-11_PadariaGraoExemplo_NotasEntrada.zip', tipo: 'Nota fiscal', recebido: '2026-12-04', valor: 1270455, estado: 'aguardando' as const },
  { arquivo: '2026-11_PadariaGraoExemplo_NotasSaida.zip', tipo: 'Nota fiscal', recebido: '2026-12-04', valor: 6102000, estado: 'conferido' as const },
  { arquivo: '2026-11_PadariaGraoExemplo_Folha.pdf', tipo: 'Folha', recebido: '2026-12-05', valor: 1845372, estado: 'conferido' as const },
];

export const DOCUMENTOS_CLIENTE: DocumentoCliente[] = [
  {
    nome: 'Extrato do Banco A', descricao: 'Extrato completo do mês, em PDF, da conta da empresa.',
    obrigatorio: true, prazo: '2026-12-05', estado: 'conferido',
    arquivo: '2026-11_PadariaGraoExemplo_Extrato_BancoA.pdf',
  },
  {
    nome: 'Extrato do Banco B', descricao: 'Conta de recebimentos por cartão.',
    obrigatorio: true, prazo: '2026-12-05', estado: 'atrasado',
  },
  {
    nome: 'Notas fiscais de entrada', descricao: 'XML ou PDF das notas de compra de mercadorias.',
    obrigatorio: true, prazo: '2026-12-08', estado: 'devolvido',
    motivoDevolucao: 'O arquivo enviado é de outubro. Precisamos das notas de novembro.',
  },
  {
    nome: 'Comprovantes de despesas', descricao: 'Aluguel, energia, internet e outras contas pagas.',
    obrigatorio: false, prazo: '2026-12-10', estado: 'a_receber',
  },
];
