import Link from 'next/link';
import s from './inicio.module.css';

// Página provisória: a landing page chega na etapa 9.
export default function Inicio() {
  return (
    <main className={s.inicio}>
      <p className={s.marca}>Coleta</p>
      <h1 className={s.titulo}>Os documentos do mês de cada cliente, pedidos, recebidos e organizados.</h1>
      <p className={s.texto}>
        Em construção. A etapa 1 traz os tokens de design e a <Link href="/referencia">referência de componentes</Link>.
      </p>
    </main>
  );
}
