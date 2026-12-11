/**
 * Work Samples & Interactive Tools Manifest
 *
 * Keep this array empty ([]) to hide the samples section until you are ready.
 * To publish a diagram, GIF, video, chart, or interactive tool, drop the file in
 * assets/ or tools/ and add an entry below, then push to main.
 *
 * Supported templates:
 *
 * 1) Image or Animated GIF (supports click-to-zoom lightbox):
 * {
 *   id: "titans-erection-sequence",
 *   type: "image", // or "gif"
 *   title: "Titans Stadium — 190-stage roof erection schematic",
 *   subtitle: "Walter P Moore · Structural Erection Engineering",
 *   src: "./assets/images/titans-erection-schematic.png",
 *   alt: "Schematic diagram of 190-stage roof erection sequence",
 *   caption: "Redacted stage-sequence logic showing temporary stability and closure order.",
 *   tags: ["structural"]
 * },
 *
 * 2) Silent Screen-Recording Video (MP4 / WebM):
 * {
 *   id: "knoxville-automation-clip",
 *   type: "video",
 *   title: "Automated rigging-to-sealed-drawings workflow",
 *   subtitle: "C# / .NET + Revit & Analysis Interop",
 *   src: "./assets/media/knoxville-demo.mp4",
 *   caption: "Compresses client load requirements into checked calculations and drawings.",
 *   tags: ["software", "structural"]
 * },
 *
 * 3) Interactive Engineering Tool or Chart (embedded inline + full-screen link):
 * {
 *   id: "aisc-sheartab-verifier",
 *   type: "tool", // or "chart"
 *   title: "AISC 360-22 Single-Plate Shear Tab Verifier",
 *   subtitle: "Verified against AISC Design Examples IIA-17 / IIA-19A",
 *   embedUrl: "./tools/sheartab/index.html",
 *   embedHeight: 520,
 *   caption: "Deterministic Part 10 limit-state checker with IC bolt group and weld ductility.",
 *   tags: ["structural", "software"],
 *   repoUrl: "https://github.com/EngBuilds/aisc-sheartab-mcp"
 * }
 */

window.WORK_SAMPLES = [];
