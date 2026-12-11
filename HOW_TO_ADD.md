# Adding Project Images, Engineering Notes & Claude Artifacts

Your public URL (`https://engbuilds.github.io/`) stays permanent. All additions below are configured in [`samples.js`](./samples.js) without cluttering the default view.

---

## 1. Track-Tailored Deep Links (For ATS `Website` Fields)

Use your tailored PDF for ATS keyword parsing, and paste the matching deep link into the application `Website` field so human reviewers immediately see the most relevant evidence highlighted:

| Target Track | Deep Link |
|---|---|
| Data Centers, Steel & Connections | `https://engbuilds.github.io/?focus=steel` |
| Nuclear, Mining, Heavy Concrete & Seismic | `https://engbuilds.github.io/?focus=fea` |
| Erection Engineering, Stadiums & Rigging | `https://engbuilds.github.io/?focus=erection` |
| BIM Lead, Digital Practice & Interop PM | `https://engbuilds.github.io/?focus=interop` |
| AECO Software, Automation, AI & FDE | `https://engbuilds.github.io/?focus=ai` |
| Forensics, Retrofit, CA & SHM | `https://engbuilds.github.io/?focus=field` |

---

## 2. Adding Project Images & Engineering Notes (Option A: Ultra-Quiet Drawer)

Project-specific diagrams and notes belong **right inside that project**, collapsed by default behind a quiet text toggle (`+ Engineering notes & figures · 2 figures`).

1. Save NDA-safe diagrams or screenshots (PNG/JPG/WebP, max 2–3 per project) into `portfolio/assets/images/`.
2. Open `portfolio/samples.js` and add an entry under `window.PROJECT_DETAILS` using one of the project IDs (`wpm-software`, `titans-stadium`, `broncos-bills`, `knoxville-coliseum`, `mcnamara-salvia`, `ssoe-industrial`, `ncsea-ai`, `csir-serc`):

```js
window.PROJECT_DETAILS = {
  "titans-stadium": {
    summary: "Engineering notes & figures",
    notes: [
      { label: "Constraint", text: "...", lenses: ["erection"] },
      { label: "Decision", text: "...", lenses: ["erection", "interop"] },
      { label: "Outcome", text: "..." }
    ],
    figures: [
      {
        src: "./assets/images/titans-erection-schematic.png",
        alt: "Redacted stage-sequence schematic",
        caption: "Redacted stage-sequence logic for temporary stability and closure order.",
        lenses: ["erection", "steel"]
      }
    ]
  }
};
```

- While collapsed, nothing visual is shown on the page (if a highlight lens matches a note or figure inside, a quiet `1 match inside` badge appears on the toggle).
- Clicking any figure opens the full-screen lightbox.

---

## 3. Adding Standalone Claude Artifacts & Interactive Tools

Standalone tools, Claude Artifacts, or cross-project demos go in `window.WORK_SAMPLES` inside `portfolio/samples.js` (rendered in **Interactive tools & artifacts**):

### Option A — Self-Hosted HTML (Recommended)
1. Save your exported HTML/JS artifact in `portfolio/tools/<artifact-slug>/index.html`.
2. Add to `window.WORK_SAMPLES`:
   ```js
   {
     id: "my-artifact",
     type: "claude-artifact",
     title: "Artifact Title",
     subtitle: "Claude Artifact · Interactive Tool",
     embedUrl: "./tools/<artifact-slug>/index.html",
     embedHeight: 520,
     collapsed: true,
     caption: "One-line technical explanation.",
     lenses: ["steel", "ai"]
   }
   ```

### Option B — External `claude.ai/public/artifacts/...` Link
```js
{
  id: "my-claude-link",
  type: "claude-artifact",
  title: "Artifact Title",
  subtitle: "Claude Artifact",
  artifactUrl: "https://claude.ai/public/artifacts/YOUR-ID",
  previewSrc: "./assets/images/preview.png",
  caption: "One-line technical explanation.",
  lenses: ["ai", "interop"]
}
```

---

## 4. Publishing Updates (Same URL Forever)

From `c:\LocalData\Agentic\JobApp\portfolio`:

```powershell
git add .
git commit -m "Add project notes and figures"
git push origin main
```

GitHub Pages usually updates `https://engbuilds.github.io/` within 15–30 seconds.
