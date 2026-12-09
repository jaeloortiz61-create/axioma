/* ============================================================
   SASSERI CONSULTORES
   Interacciones: reveal on scroll, acordeón de servicios,
   menú móvil y formulario → correo.
   ============================================================ */

const CORREO = "contacto@sasseri.com.mx";

/* ---------- Reveal on scroll (con stagger entre hermanos) ---------- */

const reveals = document.querySelectorAll(".reveal");

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("is-visible");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

reveals.forEach((el) => {
  const hermanos = el.parentElement
    ? [...el.parentElement.children].filter((h) => h.classList.contains("reveal"))
    : [el];
  const indice = hermanos.indexOf(el);
  el.style.setProperty("--delay", `${Math.min(indice * 0.08, 0.4)}s`);
  observador.observe(el);
});

/* ---------- Acordeón de servicios (uno abierto a la vez) ---------- */

const fichas = document.querySelectorAll(".ficha__btn");

fichas.forEach((boton) => {
  boton.addEventListener("click", () => {
    const abierto = boton.getAttribute("aria-expanded") === "true";

    fichas.forEach((b) => {
      b.setAttribute("aria-expanded", "false");
      document.getElementById(b.getAttribute("aria-controls")).hidden = true;
    });

    if (!abierto) {
      boton.setAttribute("aria-expanded", "true");
      document.getElementById(boton.getAttribute("aria-controls")).hidden = false;
    }
  });
});

/* ---------- Menú móvil ---------- */

const burger = document.getElementById("navBurger");
const links = document.getElementById("navLinks");

burger.addEventListener("click", () => {
  const abierto = links.classList.toggle("is-open");
  burger.classList.toggle("is-open", abierto);
  burger.setAttribute("aria-expanded", String(abierto));
  burger.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});

links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Formulario → correo ---------- */

const form = document.getElementById("formAsesoria");

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const datos = new FormData(form);
  const nombre = (datos.get("nombre") || "").toString().trim();
  const correo = (datos.get("correo") || "").toString().trim();
  const telefono = (datos.get("telefono") || "").toString().trim();
  const tema = (datos.get("tema") || "").toString();
  const mensaje = (datos.get("mensaje") || "").toString().trim();

  const asunto = `Solicitud de asesoría — ${nombre}`;
  const cuerpo =
    `Nombre: ${nombre}\n` +
    `Correo: ${correo}\n` +
    (telefono ? `Teléfono: ${telefono}\n` : "") +
    `Tema de interés: ${tema}\n\n` +
    `${mensaje}`;

  window.location.href =
    `mailto:${CORREO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
});

/* ---------- Año del footer ---------- */

document.getElementById("anio").textContent = new Date().getFullYear();
