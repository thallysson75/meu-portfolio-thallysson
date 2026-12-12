import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Sobre from "./components/Sobre.jsx";
import Tecnologias from "./components/Tecnologias.jsx";
import Projetos from "./components/Projetos.jsx";
import Certificados from "./components/Certificados.jsx";
import Contato from "./components/Contato.jsx";
import Footer from "./components/Footer.jsx";
import { perfil, sobre, tecnologias, projetos, certificados, contatos, textos } from "./data.js";

export default function App() {
  return (
    <>
      <Header nome={perfil.nome} links={textos.navegacao} />
      <main>
        <Hero perfil={perfil} textos={textos.hero} />
        <Sobre dados={sobre} textos={textos.secoes.sobre} />
        <Tecnologias lista={tecnologias} textos={textos.secoes.tecnologias} />
        <Projetos lista={projetos} textos={textos.secoes.projetos} />
        <Certificados lista={certificados} textos={textos.secoes.certificados} />
        <Contato lista={contatos} textos={textos.secoes.contato} />
      </main>
      <Footer nome={perfil.nome} cidade={perfil.cidade} />
    </>
  );
}
