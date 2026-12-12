export default function Footer({ nome, cidade }) {
  return <footer className="rodape"><p>{nome} · {cidade}</p><p>{new Date().getFullYear()}</p></footer>;
}
