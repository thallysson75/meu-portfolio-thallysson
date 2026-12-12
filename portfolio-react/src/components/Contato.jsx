import { hrefSeguro } from "../data.js";

export default function Contato({ lista, textos }) {
  return (
    <section className="secao contato" id="contato">
      <p className="rotulo">{textos.rotulo}</p>
      <h2>{textos.titulo}</h2>
      <p className="contato-texto">{textos.descricao}</p>
      <ul className="botoes contatos">
        {lista.map((item) => (
          <ContatoLink key={item.id} item={item} />
        ))}
      </ul>
    </section>
  );
}

function ContatoLink({ item }) {
  const href = hrefSeguro(item.href);
  const externo = href.startsWith("https://");
  const conteudo = <><span aria-hidden="true">{item.emoji}</span> {item.nome}</>;

  return (
    <li>
      {href
        ? <a className="botao botao-secundario" href={href} target={externo ? "_blank" : undefined} rel={externo ? "noopener noreferrer" : undefined}>{conteudo}</a>
        : <span className="botao botao-secundario" aria-disabled="true">{conteudo}</span>}
    </li>
  );
}
