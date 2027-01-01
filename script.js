// Cre8iveWeb site interactions — no backend needed (works on Vercel free & any hosting)
(function () {
  "use strict";
  var EMAIL = "info.cre8iveweb@gmail.com";

  // Mobile menu
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("mainNav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Scroll reveal
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Work filter
  var filterBtns = document.querySelectorAll(".filter-btn");
  var workCards = document.querySelectorAll(".work-card");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      workCards.forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-cat") === f;
        card.classList.toggle("hidden", !show);
        if (show) card.classList.add("visible");
      });
    });
  });

  // Service pre-select from service cards
  var serviceSelect = document.getElementById("serviceSelect");
  document.querySelectorAll("[data-service]").forEach(function (link) {
    link.addEventListener("click", function () {
      var wanted = link.getAttribute("data-service");
      if (serviceSelect) {
        for (var i = 0; i < serviceSelect.options.length; i++) {
          if (serviceSelect.options[i].text.replace(/\s+/g, " ").trim() === wanted) {
            serviceSelect.selectedIndex = i;
            break;
          }
        }
      }
    });
  });

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    q.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".faq-a").style.maxHeight = "0";
        other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
        q.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Contact form -> ready-to-send email (free, no backend) + copy for Messenger
  var form = document.getElementById("contactForm");
  var errorBox = document.getElementById("formError");
  function buildMessage() {
    var data = new FormData(form);
    var name = (data.get("name") || "").toString().trim();
    var reach = (data.get("reach") || "").toString().trim();
    var service = (data.get("service") || "").toString().trim();
    var budget = (data.get("budget") || "").toString().trim();
    var message = (data.get("message") || "").toString().trim();
    if (!name || !reach || !message) return null;
    var lines = [
      "Hello Cre8iveWeb,",
      "",
      "My name is " + name + ".",
      "Service needed: " + service,
      budget ? "Budget: " + budget : null,
      "",
      message,
      "",
      "Please reply to: " + reach
    ].filter(Boolean);
    return { name: name, service: service, body: lines.join("\n") };
  }
  function showError(msg) {
    if (!errorBox) return;
    errorBox.textContent = msg;
    errorBox.hidden = !msg;
  }
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var built = buildMessage();
      if (!built) { showError("Please fill your name, email/phone and project details."); return; }
      showError("");
      var subject = "New project enquiry — " + built.service + " (" + built.name + ")";
      window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(built.body);
    });
    var copyBtn = document.getElementById("copyBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var built = buildMessage();
        if (!built) { showError("Please fill your name, email/phone and project details first."); return; }
        showError("");
        var done = function () {
          copyBtn.textContent = "✓ Copied — paste it in Messenger";
          setTimeout(function () { copyBtn.textContent = "Copy Message for Messenger"; }, 3500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(built.body).then(done).catch(function () {
            window.open("https://m.me/cre8iveweb", "_blank");
          });
        } else {
          window.open("https://m.me/cre8iveweb", "_blank");
        }
      });
    }
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
