import { cookies } from 'next/headers';
import type { Tema } from '@/components/ui/AlternarTema';

/**
 * Tema guardado no cookie, lido no servidor para a página já chegar no tema certo.
 * Na versão estática (demonstração no portfólio) não há servidor: começa sempre no claro.
 */
export async function temaDoCookie(): Promise<Tema> {
  if (process.env.COLETA_ESTATICO === '1') return 'claro';
  return (await cookies()).get('tema')?.value === 'escuro' ? 'escuro' : 'claro';
}
