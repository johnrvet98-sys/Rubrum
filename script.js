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
document.querySelectorAll(".js-mail").forEach((a) => (a.href = linkEmail("Orçamento - Rubrum")));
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
};
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
document.querySelectorAll(".nav__menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- projetos ---------- */
const projetos = Array.isArray(window.PROJETOS) ? window.PROJETOS : [];
const icone = (id) => `<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#${id}" /></svg>`;

function destino(p) {
  const link = (p.link || "").trim();
  return link
    ? { href: link, texto: "Visitar projeto" }
    : { href: linkWhats(`Olá! Vi o projeto "${p.nome}" no site da Rubrum e gostaria de uma demonstração.`), texto: "Pedir demonstração" };
}

// faixa que desliza
const reel = document.getElementById("reel");
const itensReel = projetos
  .filter((p) => p.imagem)
  .map((p) => `<div class="reel__item"><img src="${esc(p.imagem)}" alt="" loading="lazy" width="1200" height="675" /></div>`)
  .join("");
reel.innerHTML = itensReel + itensReel;

// grade de projetos
document.getElementById("lista-projetos").innerHTML = projetos
  .map((p, i) => {
    const d = destino(p);
    const grande = p.destaque && i === 0;
    const tags = (p.tags || []).slice(0, 3).map((t) => `<li>${esc(t)}</li>`).join("");
    return `
      <article class="card proj reveal${grande ? " proj--big" : ""}" style="--c: ${esc(p.cor || "#c0452f")}">
        <div class="proj__media">
          <div class="proj__frame">
            <div class="win__bar"><i></i><i></i><i></i></div>
            ${p.imagem ? `<img src="${esc(p.imagem)}" alt="Tela do projeto ${esc(p.nome)}" loading="lazy" width="1200" height="675" />` : ""}
            <div class="proj__fallback" ${p.imagem ? "hidden" : ""}>${esc(p.nome)}</div>
          </div>
        </div>
        <div class="proj__body">
          <div class="proj__top">
            <span class="proj__cat">${esc(p.categoria)}</span>
            <span class="proj__go">${icone("i-out")}</span>
          </div>
          <h3 class="proj__title">${esc(p.nome)}</h3>
          <p class="proj__desc">${esc(p.descricao)}</p>
          ${grande && tags ? `<ul class="proj__tags">${tags}</ul>` : ""}
        </div>
        <a class="proj__link" href="${esc(d.href)}" target="_blank" rel="noopener" aria-label="${esc(d.texto)}: ${esc(p.nome)}"></a>
      </article>`;
  })
  .join("") +
  `<article class="card proj-cta reveal">
      <img src="assets/emblema.webp" alt="" width="600" height="636" />
      <h3>Seu projeto pode ser o próximo.</h3>
      <p>Conte sua ideia e receba uma proposta sob medida, sem compromisso.</p>
      <a class="btn btn--glow btn--sm" href="${linkWhats("Olá! Vi os projetos no site da Rubrum e quero criar o meu.")}" target="_blank" rel="noopener">Começar meu projeto ${icone("i-arrow")}</a>
    </article>`;

document.querySelectorAll(".proj__frame img").forEach((img) =>
  img.addEventListener("error", () => {
    img.parentElement.querySelector(".proj__fallback")?.removeAttribute("hidden");
    img.remove();
  })
);

/* ---------- luz que segue o cursor nos cartões ---------- */
if (window.matchMedia("(hover: hover)").matches) {
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest?.(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
}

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
    erro.textContent =
      faltaNome && faltaServico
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
    "Olá, Rubrum! Gostaria de um orçamento.",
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
  if (msg) window.location.href = linkEmail("Orçamento - Rubrum", msg.replace(/\*/g, ""));
});
form.addEventListener("input", (e) => {
  if (e.target.name === "nome" && e.target.value.trim()) e.target.setAttribute("aria-invalid", "false");
  if (e.target.name === "servico") escolhas.classList.remove("is-invalid");
  if (!erro.hidden && form.elements.nome.value.trim() && new FormData(form).get("servico")) erro.hidden = true;
});

/* ---------- revelar ao rolar (só o que começa fora da tela) ---------- */
const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduz) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          const el = en.target;
          el.classList.add("is-in");
          io.unobserve(el);
          setTimeout(() => el.classList.remove("will-reveal", "is-in"), 1000);
        }
      }),
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => {
    if (el.getBoundingClientRect().top > window.innerHeight) {
      el.classList.add("will-reveal");
      io.observe(el);
    }
  });
}
