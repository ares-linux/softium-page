/**
 * SOFTIUM - Interacciones del sitio
 * - Menú móvil
 * - Header al hacer scroll
 * - Enlace activo por sección
 * - Botón volver arriba
 * - Galería/demo del proyecto
 * - Formulario de contacto (mailto)
 */
(function () {
  "use strict";

  // ==========================================
  // CONFIGURACIÓN DE CONTACTO (EDITAR AQUÍ)
  // ==========================================
  // Cuando tengan los datos reales, reemplazar estos valores:
  // Ejemplo correo: "contacto@softium.com"
  // Ejemplo WhatsApp: "521234567890" (código de país + número, sin + ni espacios)
  var CONTACT_EMAIL = ""; // "contacto@softium.com"
  var WHATSAPP_NUMBER = ""; // "521234567890"

  // ==========================================
  // Utilidades
  // ==========================================
  function qs(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }
  function qsa(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  // ==========================================
  // Header / menú móvil
  // ==========================================
  var header = qs("#site-header");
  var toggle = qs("#nav-toggle");
  var menu = qs("#nav-menu");
  var navLinks = qsa(".nav-link, .btn-nav");

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.classList.toggle("is-open", open);
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("nav-open", open);
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.contains("is-open");
      setMenu(!isOpen);
    });
  }

  // Cerrar menú al hacer clic en un enlace
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  // Cerrar menú al hacer clic fuera
  document.addEventListener("click", function (e) {
    if (!menu || !toggle) return;
    if (!menu.classList.contains("is-open")) return;
    if (header.contains(e.target)) return;
    setMenu(false);
  });

  // Cerrar menú con Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  // Estado del header al hacer scroll
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 10) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ==========================================
  // Enlace activo según sección visible
  // ==========================================
  var sections = qsa("section[id]");
  var anchorLinks = qsa('.nav-link[href^="#"]');

  function updateActiveLink() {
    var offset = 120;
    var currentId = "";

    sections.forEach(function (section) {
      var top = section.offsetTop - offset;
      var bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        currentId = section.getAttribute("id");
      }
    });

    anchorLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      var match = href === "#" + currentId;
      link.classList.toggle("active", match);
    });
  }

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  window.addEventListener("load", updateActiveLink);

  // ==========================================
  // Botón volver arriba
  // ==========================================
  var backToTop = qs("#back-to-top");

  function toggleBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 600) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  }

  window.addEventListener("scroll", toggleBackToTop, { passive: true });
  toggleBackToTop();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ==========================================
  // Galería / demo del proyecto
  // ==========================================
  var galleryDisplay = qs("#gallery-display");
  var thumbs = qsa(".thumb[data-screen]");

  var screens = {
    panel: {
      label: "Panel principal",
      title: "Vista general del negocio",
      kpis: [
        { label: "Clientes", value: "24", cls: "" },
        { label: "Trabajos activos", value: "8", cls: "green" },
        { label: "Cotizaciones", value: "12", cls: "" },
        { label: "Este mes", value: "Al día", cls: "green" }
      ],
      rows: [
        { name: "Servicio de mantenimiento", status: "En curso", pill: "green" },
        { name: "Instalación hidráulica", status: "Programado", pill: "blue" },
        { name: "Revisión general", status: "Cotizado", pill: "amber" }
      ]
    },
    trabajos: {
      label: "Trabajos",
      title: "Seguimiento de trabajos",
      kpis: [
        { label: "Pendientes", value: "3", cls: "" },
        { label: "En curso", value: "5", cls: "green" },
        { label: "Terminados", value: "16", cls: "" },
        { label: "Clientes", value: "24", cls: "green" }
      ],
      rows: [
        { name: "Cambio de tubería - Cliente A", status: "En curso", pill: "green" },
        { name: "Instalación de bomba - Cliente B", status: "Pendiente", pill: "amber" },
        { name: "Mantenimiento preventivo - Cliente C", status: "Terminado", pill: "blue" }
      ]
    },
    reportes: {
      label: "Reportes",
      title: "Reportes y respaldos",
      kpis: [
        { label: "Cotizaciones PDF", value: "12", cls: "" },
        { label: "Informes del mes", value: "1", cls: "green" },
        { label: "Respaldo", value: "Drive", cls: "" },
        { label: "Estado", value: "Seguro", cls: "green" }
      ],
      rows: [
        { name: "Cotización_COT-012.pdf", status: "PDF", pill: "green" },
        { name: "Informe_mensual_abril.xlsx", status: "Excel", pill: "blue" },
        { name: "Respaldo automático", status: "Google Drive", pill: "amber" }
      ]
    }
  };

  function renderScreen(key) {
    var data = screens[key];
    if (!data || !galleryDisplay) return;

    var kpisHtml = data.kpis.map(function (kpi) {
      return (
        '<div class="mock-kpi">' +
          '<p class="mock-kpi-label">' + escapeHtml(kpi.label) + '</p>' +
          '<p class="mock-kpi-value ' + (kpi.cls || "") + '">' + escapeHtml(kpi.value) + '</p>' +
        '</div>'
      );
    }).join("");

    var rowsHtml = data.rows.map(function (row) {
      return (
        '<div class="mock-row">' +
          '<span>' + escapeHtml(row.name) + '</span>' +
          '<span class="mock-pill ' + (row.pill || "") + '">' + escapeHtml(row.status) + '</span>' +
        '</div>'
      );
    }).join("");

    galleryDisplay.innerHTML =
      '<div class="screen-mock">' +
        '<p class="screen-mock-label">Ejemplo de pantalla · ' + escapeHtml(data.label) + '</p>' +
        '<p class="screen-mock-title">' + escapeHtml(data.title) + '</p>' +
        '<div class="mock-grid">' + kpisHtml + '</div>' +
        '<div class="mock-list">' + rowsHtml + '</div>' +
      '</div>';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  thumbs.forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      var key = thumb.getAttribute("data-screen");
      thumbs.forEach(function (t) {
        t.classList.remove("is-active");
        t.setAttribute("aria-pressed", "false");
      });
      thumb.classList.add("is-active");
      thumb.setAttribute("aria-pressed", "true");
      renderScreen(key);
    });
  });

  // Render inicial
  renderScreen("panel");

  // ==========================================
  // Datos de contacto (mostrar si están configurados)
  // ==========================================
  var emailDisplay = qs("#contact-email-display");
  var waDisplay = qs("#contact-wa-display");

  if (CONTACT_EMAIL && emailDisplay) {
    emailDisplay.textContent = CONTACT_EMAIL;
    emailDisplay.classList.remove("channel-pending");
  }

  if (WHATSAPP_NUMBER && waDisplay) {
    var waPretty = "+" + WHATSAPP_NUMBER;
    waDisplay.innerHTML = '<a href="https://wa.me/' + encodeURIComponent(WHATSAPP_NUMBER) + '" target="_blank" rel="noopener noreferrer" style="color:#1f7a55; text-decoration:underline;">' + escapeHtml(waPretty) + '</a>';
    waDisplay.classList.remove("channel-pending");
  }

  // ==========================================
  // Formulario de contacto
  // ==========================================
  var form = qs("#contact-form");
  var feedback = qs("#form-feedback");

  function showFeedback(message, type) {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.className = "form-feedback show " + (type || "");
  }

  function clearFeedback() {
    if (!feedback) return;
    feedback.textContent = "";
    feedback.className = "form-feedback";
  }

  function getValue(id) {
    var el = qs("#" + id);
    return el ? el.value.trim() : "";
  }

  function markError(id, hasError) {
    var el = qs("#" + id);
    if (!el) return;
    el.classList.toggle("has-error", !!hasError);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearFeedback();

      var name = getValue("name");
      var company = getValue("company");
      var email = getValue("email");
      var message = getValue("message");

      var hasError = false;
      if (!name) { markError("name", true); hasError = true; } else { markError("name", false); }
      if (!email || !isValidEmail(email)) { markError("email", true); hasError = true; } else { markError("email", false); }
      if (!message) { markError("message", true); hasError = true; } else { markError("message", false); }

      if (hasError) {
        showFeedback("Por favor completa los campos obligatorios (nombre, correo válido y mensaje).", "error");
        return;
      }

      var subject = "Contacto desde web SOFTIUM - " + name;
      var bodyLines = [
        "Hola SOFTIUM,",
        "",
        "Mi nombre es: " + name,
        "Empresa: " + (company || "No especificada"),
        "Correo de contacto: " + email,
        "",
        "Mensaje:",
        message
      ];
      var body = bodyLines.join("\n");

      // Si hay WhatsApp configurado, ofrecer/enviar por WhatsApp
      if (WHATSAPP_NUMBER) {
        var waText = "Hola SOFTIUM, soy " + name + (company ? " de " + company : "") + ". " + message + " (Mi correo: " + email + ")";
        var waUrl = "https://wa.me/" + encodeURIComponent(WHATSAPP_NUMBER) + "?text=" + encodeURIComponent(waText);
        window.open(waUrl, "_blank", "noopener");
        showFeedback("Se abrió WhatsApp con tu mensaje. Si no se abrió, revisa tu navegador.", "success");
        form.reset();
        return;
      }

      // Si hay correo configurado, usar mailto
      if (CONTACT_EMAIL) {
        var mailto = "mailto:" + encodeURIComponent(CONTACT_EMAIL)
          + "?subject=" + encodeURIComponent(subject)
          + "&body=" + encodeURIComponent(body);
        window.location.href = mailto;
        showFeedback("Se abrió tu aplicación de correo con el mensaje listo para enviar.", "success");
        form.reset();
        return;
      }

      // Sin datos configurados: copiar mensaje y avisar
      var fallbackText = subject + "\n\n" + body;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(fallbackText).then(function () {
          showFeedback("Aún no está configurado el correo/WhatsApp de SOFTIUM. Tu mensaje se copió al portapapeles para que puedas enviarlo cuando esté disponible.", "success");
        }).catch(function () {
          showFeedback("Aún no está configurado el correo/WhatsApp de SOFTIUM. Por favor guarda tu mensaje y contáctanos cuando los datos estén disponibles.", "error");
        });
      } else {
        showFeedback("Aún no está configurado el correo/WhatsApp de SOFTIUM. Por favor guarda tu mensaje y contáctanos cuando los datos estén disponibles.", "error");
      }
    });

    // Limpiar error al escribir
    ["name", "email", "message"].forEach(function (id) {
      var el = qs("#" + id);
      if (!el) return;
      el.addEventListener("input", function () {
        el.classList.remove("has-error");
      });
    });
  }
})();
