import { hrefSeguro } from "../data.js";

export default function Certificados({ lista, textos }) {
  return (
    <section className="secao" id="certificados">
      <p className="rotulo">{textos.rotulo}</p>
      <h2>{textos.titulo}</h2>
      <ul className="lista-certificados">
        {lista.map((item) => (
          <li key={item.id}>
            <div><h3>{item.nome}</h3><p>{item.instituicao} · {item.ano}</p></div>
            {hrefSeguro(item.href)
              ? <a href={hrefSeguro(item.href)} target="_blank" rel="noopener noreferrer">Ver certificado ↗</a>
              : <span className="link-pendente">Ver certificado indisponível</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
