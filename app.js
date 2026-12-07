(function () {
  "use strict";

  const content = window.PORTFOLIO_CONTENT;
  if (!content) return;

  function safeUrl(path) {
    if (!path) return "";
    return encodeURI(path);
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined && value !== null) {
      el.textContent = value;
    }
  }

  function setImage(id, imageData, preferThumb) {
    const img = document.getElementById(id);
    if (!img || !imageData) return;
    const rawPath = preferThumb
      ? imageData.thumbSrc || imageData.src
      : imageData.src || imageData.thumbSrc;
    img.src = safeUrl(rawPath);
    img.alt = imageData.alt || "";
  }

  /* --------------------------------------------------------------------------
     LIGHTBOX ZOOM VIEWER
     -------------------------------------------------------------------------- */
  const lightboxEl = document.getElementById("lightbox");
  const lightboxStage = document.getElementById("lightbox-stage");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTheme = document.getElementById("lightbox-theme");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxZoomBtn = document.getElementById("lightbox-zoom-toggle");
  const lightboxCloseBtn = document.getElementById("lightbox-close");

  const lbState = {
    theme: "",
    items: [],
    index: 0,
    zoomed: false,
    lastFocus: null,
  };

  function applyZoomState(zoomed) {
    lbState.zoomed = Boolean(zoomed);
    if (lightboxStage) {
      lightboxStage.classList.toggle("is-zoomed", lbState.zoomed);
      lightboxStage.scrollTop = 0;
      lightboxStage.scrollLeft = 0;
    }
    if (lightboxZoomBtn) {
      lightboxZoomBtn.setAttribute("aria-pressed", String(lbState.zoomed));
      lightboxZoomBtn.textContent = lbState.zoomed
        ? "Reset Zoom (1x)"
        : "Zoom In (2x)";
    }
  }

  function renderLightboxSlide() {
    const item = lbState.items[lbState.index];
    if (!item || !lightboxImg) return;

    applyZoomState(false);
    lightboxImg.src = safeUrl(item.src || item.thumbSrc);
    lightboxImg.alt = item.alt || item.title || "";

    if (lightboxTheme) lightboxTheme.textContent = lbState.theme;
    if (lightboxCounter) {
      lightboxCounter.textContent = `${lbState.index + 1} / ${lbState.items.length}`;
    }
    if (lightboxTitle) lightboxTitle.textContent = item.title || "";
    if (lightboxDesc) lightboxDesc.textContent = item.description || "";

    const multi = lbState.items.length > 1;
    if (lightboxPrev) lightboxPrev.hidden = !multi;
    if (lightboxNext) lightboxNext.hidden = !multi;
  }

  function openLightbox(themeLabel, items, startIndex) {
    if (!lightboxEl || !Array.isArray(items) || items.length === 0) return;

    lbState.theme = themeLabel || "Portfolio Gallery";
    lbState.items = items;
    lbState.index = Math.max(0, Math.min(startIndex || 0, items.length - 1));
    lbState.lastFocus = document.activeElement;

    renderLightboxSlide();
    lightboxEl.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxCloseBtn) lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxEl || lightboxEl.hidden) return;
    lightboxEl.hidden = true;
    document.body.style.overflow = "";
    applyZoomState(false);
    if (lbState.lastFocus && typeof lbState.lastFocus.focus === "function") {
      lbState.lastFocus.focus();
    }
  }

  function stepLightbox(delta) {
    if (lbState.items.length <= 1) return;
    const len = lbState.items.length;
    lbState.index = (lbState.index + delta + len) % len;
    renderLightboxSlide();
  }

  function setupLightbox() {
    if (!lightboxEl) return;

    lightboxEl.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });
    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener("click", closeLightbox);
    }
    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", () => stepLightbox(-1));
    }
    if (lightboxNext) {
      lightboxNext.addEventListener("click", () => stepLightbox(1));
    }
    if (lightboxZoomBtn) {
      lightboxZoomBtn.addEventListener("click", () => {
        applyZoomState(!lbState.zoomed);
      });
    }
    if (lightboxImg) {
      lightboxImg.addEventListener("click", () => {
        applyZoomState(!lbState.zoomed);
      });
    }

    document.addEventListener("keydown", (event) => {
      if (lightboxEl.hidden) return;
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        stepLightbox(1);
      } else if (event.key === "z" || event.key === "Z" || event.key === "+") {
        applyZoomState(!lbState.zoomed);
      }
    });
  }

  /* --------------------------------------------------------------------------
     PROJECT GRID BUILDERS
     -------------------------------------------------------------------------- */
  function createProjectTile(imageData, project, index) {
    const figure = document.createElement("figure");
    figure.className = "project-tile";
    figure.style.margin = "0";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "project-tile-trigger";
    trigger.setAttribute(
      "aria-label",
      `Zoom into ${imageData.title || "design artwork"}`
    );

    const img = document.createElement("img");
    img.src = safeUrl(imageData.thumbSrc || imageData.src);
    img.alt = imageData.alt || imageData.title || "";
    img.loading = "lazy";

    const badge = document.createElement("span");
    badge.className = "project-tile-zoom-badge";
    badge.setAttribute("aria-hidden", "true");
    badge.innerHTML = "Zoom &#8599;";

    const caption = document.createElement("figcaption");
    caption.className = "project-tile-caption";

    if (imageData.title) {
      const titleEl = document.createElement("span");
      titleEl.className = "project-tile-title";
      titleEl.textContent = imageData.title;
      caption.appendChild(titleEl);
    }

    if (imageData.description) {
      const descEl = document.createElement("span");
      descEl.className = "project-tile-desc";
      descEl.textContent = imageData.description;
      caption.appendChild(descEl);
    }

    trigger.appendChild(img);
    trigger.appendChild(badge);
    trigger.appendChild(caption);

    const themeLabel = `${project.scriptLabel || ""} · ${project.heading || ""}`
      .replace(/^\s*·\s*|\s*·\s*$/g, "");
    trigger.addEventListener("click", () => {
      openLightbox(themeLabel, project.images || [], index);
    });

    figure.appendChild(trigger);
    return figure;
  }

  function createGalleryButton(project) {
    const imgs = project.images || [];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "project-gallery-btn";
    btn.innerHTML = `View &amp; Zoom All ${imgs.length} Designs &#8599;`;

    const themeLabel = `${project.scriptLabel || ""} · ${project.heading || ""}`
      .replace(/^\s*·\s*|\s*·\s*$/g, "");
    btn.addEventListener("click", () => {
      openLightbox(themeLabel, imgs, 0);
    });
    return btn;
  }

  function createProjectCopy(project, centered) {
    const wrap = document.createElement("div");
    if (centered) {
      wrap.className = "project3-center";
    }

    const script = document.createElement("p");
    script.className = "script-accent script-red section-script";
    script.textContent = project.scriptLabel || "";

    const heading = document.createElement("h2");
    heading.className = "display-heading heading-red section-heading";
    heading.id = `${project.id}-heading`;
    heading.textContent = project.heading || "PROJECT";

    const title = document.createElement("h3");
    title.className = "project-title-label";
    title.textContent = project.title || "";

    const desc = document.createElement("p");
    desc.className = "body-copy";
    desc.textContent = project.description || "";

    wrap.appendChild(script);
    wrap.appendChild(heading);
    if (project.title) wrap.appendChild(title);
    wrap.appendChild(desc);
    if (Array.isArray(project.images) && project.images.length > 0) {
      wrap.appendChild(createGalleryButton(project));
    }

    return wrap;
  }

  function renderProjectCard(project) {
    const section = document.createElement("section");
    section.id = project.id;
    section.className = "slide-card slide-cream reveal";
    section.setAttribute("aria-labelledby", `${project.id}-heading`);

    if (project.indexLabel) {
      const idx = document.createElement("span");
      if (project.layout === "strip-top") {
        idx.className = "slide-index slide-index-over-media";
      } else {
        idx.className = "slide-index slide-index-desktop-media";
      }
      idx.setAttribute("aria-hidden", "true");
      idx.textContent = project.indexLabel;
      section.appendChild(idx);
    }

    const imgs = project.images || [];

    if (project.layout === "mosaic-right") {
      const grid = document.createElement("div");
      grid.className = "project-mosaic-grid";

      const textCol = createProjectCopy(project, false);
      textCol.className = "project-mosaic-text";

      const media = document.createElement("div");
      media.className = "project1-media";

      const colA = document.createElement("div");
      colA.className = "project1-col-a";
      [0, 1, 2].forEach((i) => {
        if (imgs[i]) colA.appendChild(createProjectTile(imgs[i], project, i));
      });

      const colB = document.createElement("div");
      colB.className = "project1-col-b";
      [3, 4].forEach((i) => {
        if (imgs[i]) colB.appendChild(createProjectTile(imgs[i], project, i));
      });

      media.appendChild(colA);
      media.appendChild(colB);
      grid.appendChild(textCol);
      grid.appendChild(media);
      section.appendChild(grid);
      return section;
    }

    if (project.layout === "strip-top") {
      const strip = document.createElement("div");
      strip.className = "project2-strip";
      imgs.slice(0, 3).forEach((imgData, idx) => {
        strip.appendChild(createProjectTile(imgData, project, idx));
      });

      const footer = document.createElement("div");
      footer.className = "project2-footer";

      const leftHeading = document.createElement("div");
      const script = document.createElement("p");
      script.className = "script-accent script-red section-script";
      script.textContent = project.scriptLabel || "";
      const heading = document.createElement("h2");
      heading.className = "display-heading heading-red section-heading";
      heading.id = `${project.id}-heading`;
      heading.textContent = project.heading || "PROJECT";
      leftHeading.appendChild(script);
      leftHeading.appendChild(heading);

      const rightDesc = document.createElement("div");
      rightDesc.className = "project2-desc-wrap";
      if (project.title) {
        const title = document.createElement("h3");
        title.className = "project-title-label";
        title.style.margin = "0";
        title.textContent = project.title;
        rightDesc.appendChild(title);
      }
      const desc = document.createElement("p");
      desc.className = "body-copy";
      desc.textContent = project.description || "";
      rightDesc.appendChild(desc);
      if (imgs.length > 0) {
        rightDesc.appendChild(createGalleryButton(project));
      }

      footer.appendChild(leftHeading);
      footer.appendChild(rightDesc);
      section.appendChild(strip);
      section.appendChild(footer);
      return section;
    }

    // Default: "split-center" (Project 3)
    const grid = document.createElement("div");
    grid.className = "project3-grid";

    const leftCol = document.createElement("div");
    leftCol.className = "project3-col";
    imgs.slice(0, 3).forEach((imgData, idx) => {
      leftCol.appendChild(createProjectTile(imgData, project, idx));
    });

    const centerCol = createProjectCopy(project, true);

    const rightCol = document.createElement("div");
    rightCol.className = "project3-col";
    imgs.slice(3, 6).forEach((imgData, idx) => {
      rightCol.appendChild(createProjectTile(imgData, project, idx + 3));
    });

    grid.appendChild(leftCol);
    grid.appendChild(centerCol);
    grid.appendChild(rightCol);
    section.appendChild(grid);
    return section;
  }

  /* --------------------------------------------------------------------------
     PAGE HYDRATION
     -------------------------------------------------------------------------- */
  function hydratePage() {
    if (content.siteTitle) {
      document.title = content.siteTitle;
    }

    // Hero
    const h = content.hero || {};
    setText("nav-brand", h.name || "Portfolio");
    setText("hero-script", h.scriptLabel);
    setText("hero-heading", h.heading);
    setText("hero-name", h.name);
    setText("hero-title-text", h.title);
    setImage("hero-photo", h.photo, false);

    // About
    const a = content.about || {};
    setText("about-index", a.indexLabel);
    setText("about-heading", a.heading);
    setText("about-script-name", a.scriptName);
    setText("about-bold-name", a.boldName);
    setText("about-bio", a.bio);
    setText("about-skills-heading", a.skillsHeading);
    setImage("about-photo", a.photo, false);

    const skillsList = document.getElementById("about-skills-list");
    if (skillsList && Array.isArray(a.skills)) {
      skillsList.innerHTML = "";
      a.skills.forEach((skill) => {
        const li = document.createElement("li");
        li.textContent = skill;
        skillsList.appendChild(li);
      });
    }

    // Education
    const edu = content.education || {};
    setText("education-index", edu.indexLabel);
    setText("education-script", edu.scriptLabel);
    setText("education-heading", edu.heading);
    setImage("education-photo", edu.photo, false);

    const timeline = document.getElementById("education-timeline");
    if (timeline && Array.isArray(edu.items)) {
      timeline.innerHTML = "";
      edu.items.forEach((item) => {
        const li = document.createElement("li");
        li.className = "timeline-item";

        const year = document.createElement("span");
        year.className = "timeline-year";
        year.textContent = item.years || "";

        const title = document.createElement("h3");
        title.className = "timeline-title";
        title.textContent = item.qualification || "";

        const desc = document.createElement("p");
        desc.className = "timeline-desc";
        desc.textContent = item.description || "";

        li.appendChild(year);
        li.appendChild(title);
        li.appendChild(desc);
        timeline.appendChild(li);
      });
    }

    // Sample Projects Banner (clickable polaroids open Zoom Lightbox)
    const banner = content.sampleBanner || {};
    setText("banner-script", banner.scriptLabel);
    setText("sample-projects-heading", banner.heading);
    if (Array.isArray(banner.polaroids)) {
      banner.polaroids.slice(0, 2).forEach((pol, idx) => {
        const n = idx + 1;
        setImage(`polaroid-${n}`, pol, true);
        setText(`polaroid-cap-${n}`, pol.title || "");
        const btn = document.getElementById(`polaroid-btn-${n}`);
        if (btn) {
          btn.setAttribute(
            "aria-label",
            `Zoom into ${pol.title || "featured design"}`
          );
          btn.addEventListener("click", () => {
            openLightbox("Sample Highlights", banner.polaroids, idx);
          });
        }
      });
    }

    // Three Project Theme Blocks
    const projectsContainer = document.getElementById("projects-container");
    if (projectsContainer && Array.isArray(content.projects)) {
      projectsContainer.innerHTML = "";
      content.projects.forEach((proj) => {
        projectsContainer.appendChild(renderProjectCard(proj));
      });
    }

    // Contact
    const c = content.contact || {};
    setText("contact-script", c.scriptLabel);
    if (Array.isArray(c.headingLines)) {
      setText("contact-line-1", c.headingLines[0] || "THANK");
      setText("contact-line-2", c.headingLines[1] || "YOU");
    }
    setText("contact-closing", c.closingNote);
    setImage("contact-photo", c.photo, false);

    const phoneLink = document.getElementById("contact-phone-link");
    const phoneText = document.getElementById("contact-phone-text");
    if (phoneLink && phoneText) {
      phoneText.textContent = c.phone || "";
      phoneLink.href =
        c.phoneHref || `tel:${(c.phone || "").replace(/[^\d+]/g, "")}`;
    }

        const emailLink = document.getElementById("contact-email-link");
    const emailText = document.getElementById("contact-email-text");

    if (emailLink && emailText) {
      emailText.textContent = c.email || "";
      emailLink.href = c.emailHref || `mailto:${c.email || ""}`;
    }

    // CV Download
    const cvLink = document.getElementById("contact-cv-link");

    if (cvLink && c.cv && c.cv.file) {
      cvLink.href = safeUrl(c.cv.file);
      cvLink.textContent = c.cv.label || "Download CV";
      cvLink.setAttribute("download", "");
      cvLink.hidden = false;
    }
  }
    // CV Download
    const cvLink = document.getElementById("contact-cv-link");
    if (cvLink && c.cv && c.cv.file) {
      cvLink.href = safeUrl(c.cv.file);
      cvLink.textContent = c.cv.label || "Download CV";
      cvLink.setAttribute("download", "");
      cvLink.hidden = false;
    }
  function setupMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const links = document.getElementById("nav-links");
    if (!toggle || !links) return;

    function closeMenu() {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  function setupScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  setupLightbox();
  hydratePage();
  setupMobileNav();
  setupScrollReveal();
})();
