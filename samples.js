/**
 * Work Samples & Claude Artifacts Manifest
 *
 * Keep this array empty ([]) to hide the samples section until you are ready.
 * To publish a Claude Artifact, diagram, GIF, video, chart, interactive tool,
 * or engineering note, add an entry below and push to main.
 *
 * Valid lens keys (used by the top Highlight bar):
 *   "steel" | "erection" | "interop" | "automation" | "ai" | "field"
 *
 * Supported templates:
 *
 * 1A) Claude Artifact — Self-Hosted (RECOMMENDED: never breaks on edits, embeds inline):
 * {
 *   id: "sheartab-verifier",
 *   type: "claude-artifact",
 *   title: "AISC 360-22 Single-Plate Shear Tab Verifier",
 *   subtitle: "Claude Artifact · Self-hosted interactive HTML",
 *   embedUrl: "./tools/sheartab/index.html",
 *   embedHeight: 520,
 *   collapsed: true, // shows a "Launch interactive artifact" toggle instead of loading immediately
 *   caption: "Deterministic Part 10 limit-state checker with IC bolt group and weld ductility.",
 *   lenses: ["steel", "automation"],
 *   repoUrl: "https://github.com/EngBuilds/..."
 * }
 *
 * 1B) Claude Artifact — External Link (claude.ai blocks iframe embedding, so pair with an optional screenshot):
 * {
 *   id: "bim-mcp-demo",
 *   type: "claude-artifact",
 *   title: "Natural-Language BIM Operation Prototype",
 *   subtitle: "Claude Artifact · External link",
 *   artifactUrl: "https://claude.ai/public/artifacts/YOUR-ARTIFACT-ID",
 *   previewSrc: "./assets/images/bim-mcp-preview.png", // optional screenshot
 *   caption: "Interactive walkthrough of structural BIM model queries via MCP.",
 *   lenses: ["ai", "interop"]
 * }
 *
 * 2) Image or Animated GIF (click-to-zoom lightbox):
 * {
 *   id: "titans-erection-sequence",
 *   type: "image", // or "gif"
 *   title: "Titans Stadium — 190-stage roof erection schematic",
 *   subtitle: "Walter P Moore · Structural Erection Engineering",
 *   src: "./assets/images/titans-erection-schematic.png",
 *   alt: "Schematic diagram of 190-stage roof erection sequence",
 *   caption: "Redacted stage-sequence logic showing temporary stability and closure order.",
 *   lenses: ["erection", "steel"]
 * }
 *
 * 3) Silent Screen-Recording Video (MP4 / WebM):
 * {
 *   id: "knoxville-automation-clip",
 *   type: "video",
 *   title: "Automated rigging-to-sealed-drawings workflow",
 *   subtitle: "C# / .NET + Revit & Analysis Interop",
 *   src: "./assets/media/knoxville-demo.mp4",
 *   caption: "Compresses client load requirements into checked calculations and drawings.",
 *   lenses: ["automation", "erection"]
 * }
 *
 * 4) Interactive Tool or Chart (embedded inline from ./tools/...):
 * {
 *   id: "custom-tool",
 *   type: "tool", // or "chart"
 *   title: "Tool title",
 *   subtitle: "Subtitle",
 *   embedUrl: "./tools/my-tool/index.html",
 *   embedHeight: 500,
 *   caption: "Short technical caption.",
 *   lenses: ["interop", "automation"]
 * }
 *
 * 5) Standalone Expandable Engineering Note:
 * {
 *   id: "erection-qc-note",
 *   type: "note",
 *   title: "Multi-stage erection model reconciliation",
 *   subtitle: "Technical Note · Constraints & Trade-offs",
 *   summary: "Read engineering note",
 *   lenses: ["erection", "interop"],
 *   points: [
 *     { label: "Constraint", text: "..." },
 *     { label: "Decision", text: "..." },
 *     { label: "Outcome", text: "..." }
 *   ]
 * }
 */

window.WORK_SAMPLES = [];
