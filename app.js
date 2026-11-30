/* AM Innovations Hub — multi-page interactions + dynamic content */

(function () {
  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const menuToggle = document.getElementById("menuToggle");
  const yearEl = document.getElementById("year");

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  menuToggle?.addEventListener("click", () => {
    const open = nav?.classList.toggle("open");
    menuToggle.classList.toggle("open", !!open);
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  nav?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle?.classList.remove("open");
    });
  });

  // Highlight current page in nav
  const path = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  nav?.querySelectorAll("a").forEach((a) => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === path || (path === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });


  /* ============================================================
     LANGUAGE SWITCHER (Google Translate + custom dropdown)
     Includes Kiswahili and major international languages
     ============================================================ */
  const LANGUAGES = [
    { code: "en", name: "English" },
    { code: "sw", name: "Kiswahili" },
    { code: "fr", name: "Français" },
    { code: "ar", name: "العربية" },
    { code: "pt", name: "Português" },
    { code: "es", name: "Español" },
    { code: "zh-CN", name: "中文 (简体)" },
    { code: "zh-TW", name: "中文 (繁體)" },
    { code: "hi", name: "हिन्दी" },
    { code: "de", name: "Deutsch" },
    { code: "it", name: "Italiano" },
    { code: "nl", name: "Nederlands" },
    { code: "ru", name: "Русский" },
    { code: "ja", name: "日本語" },
    { code: "ko", name: "한국어" },
    { code: "tr", name: "Türkçe" },
    { code: "pl", name: "Polski" },
    { code: "uk", name: "Українська" },
    { code: "ro", name: "Română" },
    { code: "vi", name: "Tiếng Việt" },
    { code: "th", name: "ไทย" },
    { code: "id", name: "Bahasa Indonesia" },
    { code: "ms", name: "Bahasa Melayu" },
    { code: "tl", name: "Filipino" },
    { code: "bn", name: "বাংলা" },
    { code: "ur", name: "اردو" },
    { code: "fa", name: "فارسی" },
    { code: "he", name: "עברית" },
    { code: "el", name: "Ελληνικά" },
    { code: "sv", name: "Svenska" },
    { code: "no", name: "Norsk" },
    { code: "da", name: "Dansk" },
    { code: "fi", name: "Suomi" },
    { code: "cs", name: "Čeština" },
    { code: "hu", name: "Magyar" },
    { code: "sk", name: "Slovenčina" },
    { code: "bg", name: "Български" },
    { code: "hr", name: "Hrvatski" },
    { code: "sr", name: "Српски" },
    { code: "am", name: "አማርኛ" },
    { code: "ha", name: "Hausa" },
    { code: "yo", name: "Yorùbá" },
    { code: "ig", name: "Igbo" },
    { code: "zu", name: "isiZulu" },
    { code: "af", name: "Afrikaans" },
    { code: "so", name: "Soomaali" },
    { code: "rw", name: "Kinyarwanda" }
  ];

  function getCurrentLang() {
    try {
      const stored = localStorage.getItem("am_lang");
      if (stored) return stored;
    } catch (_) {}
    const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
    if (m && m[1]) return decodeURIComponent(m[1]);
    return "en";
  }

  function clearGoogTransCookies() {
    const past = "Thu, 01 Jan 1970 00:00:00 GMT";
    const host = window.location.hostname;
    const variants = [
      "googtrans=; expires=" + past + "; path=/",
      "googtrans=; expires=" + past + "; path=/; domain=" + host,
      "googtrans=; expires=" + past + "; path=/; domain=." + host
    ];
    // Also clear googtrans with common path/domain combos used by Google
    variants.forEach((c) => { document.cookie = c; });
    // Nested host parts e.g. www.example.com → .example.com
    const parts = host.split(".");
    if (parts.length > 2) {
      document.cookie = "googtrans=; expires=" + past + "; path=/; domain=." + parts.slice(-2).join(".");
    }
  }

  function setTranslateCookie(lang) {
    clearGoogTransCookies();
    const expire = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toUTCString();
    if (lang && lang !== "en") {
      const val = "/en/" + lang;
      document.cookie = "googtrans=" + val + "; expires=" + expire + "; path=/";
      const host = window.location.hostname;
      if (host && host !== "localhost" && host !== "127.0.0.1") {
        document.cookie = "googtrans=" + val + "; expires=" + expire + "; path=/; domain=" + host;
        const parts = host.split(".");
        if (parts.length >= 2) {
          document.cookie = "googtrans=" + val + "; expires=" + expire + "; path=/; domain=." + parts.slice(-2).join(".");
        }
      }
    }
    try { localStorage.setItem("am_lang", lang || "en"); } catch (_) {}
  }

  function applyLanguage(lang) {
    setTranslateCookie(lang);
    // Cookie + full reload is the most reliable way for Google Translate
    window.location.reload();
  }

  function buildLangSwitcher() {
    if (document.getElementById("langSwitcher")) return;
    const headerInner = document.querySelector(".header-inner");
    if (!headerInner) return;

    // Hidden Google Translate host must exist before script callback runs
    if (!document.getElementById("google_translate_element")) {
      const host = document.createElement("div");
      host.id = "google_translate_element";
      host.setAttribute("aria-hidden", "true");
      host.style.cssText = "position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;";
      document.body.appendChild(host);
    }

    const current = getCurrentLang();
    const currentName = (LANGUAGES.find((l) => l.code === current) || LANGUAGES[0]).name;

    const wrap = document.createElement("div");
    wrap.className = "lang-switcher";
    wrap.id = "langSwitcher";
    wrap.innerHTML = `
      <button type="button" class="lang-btn" id="langBtn" aria-haspopup="listbox" aria-expanded="false" title="Language">
        <svg class="lang-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/>
        </svg>
        <span class="lang-label" id="langLabel">${currentName}</span>
        <svg class="lang-caret" viewBox="0 0 12 8" width="10" height="7" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      </button>
      <div class="lang-menu" id="langMenu" role="listbox" hidden>
        <div class="lang-menu-inner">
          ${LANGUAGES.map((l) =>
            `<button type="button" class="lang-option${l.code === current ? " active" : ""}" role="option" data-lang="${l.code}" ${l.code === current ? 'aria-selected="true"' : ""}>${l.name}</button>`
          ).join("")}
        </div>
      </div>
    `;

    if (menuToggle && menuToggle.parentNode === headerInner) {
      headerInner.insertBefore(wrap, menuToggle);
    } else {
      headerInner.appendChild(wrap);
    }

    const btn = document.getElementById("langBtn");
    const menu = document.getElementById("langMenu");
    const label = document.getElementById("langLabel");

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = menu.hidden;
      menu.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      wrap.classList.toggle("open", open);
    });

    document.addEventListener("click", () => {
      menu.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      wrap.classList.remove("open");
    });
    menu.addEventListener("click", (e) => e.stopPropagation());

    menu.querySelectorAll(".lang-option").forEach((opt) => {
      opt.addEventListener("click", () => {
        const lang = opt.getAttribute("data-lang");
        label.textContent = opt.textContent;
        menu.querySelectorAll(".lang-option").forEach((o) => o.classList.remove("active"));
        opt.classList.add("active");
        menu.hidden = true;
        btn.setAttribute("aria-expanded", "false");
        wrap.classList.remove("open");
        applyLanguage(lang);
      });
    });
  }

  window.googleTranslateElementInit = function () {
    if (!window.google || !window.google.translate) return;
    new window.google.translate.TranslateElement(
      {
        pageLanguage: "en",
        includedLanguages: LANGUAGES.map((l) => l.code).join(","),
        autoDisplay: false,
        multilanguagePage: true
      },
      "google_translate_element"
    );
    // Re-apply saved language after GT loads
    const lang = getCurrentLang();
    if (lang && lang !== "en") {
      setTimeout(() => {
        const select = document.querySelector("select.goog-te-combo");
        if (select && select.value !== lang) {
          select.value = lang;
          select.dispatchEvent(new Event("change"));
        }
      }, 400);
    }
  };

  buildLangSwitcher();

  if (!document.getElementById("google-translate-script")) {
    const s = document.createElement("script");
    s.id = "google-translate-script";
    s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    s.async = true;
    document.head.appendChild(s);
  }

  // Reveal animations
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Portfolio tabs
  document.querySelectorAll(".ptab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.getAttribute("data-tab");
      document.querySelectorAll(".ptab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".ppanel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById("panel-" + id)?.classList.add("active");
    });
  });

  /* ============================================================
     DYNAMIC CONTENT — from data.js → window.AM_DATA
     ============================================================ */
  const data = window.AM_DATA || { leaders: [], posts: [], gallery: [], hero: {}, contact: {} };
  const contact = data.contact || {};
  const contactEmail = contact.email || "info@amininnovations.com";
  const contactPhoneTel = contact.phoneTel || "+256760587272";
  const contactPhone = contact.phone || "0760 587 272";
  const contactAddress = contact.address || "P.O. Box 211147, Kampala";
  const contactAddressLines = contact.addressLines || ["P.O. Box 211147", "Kampala, Uganda"];
  const whatsappNum = (contact.whatsapp || "256760587272").replace(/\D/g, "");
  const whatsappMsg = encodeURIComponent(contact.whatsappMessage || "Hello AM Innovations Hub, I would like to get in touch.");

  // Contact form
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name")?.value.trim() || "";
    const org = document.getElementById("org")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const phone = document.getElementById("phone")?.value.trim() || "";
    const interest = document.getElementById("interest")?.value || "";
    const message = document.getElementById("message")?.value.trim() || "";
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`AM Innovations enquiry — ${interest}${org ? " (" + org + ")" : ""}`);
    const body = encodeURIComponent(
      `Name: ${name}\nOrganisation: ${org || "—"}\nEmail: ${email}\nPhone: ${phone || "—"}\nInterest: ${interest}\n\n${message}`
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    success?.classList.add("show");
    form.reset();
  });

  // ----- Footer contact meta (all pages) -----
  document.querySelectorAll(".footer-meta").forEach((el) => {
    el.innerHTML = `<a href="tel:${contactPhoneTel}">${contactPhone}</a><span>${contactAddress}</span>`;
  });

  // ----- Contact page details -----
  const phoneEl = document.getElementById("contactPhone");
  if (phoneEl) {
    phoneEl.textContent = contactPhone;
    phoneEl.setAttribute("href", "tel:" + contactPhoneTel);
  }
  const emailEl = document.getElementById("contactEmail");
  if (emailEl) {
    emailEl.textContent = contactEmail;
    emailEl.setAttribute("href", "mailto:" + contactEmail);
  }
  const addrEl = document.getElementById("contactAddress");
  if (addrEl) {
    addrEl.innerHTML = `<strong>Postal address</strong><br>${contactAddressLines.map((l) => l).join("<br>")}`;
  }

  // ----- Home hero -----
  const hero = data.hero || {};
  const homeHero = document.getElementById("homeHero");
  if (homeHero && hero) {
    if (hero.background) {
      homeHero.style.backgroundImage =
        `linear-gradient(120deg, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.55) 55%, rgba(13,61,56,0.45) 100%), url("${hero.background}")`;
      homeHero.style.backgroundSize = "cover";
      homeHero.style.backgroundPosition = "center";
      homeHero.style.backgroundRepeat = "no-repeat";
    }
    const eye = document.getElementById("heroEyebrow");
    if (eye && hero.eyebrow) eye.textContent = hero.eyebrow;
    const title = document.getElementById("heroTitle");
    if (title && hero.title) {
      if (hero.titleEm && hero.title.includes(hero.titleEm)) {
        title.innerHTML = hero.title.replace(hero.titleEm, `<em>${hero.titleEm}</em>`);
      } else {
        title.textContent = hero.title;
      }
    }
    const slogan = document.getElementById("heroSlogan");
    if (slogan) slogan.textContent = hero.slogan || "We think, create and transform";
    const lead = document.getElementById("heroLead");
    if (lead && hero.lead) lead.textContent = hero.lead;
    const actions = document.getElementById("heroActions");
    if (actions) {
      actions.innerHTML = `
        <a href="${hero.primaryLink || "contact.html"}" class="btn btn-primary">${hero.primaryBtn || "Partner with us"}</a>
        <a href="${hero.secondaryLink || "about.html"}" class="btn btn-outline" style="border-color:rgba(255,255,255,0.35);color:#fff;">${hero.secondaryBtn || "Our philosophy"}</a>`;
    }
    const cardTitle = document.getElementById("heroCardTitle");
    if (cardTitle && hero.cardTitle) cardTitle.textContent = hero.cardTitle;
    const steps = document.getElementById("heroSteps");
    if (steps && Array.isArray(hero.cardSteps) && hero.cardSteps.length) {
      steps.innerHTML = hero.cardSteps.map((s, i) =>
        `<div class="cycle-mini-item"><div class="cycle-mini-num">${i + 1}</div><span>${s}</span></div>`
      ).join("");
    }
  }

  // ----- Floating contact buttons (WhatsApp + Message) -----
  if (!document.getElementById("floatContact")) {
    const float = document.createElement("div");
    float.id = "floatContact";
    float.className = "float-contact";
    float.innerHTML = `
      <a class="float-btn float-whatsapp" href="https://wa.me/${whatsappNum}?text=${whatsappMsg}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" title="WhatsApp">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.139-1.633-.807-1.886-.9-.253-.093-.437-.139-.62.14-.183.278-.708.9-.867 1.085-.16.185-.319.208-.591.07-.272-.139-1.15-.423-2.19-1.35-.81-.72-1.357-1.61-1.516-1.882-.16-.272-.017-.42.122-.556.126-.125.278-.327.417-.49.14-.163.186-.278.28-.463.093-.185.047-.347-.023-.486-.07-.139-.62-1.495-.85-2.047-.224-.54-.45-.466-.62-.475-.16-.009-.347-.01-.533-.01-.186 0-.486.07-.74.347-.253.278-.967.945-.967 2.304 0 1.36.99 2.672 1.127 2.857.14.185 1.95 2.98 4.724 4.18.66.285 1.176.455 1.577.583.66.21 1.26.18 1.735.11.53-.08 1.633-.668 1.863-1.313.23-.645.23-1.197.16-1.313-.07-.116-.258-.185-.555-.324z"/><path d="M12 2.04c-5.46 0-9.9 4.44-9.9 9.9 0 1.74.45 3.39 1.31 4.85L2 22l5.35-1.4A9.86 9.86 0 0012 21.88c5.46 0 9.9-4.44 9.9-9.9 0-5.46-4.44-9.94-9.9-9.94zm0 18.14c-1.62 0-3.2-.43-4.57-1.25l-.33-.2-3.18.83.85-3.1-.21-.34A8.2 8.2 0 013.8 11.94c0-4.52 3.68-8.2 8.2-8.2s8.2 3.68 8.2 8.2-3.68 8.24-8.2 8.24z"/></svg>
      </a>
      <a class="float-btn float-mail" href="mailto:${contactEmail}" aria-label="Send email" title="Email">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/></svg>
      </a>
      <a class="float-btn float-call" href="tel:${contactPhoneTel}" aria-label="Call us" title="Call">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z"/></svg>
      </a>`;
    document.body.appendChild(float);
  }

  // ----- Render Leaders -----
  const leadersGrid = document.getElementById("leadersGrid");
  if (leadersGrid && data.leaders) {
    leadersGrid.innerHTML = data.leaders.map((l) => {
      const initial = (l.name || "?").charAt(0).toUpperCase();
      const photoHtml = l.photo
        ? `<img src="${l.photo}" alt="${l.name}" style="width:100%;height:100%;object-fit:cover;">`
        : `<div class="avatar-placeholder">${initial}</div>`;
      const studiedList = Array.isArray(l.studied)
        ? l.studied.filter(Boolean)
        : (l.studied ? [l.studied] : []);
      const studiedHtml = studiedList.length
        ? `<div class="leader-studied"><span class="leader-studied-label">Studied</span><ul class="leader-studied-list">${studiedList.map((s) => `<li>${s}</li>`).join("")}</ul></div>`
        : "";
      return `
        <div class="leader-card reveal">
          <div class="leader-avatar">${photoHtml}</div>
          <div class="leader-body">
            <h3>${l.name}</h3>
            <div class="leader-role">${l.role || ""}</div>
            ${studiedHtml}
            <p>${l.bio || ""}</p>
          </div>
        </div>`;
    }).join("");

    // re-observe new reveals
    leadersGrid.querySelectorAll(".reveal").forEach((el) => {
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
        }, { threshold: 0.12 });
        io.observe(el);
      } else el.classList.add("visible");
    });
  }

  // ----- Render Blog list -----
  const blogList = document.getElementById("blogList");
  if (blogList && data.posts) {
    blogList.innerHTML = data.posts.map((p) => {
      const d = p.date ? new Date(p.date + "T00:00:00") : null;
      const dateStr = d ? d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
      return `
        <article class="card reveal" style="cursor:pointer;" onclick="location.href='blog-post.html?id=${p.id}'">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.6rem;gap:0.5rem;flex-wrap:wrap;">
            <span class="tag">${p.tag || "Update"}</span>
            <span style="font-size:0.82rem;color:var(--ink-faint);">${dateStr}</span>
          </div>
          <h3 style="margin-bottom:0.4rem;">${p.title}</h3>
          <p style="margin:0;font-size:0.95rem;">${p.excerpt || ""}</p>
        </article>`;
    }).join("");

    blogList.querySelectorAll(".reveal").forEach((el) => {
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
        }, { threshold: 0.12 });
        io.observe(el);
      } else el.classList.add("visible");
    });
  }



  // Subtle parallax on photo surfaces (hero + feature bands)
  const parallaxEls = document.querySelectorAll(".hero-photo, .feature-band");
  if (parallaxEls.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let ticking = false;
    const onScrollParallax = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY || window.pageYOffset;
        parallaxEls.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const speed = 0.35;
          // only shift while element is near viewport
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            const offset = (rect.top * speed);
            el.style.backgroundPosition = `center calc(50% + ${offset * 0.4}px)`;
          }
        });
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScrollParallax, { passive: true });
    onScrollParallax();
  }

  // ----- Render Gallery -----
  const galleryGrid = document.getElementById("galleryGrid");
  if (galleryGrid && data.gallery) {
    galleryGrid.innerHTML = data.gallery.map((g) => `
      <figure class="gallery-item reveal">
        <img src="${g.src}" alt="${g.caption || ''}" loading="lazy">
        <figcaption>${g.caption || ''}</figcaption>
      </figure>`).join("");
    galleryGrid.querySelectorAll(".reveal").forEach((el) => {
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
        }, { threshold: 0.1 });
        io.observe(el);
      } else el.classList.add("visible");
    });
  }

  // ----- Render single blog post -----
  const postContainer = document.getElementById("postContainer");
  if (postContainer && data.posts) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const post = data.posts.find((p) => p.id === id) || data.posts[0];
    if (post) {
      const d = post.date ? new Date(post.date + "T00:00:00") : null;
      const dateStr = d ? d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
      document.title = post.title + " — AM Innovations Hub";
      postContainer.innerHTML = `
        <div class="eyebrow">${post.tag || "Update"} · ${dateStr}</div>
        <h1 style="max-width:20ch;">${post.title}</h1>
        <div class="lead" style="margin-top:1.5rem; max-width:42rem;">${post.body || post.excerpt || ""}</div>
        <p style="margin-top:2.5rem;"><a href="blog.html" class="btn btn-outline">← Back to all posts</a></p>`;
    }
  }

})();
