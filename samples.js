/**
 * Project Details, Work Samples & Claude Artifacts Manifest
 *
 * Per-project collapsible drawers (`PROJECT_DETAILS`) render directly under
 * matching `data-project="..."` entries in `index.html`, grounded in verified
 * NCEES Work Experience records and production delivery notes.
 */

window.PROJECT_DETAILS = {
  "wpm-software": {
    summary: "Architecture & scope notes",
    notes: [
      {
        label: "Design-criteria architecture",
        text: "Built UI, backend, validation checkers, pre/post calculation modules, REST integrations (ASCE Hazard Tool and Google Places APIs), and expanded JSON project schemas adopted internally by 200+ engineers.",
        lenses: ["ai"]
      },
      {
        label: "Interop & BIM MCP",
        text: "Extended Rhino/Grasshopper <-> SAP2000/ETABS <-> Revit interoperability plugins (~15 min saved per iteration per user) and independently built a C# MCP server exposing the firm's internal multi-model BIM data representation (Revit, structural analysis, and design models) to AI agents (Claude, Copilot, Codex), paired with TypeScript/React MCP Apps rendering interactive quantity charts and inline Markdown, JSON, and PDF viewers inside the agent UI with the engineer in the loop.",
        lenses: ["interop", "ai"]
      }
    ]
  },
  "wpm-uc-churchill": {
    summary: "Engineering notes & multi-state NCEES scope",
    notes: [
      {
        label: "Decoupled concurrent construction (UC IPF)",
        text: "209-ft clear-span roof trusses with no interior columns: decoupled the steel frame to stand independently for concurrent construction prior to tying into the adjacent 96,000 sq ft, 3-story reinforced concrete performance center, conserving tight site space and accelerating the critical-path schedule by 6 months.",
        lenses: ["steel", "erection"]
      },
      {
        label: "Connection panel zone shear checks (Churchill Downs)",
        text: "Performed AISC 360 §J10.6 connection panel zone shear checks alongside gravity/lateral steel framing, composite floors, base plates, reinforced steel beam web penetrations, and videoboard supports for the $200M redevelopment.",
        lenses: ["steel"]
      },
      {
        label: "Multi-state permit & CD delivery",
        text: "Delivered calculation and construction document packages including permit submissions across TN, OR, NY, and KY; resolved peer-review and AHJ comments, reviewed shop drawings, and answered RFIs during CA.",
        lenses: ["steel", "field"]
      },
      {
        label: "Workflows & mentoring",
        text: "Developed Rhino/Grasshopper parametric workflows and Python (Jupyter) scripts alongside Revit 3D coordination; reviewed analysis/calculations and guided junior engineers on Revit and parametric modeling.",
        lenses: ["interop", "ai"]
      }
    ]
  },
  "titans-stadium": {
    summary: "190-stage erection & coordination notes",
    notes: [
      {
        label: "SEOR constructability checks",
        text: "Performed SEOR-scope 190-stage roof erection constructability analyses tracking P-Delta behavior, locked-in forces, and camber across the primary steel roof structure.",
        lenses: ["erection", "fea"]
      },
      {
        label: "Cross-team interface",
        text: "Performed roof truss buckling checks, overall model QC, and quantity takeoffs; communicated stage-by-stage deflections and stresses through internal PMs to connection designers, detailers, and the erection engineering consultant.",
        lenses: ["erection", "steel"]
      }
    ]
  },
  "broncos-bills-oregon": {
    summary: "Connection retrofit & peer-review notes",
    notes: [
      {
        label: "Broncos HSS chord fix",
        text: "With videoboard size doubling without deconstruction, evaluated multiple AISC 360 Ch. J & K limit states, resolved governing HSS chord-face plastification via concrete-filled HSS chords, and scripted Python/Excel AWS D1.1 effective weld sizing.",
        lenses: ["steel", "field", "ai"]
      },
      {
        label: "Oregon IPF & HDC peer review",
        text: "Completed internal peer review of the 40,000 sq ft Hatfield-Dowlin Complex (HDC) connector (gravity, lateral, ASCE 7 Ch. 13 rooftop equipment seismic checks) and produced the IEBC evaluation calculation package for the adjacent existing building, adding targeted braced bays and expansion joints to cut drift and material tonnage.",
        lenses: ["fea", "steel"]
      }
    ]
  },
  "knoxville-coliseum": {
    summary: "Rigging automation workflow notes",
    notes: [
      {
        label: "Before vs. after",
        text: "Replaced manual SAP2000 load placement and trial-and-error member iteration with a PDF-to-Grasshopper-to-SAP2000 workflow that snaps loads to valid roof connection points and member releases automatically.",
        lenses: ["interop", "erection", "ai"]
      },
      {
        label: "Stamp-ready deliverables",
        text: "Reused across 10+ recurring live-event shows, producing a directional load-shift map, annotated rigging plan, and load key plan in ~4 hours to align owner, riggers, and production crews.",
        lenses: ["erection", "field"]
      }
    ]
  },
  "mcnamara-salvia": {
    summary: "NCEES verified projects & scope",
    notes: [
      {
        label: "1 Java Street (Brooklyn, NY)",
        text: "50-, 21-, and 11-story mixed-use towers: built analytical gravity and lateral models across all three towers accommodating architectural layout changes; designed and detailed 11-story concrete shear walls and coupling beams for ASCE 7 and wind-tunnel loads.",
        lenses: ["fea"]
      },
      {
        label: "350 Grand Concourse (Bronx, NY)",
        text: "14-story mixed-use school and residential tower: modeled gravity/lateral systems with transfer slabs, designed concrete shear walls, slabs, beams, and pile caps, designed steel plate girders spanning large gym floor openings, and applied ASCE 7 overstrength factors for vertical irregularity.",
        lenses: ["fea", "steel"]
      },
      {
        label: "Girls Prep School & codes",
        text: "Supported Girls Prep School (263 E 203rd St, Bronx, NY); prepared permit calculations and CD packages under ASCE 7-05/10, IBC 2015, AISC 360-10, and ACI 318-11/14.",
        lenses: ["fea"]
      }
    ]
  },
  "ssoe-industrial": {
    summary: "NCEES verified projects & field CA",
    notes: [
      {
        label: "Tesla Gigafactory Texas (Austin, TX — >10M sq ft)",
        text: "Fast-track multi-story manufacturing plant & corporate HQ: engineered industrial floor slab control-joint layouts and heavy structural steel office buildouts integrated around the plant.",
        lenses: ["steel", "field"]
      },
      {
        label: "Georgia Judicial Center ($118M, 224k GSF)",
        text: "6-story complex: designed retaining walls, detailed 2 floors of concrete beams, analyzed PT beam girder forces, coordinated precast facade embeds with delegated designers, resolved GSFIC Design Review Group permitting comments, and reviewed PT, rebar, and steel shop drawings.",
        lenses: ["fea", "steel", "field"]
      },
      {
        label: "Georgia Southern Eng. & Research ($46M)",
        text: "3-story classrooms + 40-ft workshop: designed roof purlins, large roof-opening framing, perimeter HSS brick-veneer support beam, slabs, control joints, elevator pits, columns, and braces.",
        lenses: ["steel", "fea"]
      },
      {
        label: "Lawrenceville Performing Arts Center ($28M)",
        text: "500-seat theater with cantilevered balconies: developed floor loading plans, designed hanging theater catwalks distributing concentrated loads across limited-capacity precast double-Ts, approved post-installed steel-to-precast anchors, and designed eccentric facade steel.",
        lenses: ["steel", "fea", "field"]
      },
      {
        label: "GMA HQ ($21M), LLAWN ($1.6M) & K-12",
        text: "Executed entire-building load takedowns, vertical/lateral foundations, and fixed-vs.-pinned column drift studies (GMA HQ); ASCE 7-10 open-structure wind/uplift pier and spread footings (LLAWN); pop-up roof trusses and masonry HVAC rooms (K-12).",
        lenses: ["fea", "steel"]
      },
      {
        label: "Historic & campus assessments (7 buildings)",
        text: "Performed property condition assessments across four 100-year-old downtown Atlanta URM/wood buildings (developing testing-agency criteria for fire, water, insect, and overload damage) and three 2-3 story Brenau University campus buildings.",
        lenses: ["field"]
      },
      {
        label: "Field CA & inspection",
        text: "Conducted concrete, steel, and masonry site visits (foundations, baseplates/anchors, concrete embeds, PT tendons, composite steel, external FRP reinforcement); issued same-day fixes for PT drape, rebar congestion, and slab openings, and reviewed daily contractor reports.",
        lenses: ["field"]
      }
    ]
  }
};

window.WORK_SAMPLES = [];
