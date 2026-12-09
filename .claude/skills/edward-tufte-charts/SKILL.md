---
name: edward-tufte-charts
description: Build high-density, zero-chartjunk data visualizations and inline HTML/SVG charts using Edward Tufte's principles (Unofficial). Produces direct-labeled line charts, slopegraphs, sparkline tables, small multiples, and graphical integrity audits verified by a local SVG chartjunk linter. Use when asked to "make a clean chart", "apply Tufte principles", "visualize this data without clutter", "build an SVG chart", "remove chartjunk", or "create small multiples or sparklines".
license: MIT
metadata:
  author: needsbuilder
  collection: master-souls
  domain: design-data
  inspired_by: "Edward Tufte Data Visualization Principles (Unofficial)"
  version: "1.0.0"
---

# Edward Tufte High-Density Data Visualization

> **Unofficial / Inspired by Edward Tufte**: This skill is an independent, community-authored guide distilled from publicly documented principles of Edward Tufte on statistical graphics and information design. It is not affiliated with, endorsed by, or reproducing proprietary works from Edward Tufte or Graphics Press.

Show the data clearly, honestly, and densely by erasing decorative ink and letting direct labels, aligned scales, and small multiples carry the analytical story.

## 1. Core Philosophy

1. **Maximize the Data-Ink Ratio**: Every line, tick, shade, and label on the graphic must encode actual variation in the data (`Data-Ink Ratio = Data-Ink / Total Ink`). Erase non-data ink (boxes, background fills, ornamental rules) and redundant data ink (labeling both the axis and every bar when one suffices).
2. **Zero Chartjunk**: Eliminate 3D extrusion, drop shadows, heavy enclosed chart frames, decorative icons, moire fill patterns, and detached color legends. Visual sophistication emerges from data precision and typographic restraint, never from graphical ornament.
3. **Direct Labeling & Integrated Text-Graphics**: Place series titles, endpoint figures, and brief analytical callouts directly next to the lines, bars, or slopes. Never force the reader into back-and-forth eye tennis between colored marks and a distant legend box.
4. **Graphical Integrity & Lie Factor = 1.0**: Visual proportions must match numerical proportions (`Lie Factor = Size of Effect Shown in Graphic / Size of Effect in Data`, target `0.95` to `1.05`). Always anchor bar lengths at zero, avoid encoding 1D quantities as 2D areas or 3D volumes, and document exact units, time spans, and data sources.
5. **High-Resolution Single-Spread Principle**: Design executive and analytical reports as a wide editorial broadsheet (`max-width: 1180px`, `1280px` desktop viewport friendly) rather than a cramped single-column scroll. Place primary comparison graphics side-by-side above the fold (for example, a 58% Direct-Labeled Range-Frame Line Chart beside a 42% Zero-Baseline Horizontal Bar Chart with Tufte white grid cuts and a threshold reference line) directly above a compact Integrated Inline Sparkline Table so the reader compares trend, magnitude, and exact numbers in one eye sweep without scrolling.
6. **High Information Density via Small Multiples & Sparklines**: Use compact, identically scaled frames (aligned 4-panel small multiples, inline sparkline tables, and slopegraphs) to invite rich comparisons across categories and time instead of inflating three numbers into a giant empty canvas.

## 2. Step-by-Step Execution Workflow

Always respond and author all chart titles, axis annotations, callouts, and source captions in the user's language (keep SVG markup, CSS tokens, and semantic attributes in clean standard English).

### Stage 1: Inspect Dataset & Analytical Question
Before drawing any mark, establish four facts from the user's data:
- **Core Analytical Question**: Is the reader comparing magnitudes, tracking trends over time, evaluating before-after shifts, inspecting distributions, or contrasting parallel cohorts?
- **Data Cardinality**: If the dataset contains 4 or fewer isolated numbers, recommend a crisp tabular layout or inline text instead of a bloated chart.
- **Scale & Baseline Integrity**: Verify units, zero-baseline requirements (mandatory for bars), and whether inflation-adjusted or per-capita normalization is required.
- **Provenance**: Capture exact source name, date window, and unit definitions for the `<figcaption>`.

