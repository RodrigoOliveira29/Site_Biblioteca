import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Catálogo e Pesquisa',
    description: (
      <>
        Consulta rápida de livros, autores e categorias com informação
        organizada e acessível num só lugar.
      </>
    ),
  },
  {
    title: 'Empréstimos e Prazos',
    description: (
      <>
        Controlo simples de requisições, devoluções e prazos de entrega para
        manter a gestão da biblioteca em dia.
      </>
    ),
  },
  {
    title: 'Utilizadores e Favoritos',
    description: (
      <>
        Gestão de leitores e listas de favoritos para facilitar o acompanhamento
        de cada utilizador do sistema.
      </>
    ),
  },
];

function Feature({title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}