(function () {
  "use strict";

  const samplesSection = document.getElementById("work-samples");
  const samplesGrid = document.getElementById("samples-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(sample) {
    if (!lightbox) return;
    lightboxTitle.textContent = sample.title || "";
    lightboxImg.src = sample.src || "";
    lightboxImg.alt = sample.alt || sample.title || "";
    lightboxCaption.textContent = sample.caption || "";
    lightbox.hidden = false;
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightboxImg.src = "";
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  function renderSamples() {
    const samples = Array.isArray(window.WORK_SAMPLES) ? window.WORK_SAMPLES : [];
    if (!samplesSection || !samplesGrid || samples.length === 0) return;

    samplesSection.hidden = false;
    samples.forEach((sample) => {
      const card = document.createElement("article");
      card.className = "sample-card";
      card.dataset.tags = Array.isArray(sample.tags) ? sample.tags.join(" ") : "structural";

      const head = document.createElement("div");
      head.className = "sample-head";
      const h3 = document.createElement("h3");
      h3.textContent = sample.title || "Work sample";
      const meta = document.createElement("span");
      meta.className = "project-meta";
      meta.textContent = (sample.type || "sample").toUpperCase();
      head.append(h3, meta);
      card.appendChild(head);

      if (sample.subtitle) {
        const sub = document.createElement("p");
        sub.className = "sample-sub";
        sub.textContent = sample.subtitle;
        card.appendChild(sub);
      }

      const media = document.createElement("div");
      media.className = "sample-media";

      if (sample.type === "image" || sample.type === "gif") {
        const img = document.createElement("img");
        img.src = sample.src;
        img.alt = sample.alt || sample.title || "";
        img.loading = "lazy";
        img.addEventListener("click", () => openLightbox(sample));
        media.appendChild(img);
        card.appendChild(media);
      } else if (sample.type === "video") {
        const vid = document.createElement("video");
        vid.src = sample.src;
        vid.controls = true;
        vid.muted = true;
        vid.playsInline = true;
        if (sample.poster) vid.poster = sample.poster;
        media.appendChild(vid);
        card.appendChild(media);
      } else if ((sample.type === "tool" || sample.type === "chart") && sample.embedUrl) {
        const frame = document.createElement("iframe");
        frame.className = "sample-frame";
        frame.src = sample.embedUrl;
        frame.title = sample.title || "Interactive tool";
        frame.height = String(sample.embedHeight || 480);
        frame.loading = "lazy";
        media.appendChild(frame);
        card.appendChild(media);
      }

      if (sample.caption) {
        const cap = document.createElement("p");
        cap.className = "sample-caption";
        cap.textContent = sample.caption;
        card.appendChild(cap);
      }

      const actions = document.createElement("div");
      actions.className = "sample-actions";
      if (sample.type === "image" || sample.type === "gif") {
        const zoomBtn = document.createElement("button");
        zoomBtn.type = "button";
        zoomBtn.className = "btn btn-secondary";
        zoomBtn.textContent = "Inspect full size";
        zoomBtn.addEventListener("click", () => openLightbox(sample));
        actions.appendChild(zoomBtn);
      }
      if (sample.embedUrl) {
        const openLink = document.createElement("a");
        openLink.className = "btn btn-secondary";
        openLink.href = sample.embedUrl;
        openLink.target = "_blank";
        openLink.rel = "noopener";
        openLink.textContent = "Open full view";
        actions.appendChild(openLink);
      }
      if (sample.repoUrl) {
        const repoLink = document.createElement("a");
        repoLink.className = "btn btn-secondary";
        repoLink.href = sample.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener";
        repoLink.textContent = "Source repo";
        actions.appendChild(repoLink);
      }
      if (actions.children.length > 0) card.appendChild(actions);

      samplesGrid.appendChild(card);
    });
  }

  renderSamples();

  const buttons = document.querySelectorAll(".lens-btn");
  const items = document.querySelectorAll("[data-tags]");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      items.forEach((el) => {
        const tags = (el.dataset.tags || "").split(/\s+/);
        if (filter === "all" || tags.includes(filter)) {
          el.classList.remove("is-dimmed");
        } else {
          el.classList.add("is-dimmed");
        }
      });
    });
  });
})();
