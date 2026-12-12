<div align="center">

# Thallysson Quaresma

### Portfólio pessoal · Engenharia de Software

**Estudante em São Luís, Maranhão, em busca de estágio em desenvolvimento de software.**

[LinkedIn](https://www.linkedin.com/in/thallysson-quaresma-96435b427/) · [GitHub](https://github.com/thallysson75)

</div>

---

## Sobre o projeto

Este é o portfólio de **Thallysson Quaresma**, desenvolvido como uma página única para apresentar seu perfil, tecnologias, projetos acadêmicos, certificados e formas de contato. O visual combina fundo branco, tipografia marcante e azul como cor de destaque, com navegação por âncoras e layout responsivo.

O conteúdo editável fica concentrado em `src/data.js`, enquanto os componentes React cuidam da apresentação. Assim, é possível atualizar textos e links sem precisar refazer a estrutura da página.

## Prévia

### Desktop · 1280 × 900

<p align="center">
  <a href="./docs/screenshots/desktop.png">
    <img src="./docs/screenshots/desktop.png" alt="Captura do portfólio na versão desktop" width="100%">
  </a>
</p>

### Mobile · 390 × 844

<p align="center">
  <a href="./docs/screenshots/mobile.png">
    <img src="./docs/screenshots/mobile.png" alt="Captura do portfólio na versão mobile" width="300">
  </a>
</p>

## Tecnologias

- **React** e **React DOM** — componentes e renderização da interface.
- **JavaScript** — dados, interações e comportamento do menu mobile.
- **CSS puro** — estilos globais, variáveis de tema, Grid, Flexbox e responsividade.
- **Vite** — servidor de desenvolvimento e build de produção.
- **Google Fonts** — Bricolage Grotesque, IBM Plex Sans e IBM Plex Mono.

## O que você encontra

- Apresentação com foto, stack e links de navegação rápida.
- Seções de sobre, tecnologias, projetos, certificados e contato.
- Menu compacto para telas menores.
- Cartões de projeto com resumo, contribuição e detalhes expansíveis.
- Validação de URLs externas para aceitar apenas HTTPS e links `mailto:`.

## Rodar localmente

Requisitos: Node.js em versão compatível com o Vite instalado e npm.

```bash
npm install
npm run dev
```

Abra o endereço local informado pelo Vite no terminal. Para validar a versão de produção:

```bash
npm run build
npm run preview
```

## Estrutura

```text
src/
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Sobre.jsx
│   ├── Tecnologias.jsx
│   ├── Projetos.jsx
│   ├── Certificados.jsx
│   ├── Contato.jsx
│   └── Footer.jsx
├── App.jsx
├── data.js
├── index.css
└── main.jsx
```

Para personalizar o portfólio, atualize os dados em `src/data.js` e substitua a foto em `public/images/foto.jpg`.

## Deploy

- **Site publicado:** `PREENCHER_COM_A_URL_PUBLICA`
- **Painel Vercel:** [vercel.com/dashboard](https://vercel.com/dashboard)

Ainda não há uma URL de produção registrada neste projeto. Depois de publicar, substitua `PREENCHER_COM_A_URL_PUBLICA` pelo link público da aplicação.

### Publicar na Vercel

1. Envie o repositório para o GitHub.
2. Importe o repositório no painel da [Vercel](https://vercel.com/new).
3. Configure o build como `npm run build` e a pasta de saída como `dist`.
4. Clique em **Deploy** e copie o endereço gerado para a seção acima.

---

Feito por **Thallysson Quaresma** · São Luís, Maranhão · 2026
