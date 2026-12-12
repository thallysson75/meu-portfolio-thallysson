function ProjetoCard({ projeto, indice }) {
  return (
    <article className="card">
      <div className={`card-topo${indice % 2 ? " card-topo-preto" : ""}`} aria-hidden="true">{projeto.emoji}</div>
      <div className="card-conteudo">
        <h3>{projeto.titulo}</h3>
        <p className="resumo">{projeto.resumo}</p>
        <p><strong>O que eu fiz:</strong> {projeto.fiz}</p>
        <details className="detalhes">
          <summary>Ver detalhes</summary>
          <p>{projeto.detalhes}</p>
        </details>
      </div>
    </article>
  );
}

export default function Projetos({ lista, textos }) {
  return (
    <section className="secao" id="projetos">
      <p className="rotulo">{textos.rotulo}</p>
      <h2>{textos.titulo}</h2>
      <div className="projetos-grid">
        {lista.map((projeto, indice) => <ProjetoCard key={projeto.id} projeto={projeto} indice={indice} />)}
      </div>
    </section>
  );
}
