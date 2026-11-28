/*
 * ============================================================
 *  PORTFÓLIO RUBRUM — LISTA DE PROJETOS
 * ============================================================
 *  É só editar esta lista para escolher o que aparece no site.
 *
 *  Cada projeto tem:
 *    nome       → título do card
 *    categoria  → "Sites", "Sistemas", "E-commerce" ou "Convites"
 *    descricao  → uma ou duas frases
 *    imagem     → arquivo dentro de assets/projetos/ (16:9 fica melhor)
 *    link       → endereço publicado do projeto.
 *                 Deixe "" (vazio) e o botão vira "Pedir uma demonstração",
 *                 que abre o WhatsApp citando o nome do projeto.
 *    tags       → palavras curtas mostradas junto da categoria
 *    destaque   → true = aparece grande, em "Trabalhos selecionados"
 *                 (recomendado: 3 projetos). Os outros vão para
 *                 "Mais projetos", em grade.
 *
 *  Para TIRAR um projeto: apague o bloco { ... } dele.
 *  Para ADICIONAR: copie um bloco, cole e troque os textos.
 *  A ordem aqui é a ordem no site.
 * ============================================================
 */
window.PROJETOS = [
  {
    nome: "SOS Mini Entulhos",
    categoria: "Sistemas",
    descricao:
      "Plataforma de gestão de coletas de entulho e aluguel de caçambas, com app Android/iPhone para a equipe e rastreamento por GPS.",
    imagem: "assets/projetos/sos-mini-entulhos.webp",
    link: "",
    tags: ["Web + App", "GPS", "Painel admin"],
  },
  {
    nome: "Rubi Bettas",
    categoria: "E-commerce",
    descricao:
      "Loja online premium de peixes Betta, com vitrine escura, carrinho e experiência de compra pensada para o celular.",
    imagem: "assets/projetos/rubi-bettas.webp",
    link: "",
    tags: ["Loja virtual", "Carrinho", "Mobile"],
    destaque: true,
  },
  {
    nome: "Fuapa Store",
    categoria: "E-commerce",
    descricao:
      "Loja de fight wear e equipamentos de Jiu-Jitsu com categorias, busca, contas de cliente e painel administrativo.",
    imagem: "assets/projetos/fuapa-store.webp",
    link: "",
    tags: ["Loja virtual", "Busca", "Painel admin"],
  },
  {
    nome: "Mr. Candy",
    categoria: "E-commerce",
    descricao:
      "Vitrine digital de cafés e bebidas organizada por marca, com carrinho e pedido finalizado direto no WhatsApp.",
    imagem: "assets/projetos/mr-candy.webp",
    link: "",
    tags: ["Catálogo", "Pedido no WhatsApp"],
    destaque: true,
  },
  {
    nome: "Lucas Kekel",
    categoria: "Sites",
    descricao:
      "Site-portfólio de atleta de Jiu-Jitsu: trajetória, galeria, vídeos de lutas e contato para patrocínio.",
    imagem: "assets/projetos/lucas-kekel.webp",
    link: "",
    tags: ["Portfólio", "Galeria", "Vídeos"],
    destaque: true,
  },
  {
    nome: "Franco dos Santos",
    categoria: "Sites",
    descricao:
      "Site pessoal de atleta e professor faixa-preta, com resultados, aulas, parcerias e agendamento.",
    imagem: "assets/projetos/franco-dos-santos.webp",
    link: "",
    tags: ["Site pessoal", "Agendamento"],
  },
  {
    nome: "Thiago Ferrari Coach",
    categoria: "Sistemas",
    descricao:
      "Plataforma para personal trainer: área do personal e do aluno, treinos, evolução e acompanhamento.",
    imagem: "assets/projetos/fit-trainer.webp",
    link: "",
    tags: ["Área do aluno", "Treinos"],
  },
  {
    nome: "Fisio Ouro",
    categoria: "Sistemas",
    descricao:
      "Sistema para clínica de fisioterapia e pilates: pacientes, agenda, fichas online e lembretes por WhatsApp.",
    imagem: "assets/projetos/fisio-ouro.webp",
    link: "",
    tags: ["Agenda", "Prontuário", "WhatsApp"],
  },
];
