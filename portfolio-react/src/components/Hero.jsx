export default function Hero({ perfil, textos }) {
  return (
    <section className="hero" id="inicio">
      <div className="hero-texto">
        <p className="rotulo">{textos.rotulo}</p>
        <h1>{perfil.nome}</h1>
        <p className="hero-chamada">{textos.chamada}</p>
        <p className="hero-descricao">{textos.descricao}</p>
        <div className="botoes">
          <a className="botao botao-principal" href="#projetos">{textos.projetos}</a>
          <a className="botao botao-secundario" href="#contato">{textos.contato}</a>
        </div>
      </div>
      <img className="foto" src={perfil.foto} alt={`Foto de ${perfil.nome}`} />
      <pre className="codigo" aria-hidden="true"><code>{"const stack = [\n"}{perfil.stack.map((item) => <span key={item}>{`  "${item}",\n`}</span>)}{"];"}</code></pre>
    </section>
  );
}
