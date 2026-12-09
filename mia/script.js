/* ============================================================
   MIA — Corte láser y doblez CNC
   Interacciones: reveal on scroll, contadores, filtros de
   galería, menú móvil y formulario → WhatsApp.
   ============================================================ */

// WhatsApp oficial de MIA
const WHATSAPP = "524442496367";

/* ---------- Reveal on scroll (con stagger automático) ---------- */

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

reveals.forEach((el, i) => {
  // stagger entre hermanos consecutivos del mismo contenedor
  const hermanos = el.parentElement
    ? [...el.parentElement.children].filter((h) => h.classList.contains("reveal"))
    : [el];
  const indice = hermanos.indexOf(el);
  el.style.setProperty("--delay", `${Math.min(indice * 0.09, 0.45)}s`);
  observador.observe(el);
});

/* ---------- Contadores del hero ---------- */

const contadores = document.querySelectorAll(".stat__num[data-count]");

const observadorStats = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      animarContador(entrada.target);
      observadorStats.unobserve(entrada.target);
    });
  },
  { threshold: 0.6 }
);

contadores.forEach((c) => observadorStats.observe(c));

function animarContador(el) {
  const objetivo = parseFloat(el.dataset.count);
  const decimales = parseInt(el.dataset.decimals || "0", 10);
  const prefijo = el.dataset.prefix || "";
  const duracion = 1400;
  const inicio = performance.now();

  function tick(ahora) {
    const progreso = Math.min((ahora - inicio) / duracion, 1);
    // easing out-cubic para frenada suave
    const suave = 1 - Math.pow(1 - progreso, 3);
    el.textContent = prefijo + (objetivo * suave).toFixed(decimales);
    if (progreso < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/* ---------- Filtros de galería ---------- */

const filtros = document.querySelectorAll(".filtro");
const obras = document.querySelectorAll(".obra");

filtros.forEach((boton) => {
  boton.addEventListener("click", () => {
    filtros.forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-pressed", "false");
    });
    boton.classList.add("is-active");
    boton.setAttribute("aria-pressed", "true");

    const filtro = boton.dataset.filter;

    obras.forEach((obra) => {
      const visible = filtro === "todo" || obra.dataset.cat === filtro;
      obra.classList.toggle("is-hidden", !visible);
    });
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

// cerrar el menú al elegir una sección
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Formulario → WhatsApp ---------- */

const form = document.getElementById("formCotiza");

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const datos = new FormData(form);
  const nombre = (datos.get("nombre") || "").toString().trim();
  const telefono = (datos.get("telefono") || "").toString().trim();
  const material = (datos.get("material") || "").toString();
  const mensaje = (datos.get("mensaje") || "").toString().trim();

  const texto =
    `Hola MIA, quiero cotizar un proyecto.\n\n` +
    `*Nombre:* ${nombre}\n` +
    (telefono ? `*Teléfono:* ${telefono}\n` : "") +
    `*Material:* ${material}\n` +
    `*Proyecto:* ${mensaje}`;

  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
});

/* ---------- Año del footer ---------- */

document.getElementById("anio").textContent = new Date().getFullYear();
