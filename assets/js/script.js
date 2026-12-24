/* Portfolio behaviour — no backend, no secrets.
   All visible text comes from config.js (window.SITE_CONFIG).
   Text is inserted safely (textContent / escaped), never with raw HTML from user input. */

(function () {
  "use strict";
  const config = window.SITE_CONFIG || {};
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escapeHtml(s) {
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  // ---- Name: split into first + last (last word in blue) ----
  const fullName = (config.name || "").trim();
  const nameParts = fullName.split(/\s+/);
  const lastName = nameParts.length > 1 ? nameParts.pop() : "";
  const firstName = nameParts.join(" ");
  $$("[data-site-name]").forEach((el) => { el.textContent = fullName; });
  $$("[data-site-firstname]").forEach((el) => { el.textContent = firstName || fullName; });
  $$("[data-site-lastname]").forEach((el) => { el.textContent = lastName; });
  // ---- Role / bio / tagline / email / links ----
  $$("[data-site-role]").forEach((el) => { if (config.role) el.textContent = config.role; });
  $$("[data-site-bio]").forEach((el) => { if (config.bio) el.textContent = config.bio; });
  $$("[data-site-tagline]").forEach((el) => { if (config.tagline) el.textContent = config.tagline; });
  $$("[data-site-email]").forEach((el) => { if (config.email) el.textContent = config.email; });
  const emailLink = $("[data-email-link]");
  if (emailLink && config.email && !config.email.includes("example.com")) {
    emailLink.href = "mailto:" + config.email;
  }
  const githubLink = $("[data-github-link]");
  if (githubLink && config.github) githubLink.href = config.github;
  const viewMoreBtn = $("#view-more-btn");
  if (viewMoreBtn && config.github) viewMoreBtn.href = config.github;
  const fbLink = $("[data-facebook-link]");
  if (fbLink) {
    if (config.facebook) fbLink.href = config.facebook;
    else fbLink.style.display = "none";
  }
  document.title = fullName ? fullName + " — Portfolio" : "Portfolio";

  // ---- CV button: use cvUrl when set, otherwise scroll to contact ----
  const cvBtn = $("#cv-btn");
  if (cvBtn && config.cvUrl) {
    cvBtn.href = config.cvUrl;
    cvBtn.setAttribute("download", "");
    cvBtn.removeAttribute("target");
  }

  // ---- Bottom navigation bar: config.showBottomNav দিয়ে on/off
  // (admin panel-এর "নিচের navigation bar দেখাও" checkbox) ----
  const bottomNav = $(".bottom-nav");
  if (bottomNav) {
    const showBottomNav = config.showBottomNav === true;
    bottomNav.hidden = !showBottomNav;
    document.body.classList.toggle("has-bottom-nav", showBottomNav);
    const navLinks = $$(".bottom-nav a");
    navLinks.forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.forEach((x) => x.classList.remove("active"));
        a.classList.add("active");
      });
    });
  }

  // ---- Skills grid ----
  const skillsEl = $("#skills-grid");
  if (skillsEl && Array.isArray(config.skills)) {
    skillsEl.innerHTML = config.skills
      .map((s) =>
        "<div class='skill-tile'>" +
        (s.icon ? "<img src='" + escapeHtml(s.icon) + "' alt='' loading='lazy'" + (s.invert ? " class='invert'" : "") + ">" : "") +
        "<span>" + escapeHtml(s.name) + "</span></div>"
      )
      .join("");

    // Mobile only: gentle auto-slide for the 2-row skills strip.
    // Pauses while the user touches/drags it, then resumes after a pause.
    const mobileSkills = window.matchMedia("(max-width: 768px)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let skillsTimer = null;
    let skillsResumeTimer = null;
    let skillsInView = true;

    const stopSkillsAuto = () => {
      if (skillsTimer) { clearInterval(skillsTimer); skillsTimer = null; }
    };
    const startSkillsAuto = () => {
      stopSkillsAuto();
      if (!mobileSkills.matches || reduceMotion.matches) return;
      skillsTimer = setInterval(() => {
        if (!skillsInView || document.hidden) return;
        const maxScroll = skillsEl.scrollWidth - skillsEl.clientWidth;
        if (maxScroll <= 4) return;
        const tile = skillsEl.querySelector(".skill-tile");
        const step = tile ? tile.offsetWidth + 14 : skillsEl.clientWidth / 3;
        if (skillsEl.scrollLeft >= maxScroll - 4) {
          skillsEl.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          skillsEl.scrollBy({ left: step, behavior: "smooth" });
        }
      }, 1200);
    };
    const pauseSkillsAuto = () => {
      stopSkillsAuto();
      if (skillsResumeTimer) clearTimeout(skillsResumeTimer);
      skillsResumeTimer = setTimeout(startSkillsAuto, 8000);
    };

    ["pointerdown", "touchstart", "wheel"].forEach((ev) =>
      skillsEl.addEventListener(ev, pauseSkillsAuto, { passive: true })
    );
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        skillsInView = entries[0].isIntersecting;
      }, { threshold: 0.2 }).observe(skillsEl);
    }
    if (mobileSkills.addEventListener) mobileSkills.addEventListener("change", startSkillsAuto);
    startSkillsAuto();
  }

  // ---- Works grid ----
  const worksEl = $("#works-grid");
  if (worksEl && Array.isArray(config.works)) {
    const cats = ["All", "Websites", "Android Apps", "News Portal", "Islamic"];
    const bar = document.createElement("div");
    bar.className = "works-filters";
    bar.innerHTML = cats.map((c, i) => "<button type='button' class='filter-pill" + (i === 0 ? " active" : "") + "' data-cat='" + c + "'>" + c + "</button>").join("");
    worksEl.parentNode.insertBefore(bar, worksEl);
    // Scroll-in floating animation (24 Dec 2026): heading, filter pills
    // and cards fade in while floating up as they enter the screen,
    // staggered ~100ms apart within each batch that comes into view.
    // Runs again for the fresh cards after every filter change.
    // Skipped entirely when the visitor prefers reduced motion, and
    // everything simply stays visible if IntersectionObserver is absent.
    const worksReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let floatObserver = null;
    if (!worksReduceMotion.matches && "IntersectionObserver" in window) {
      floatObserver = new IntersectionObserver((entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            const el = entry.target;
            floatObserver.unobserve(el);
            el.style.setProperty("--float-delay", (i * 100) + "ms");
            requestAnimationFrame(() => el.classList.add("is-visible"));
            // Clean up after the float so hover transforms etc. behave
            // exactly as before, with no leftover delay.
            setTimeout(() => {
              el.classList.remove("will-float", "is-visible");
              el.style.removeProperty("--float-delay");
            }, i * 100 + 800);
          });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }
    const watchFloat = (els) => {
      if (!floatObserver) return;
      els.forEach((el) => {
        if (!el) return;
        el.classList.add("will-float");
        floatObserver.observe(el);
      });
    };
    watchFloat([document.querySelector("#works .works-head"), bar]);
    // Android Apps always sit at the very end (desktop + mobile, every
    // filter); everything else keeps its config order. New Android apps
    // added via the admin panel land at the end too.
    const orderedWorks = config.works
      .filter((w) => w.category !== "Android Apps")
      .concat(config.works.filter((w) => w.category === "Android Apps"));
    const renderWorks = (cat) => {
      worksEl.innerHTML = orderedWorks
        .filter((w) => cat === "All" || w.category === cat)
        .map((w) => {
          // Website cards get a browser-frame bar with the real address from
          // the link (no coloured dots — the address gets the full width);
          // it is only shown on mobile — desktop stays as before. Longer
          // addresses get a smaller-font class so the whole address shows.
          let address = "";
          if (w.link) {
            try {
              const u = new URL(w.link);
              address = u.hostname + (u.pathname !== "/" ? u.pathname.replace(/\/$/, "") : "");
            } catch { address = w.link; }
          }
          const urlClass = address.length > 40 ? "browser-url url-xlong"
            : address.length > 24 ? "browser-url url-long" : "browser-url";
          const browserBar = "<div class='browser-bar' aria-hidden='true'>"
            + "<span class='" + urlClass + "'>🔒 " + escapeHtml(address).replaceAll("/", "/<wbr>") + "</span></div>";
          const cover = w.image
            ? "<div class='browser-frame'>" + browserBar + "<img src='" + escapeHtml(w.image) + "' alt='" + escapeHtml(w.title) + "' loading='lazy'></div>"
            : "<div class='cover-logo' style='background:" + escapeHtml(w.gradient || "linear-gradient(135deg,#2563eb,#1d4ed8)") + "'><span class='logo-box'><img src='" + escapeHtml(w.logo || "") + "' alt='" + escapeHtml(w.title) + " logo' loading='lazy'></span></div>";
          const badge = w.badge ? "<span class='work-badge' style='background:" + escapeHtml(w.badgeColor || "#2563eb") + "'>" + escapeHtml(w.badge) + "</span>" : "";
          const live = w.link ? "<a class='work-btn ghost' href='" + escapeHtml(w.link) + "' target='_blank' rel='noopener'>👁 Live Preview</a>" : "<span class='work-btn ghost disabled'>👁 Live Preview</span>";
          const details = w.link ? "<a class='work-btn solid' href='" + escapeHtml(w.link) + "' target='_blank' rel='noopener'>View Details →</a>" : "<span class='work-btn solid disabled'>View Details →</span>";
          return "<article class='work-card" + (w.image ? " is-browser" : " is-app") + "'><div class='work-cover'>" + cover + badge + "</div>"
            + "<div class='work-body'><h3>" + escapeHtml(w.title) + "</h3><p>" + escapeHtml(w.description || "") + "</p>"
            + "<div class='work-actions'>" + live + details + "</div></div></article>";
        }).join("");
      // Fresh cards (first load and every filter change) float in too.
      watchFloat(Array.from(worksEl.querySelectorAll(".work-card")));
    };
    renderWorks("All");
    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill"); if (!btn) return;
      bar.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
      renderWorks(btn.dataset.cat);
    });
  }

  // ---- Stats ----
  const statsEl = $("#stats");
  if (statsEl && Array.isArray(config.stats)) {
    statsEl.innerHTML = config.stats
      .map((s) => "<div class='stat'><b>" + escapeHtml(s.value) + "</b><span>" + escapeHtml(s.label) + "</span></div>")
      .join("");
  }

  // ---- Tools ----
  const toolsEl = $("#tools");
  if (toolsEl && Array.isArray(config.tools)) {
    toolsEl.innerHTML = config.tools.map((t) => "<span class='tool'>" + escapeHtml(t) + "</span>").join("");
  }

  // ---- Hamburger menu ----
  const menuBtn = $("#menu-btn");
  const drawer = $("#nav-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => drawer.classList.toggle("open"));
    drawer.addEventListener("click", (e) => { if (e.target.tagName === "A") drawer.classList.remove("open"); });
  }

  // ---- Footer year ----
  $$("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });

  // ---- Contact form: hidden until opened (blue CTA box toggles it;
  // menu / Hire Me links open it and scroll there) ----
  const contactSection = $("#contact");
  const ctaBtn = $("#cta-contact-btn");
  const closeBtn = $("#contact-close");
  const openContact = (scroll) => {
    if (!contactSection) return;
    contactSection.hidden = false;
    contactSection.classList.add("open");
    if (ctaBtn) ctaBtn.setAttribute("aria-expanded", "true");
    if (scroll) contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const closeContact = () => {
    if (!contactSection) return;
    contactSection.hidden = true;
    contactSection.classList.remove("open");
    if (ctaBtn) ctaBtn.setAttribute("aria-expanded", "false");
  };
  $$('a[href="#contact"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      if (a === ctaBtn && contactSection && !contactSection.hidden) closeContact();
      else openContact(true);
    });
  });
  if (closeBtn) closeBtn.addEventListener("click", closeContact);
  if (window.location.hash === "#contact") openContact(false);

  // ---- Contact form: validation + safe draft (no backend by default) ----
  const form = $("#contact-form");
  const result = $("#form-result");
  const copyBtn = $("#copy-message-btn");
  if (form) {
    form.addEventListener("submit", (e) => {
      const name = form.elements["name"].value.trim();
      const email = form.elements["email"].value.trim();
      const message = form.elements["message"].value.trim();
      if (name.length < 2 || message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        e.preventDefault();
        if (result) {
          result.hidden = false;
          result.textContent = "Please check: name (2+ letters), a valid email, and a message of 10+ letters.";
        }
        return;
      }
      if (!config.formspreeFormId) {
        e.preventDefault();
        const draft = "To: " + (config.email || "") + "\nFrom: " + name + " <" + email + ">\n\n" + message;
        if (result) { result.hidden = false; result.textContent = draft; }
        if (copyBtn) copyBtn.hidden = false;
        const subject = encodeURIComponent("Portfolio enquiry from " + name);
        const body = encodeURIComponent("Hi " + (fullName || "") + ",\n\n" + message + "\n\n— " + name + " (" + email + ")");
        window.location.href = "mailto:" + (config.email || "") + "?subject=" + subject + "&body=" + body;
      }
    });
    if (config.formspreeFormId) {
      form.action = "https://formspree.io/f/" + config.formspreeFormId;
      form.method = "POST";
    }
    if (copyBtn && result) {
      copyBtn.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(result.textContent); copyBtn.textContent = "Copied ✓"; }
        catch { copyBtn.textContent = "Copy failed — select the text manually"; }
      });
    }
  }
})();
