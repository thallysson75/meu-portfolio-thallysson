export const perfil = {
  nome: "Thallysson Quaresma",
  cidade: "São Luís, Maranhão",
  foto: "/images/foto.jpg",
  stack: ["Python", "HTML", "CSS", "JavaScript", "React"],
};

export const sobre = {
  paragrafo:
    "Tenho buscado consolidar meus fundamentos com projetos e estudos práticos. Gosto de entender como as partes de uma aplicação se conectam e de evoluir com feedback.",
  destaques: [
    { id: "curso", texto: "Cursando Engenharia de Software" },
    { id: "foco", texto: "Foco em Web e Python" },
    { id: "estagio", texto: "Disponível para estágio" },
  ],
};

export const tecnologias = ["Python", "HTML", "CSS", "JavaScript", "React", "Git", "GitHub"];

export const projetos = [
  {
    id: "sebrae-supernova",
    titulo: "Sebrae Supernova",
    emoji: "💡",
    resumo: "Projeto desenvolvido durante a iniciativa Sebrae Supernova.",
    fiz: "Transformando ideias universitárias em soluções reais de negócio na jornada do Sebrae Supernova.",
    detalhes: "O projeto desenvolvido no programa SEBRAE Supernova tinha como objetivo valorizar e fortalecer o trabalho de artesãos que, muitas vezes, só conseguem reconhecimento e oportunidades de venda em determinadas épocas do ano, como datas comemorativas e períodos festivos. A proposta buscava criar uma solução para ampliar a visibilidade desses profissionais, conectar artesãos a possíveis clientes e incentivar a comercialização de seus produtos durante todo o ano, contribuindo para a geração de renda, o empreendedorismo e a valorização do artesanato local.",
  },
  {
    id: "central-ceuma",
    titulo: "Central de Atendimento Ceuma",
    emoji: "🎓",
    resumo: "Projeto universitário relacionado à Central de Atendimento Ceuma.",
    fiz: "Conectando alunos e soluções: inovação e eficiência aplicadas à central de atendimento da Universidade Ceuma.",
    detalhes: "O projeto foi desenvolvido em grupo com o objetivo de aprimorar a central de atendimento da Universidade CEUMA, tornando a comunicação entre a instituição e os alunos mais eficiente e acessível. A proposta buscava facilitar o acesso às informações, orientar os estudantes sobre os setores responsáveis por cada tipo de solicitação e reduzir dúvidas relacionadas aos serviços acadêmicos e administrativos. A iniciativa tinha como foco otimizar o direcionamento dos atendimentos, evitar deslocamentos desnecessários entre setores e proporcionar uma experiência mais organizada, ágil e satisfatória para todos os alunos da instituição.",
  },
];

export const certificados = [
  { id: "web", nome: "Desenvolvimento Web", instituicao: "Coursera", ano: "2026", href: "https://coursera.org/share/0b19e44b066d95d58b18a9f4b0ea4de8" },
  { id: "ux", nome: "Design de Experiência", instituicao: "Coursera", ano: "2026", href: "https://coursera.org/share/f0e4522e17bef24fb5f4b1214e5af13b" },
  { id: "tailwindcss", nome: "Tailwind CSS", instituicao: "Coursera", ano: "2026", href: "https://coursera.org/share/13cba710598d804047275a98046f04a3" },
  {id: "Python", nome: "Python", instituicao: "Coursera", ano: "2026", href: "https://coursera.org/share/23d8605c5934cd046bc205caeadccbd9" },
];

export const contatos = [
  { id: "linkedin", nome: "LinkedIn", emoji: "🔗", href: "https://www.linkedin.com/in/thallysson-quaresma-96435b427/" },
  { id: "github", nome: "GitHub", emoji: "💻", href: "https://github.com/thallysson75" },
  { id: "email", nome: "E-mail", emoji: "✉️", href: "mailto:thallyssonrena75@gmail.com" },
];

export const textos = {
  navegacao: [
    { id: "sobre", nome: "Sobre", href: "#sobre" },
    { id: "projetos", nome: "Projetos", href: "#projetos" },
    { id: "certificados", nome: "Certificados", href: "#certificados" },
    { id: "contato", nome: "Contato", href: "#contato" },
  ],
  hero: {
    rotulo: "// 00. início",
    chamada: "Estudante de Engenharia de Software em São Luís, Maranhão.",
    descricao: "Estou em busca de uma oportunidade de estágio em desenvolvimento de software.",
    projetos: "Ver projetos",
    contato: "Falar comigo",
  },
  secoes: {
    sobre: { rotulo: "// 01. sobre", titulo: "Sobre mim" },
    tecnologias: { rotulo: "// 02. tecnologias", titulo: "Tecnologias" },
    projetos: { rotulo: "// 03. projetos", titulo: "Projetos" },
    certificados: { rotulo: "// 04. certificados", titulo: "Certificados" },
    contato: {
      rotulo: "// 05. contato",
      titulo: "Vamos conversar?",
      descricao: "Estou aberto a conversar sobre estágio, projetos e oportunidades para aprender.",
    },
  },
};

export function hrefSeguro(valor) {
  if (typeof valor !== "string") return "";

  try {
    const url = new URL(valor.trim());
    const httpsValido = url.protocol === "https:" && !url.username && !url.password;
    const emailValido = url.protocol === "mailto:" && url.pathname.includes("@");

    return httpsValido || emailValido ? url.href : "";
  } catch {
    return "";
  }
}
