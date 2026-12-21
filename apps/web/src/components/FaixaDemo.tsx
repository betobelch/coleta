import s from './FaixaDemo.module.css';

/**
 * Faixa da versão estática (demonstração no portfólio). Vem do próprio app, e não injetada depois
 * no HTML, porque o React confere o HTML ao hidratar e recusaria um elemento a mais.
 */
export function FaixaDemo({ voltar }: { voltar: string }) {
  return (
    <div className={s.faixa} role="note">
      <a href={voltar}>← Bit &amp; Traço</a>
      <span>Demonstração · dados fictícios</span>
    </div>
  );
}
