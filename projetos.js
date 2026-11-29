/*
 * ============================================================
 *  PORTFÓLIO RUBRUM — LISTA DE PROJETOS
 * ============================================================
 *  É só editar esta lista para escolher o que aparece no site.
 *  A ordem aqui é a ordem no site.
 *
 *  Cada projeto tem:
 *    nome       → título do card
 *    categoria  → ex.: "Sites", "Sistemas", "E-commerce"
 *    descricao  → uma frase (para referência)
 *    imagem     → arquivo dentro de assets/projetos/ (16:9 fica melhor)
 *    link       → endereço publicado do projeto.
 *                 Deixe "" (vazio) e o botão vira "Solicitar demonstração",
 *                 que abre o WhatsApp citando o nome do projeto.
 *    mostrar    → false = fica guardado aqui, mas não aparece no site.
 *                 (Dica: 3 ou 6 projetos deixam a grade completa.)
 *
 *  Para TIRAR um projeto: apague o bloco { ... } dele.
 *  Para ADICIONAR: copie um bloco, cole e troque os textos.
 * ============================================================
 */
window.PROJETOS = [
  {
    nome: "Rubi Bettas",
    categoria: "E-commerce",
    descricao:
      "Loja online premium de peixes Betta, com vitrine escura, carrinho e experiência de compra pensada para o celular.",
    imagem: "assets/projetos/rubi-bettas.webp",
    link: "",
    tags: ["Loja virtual", "Carrinho", "Mobile"],
    cor: "#5b4bd6",
    destaque: true,
  },
  {
    nome: "Mr. Candy",
    categoria: "E-commerce",
    descricao:
      "Vitrine de cafés e bebidas organizada por marca, com carrinho e pedido direto no WhatsApp.",
    imagem: "assets/projetos/mr-candy.webp",
    link: "",
    tags: ["Catálogo", "WhatsApp"],
    cor: "#e0a526",
  },
  {
    nome: "Lucas Kekel",
    categoria: "Site pessoal",
    descricao:
      "Site de atleta de Jiu-Jitsu com trajetória, galeria, vídeos de lutas e contato para patrocínio.",
    imagem: "assets/projetos/lucas-kekel.webp",
    link: "",
    tags: ["Portfólio", "Galeria"],
    cor: "#bfb6aa",
  },
  {
    nome: "Fuapa Store",
    categoria: "E-commerce",
    descricao:
      "Loja de fight wear com categorias, busca, contas de cliente e painel administrativo.",
    imagem: "assets/projetos/fuapa-store.webp",
    link: "",
    tags: ["Loja virtual", "Painel"],
    cor: "#3b6cf0",
  },
  {
    nome: "Franco dos Santos",
    categoria: "Site pessoal",
    descricao:
      "Site de atleta e professor faixa-preta com resultados, aulas, parcerias e agendamento.",
    imagem: "assets/projetos/franco-dos-santos.webp",
    link: "",
    tags: ["Aulas", "Agendamento"],
    cor: "#c9a24a",
  },
  {
    nome: "SOS Mini Entulhos",
    categoria: "Sistema + App",
    descricao:
      "Gestão de coletas e caçambas com app para a equipe e rastreamento por GPS.",
    imagem: "assets/projetos/sos-mini-entulhos.webp",
    link: "",
    tags: ["App", "GPS"],
    cor: "#4a9a33",
  },
  {
    nome: "Thiago Ferrari Coach",
    categoria: "Sistema",
    descricao:
      "Plataforma para personal trainer com área do aluno, treinos e acompanhamento.",
    imagem: "assets/projetos/fit-trainer.webp",
    link: "",
    tags: ["Área do aluno", "Treinos"],
    cor: "#a6d21c",
    mostrar: false,
  },
  {
    nome: "Fisio Ouro",
    categoria: "Sistema",
    descricao:
      "Sistema para clínica de fisioterapia e pilates com agenda, fichas online e lembretes.",
    imagem: "assets/projetos/fisio-ouro.webp",
    link: "",
    tags: ["Agenda", "Lembretes"],
    cor: "#c79a3a",
    mostrar: false,
  },
];
