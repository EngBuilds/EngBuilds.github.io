# Adding Claude Artifacts, Engineering Notes & Work Samples

Your public URL (`https://engbuilds.github.io/`) stays permanent. Whenever you push updates here, the same link updates in place.

---

## 1. Adding a Claude Artifact

You have two ways to attach a Claude Artifact:

### Option A: Self-Hosted HTML (Recommended — embeds inline & never breaks)
Claude public artifact links (`claude.ai/public/artifacts/...`) are point-in-time snapshots and block `<iframe>` embedding. Exporting/saving the HTML/JS bundle into this repo keeps your link permanent and lets visitors run it directly inside your page.

1. Save the exported artifact bundle into a new folder:
   `portfolio/tools/<artifact-slug>/index.html`
2. Open `portfolio/samples.js` and add an entry to `window.WORK_SAMPLES`:
   ```js
   {
     id: "my-artifact",
     type: "claude-artifact",
     title: "Artifact Title",
     subtitle: "Claude Artifact · Interactive Tool",
     embedUrl: "./tools/<artifact-slug>/index.html",
     embedHeight: 520,
     collapsed: true, // optional: shows a "Launch interactive artifact" toggle
     caption: "One-line technical explanation of what it checks or demonstrates.",
     lenses: ["steel", "automation"]
   }
   ```

### Option B: External `claude.ai/public/artifacts/...` Link
If you prefer linking directly to Claude's hosted snapshot:
1. Optional: save a clean screenshot in `portfolio/assets/images/<name>.png`.
2. Add an entry to `portfolio/samples.js`:
   ```js
   {
     id: "my-claude-link",
     type: "claude-artifact",
     title: "Artifact Title",
     subtitle: "Claude Artifact",
     artifactUrl: "https://claude.ai/public/artifacts/YOUR-ID",
     previewSrc: "./assets/images/<name>.png", // optional click-to-zoom preview
     caption: "One-line description.",
     lenses: ["ai", "interop"]
   }
   ```

---

## 2. Adding Expandable Engineering Notes to Existing Projects

Inside `portfolio/index.html`, paste a `<details class="eng-note">` block right after any project's `</ul>` (there is already a commented template under **Titans Stadium**):

```html
<details class="eng-note">
  <summary>Engineering notes: constraints &amp; decisions</summary>
  <div class="eng-note-body">
    <ul>
      <li><strong>Constraint:</strong> What made the geometry, code, or schedule hard.</li>
      <li><strong>Decision:</strong> What engineering or software choice you made.</li>
      <li><strong>Outcome:</strong> What changed in delivery, QC, or turnaround time.</li>
    </ul>
  </div>
</details>
```

- When at least one `<details class="eng-note">` exists on the page, an **Expand all notes** button appears automatically in the top bar.
- Any `<span class="hl" data-lenses="...">...</span>` inside a collapsed note automatically triggers a small `1 match inside` cue when a matching highlight lens is selected.

---

## 3. Adding Images, GIFs, or Videos

1. Drop files into `portfolio/assets/images/` (PNG/JPG/WebP/GIF) or `portfolio/assets/media/` (MP4/WebM).
2. Add the matching object from the templates in `portfolio/samples.js` into `window.WORK_SAMPLES`.
3. Never commit client-confidential drawings or unredacted project sheets — use schematic diagrams, code-verified benchmarks, or redacted clips.

---

## 4. Publishing Updates (Same URL, Zero Link Changes)

From `c:\LocalData\Agentic\JobApp\portfolio`:

```powershell
git add .
git commit -m "Add engineering notes and work sample"
git push origin main
```

GitHub Pages usually updates `https://engbuilds.github.io/` within 15–30 seconds.
