(function () {
  "use strict";

  /* ---- Theme toggle (persisted, respects system preference) ---- */
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var icon = toggle ? toggle.querySelector(".theme-toggle__icon") : null;

  function systemPrefersDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function currentTheme() {
    return root.getAttribute("data-theme") ||
      (systemPrefersDark() ? "dark" : "light");
  }
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (icon) icon.textContent = theme === "dark" ? "☀️" : "🌙";
    if (toggle) toggle.setAttribute("aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }

  try {
    var saved = localStorage.getItem("theme");
    if (saved) applyTheme(saved);
    else applyTheme(systemPrefersDark() ? "dark" : "light");
  } catch (e) {
    applyTheme(systemPrefersDark() ? "dark" : "light");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  /* ---- Mobile nav ---- */
  var navToggle = document.querySelector(".nav__toggle");
  var navMenu = document.getElementById("nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navMenu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- Skills (data-driven so the markup stays in sync with the resume) ---- */
  var SKILLS = [
    { group: "Backend", items: ["Java", "Spring Boot", "Spring MVC", "Spring Security", "Spring Data JPA", "Hibernate", "Microservices", "Spring Cloud", "REST APIs"] },
    { group: "Distributed Systems", items: ["Apache Kafka", "Redis", "MongoDB"] },
    { group: "Databases", items: ["PostgreSQL", "Oracle Database", "MySQL"] },
    { group: "Frontend", items: ["JavaScript", "TypeScript", "jQuery", "HTML5", "CSS3", "Thymeleaf"] },
    { group: "Testing", items: ["JUnit", "Mockito"] },
    { group: "Tools & Version Control", items: ["Git", "SVN (TortoiseSVN)", "Maven", "Postman", "Docker"] },
    { group: "Practices", items: ["Agile / Scrum", "Performance Profiling", "Security Hardening", "CI/CD"] }
  ];
  var grid = document.getElementById("skills-grid");
  if (grid) {
    SKILLS.forEach(function (s) {
      var card = document.createElement("div");
      card.className = "skill-group";
      var h3 = document.createElement("h3");
      h3.textContent = s.group;
      var ul = document.createElement("ul");
      s.items.forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
      });
      card.appendChild(h3);
      card.appendChild(ul);
      grid.appendChild(card);
    });
  }

  /* ---- Footer year ---- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---- Reveal on scroll ---- */
  var revealEls = document.querySelectorAll(".section");
  if ("IntersectionObserver" in window) {
    revealEls.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---- Contact form: builds a mailto so no backend is needed (keeps phone private) ---- */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();

      if (!name || !email || !message) {
        setStatus("Please fill in every field.", "is-error");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setStatus("Please enter a valid email address.", "is-error");
        return;
      }

      var subject = encodeURIComponent("Portfolio enquiry from " + name);
      var body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
      window.location.href = "mailto:shivpratapnbd@gmail.com?subject=" + subject + "&body=" + body;
      setStatus("Opening your email app…", "is-ok");
      form.reset();
    });
  }
  function setStatus(msg, cls) {
    if (!status) return;
    status.textContent = msg;
    status.className = "form-status " + (cls || "");
  }
})();