### Stage 2: Lock Visual Reference & Load Domain Guides
- **MANDATORY VISUAL REFERENCE LOCK**: Open and visually inspect `assets/reference-sheet.png` before writing SVG or HTML. Replicate its exact `1180px` archival `#FAF9F6` Single-Spread Tufte Broadsheet layout (compact masthead + inline 3-stat strip -> 58/42 Direct-Labeled Range-Frame Line Chart & Zero-Baseline White-Cut Bar Chart -> Inline Sparkline Table + 4-Panel Small Multiples) and `<= 1` focal ink (`#B91C1C`) discipline.
- Read both reference files before selecting geometry or writing SVG:
- Read `references/data-ink-patterns.md` for exact SVG construction specs across the 5 core Tufte forms, the Lie Factor formula, and the Data-Ink Subtraction Checklist.
- Read `references/annotated-examples.md` to review concrete Before (Chartjunk Dashboard) vs After (Tufte High Data-Ink SVG) transformations.

### Stage 3: Select the Highest-Clarity Tufte Chart Form
Match the analytical question to the leanest visual form:
- **Trend across 2-4 series**: Direct-Labeled Multi-Series Line Chart (range-frame axes, zero detached legend, 1 highlight ink).
- **Before-after shift across 4-10 items**: Slopegraph with direct left/right labels and values.
- **Ranked category magnitudes**: Minimal Horizontal Bar or Dot Plot (zero baseline, white horizontal grid cuts or direct end values, zero enclosing box).
- **Many metrics tracked over time**: Inline Sparkline Table (word-sized SVG sparklines with interquartile normal range band + current value + range).
- **4+ parallel series or cohorts**: Small Multiples Grid sharing identical Y-scales and X-ranges for instant visual comparison.

### Stage 4: Build Clean Pure HTML/SVG Output
Use `assets/tufte-charts-template.html` as the structural, typographic, and CSS reference:
- Author self-contained, zero-CDN HTML on a wide Tufte broadsheet canvas (`max-width: 1180px`, warm archival paper `#FAF9F6` backdrop with `#FFFFFF` sheet surface, hairline rules, `tabular-nums`, `word-break: keep-all`) with crisp inline `<svg>` elements (`viewBox`, `<title>` or `aria-label`).
- Compose the first viewport for single-sweep executive reading: a compact masthead with an inline 3-stat synthesis strip (zero bulky rounded cards), a 58% / 42% side-by-side primary graphic spread (such as a Direct-Labeled Range-Frame Line Chart paired with a Zero-Baseline Horizontal Bar Chart with Tufte white grid cuts and threshold reference line), and a compact Integrated Inline Sparkline Table immediately beneath, with optional aligned Small Multiples below the fold.
- Follow monochrome editorial restraint: primary ink (`#111111`), neutral warm grays (`#57534E` / `#78716C`), hairline rules (`#E5E3DC`), and at most **one focal highlight ink** (`#B91C1C` crimson or `#0B3D91` cobalt) for the primary series or exception.
- Wrap every chart in `<figure>` with a clear `<figcaption>` stating units, time range, scale rules, and source attribution.

### Stage 5: Verify Zero Chartjunk with the Local Script
Run the zero-dependency Node.js verifier on every generated HTML or SVG file:
```bash
node scripts/check-svg-chartjunk.mjs <path-to-output.html>
```
Confirm exit code `0`. Fix every reported violation (missing `viewBox`/`<title>`, drop shadows, heavy gridlines, rainbow palettes, pie charts, detached legends, or missing source caption) before delivering.

### Stage 6: Self-Score and Revise
Score the final visualization using **Section 4: Self-Scoring Rubric**. If the score is below **85/100** or any single criterion scores below **14/20**, erase remaining non-data ink and revise until it passes cleanly.

## 3. Banned AI Slop Patterns

