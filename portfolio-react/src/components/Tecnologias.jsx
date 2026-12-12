export default function Tecnologias({ lista, textos }) {
  return (
    <section className="secao secao-curta" id="tecnologias">
      <p className="rotulo">{textos.rotulo}</p>
      <h2>{textos.titulo}</h2>
      <ul className="tags" aria-label="Tecnologias e ferramentas">
        {lista.map((item) => <li className="tag" key={item}>{item}</li>)}
      </ul>
    </section>
  );
}
