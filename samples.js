/**
 * Project Details, Work Samples & Claude Artifacts Manifest
 *
 * Keep both exports empty ({} and []) until you are ready to publish notes,
 * diagrams, or interactive tools. Everything is rendered cleanly from here.
 *
 * Valid lens keys (used by the top Highlight bar and ?focus=<lens> URLs):
 *   "steel"    — Steel & connections
 *   "fea"      — Heavy FEA, concrete & seismic
 *   "erection" — Erection & sequencing
 *   "interop"  — BIM & FEA interop
 *   "ai"       — Software, automation & AI
 *   "field"    — Field, retrofit & forensics
 *
 * Valid project IDs (matching data-project="..." in index.html):
 *   "wpm-software" | "titans-stadium" | "broncos-bills" | "knoxville-coliseum"
 *   "mcnamara-salvia" | "ssoe-industrial" | "ncsea-ai" | "csir-serc"
 *
 * ---------------------------------------------------------------------------
 * 1) PER-PROJECT ENGINEERING NOTES & FIGURES (Option A: Ultra-Quiet Drawer)
 *    Appears collapsed right underneath that exact project entry.
 *    Images open full-size in the lightbox when clicked.
 *
 * window.PROJECT_DETAILS = {
 *   "titans-stadium": {
 *     summary: "Engineering notes & figures",
 *     notes: [
 *       { label: "Constraint", text: "...", lenses: ["erection"] },
 *       { label: "Decision", text: "...", lenses: ["erection", "interop"] },
 *       { label: "Outcome", text: "..." }
 *     ],
 *     figures: [
 *       {
 *         src: "./assets/images/titans-erection-schematic.png",
 *         alt: "Redacted stage-sequence schematic",
 *         caption: "Redacted stage-sequence logic for temporary stability and closure order.",
 *         lenses: ["erection", "steel"]
 *       }
 *     ]
 *   }
 * };
 *
 * ---------------------------------------------------------------------------
 * 2) STANDALONE INTERACTIVE TOOLS & CLAUDE ARTIFACTS
 *    Appears in the "Interactive tools & artifacts" section.
 *
 * Supported WORK_SAMPLES templates:
 * - Self-hosted Claude Artifact: type: "claude-artifact", embedUrl: "./tools/<slug>/index.html", collapsed: true
 * - External Claude Artifact link: type: "claude-artifact", artifactUrl: "https://claude.ai/public/artifacts/...", previewSrc: "./assets/images/..."
 * - Image / GIF: type: "image" | "gif", src: "./assets/images/..."
 * - Silent video: type: "video", src: "./assets/media/..."
 * - Standalone engineering note: type: "note", points: [{ label: "Constraint", text: "..." }]
 */

window.PROJECT_DETAILS = {};

window.WORK_SAMPLES = [];
