(function () {
  "use strict";

  const VALID_LENSES = new Set([
    "steel",
    "erection",
    "interop",
    "automation",
    "ai",
    "field"
  ]);

  const samplesSection = document.getElementById("work-samples");
  const samplesGrid = document.getElementById("samples-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  const lensChips = Array.from(document.querySelectorAll(".lens-chip"));
  const lensStatus = document.getElementById("lens-status");
  const lensClear = document.getElementById("lens-clear");
  const notesToggleAll = document.getElementById("notes-toggle-all");

  let activeLens = null;

  function openLightbox(sample) {
    if (!lightbox) return;
    lightboxTitle.textContent = sample.title || "";
    lightboxImg.src = sample.src || sample.previewSrc || "";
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

  function createIframe(src, title, height) {
    const frame = document.createElement("iframe");
    frame.className = "sample-frame";
    frame.src = src;
    frame.title = title || "Interactive artifact";
    frame.height = String(height || 520);
    frame.loading = "lazy";
    return frame;
  }

  function renderSamples() {
    const samples = Array.isArray(window.WORK_SAMPLES) ? window.WORK_SAMPLES : [];
    if (!samplesSection || !samplesGrid || samples.length === 0) return;

    samplesSection.hidden = false;
    samples.forEach((sample) => {
      const item = document.createElement("article");
      item.className = "sample-item";
      const lenses = Array.isArray(sample.lenses)
        ? sample.lenses
        : Array.isArray(sample.tags)
          ? sample.tags
          : [];
      if (lenses.length > 0) {
        item.dataset.lenses = lenses.join(" ");
      }

      const head = document.createElement("div");
      head.className = "sample-head";
      const h3 = document.createElement("h3");
      h3.textContent = sample.title || "Work sample";
      const typeLabel = document.createElement("span");
      typeLabel.className = "sample-type";
      typeLabel.textContent =
        sample.type === "claude-artifact"
          ? "Claude Artifact"
          : (sample.type || "sample");
      head.append(h3, typeLabel);
      item.appendChild(head);

      if (sample.subtitle) {
        const sub = document.createElement("p");
        sub.className = "sample-sub";
        sub.textContent = sample.subtitle;
        item.appendChild(sub);
      }

      const actions = document.createElement("div");
      actions.className = "sample-actions";

      if (sample.type === "image" || sample.type === "gif") {
        const media = document.createElement("div");
        media.className = "sample-media";
        const img = document.createElement("img");
        img.src = sample.src;
        img.alt = sample.alt || sample.title || "";
        img.loading = "lazy";
        img.addEventListener("click", () => openLightbox(sample));
        media.appendChild(img);
        item.appendChild(media);

        const zoomBtn = document.createElement("button");
        zoomBtn.type = "button";
        zoomBtn.className = "sample-btn";
        zoomBtn.textContent = "Inspect full size";
        zoomBtn.addEventListener("click", () => openLightbox(sample));
        actions.appendChild(zoomBtn);
      } else if (sample.type === "video") {
        const media = document.createElement("div");
        media.className = "sample-media";
        const vid = document.createElement("video");
        vid.src = sample.src;
        vid.controls = true;
        vid.muted = true;
        vid.playsInline = true;
        if (sample.poster) vid.poster = sample.poster;
        media.appendChild(vid);
        item.appendChild(media);
      } else if (
        (sample.type === "claude-artifact" || sample.type === "tool" || sample.type === "chart") &&
        sample.embedUrl
      ) {
        if (sample.collapsed) {
          const det = document.createElement("details");
          det.className = "eng-note";
          const sum = document.createElement("summary");
          sum.textContent = sample.launchLabel || "Launch interactive artifact";
          det.appendChild(sum);
          const body = document.createElement("div");
          body.className = "sample-media";
          det.addEventListener(
            "toggle",
            () => {
              if (det.open && body.childElementCount === 0) {
                body.appendChild(createIframe(sample.embedUrl, sample.title, sample.embedHeight));
              }
            }
          );
          det.appendChild(body);
          item.appendChild(det);
        } else {
          const media = document.createElement("div");
          media.className = "sample-media";
          media.appendChild(createIframe(sample.embedUrl, sample.title, sample.embedHeight));
          item.appendChild(media);
        }
      } else if (sample.type === "claude-artifact" && sample.previewSrc) {
        const media = document.createElement("div");
        media.className = "sample-media";
        const img = document.createElement("img");
        img.src = sample.previewSrc;
        img.alt = sample.alt || sample.title || "";
        img.loading = "lazy";
        img.addEventListener("click", () => openLightbox(sample));
        media.appendChild(img);
        item.appendChild(media);
      } else if (sample.type === "note" && Array.isArray(sample.points)) {
        const det = document.createElement("details");
        det.className = "eng-note";
        const sum = document.createElement("summary");
        sum.textContent = sample.summary || "Engineering notes: constraints & decisions";
        det.appendChild(sum);
        const body = document.createElement("div");
        body.className = "eng-note-body";
        const ul = document.createElement("ul");
        sample.points.forEach((pt) => {
          const li = document.createElement("li");
          if (pt.label) {
            const strong = document.createElement("strong");
            strong.textContent = pt.label + ": ";
            li.appendChild(strong);
          }
          li.appendChild(document.createTextNode(pt.text || ""));
          ul.appendChild(li);
        });
        body.appendChild(ul);
        det.appendChild(body);
        item.appendChild(det);
      }

      if (sample.caption) {
        const cap = document.createElement("p");
        cap.className = "sample-caption";
        cap.textContent = sample.caption;
        item.appendChild(cap);
      }

      if (sample.artifactUrl) {
        const artLink = document.createElement("a");
        artLink.className = "sample-btn";
        artLink.href = sample.artifactUrl;
        artLink.target = "_blank";
        artLink.rel = "noopener";
        artLink.textContent = "Open Claude Artifact \u2197";
        actions.appendChild(artLink);
      }
      if (sample.embedUrl) {
        const openLink = document.createElement("a");
        openLink.className = "sample-btn";
        openLink.href = sample.embedUrl;
        openLink.target = "_blank";
        openLink.rel = "noopener";
        openLink.textContent = "Open full view";
        actions.appendChild(openLink);
      }
      if (sample.repoUrl) {
        const repoLink = document.createElement("a");
        repoLink.className = "sample-btn";
        repoLink.href = sample.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener";
        repoLink.textContent = "Source repo";
        actions.appendChild(repoLink);
      }

      if (actions.children.length > 0) item.appendChild(actions);
      samplesGrid.appendChild(item);
    });
  }

  function syncUrlParam(lens) {
    if (!window.history || !window.history.replaceState) return;
    const url = new URL(window.location.href);
    if (lens) {
      url.searchParams.set("focus", lens);
    } else {
      url.searchParams.delete("focus");
    }
    window.history.replaceState({}, "", url.toString());
  }

  function updateNoteCues() {
    const notes = document.querySelectorAll("details.eng-note");
    notes.forEach((det) => {
      const summary = det.querySelector("summary");
      if (!summary) return;
      let cue = summary.querySelector(".note-match-cue");
      const innerMatches = activeLens
        ? det.querySelectorAll(".hl.is-highlighted").length
        : 0;

      if (innerMatches > 0) {
        if (!cue) {
          cue = document.createElement("span");
          cue.className = "note-match-cue";
          summary.appendChild(cue);
        }
        cue.textContent =
          innerMatches === 1 ? "1 match inside" : innerMatches + " matches inside";
        cue.hidden = false;
      } else if (cue) {
        cue.hidden = true;
      }
    });
  }

  function applyLens(lens) {
    const nextLens = lens && VALID_LENSES.has(lens) ? lens : null;
    activeLens = nextLens;

    if (nextLens) {
      document.body.dataset.activeLens = nextLens;
    } else {
      delete document.body.dataset.activeLens;
    }

    lensChips.forEach((chip) => {
      const isMatch = chip.dataset.lens === nextLens;
      chip.classList.toggle("is-active", isMatch);
      chip.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    const hlSpans = document.querySelectorAll(".hl[data-lenses]");
    let highlightCount = 0;

    hlSpans.forEach((span) => {
      const tokens = (span.dataset.lenses || "").split(/\s+/);
      const matched = Boolean(nextLens && tokens.includes(nextLens));
      span.classList.toggle("is-highlighted", matched);
      if (matched) highlightCount += 1;
    });

    const bullets = document.querySelectorAll(".entry li");
    bullets.forEach((li) => {
      const hasInner = li.querySelector(".hl.is-highlighted") !== null;
      li.classList.toggle("has-match", hasInner);
    });

    const specRows = document.querySelectorAll(".spec-row");
    specRows.forEach((row) => {
      const hasInner = row.querySelector(".hl.is-highlighted") !== null;
      row.classList.toggle("has-match", hasInner);
    });

    const sampleItems = document.querySelectorAll(".sample-item");
    sampleItems.forEach((item) => {
      const tokens = (item.dataset.lenses || "").split(/\s+/);
      const directMatch = Boolean(nextLens && tokens.includes(nextLens));
      const hasInner = item.querySelector(".hl.is-highlighted") !== null;
      item.classList.toggle("has-match", directMatch || hasInner);
    });

    const entries = document.querySelectorAll(".entry");
    let matchedBlocks = 0;
    entries.forEach((entry) => {
      const hasInner = entry.querySelector(".hl.is-highlighted") !== null;
      entry.classList.toggle("entry-has-match", hasInner);
      if (hasInner) matchedBlocks += 1;
    });

    const matchedSamples = document.querySelectorAll(".sample-item.has-match").length;
    const totalBlocks = matchedBlocks + matchedSamples;

    if (lensStatus) {
      if (!nextLens) {
        lensStatus.textContent = "Select a lens to highlight matching work";
      } else {
        const hlWord = highlightCount === 1 ? "highlight" : "highlights";
        const itemWord = totalBlocks === 1 ? "section" : "sections";
        lensStatus.textContent =
          highlightCount + " " + hlWord + " across " + totalBlocks + " " + itemWord;
      }
    }

    if (lensClear) {
      lensClear.hidden = !nextLens;
    }

    updateNoteCues();
    syncUrlParam(nextLens);
  }

  function setupNotesToggleAll() {
    if (!notesToggleAll) return;
    const notes = Array.from(document.querySelectorAll("details.eng-note"));
    if (notes.length === 0) {
      notesToggleAll.hidden = true;
      return;
    }
    notesToggleAll.hidden = false;

    function syncLabel() {
      const allOpen = notes.every((d) => d.open);
      notesToggleAll.textContent = allOpen ? "Collapse all notes" : "Expand all notes";
    }

    notesToggleAll.addEventListener("click", () => {
      const shouldOpen = !notes.every((d) => d.open);
      notes.forEach((d) => {
        d.open = shouldOpen;
      });
      syncLabel();
    });

    notes.forEach((d) => d.addEventListener("toggle", syncLabel));
    syncLabel();
  }

  renderSamples();

  lensChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const target = chip.dataset.lens;
      applyLens(activeLens === target ? null : target);
    });
  });

  if (lensClear) {
    lensClear.addEventListener("click", () => applyLens(null));
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) {
        closeLightbox();
      } else if (activeLens) {
        applyLens(null);
      }
    }
  });

  setupNotesToggleAll();

  const initialFocus = new URLSearchParams(window.location.search).get("focus");
  if (initialFocus && VALID_LENSES.has(initialFocus)) {
    applyLens(initialFocus);
  }
})();
