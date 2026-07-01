/* Lux Ride Experience Portugal */
(function () {
  "use strict";

  var WHATSAPP_NUMBER = "351935723941";

  /* ---- Language ---- */
  window.setLanguage = function (lang) {
    var body = document.body;
    var btnPT = document.getElementById("btnPT");
    var btnEN = document.getElementById("btnEN");

    if (lang === "en") {
      body.classList.add("lang-en");
      btnEN.classList.add("active");
      btnPT.classList.remove("active");
      document.documentElement.lang = "en";
    } else {
      body.classList.remove("lang-en");
      btnPT.classList.add("active");
      btnEN.classList.remove("active");
      document.documentElement.lang = "pt-PT";
    }
    try { localStorage.setItem("luxride-lang", lang); } catch (e) {}
  };

  /* ---- Mobile menu ---- */
  window.toggleMenu = function () {
    document.getElementById("nav").classList.toggle("open");
    document.querySelector(".menu-btn").classList.toggle("open");
  };

  /* ---- WhatsApp form ---- */
  window.sendToWhatsApp = function (event) {
    event.preventDefault();
    var isEN = document.body.classList.contains("lang-en");

    var val = function (id) {
      var el = document.getElementById(id);
      return el ? el.value.trim() : "";
    };

    var name = val("name");
    var phone = val("phone");
    var service = document.getElementById("service").value;
    var date = document.getElementById("date").value;
    var passengers = val("passengers");
    var destination = val("destination");
    var message = val("message");

    var tbd = isEN ? "To be defined" : "A definir";
    var none = isEN ? "No additional message" : "Sem mensagem adicional";

    var lines = isEN
      ? [
          "Hello, I would like to request a quote for Lux Ride Experience Portugal.",
          "",
          "Name: " + name,
          "Contact: " + phone,
          "Service: " + service,
          "Preferred date: " + (date || tbd),
          "Passengers: " + (passengers || tbd),
          "Destination/Route: " + (destination || tbd),
          "Message: " + (message || none)
        ]
      : [
          "Olá, gostaria de solicitar um orçamento para a Lux Ride Experience Portugal.",
          "",
          "Nome: " + name,
          "Contacto: " + phone,
          "Serviço: " + service,
          "Data pretendida: " + (date || tbd),
          "N.º de passageiros: " + (passengers || tbd),
          "Destino/Percurso: " + (destination || tbd),
          "Mensagem: " + (message || none)
        ];

    var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank");
  };

  document.addEventListener("DOMContentLoaded", function () {
    /* Restore language preference */
    try {
      var saved = localStorage.getItem("luxride-lang");
      if (saved === "en") window.setLanguage("en");
    } catch (e) {}

    /* Current year */
    var yr = document.getElementById("year");
    if (yr) yr.textContent = new Date().getFullYear();

    /* Header scroll state */
    var header = document.getElementById("header");
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    /* Close mobile menu on link click */
    document.querySelectorAll("#nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        document.getElementById("nav").classList.remove("open");
        document.querySelector(".menu-btn").classList.remove("open");
      });
    });

    /* Reveal on scroll */
    var targets = document.querySelectorAll(
      ".section__head, .about__image, .about__points li, .tour, .feature, .service, .contact__panel, .contact__form, .hero__content, .hero__figure"
    );
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      targets.forEach(function (el, i) {
        el.classList.add("reveal");
        el.style.transitionDelay = (i % 3) * 0.08 + "s";
        io.observe(el);
      });
    }
  });
})();
