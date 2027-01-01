// Cre8iveWeb v2 — projects are data-driven: add a new object to PROJECTS to show a new project.
(function () {
  "use strict";
  var EMAIL = "info.cre8iveweb@gmail.com";

  /* ======= ADD / EDIT PROJECTS HERE =======
     category: web | ecommerce | branding | marketing
     art: art-jomai | art-fashion | art-education | art-agency | art-jewelry | art-social
     link: live URL or "" if none yet                                        */
  var PROJECTS = [
    {
      title: "Jomai — Savings App",
      category: "web", catLabel: "Web App · Fintech",
      art: "art-jomai", mockTitle: "Save smarter, every day", mockText: "Bangla savings goals, calendar & reports",
      desc: "A complete savings web app for Bangladeshi users — Google & email sign-in, savings entries, custom goals with progress tracking, calendar and reports. Designed, built and deployed end to end, with account isolation verified live.",
      role: "Design & Development", services: "Web App, UI/UX, Deployment", status: "Live",
      tags: ["Web App", "UI/UX", "Supabase", "Vercel"],
      link: "https://jomai-navy.vercel.app"
    },
    {
      title: "JM Fashion BD",
      category: "ecommerce", catLabel: "E-commerce · Fashion",
      art: "art-fashion", mockTitle: "Fashion that sells online", mockText: "WooCommerce storefront & checkout",
      desc: "WooCommerce fashion store build — product catalogue structure, storefront design and a checkout flow tested with real test orders, ready for the brand's own products and campaigns.",
      role: "Store Design & Build", services: "E-commerce, WooCommerce", status: "Delivered",
      tags: ["E-commerce", "WooCommerce", "Store Design"],
      link: "https://jmfashionbd.com"
    },
    {
      title: "Hikmah Education",
      category: "web", catLabel: "Website · Education",
      art: "art-education", mockTitle: "Study abroad, guided", mockText: "Admissions content & success stories",
      desc: "Ongoing digital work for a study-abroad consultancy — website success-story system with SEO-structured student stories, admission campaign creatives and content that builds parent and student trust.",
      role: "Web Content & Design", services: "Website, SEO Content, Campaigns", status: "Ongoing",
      tags: ["Website", "SEO", "Content", "Campaigns"],
      link: "https://hikmaheducationbd.com"
    },
    {
      title: "Cre8iveWeb Agency Site",
      category: "branding", catLabel: "Branding · Website",
      art: "art-agency", mockTitle: "Innovate With Us", mockText: "Our own brand, designed in-house",
      desc: "Our own agency website — CW pixel monogram identity, navy-to-violet brand system, editorial layout, project showcase and a customer-friendly enquiry flow. Designed and built by the studio, for the studio.",
      role: "Brand & Web Design", services: "Branding, Web Design, Development", status: "Live",
      tags: ["Branding", "Web Design", "Identity"],
      link: "https://cre8iveweb.github.io/"
    },
    {
      title: "Jewellery Photo Retouching",
      category: "branding", catLabel: "Product Design · E-commerce",
      art: "art-jewelry", mockTitle: "Sparkle that sells", mockText: "High-end product enhancement",
      desc: "Professional jewellery and product photo retouching for e-commerce — background removal, colour correction, diamond sparkle and gemstone detailing, reflection and shadow creation for ready-to-upload listings.",
      role: "Photo Retouching", services: "Retouching, Product Design", status: "Service",
      tags: ["Retouching", "E-commerce", "Product"],
      link: "https://www.facebook.com/cre8iveweb/"
    },
    {
      title: "Social Media Campaigns",
      category: "marketing", catLabel: "Digital Marketing · Social",
      art: "art-social", mockTitle: "Posts that stop the scroll", mockText: "Facebook & Instagram creatives",
      desc: "Scroll-stopping social media and ad campaign design — admission campaigns, offer creatives, cover/profile branding and monthly content packs that keep pages active, premium and enquiry-focused.",
      role: "Campaign Design", services: "Social Media, Ad Creative", status: "Service",
      tags: ["Marketing", "Social Media", "Ads"],
      link: "https://www.facebook.com/cre8iveweb/"
    }
  ];

  var SERVICES = [
    { n: "01", title: "Web Design & Development", desc: "Fast, secure, mobile-first websites for businesses, portfolios and online stores — designed to turn visitors into customers, not just to look pretty.", items: ["Business & portfolio websites", "E-commerce stores", "Landing pages that sell", "Web apps & dashboards"], cta: "Start with web" },
    { n: "02", title: "Digital Marketing", desc: "Campaigns and content that put your business in front of the right people — with creative that looks premium and offers that feel honest.", items: ["Facebook & Instagram marketing", "Ad creative & campaign design", "Content that builds trust", "Enquiry-focused landing pages"], cta: "Market my business" },
    { n: "03", title: "Branding & Design", desc: "A memorable logo and complete identity system — colours, typography and designs that make your brand instantly recognisable everywhere.", items: ["Logo & brand identity", "Social media design", "Business cards & stationery", "Flyers, brochures & banners"], cta: "Build my brand" },
    { n: "04", title: "SEO & Growth", desc: "Get found on Google and keep growing — SEO-ready structure, keyword-focused pages and ongoing optimisation based on real searches.", items: ["SEO-friendly website setup", "On-page optimisation", "Success-story & blog SEO", "Growth-focused improvements"], cta: "Grow on Google" },
    { n: "05", title: "Maintenance & Support", desc: "We stay with you after launch — updates, fixes, new pages and design help whenever your business needs it, without the agency runaround.", items: ["Website updates & fixes", "New pages & features", "Monthly design support", "Friendly, reachable team"], cta: "Get support" }
  ];

  var FAQS = [
    ["How much does a website or design project cost?", "Every project is different, so we give a clear, custom quote after a free consultation — based on your pages, features and timeline. No hidden charges; you approve the quote before we start."],
    ["How long does a project take?", "Logo and social media design can be delivered in a few days. A business website typically takes 1–3 weeks depending on content and features. We confirm a timeline before starting and keep you updated."],
    ["Can you show our projects on the website?", "Yes — the Selected Projects section above is built for exactly that. Send us your project names, links and photos, and we will add them as proper case-study cards with filters and detail views."],
    ["I don't have content or photos. Can you help?", "Yes. We guide you on what is needed, help structure your text, and can design banners and visuals for your pages and social media."],
    ["Do you work with clients outside Bangladesh?", "Absolutely. We work remotely with clients worldwide and communicate by email, Messenger and video call."],
    ["What do you need from me to start?", "Just tell us about your business, your goals and any examples you like. Send the contact form below or message us on WhatsApp — we will take it from there."]
  ];

  // Marquee
  var words = ["Web Design & Development", "Digital Marketing", "Branding & Design", "SEO & Growth", "Maintenance & Support", "Innovate With Us"];
  var track = document.getElementById("marqueeTrack");
  if (track) {
    var html = words.map(function (w) { return "<span>" + w + "</span><i>✦</i>"; }).join("");
    track.innerHTML = html + html;
  }

  // Projects render + filter + modal
  var grid = document.getElementById("projectGrid");
  var filters = document.getElementById("projectFilters");
  var modal = document.getElementById("projectModal");
  function mockHTML(p) {
    return '<div class="mock"><div class="mock-bar"><i></i><i></i><i></i></div><h4>' + p.mockTitle + '</h4><p>' + p.mockText + '</p><span class="mock-pill">View Project</span><div class="mock-lines"><span></span><span></span><span></span></div></div>';
  }
  if (grid) {
    var limit = Number(grid.getAttribute("data-limit")) || PROJECTS.length;
    grid.innerHTML = PROJECTS.slice(0, limit).map(function (p, i) {
      return '<button type="button" class="project-card reveal" data-cat="' + p.category + '" data-index="' + i + '" aria-haspopup="dialog">' +
        '<div class="project-art ' + p.art + '">' + mockHTML(p) + '</div>' +
        '<div class="project-meta"><span class="cat">' + p.catLabel + '</span><h3>' + p.title + '</h3><p>' + p.desc.split(".")[0] + '.</p>' +
        '<div class="project-tags">' + p.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("") + '</div>' +
        '<p class="project-open">Open case study →</p></div></button>';
    }).join("");
  }
  if (filters) {
    var cats = [["all", "All Projects"], ["web", "Websites & Apps"], ["ecommerce", "E-commerce"], ["branding", "Branding & Design"], ["marketing", "Marketing"]];
    filters.innerHTML = cats.map(function (c, i) {
      return '<button type="button" class="filter-btn' + (i === 0 ? " active" : "") + '" data-filter="' + c[0] + '">' + c[1] + '</button>';
    }).join("");
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filters.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      grid.querySelectorAll(".project-card").forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-cat") === f;
        card.classList.toggle("hidden", !show);
        if (show) card.classList.add("visible");
      });
    });
  }
  if (grid && modal) {
    grid.addEventListener("click", function (e) {
      var card = e.target.closest(".project-card");
      if (!card) return;
      var p = PROJECTS[Number(card.getAttribute("data-index"))];
      document.getElementById("modalArt").className = "modal-art " + p.art;
      document.getElementById("modalArt").innerHTML = mockHTML(p);
      document.getElementById("modalCat").textContent = p.catLabel;
      document.getElementById("modalTitle").textContent = p.title;
      document.getElementById("modalDesc").textContent = p.desc;
      document.getElementById("modalRole").textContent = p.role;
      document.getElementById("modalServices").textContent = p.services;
      document.getElementById("modalStatus").textContent = p.status;
      var link = document.getElementById("modalLink");
      if (p.link) { link.href = p.link; link.style.display = ""; } else { link.style.display = "none"; }
      if (typeof modal.showModal === "function") modal.showModal();
    });
    document.getElementById("modalClose").addEventListener("click", function () { modal.close(); });
    document.getElementById("modalCta").addEventListener("click", function () { modal.close(); });
    modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
  }

  // Services accordion
  var serviceList = document.getElementById("serviceList");
  if (serviceList) {
    serviceList.innerHTML = SERVICES.map(function (s) {
      return '<div class="service-item reveal"><button type="button" class="service-head" aria-expanded="false"><span class="num">(' + s.n + ')</span><h3>' + s.title + '</h3><span class="plus">+</span></button>' +
        '<div class="service-body"><div class="service-body-inner"><span></span><p>' + s.desc + '<br/><br/><a href="#contact" data-service="' + s.title + '">' + s.cta + ' →</a></p>' +
        '<ul>' + s.items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + '</ul></div></div></div>';
    }).join("");
    serviceList.addEventListener("click", function (e) {
      var head = e.target.closest(".service-head");
      if (!head) return;
      var item = head.parentElement;
      var body = item.querySelector(".service-body");
      var wasOpen = item.classList.contains("open");
      serviceList.querySelectorAll(".service-item.open").forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".service-body").style.maxHeight = "0";
        other.querySelector(".service-head").setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("open");
        body.style.maxHeight = body.scrollHeight + "px";
        head.setAttribute("aria-expanded", "true");
      }
    });
  }

  // FAQ
  var faqList = document.getElementById("faqList");
  if (faqList) {
    faqList.innerHTML = FAQS.map(function (f) {
      return '<div class="faq-item reveal"><button type="button" class="faq-q" aria-expanded="false">' + f[0] + '<span>+</span></button><div class="faq-a"><p>' + f[1] + '</p></div></div>';
    }).join("");
    faqList.addEventListener("click", function (e) {
      var q = e.target.closest(".faq-q");
      if (!q) return;
      var item = q.parentElement;
      var a = item.querySelector(".faq-a");
      var wasOpen = item.classList.contains("open");
      faqList.querySelectorAll(".faq-item.open").forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".faq-a").style.maxHeight = "0";
        other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
        q.setAttribute("aria-expanded", "true");
      }
    });
  }

  // Mobile menu
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("mainNav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
    });
  }

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Service pre-select
  var serviceSelect = document.getElementById("serviceSelect");
  document.addEventListener("click", function (e) {
    var link = e.target.closest("[data-service]");
    if (!link || !serviceSelect) return;
    var wanted = link.getAttribute("data-service");
    for (var i = 0; i < serviceSelect.options.length; i++) {
      if (serviceSelect.options[i].text.replace(/\s+/g, " ").trim() === wanted) { serviceSelect.selectedIndex = i; break; }
    }
  });

  // Contact form -> mailto + copy for Messenger
  var form = document.getElementById("contactForm");
  var errorBox = document.getElementById("formError");
  function buildMessage() {
    var data = new FormData(form);
    var name = (data.get("name") || "").toString().trim();
    var reach = (data.get("reach") || "").toString().trim();
    var service = (data.get("service") || "").toString().trim();
    var budget = (data.get("budget") || "").toString().trim();
    var timeline = (data.get("timeline") || "").toString().trim();
    var message = (data.get("message") || "").toString().trim();
    if (!name || !reach || !message) return null;
    var lines = ["Hello Cre8iveWeb,", "", "My name is " + name + ".", "Service needed: " + service,
      budget ? "Budget: " + budget : null, timeline ? "Timeline: " + timeline : null, "", message, "", "Please reply to: " + reach].filter(Boolean);
    return { name: name, service: service, body: lines.join("\n") };
  }
  function showError(msg) { if (errorBox) { errorBox.textContent = msg; errorBox.hidden = !msg; } }
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var built = buildMessage();
      if (!built) {
        showError("Please fill your name, email/phone and project details.");
        return;
      }
      showError("");
      var subjectField = document.getElementById("formSubject");
      if (subjectField) subjectField.value = "New project enquiry — " + built.service + " (" + built.name + ")";
      var submitBtn = form.querySelector('button[type="submit"]');
      var originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
      // Direct submit to our Google Apps Script endpoint: mail goes straight to
      // info.cre8iveweb@gmail.com and the visitor stays on this page.
      fetch(form.action, { method: "POST", mode: "no-cors", body: new FormData(form) })
        .then(function () {
          form.hidden = true;
          var success = document.getElementById("formSuccess");
          var successText = document.getElementById("successText");
          if (successText) successText.textContent = "Thank you, " + built.name + "! We have received your " + built.service + " enquiry and will reply soon. For anything urgent, message us on WhatsApp.";
          if (success) { success.hidden = false; success.scrollIntoView({ behavior: "smooth", block: "center" }); }
        })
        .catch(function () {
          showError("Sorry, the enquiry could not be sent right now. Please try again, or message us on WhatsApp: +880 1601-788848.");
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        });
    });
    if (window.location.search.indexOf("submitted=1") !== -1) {
      form.hidden = true;
      var success = document.getElementById("formSuccess");
      var successText = document.getElementById("successText");
      var savedName = "";
      try { savedName = sessionStorage.getItem("cre8iveweb-enquiry-name") || ""; } catch (err) {}
      if (successText && savedName) successText.textContent = "Thank you, " + savedName + "! We have received your enquiry and will reply soon. For anything urgent, message us on WhatsApp.";
      if (success) success.hidden = false;
      if (window.history && window.history.replaceState) window.history.replaceState({}, document.title, window.location.pathname);
    }
    var sendAnother = document.getElementById("sendAnother");
    if (sendAnother) {
      sendAnother.addEventListener("click", function () {
        form.reset();
        form.hidden = false;
        document.getElementById("formSuccess").hidden = true;
      });
    }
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
          navigator.clipboard.writeText(built.body).then(done).catch(function () { window.open("https://m.me/cre8iveweb", "_blank"); });
        } else { window.open("https://m.me/cre8iveweb", "_blank"); }
      });
    }
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
