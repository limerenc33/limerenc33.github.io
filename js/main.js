(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ---------- Modal Controller (shared by Projects & Publications) ----------
  const modal = document.getElementById("detailModal");
  const modalMetaLeft = document.getElementById("modalMetaLeft");
  const modalMetaTag = document.getElementById("modalMetaTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalMetrics = document.getElementById("modalMetrics");
  const modalContent = document.getElementById("modalContent");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  let lastFocusedEl = null;

  function openDetailModal(payload) {
    if (!modal || !payload) return;
    lastFocusedEl = document.activeElement;

    modalMetaLeft.textContent = payload.metaLeft || "";
    modalMetaTag.textContent = payload.metaTag || "";
    modalTitle.textContent = payload.title || "";

    modalMetrics.innerHTML = (payload.metrics || [])
      .map((m) => `<span class="metric-chip">${escapeHtml(m)}</span>`)
      .join("");

    modalContent.innerHTML = (payload.details || [])
      .map(
        (sec) => `
        <div class="modal-section">
          <h3 class="modal-section-heading">${escapeHtml(sec.heading)}</h3>
          <p class="modal-section-text">${escapeHtml(sec.text)}</p>
        </div>
      `
      )
      .join("");

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      modal.classList.add("open");
      modalCloseBtn && modalCloseBtn.focus();
    });
  }

  function closeDetailModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    setTimeout(() => {
      modal.hidden = true;
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }, 220);
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeDetailModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeDetailModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDetailModal();
  });

  // ---------- Render Profile & About ----------
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name} · 多模态算法工程师 | 个人主页`;

    const brandMark = document.getElementById("brandMark");
    const brandName = document.getElementById("brandName");
    const statusText = document.getElementById("statusText");
    const heroTitle = document.getElementById("heroTitle");
    const heroSubtitle = document.getElementById("heroSubtitle");
    const heroBio = document.getElementById("heroBio");
    const heroStats = document.getElementById("heroStats");
    const aboutHighlights = document.getElementById("aboutHighlights");

    if (brandMark) brandMark.textContent = p.monogram;
    if (brandName) brandName.textContent = p.name;
    if (statusText) statusText.textContent = p.status;
    if (heroTitle) {
      heroTitle.innerHTML = `${escapeHtml(p.name)}<span class="hero-en-name">${escapeHtml(p.enName)}</span>`;
    }
    if (heroSubtitle) heroSubtitle.textContent = p.subtitle;
    if (heroBio) heroBio.textContent = p.bio;

    if (heroStats && Array.isArray(p.stats)) {
      heroStats.innerHTML = p.stats
        .map(
          (s) => `
          <div class="stat-cell">
            <span class="stat-value">${escapeHtml(s.value)}</span>
            <span class="stat-label">${escapeHtml(s.label)}</span>
          </div>
        `
        )
        .join("");
    }

    if (aboutHighlights && Array.isArray(p.highlights)) {
      aboutHighlights.innerHTML = p.highlights
        .map(
          (item) => `
          <div class="about-card">
            <span class="about-label">${escapeHtml(item.label)}</span>
            <h3 class="about-title">${escapeHtml(item.title)}</h3>
            <p class="about-desc">${escapeHtml(item.description)}</p>
          </div>
        `
        )
        .join("");
    }
  }

  // ---------- Render Projects & Category Filter ----------
  let activeCategory = "全部";

  function renderProjectFilters() {
    const container = document.getElementById("projectFilters");
    if (!container) return;

    const categories = ["全部", ...new Set(data.projects.map((p) => p.category))];
    container.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat === activeCategory ? "active" : ""}"
          role="tab"
          aria-selected="${cat === activeCategory}"
          data-category="${escapeHtml(cat)}"
        >
          ${escapeHtml(cat)}
        </button>
      `
      )
      .join("");

    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    const filtered =
      activeCategory === "全部"
        ? data.projects
        : data.projects.filter((p) => p.category === activeCategory);

    grid.innerHTML = filtered
      .map((project, idx) => {
        const indexStr = String(idx + 1).padStart(2, "0");
        const metricsHtml = (project.metrics || [])
          .map((m) => `<span class="metric-chip">${escapeHtml(m)}</span>`)
          .join("");
        const tagsHtml = (project.tags || [])
          .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
          .join("");

        return `
          <article class="project-card">
            <div>
              <div class="project-meta">
                <span class="project-org">${indexStr} · ${escapeHtml(project.org)}</span>
                <span class="project-category">${escapeHtml(project.category)}</span>
              </div>
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-desc">${escapeHtml(project.summary)}</p>
              <div class="metric-list">${metricsHtml}</div>
            </div>
            <div class="project-footer">
              <div class="tag-list">${tagsHtml}</div>
              <div class="project-links">
                <button type="button" class="detail-btn" data-project-id="${escapeHtml(project.id)}">
                  查看技术细节与指标 <span>→</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const project = data.projects.find((p) => p.id === btn.dataset.projectId);
        if (!project) return;
        openDetailModal({
          metaLeft: project.org,
          metaTag: project.category,
          title: project.title,
          metrics: project.metrics,
          details: project.details
        });
      });
    });
  }

  // ---------- Render Timeline & Skills ----------
  function renderTimelineAndSkills() {
    const timelineEl = document.getElementById("timelineContainer");
    if (timelineEl && Array.isArray(data.timeline)) {
      timelineEl.innerHTML = data.timeline
        .map(
          (item) => `
          <div class="timeline-item">
            <div class="timeline-period">${escapeHtml(item.period)}</div>
            <div>
              <h4 class="timeline-role">${escapeHtml(item.role)}</h4>
              <span class="timeline-org">${escapeHtml(item.org)}</span>
              <p class="timeline-desc">${escapeHtml(item.description)}</p>
            </div>
          </div>
        `
        )
        .join("");
    }

    const skillsEl = document.getElementById("skillsContainer");
    if (skillsEl && Array.isArray(data.skills)) {
      skillsEl.innerHTML = data.skills
        .map(
          (group) => `
          <div class="skill-row">
            <div class="skill-group-name">${escapeHtml(group.group)}</div>
            <div class="skill-pills">
              ${group.items.map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`).join("")}
            </div>
          </div>
        `
        )
        .join("");
    }
  }

  // ---------- Render Publications & Honors ----------
  function renderPublicationsAndHonors() {
    const list = document.getElementById("publicationsList");
    if (list && Array.isArray(data.publications)) {
      list.innerHTML = data.publications
        .map(
          (pub) => `
          <button type="button" class="article-row" data-pub-id="${escapeHtml(pub.id)}">
            <span class="article-date">${escapeHtml(pub.year)}</span>
            <div>
              <div class="article-venue">${escapeHtml(pub.venue)}</div>
              <h3 class="article-title">${escapeHtml(pub.title)}</h3>
              <p class="article-summary">${escapeHtml(pub.summary)}</p>
            </div>
            <div class="article-right">
              <span class="article-tag">${escapeHtml(pub.badge)}</span>
              <span class="article-arrow">查看要点 →</span>
            </div>
          </button>
        `
        )
        .join("");

      list.querySelectorAll("[data-pub-id]").forEach((row) => {
        row.addEventListener("click", () => {
          const pub = data.publications.find((p) => p.id === row.dataset.pubId);
          if (!pub) return;
          openDetailModal({
            metaLeft: pub.venue,
            metaTag: pub.badge,
            title: pub.title,
            metrics: pub.metrics,
            details: pub.details
          });
        });
      });
    }

    const honorsEl = document.getElementById("honorsGrid");
    if (honorsEl && Array.isArray(data.honors)) {
      honorsEl.innerHTML = data.honors
        .map(
          (h) => `
          <div class="honor-card">
            <span class="honor-cat">${escapeHtml(h.category)}</span>
            <span class="honor-title">${escapeHtml(h.title)}</span>
          </div>
        `
        )
        .join("");
    }
  }

  // ---------- Render Contact & Footer ----------
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add("show"));

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => {
        toast.hidden = true;
      }, 220);
    }, 2200);
  }

  function renderContactAndFooter() {
    const titleEl = document.getElementById("contactTitle");
    const descEl = document.getElementById("contactDesc");
    const linksEl = document.getElementById("contactLinks");
    const footerCopy = document.getElementById("footerCopy");

    if (titleEl) titleEl.textContent = data.contact.title;
    if (descEl) descEl.textContent = data.contact.description;

    if (linksEl && Array.isArray(data.contact.links)) {
      linksEl.innerHTML = data.contact.links
        .map((item, idx) => {
          if (item.type === "copy") {
            return `
              <button type="button" class="contact-item" data-copy-idx="${idx}">
                <span class="contact-item-label">${escapeHtml(item.label)}</span>
                <span class="contact-item-value">${escapeHtml(item.value)}</span>
              </button>
            `;
          }
          const isExternal = /^https?:\/\//i.test(item.href);
          const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
          return `
            <a href="${escapeHtml(item.href)}"${attrs} class="contact-item">
              <span class="contact-item-label">${escapeHtml(item.label)}</span>
              <span class="contact-item-value">${escapeHtml(item.value)} ↗</span>
            </a>
          `;
        })
        .join("");

      linksEl.querySelectorAll("[data-copy-idx]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const item = data.contact.links[Number(btn.dataset.copyIdx)];
          if (!item || !item.copyText) return;
          try {
            await navigator.clipboard.writeText(item.copyText);
            showToast(`已复制：${item.copyText}`);
          } catch (err) {
            showToast(item.copyText);
          }
        });
      });
    }

    if (footerCopy) {
      const year = new Date().getFullYear();
      footerCopy.textContent = `© ${year} ${data.profile.name} · ${data.footer.note}`;
    }
  }

  // ---------- Theme Toggle ----------
  function initTheme() {
    const toggle = document.getElementById("themeToggle");
    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });
  }

  // ---------- Mobile Menu ----------
  function initMobileMenu() {
    const btn = document.getElementById("mobileMenuBtn");
    const nav = document.getElementById("mobileNav");
    if (!btn || !nav) return;

    btn.addEventListener("click", () => {
      const isHidden = nav.hidden;
      nav.hidden = !isHidden;
      btn.setAttribute("aria-expanded", String(isHidden));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.hidden = true;
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- Scroll Effects & Active Nav ----------
  function initScrollEffects() {
    const header = document.getElementById("siteHeader");
    const progress = document.getElementById("scrollProgress");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = navLinks
      .map((l) => document.getElementById(l.dataset.section))
      .filter(Boolean);

    function onScroll() {
      const scrollY = window.scrollY;
      if (header) header.classList.toggle("scrolled", scrollY > 12);

      if (progress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
        progress.style.width = `${pct}%`;
      }

      const marker = scrollY + 140;
      const atBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;
      let currentId = sections[0] ? sections[0].id : "";
      if (atBottom && sections.length > 0) {
        currentId = sections[sections.length - 1].id;
      } else {
        for (const sec of sections) {
          if (sec.offsetTop <= marker) {
            currentId = sec.id;
          }
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.section === currentId);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---------- Reveal Observer ----------
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    els.forEach((el) => observer.observe(el));
  }

  // ---------- Init ----------
  renderProfile();
  renderProjectFilters();
  renderProjects();
  renderTimelineAndSkills();
  renderPublicationsAndHonors();
  renderContactAndFooter();
  initTheme();
  initMobileMenu();
  initScrollEffects();
  initReveal();
})();
