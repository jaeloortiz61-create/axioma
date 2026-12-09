/* WorkShop · interacciones sutiles */
(function () {
  "use strict";

  /* Año dinámico en el footer */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Header: estado "scrolled" */
  var header = document.getElementById("header");
  var onScroll = function () {
    if (window.scrollY > 24) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Menú móvil */
  var burger = document.getElementById("burger");
  var mobileNav = document.getElementById("mobileNav");
  if (burger && mobileNav) {
    burger.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileNav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Acordeón de servicios: click en un servicio -> muestra el precio */
  document.querySelectorAll(".acc__head").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".acc");
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* Estado abierto/cerrado según el horario real de SLP
     L–V 9:00–19:00 · Sáb 9:00–15:00 · Dom cerrado */
  (function () {
    var statusEls = document.querySelectorAll(".js-status");
    if (!statusEls.length) return;

    // Minutos desde medianoche. Cierre exclusivo (19:00 = ya cerrado).
    var schedule = {
      0: null,           // Domingo
      1: [540, 1140],    // Lunes      9:00–19:00
      2: [540, 1140],    // Martes
      3: [540, 1140],    // Miércoles
      4: [540, 1140],    // Jueves
      5: [540, 1140],    // Viernes
      6: [540, 900]      // Sábado     9:00–15:00
    };

    var dayIndex = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

    function nowInSLP() {
      // Hora local del taller (America/Mexico_City), sin importar la zona del visitante.
      try {
        var parts = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Mexico_City",
          weekday: "short",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).formatToParts(new Date());
        var p = {};
        parts.forEach(function (x) { p[x.type] = x.value; });
        return {
          day: dayIndex[p.weekday],
          minutes: (parseInt(p.hour, 10) % 24) * 60 + parseInt(p.minute, 10)
        };
      } catch (e) {
        // Respaldo: hora local del dispositivo.
        var d = new Date();
        return { day: d.getDay(), minutes: d.getHours() * 60 + d.getMinutes() };
      }
    }

    function updateStatus() {
      var t = nowInSLP();
      var today = schedule[t.day];
      var isOpen = !!today && t.minutes >= today[0] && t.minutes < today[1];

      statusEls.forEach(function (el) {
        el.classList.toggle("is-open", isOpen);
        el.classList.toggle("is-closed", !isOpen);
        var txt = el.querySelector(".status__txt");
        if (txt) txt.textContent = isOpen ? "Abierto ahora" : "Cerrado ahora";
      });
    }

    updateStatus();
    setInterval(updateStatus, 60000); // se refresca cada minuto
  })();

  /* Reveal al hacer scroll */
  var reveals = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("in");
    });
  }
})();
