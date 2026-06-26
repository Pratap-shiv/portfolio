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

  /* ---- Contact form: submits to Web3Forms so messages arrive in the inbox directly.
         Falls back to a mailto: draft if the access key hasn't been configured yet. ---- */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  var submitBtn = document.getElementById("cf-submit");
  var EMAIL = "shivpratapnbd@gmail.com";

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

      var accessKey = (form.access_key && form.access_key.value) || "";

      // Not configured yet → graceful fallback to a pre-filled email draft.
      if (!accessKey || accessKey.indexOf("YOUR-WEB3FORMS") !== -1) {
        var subject = encodeURIComponent("Portfolio enquiry from " + name);
        var body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
        window.location.href = "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
        setStatus("Opening your email app…", "is-ok");
        return;
      }

      // Configured → send directly via Web3Forms, no email client needed.
      setBusy(true);
      setStatus("Sending…", "");

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: new FormData(form)
      })
        .then(function (res) { return res.json().then(function (data) { return { ok: res.ok, data: data }; }); })
        .then(function (r) {
          if (r.ok && r.data && r.data.success) {
            form.reset();
            setStatus("Thanks, " + name + " — your message was sent. I'll get back to you soon.", "is-ok");
          } else {
            setStatus("Couldn't send right now. Please email me at " + EMAIL + ".", "is-error");
          }
        })
        .catch(function () {
          setStatus("Network error. Please email me at " + EMAIL + ".", "is-error");
        })
        .finally(function () { setBusy(false); });
    });
  }

  function setBusy(busy) {
    if (!submitBtn) return;
    submitBtn.disabled = busy;
    submitBtn.textContent = busy ? "Sending…" : "Send message";
  }
  function setStatus(msg, cls) {
    if (!status) return;
    status.textContent = msg;
    status.className = "form-status " + (cls || "");
  }
})();