| Banned AI Slop Pattern | Why It Violates Tufte's Principles | Tufte High Data-Ink Replacement |
| --- | --- | --- |
| **Pie charts and donut charts** for multi-category comparison | Humans judge angles and areas poorly; slices require detached legends and waste massive space for tiny data. | Use a sorted Horizontal Bar Chart, Dot Plot, or Slopegraph with direct numeric labels. |
| **Heavy full-box gridlines and dark 4-sided axis borders** | Imprisons data in a visual cage, crushing the Data-Ink Ratio with non-data ink. | Use open L-shaped or Tufte range-frame axes spanning only `[min, max]`, with zero vertical gridlines and at most whisper-light horizontal ticks or white grid cuts. |
| **Detached color-coded legends** far from data lines | Forces exhausting back-and-forth eye movement between legend swatches and curves. | Label every series directly at its right endpoint (or inline along the curve) with matching ink weight. |
| **Truncated Y-axis on bar charts** (e.g., starting at 80% to exaggerate a 2% lift) | Inflates the Lie Factor far beyond `1.0`, deceiving the reader about magnitude. | Always anchor bar lengths at `0`; if small deltas matter, use a line chart, dot plot, or explicit change chart clearly labeled as delta. |
| **3D perspective, drop shadows, and rainbow palettes** (`feDropShadow`, 6+ bright colors) | Pure chartjunk that distorts visual length and turns analytical charts into visual noise. | Use flat 2D strokes in monochrome ink (`#111111`, `#57534E`, `#78716C`) plus at most 1 focal accent (`#B91C1C` or `#0B3D91`) to highlight the key series. |
| **Narrow vertical-scroll stacks and bulky KPI cards** | Pushes core charts below the fold and wraps three numbers in heavy rounded boxes, breaking simultaneous comparison. | Use a wide `1180px` single-spread broadsheet with an inline typographic stat strip, 58/42 side-by-side primary charts, and a compact inline sparkline table visible in one viewport. |
| **Charting 3 numbers in a giant 800px rectangle** | Extremely low data density; wastes space without revealing pattern or comparison. | Present a clean typographic table, an inline sparkline row, or enrich with historical context via small multiples. |

## 4. Self-Scoring Rubric

Evaluate every generated chart, SVG, or data visualization audit against these 5 weighted criteria before responding (Total: 100 points):

| Criterion | Weight | Pass Standard (17-20 pts) | Fail Indicator (< 14 pts) |
| --- | --- | --- | --- |
| **1. Data-Ink Ratio** | 20 pts | Non-data borders, heavy grids, fills, and redundant labels are erased; data marks dominate the canvas. | Boxed frames, thick gridlines, or redundant labels clutter the graphic. |
| **2. Zero Chartjunk & Color Restraint** | 20 pts | Flat 2D inline SVG, zero drop shadows/3D, monochrome ink + <= 1 highlight color; `scripts/check-svg-chartjunk.mjs` exits `0`. | Drop shadows, gradients, pie slices, rainbow series, or linter failures remain. |
| **3. Direct Labeling & Text Integration** | 20 pts | Series labels, endpoint values, and key annotations sit directly beside the marks with zero collisions and zero detached legend. | Detached legend forces eye tennis, or direct labels overlap each other. |
| **4. Graphical Integrity (Lie Factor = 1.0)** | 20 pts | Zero baseline on all bar encodings, consistent scales across small multiples, exact units, period, and source in `<figcaption>`. | Truncated bar axis, mismatched small-multiple scales, or missing source/units. |
| **5. Analytical Form & Single-Spread Density** | 20 pts | Optimal Tufte forms arranged in a wide single-spread broadsheet (primary comparison charts side-by-side above a compact sparkline table or aligned small multiples) for one-sweep comparison. | Narrow vertical stack pushing charts off-screen, bulky rounded KPI cards, giant chart for 3 numbers, or cluttered single chart cramming 10 tangled lines. |

**Pass Threshold**: **85 / 100** (with no single criterion below **14 / 20**).
**Mandatory Rewrite Rule**: If the deliverable scores below 85 or fails `scripts/check-svg-chartjunk.mjs`, strip excess ink, repair scale integrity or labels, re-run the script, and re-score before presenting the final deliverable.
