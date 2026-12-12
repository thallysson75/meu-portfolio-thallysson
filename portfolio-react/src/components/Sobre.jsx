export default function Sobre({ dados, textos }) {
  return (
    <section className="secao" id="sobre">
      <p className="rotulo">{textos.rotulo}</p>
      <h2>{textos.titulo}</h2>
      <div className="sobre-conteudo">
        <p className="texto-sobre">{dados.paragrafo}</p>
        <ul className="destaques">
          {dados.destaques.map((item) => <li key={item.id}>{item.texto}</li>)}
        </ul>
      </div>
    </section>
  );
}
