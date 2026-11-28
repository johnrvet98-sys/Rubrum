# Rubrum — site portfólio

Site estático (HTML + CSS + JavaScript puro). Não precisa de build, banco de dados nem servidor especial.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Textos e estrutura das seções |
| `styles.css` | Cores, fontes e layout (cores no topo, em `:root`) |
| `projetos.js` | **Lista de projetos do portfólio** — é aqui que você escolhe o que aparece |
| `script.js` | Comportamento. No topo fica o bloco `CONTATO` (WhatsApp e e-mail) |
| `assets/` | Logo, ícones e imagens dos projetos (`assets/projetos/`) |

## Como trocar os projetos

1. Abra `projetos.js`.
2. Para cada projeto, preencha `link` com o endereço publicado (ex.: `"https://meusite.com.br"`).
   Com o link vazio, o botão vira **Pedir demonstração** e abre o WhatsApp.
3. Para adicionar um projeto, copie um bloco `{ ... }`, cole e troque os textos.
   Coloque a imagem (de preferência 1200×675, formato .webp ou .jpg) em `assets/projetos/`.

## Como ver no computador

Abra `index.html` no navegador, ou rode `python3 -m http.server` nesta pasta e acesse http://localhost:8000.

## Como colocar no ar (grátis)

Qualquer hospedagem de site estático serve: **Vercel**, **Netlify**, **GitHub Pages** ou **Cloudflare Pages**.
Basta enviar esta pasta (ou ligar um repositório do GitHub com ela) — não há comando de build;
a pasta de publicação é a raiz.
