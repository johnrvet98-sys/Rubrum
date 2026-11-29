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
const linkEmail = (assunto) => `mailto:${CONTATO.email}?subject=${encodeURIComponent(assunto)}`;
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
document.querySelectorAll(".mobile-menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- portfólio ---------- */
const projetos = (Array.isArray(window.PROJETOS) ? window.PROJETOS : []).filter((p) => p.mostrar !== false);

document.getElementById("galeria").innerHTML = projetos
  .map((p) => {
    const link = (p.link || "").trim();
    const href = link || linkWhats(`Olá! Vi o projeto "${p.nome}" no site da Rubrum e gostaria de uma demonstração.`);
    const texto = link ? "Visitar projeto" : "Solicitar demonstração";
    return `
      <a class="piece reveal" href="${esc(href)}" target="_blank" rel="noopener">
        <div class="piece__frame">
          <div class="piece__img">
            ${p.imagem ? `<img src="${esc(p.imagem)}" alt="Tela do projeto ${esc(p.nome)}" loading="lazy" width="1200" height="675" />` : ""}
            <div class="piece__fallback" ${p.imagem ? "hidden" : ""}>${esc(p.nome)}</div>
          </div>
        </div>
        <span class="piece__cat">${esc(p.categoria)}</span>
        <h3 class="piece__name">${esc(p.nome)}</h3>
        <span class="piece__more">${texto}</span>
      </a>`;
  })
  .join("");

document.querySelectorAll(".piece__img img").forEach((img) =>
  img.addEventListener("error", () => {
    img.parentElement.querySelector(".piece__fallback")?.removeAttribute("hidden");
    img.remove();
  })
);

/* ---------- formulário ---------- */
const form = document.getElementById("form-orcamento");
const erro = document.getElementById("form-erro");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const nome = (d.nome || "").trim();
  const faltaNome = !nome;
  const faltaServico = !d.servico;
  form.elements.nome.setAttribute("aria-invalid", String(faltaNome));
  form.elements.servico.setAttribute("aria-invalid", String(faltaServico));
  if (faltaNome || faltaServico) {
    erro.textContent = faltaNome ? "Escreva seu nome para continuarmos." : "Selecione o serviço desejado.";
    erro.hidden = false;
    (faltaNome ? form.elements.nome : form.elements.servico).focus();
    return;
  }
  erro.hidden = true;
  const msg = [
    "Olá, Rubrum! Gostaria de um orçamento.",
    "",
    `*Nome:* ${nome}`,
    `*Serviço:* ${d.servico}`,
    d.mensagem?.trim() ? `*Mensagem:* ${d.mensagem.trim()}` : null,
  ]
    .filter((l) => l !== null)
    .join("\n");
  window.open(linkWhats(msg), "_blank", "noopener");
});
form.addEventListener("input", (e) => {
  if (e.target.value?.trim()) e.target.setAttribute("aria-invalid", "false");
  if (!erro.hidden && form.elements.nome.value.trim() && form.elements.servico.value) erro.hidden = true;
});

/* ---------- revelar ao rolar (só o que começa fora da tela) ---------- */
const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduz) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add("is-in");
        io.unobserve(el);
        setTimeout(() => el.classList.remove("will-reveal", "is-in"), 1300);
      }),
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el, i) => {
    if (el.getBoundingClientRect().top > window.innerHeight) {
      el.classList.add("will-reveal");
      el.style.transitionDelay = `${(i % 3) * 90}ms`;
      io.observe(el);
    }
  });
}
