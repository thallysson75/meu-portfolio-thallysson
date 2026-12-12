import { useState } from "react";

export default function Header({ nome, links }) {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="topo">
      <div className="topo-interno">
        <a className="marca" href="#inicio">{nome}</a>
        <button className="menu-botao" type="button" aria-expanded={aberto} aria-label="Abrir ou fechar menu" onClick={() => setAberto(!aberto)}>
          {aberto ? "Fechar" : "Menu"}
        </button>
        <nav className={`nav${aberto ? " nav-aberto" : ""}`} aria-label="Navegação principal">
          {links.map((link) => (
            <a key={link.id} href={link.href} onClick={() => setAberto(false)}>{link.nome}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
