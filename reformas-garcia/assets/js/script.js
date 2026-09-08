(function () {
  "use strict";

  function safe(fn, name) {
    try { fn(); } catch (e) { console.warn("[init failed]", name, e); }
  }

  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    function onScroll() {
      if (window.scrollY > 40) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initNavToggle() {
    var toggle = document.querySelector(".nav-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      document.body.classList.toggle("nav-open");
    });
    document.querySelectorAll(".main-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
      });
    });
  }

  function initWordReveal() {
    document.querySelectorAll("[data-word-reveal]").forEach(function (el) {
      var wi = 0;
      function wrap(node) {
        if (node.nodeType === 3) {
          var parts = node.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          parts.forEach(function (p) {
            if (/^\s+$/.test(p)) {
              frag.appendChild(document.createTextNode(p));
            } else if (p) {
              var ww = document.createElement("span");
              ww.className = "word-wrap";
              var inner = document.createElement("span");
              inner.className = "word";
              inner.style.transitionDelay = wi * 55 + "ms";
              inner.textContent = p;
              ww.appendChild(inner);
              frag.appendChild(ww);
              wi++;
            }
          });
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === 1) {
          Array.from(node.childNodes).forEach(wrap);
        }
      }
      Array.from(el.childNodes).forEach(wrap);
    });
  }

  function initReveal() {
    var targets = document.querySelectorAll("[data-word-reveal], .rev");
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (t) { t.classList.add("vis"); });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("vis");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    targets.forEach(function (t) { io.observe(t); });
    setTimeout(function () {
      targets.forEach(function (t) { t.classList.add("vis"); });
    }, 6000);
  }

  function initMagnetic() {
    if (window.matchMedia("(hover: none)").matches) return;
    document.querySelectorAll("[data-magnetic]").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.3;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.3;
        btn.style.transition = "";
        btn.style.transform = "translate(" + dx + "px," + dy + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transition = "transform 0.5s cubic-bezier(0.16,1,0.3,1)";
        btn.style.transform = "translate(0,0)";
      });
    });
  }

  function initYear() {
    var el = document.querySelector("[data-year]");
    if (el) el.textContent = new Date().getFullYear();
  }

  function initQuoteForm() {
    var form = document.querySelector("#quote-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var nombre = (data.get("nombre") || "").toString().trim();
      var poblacion = (data.get("poblacion") || "").toString().trim();
      var servicio = (data.get("servicio") || "").toString().trim();
      var mensaje = (data.get("mensaje") || "").toString().trim();
      var lines = ["Hola Reformas García, quiero pedir presupuesto."];
      if (nombre) lines.push("Nombre: " + nombre);
      if (poblacion) lines.push("Población: " + poblacion);
      if (servicio) lines.push("Servicio: " + servicio);
      if (mensaje) lines.push("Detalles: " + mensaje);
      var text = encodeURIComponent(lines.join("\n"));
      window.open("https://wa.me/34603492753?text=" + text, "_blank");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    safe(initHeader, "initHeader");
    safe(initNavToggle, "initNavToggle");
    safe(initWordReveal, "initWordReveal");
    safe(initReveal, "initReveal");
    safe(initMagnetic, "initMagnetic");
    safe(initYear, "initYear");
    safe(initQuoteForm, "initQuoteForm");
  });
})();
