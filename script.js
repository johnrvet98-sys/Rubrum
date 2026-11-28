/* ============================================================
 *  CONTATOS — troque aqui se mudar o número ou o e-mail
 * ============================================================ */
const CONTATO = {
  whatsapp: "5535997815006", // só números: 55 + DDD + número
  telefoneExibido: "+55 (35) 99781-5006",
  email: "contato.rubrum@outlook.com",
};
/* ============================================================ */

const linkWhats = (msg) => `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(msg)}`;
const linkEmail = (assunto, corpo = "") =>
  `mailto:${CONTATO.email}?subject=${encodeURIComponent(assunto)}` + (corpo ? `&body=${encodeURIComponent(corpo)}` : "");
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/* ---------- contatos ---------- */
document.querySelectorAll(".js-whats").forEach((a) => {
  a.href = linkWhats(a.dataset.msg || "Olá! Conheci a Rubrum pelo site.");
  a.target = "_blank";
  a.rel = "noopener";
});
document.querySelectorAll(".js-mail").forEach((a) => (a.href = linkEmail("Projeto - Rubrum")));
document.querySelectorAll(".js-phone").forEach((el) => (el.textContent = CONTATO.telefoneExibido));
document.querySelectorAll(".js-email").forEach((el) => (el.textContent = CONTATO.email));
document.getElementById("ano").textContent = new Date().getFullYear();

/* ---------- menu ---------- */
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav__toggle");
const setMenu = (open) => {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  document.body.style.overflow = open ? "hidden" : "";
};
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
document.querySelectorAll(".nav__menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- trabalhos ---------- */
const projetos = Array.isArray(window.PROJETOS) ? window.PROJETOS : [];
const seta = '<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#i-arrow" /></svg>';

function acao(p) {
  const link = (p.link || "").trim();
  return link
    ? { href: link, texto: "Visitar projeto", barra: link.replace(/^https?:\/\//, "").replace(/\/$/, "") }
    : {
        href: linkWhats(`Olá! Vi o projeto "${p.nome}" no site da Rubrum e gostaria de conhecer melhor.`),
        texto: "Pedir uma demonstração",
        barra: p.nome,
      };
}

function moldura(p, barra) {
  return `
    <div class="frame">
      <div class="frame__bar"><i></i><i></i><i></i><span>${esc(barra)}</span></div>
      <div class="frame__shot">
        ${p.imagem ? `<img src="${esc(p.imagem)}" alt="Tela do projeto ${esc(p.nome)}" loading="lazy" width="1200" height="675" />` : ""}
        <span class="frame__fallback" ${p.imagem ? "hidden" : ""}>${esc(p.nome)}</span>
      </div>
    </div>`;
}

const metaHtml = (p) =>
  `<ul class="meta"><li>${esc(p.categoria)}</li>${(p.tags || []).slice(0, 1).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

const destaques = projetos.filter((p) => p.destaque);
const demais = projetos.filter((p) => !p.destaque);

document.getElementById("destaques").innerHTML = destaques
  .map((p, i) => {
    const a = acao(p);
    return `
      <article class="feature reveal">
        <a class="feature__media" href="${esc(a.href)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${moldura(p, a.barra)}</a>
        <div class="feature__info">
          <span class="feature__index">${String(i + 1).padStart(2, "0")} / ${String(destaques.length).padStart(2, "0")}</span>
          <h3 class="feature__title">${esc(p.nome)}</h3>
          <p class="feature__desc">${esc(p.descricao)}</p>
          ${metaHtml(p)}
          <a class="more" href="${esc(a.href)}" target="_blank" rel="noopener">${a.texto} ${seta}</a>
        </div>
      </article>`;
  })
  .join("");

document.getElementById("projetos").innerHTML = demais
  .map((p) => {
    const a = acao(p);
    return `
      <article class="work reveal">
        <a href="${esc(a.href)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${moldura(p, a.barra)}</a>
        <div class="work__row">
          <h3 class="work__title">${esc(p.nome)}</h3>
          <span class="work__cat">${esc(p.categoria)}</span>
        </div>
        <p class="work__desc">${esc(p.descricao)}</p>
        <a class="more" href="${esc(a.href)}" target="_blank" rel="noopener">${a.texto} ${seta}</a>
      </article>`;
  })
  .join("");

document.querySelectorAll(".frame__shot img").forEach((img) =>
  img.addEventListener("error", () => {
    img.parentElement.querySelector(".frame__fallback")?.removeAttribute("hidden");
    img.remove();
  })
);

/* ---------- formulário ---------- */
const form = document.getElementById("form-orcamento");
const erro = document.getElementById("form-erro");
const escolhas = form.querySelector(".choices");

function montarMensagem() {
  const d = Object.fromEntries(new FormData(form));
  const nome = (d.nome || "").trim();
  const faltaNome = !nome;
  const faltaServico = !d.servico;
  form.elements.nome.setAttribute("aria-invalid", String(faltaNome));
  escolhas.classList.toggle("is-invalid", faltaServico);
  if (faltaNome || faltaServico) {
    erro.textContent = faltaNome && faltaServico
      ? "Escreva seu nome e escolha como podemos ajudar."
      : faltaNome
        ? "Escreva seu nome para continuarmos."
        : "Escolha como podemos ajudar.";
    erro.hidden = false;
    (faltaNome ? form.elements.nome : escolhas.querySelector("input")).focus();
    return null;
  }
  erro.hidden = true;
  return [
    "Olá, Rubrum! Gostaria de conversar sobre um projeto.",
    "",
    `*Nome:* ${nome}`,
    d.empresa?.trim() ? `*Empresa/projeto:* ${d.empresa.trim()}` : null,
    `*Interesse:* ${d.servico}`,
    d.mensagem?.trim() ? `*Sobre a ideia:* ${d.mensagem.trim()}` : null,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = montarMensagem();
  if (msg) window.open(linkWhats(msg), "_blank", "noopener");
});
document.getElementById("enviar-email").addEventListener("click", () => {
  const msg = montarMensagem();
  if (msg) window.location.href = linkEmail("Projeto - Rubrum", msg.replace(/\*/g, ""));
});
form.addEventListener("input", (e) => {
  if (e.target.name === "nome" && e.target.value.trim()) e.target.setAttribute("aria-invalid", "false");
  if (e.target.name === "servico") escolhas.classList.remove("is-invalid");
  if (!erro.hidden && form.elements.nome.value.trim() && new FormData(form).get("servico")) erro.hidden = true;
});

/* ---------- revelar ao rolar ----------
 * Só anima o que começa fora da tela: o que já está visível
 * ao carregar aparece direto, sem esperar. */
const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduz) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      }),
    { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => {
    if (el.getBoundingClientRect().top > window.innerHeight) {
      el.classList.add("will-reveal");
      io.observe(el);
    }
  });
}
