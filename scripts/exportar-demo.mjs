// Gera a versão estática da referência para o portfólio, em apps/web/out.
// Uso: node scripts/exportar-demo.mjs [/caminho/base]   (padrão: /demos/coleta)
import { spawnSync } from 'node:child_process';

const base = process.argv[2] ?? '/demos/coleta';
const r = spawnSync('npm', ['run', 'build', '-w', '@coleta/web'], {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, COLETA_ESTATICO: '1', COLETA_BASE: base },
});
process.exit(r.status ?? 1);
