# Data-Ink Patterns & SVG Construction Reference

Concrete geometric, typographic, and integrity rules for building pure HTML/SVG Edward Tufte visualizations without external chart libraries.

## 1. Graphical Integrity & The Lie Factor

Every visualization must be audited for proportional honesty:

```text
Effect in Data    = |Value_2 - Value_1| / Value_1
Effect in Graphic = |Visual_Size_2 - Visual_Size_1| / Visual_Size_1
Lie Factor        = Effect in Graphic / Effect in Data
```

- **Acceptable Range**: `0.95 <= Lie Factor <= 1.05`.
- **Mandatory Rules**:
  1. **Bar Length Starts at Zero**: Because human vision reads bar length from its baseline, starting a bar chart at `90` when values move from `95` to `100` makes a `5.3%` gain look like a `100%` doubling (`Lie Factor = 19.0`). Always start bar scales at `0`.
  2. **1D Data = 1D Encoding**: Never scale circle radius or icon height/width simultaneously for a 1D quantity (doubling radius quadruples visual area, producing `Lie Factor = 2.0`).
  3. **Consistent Multi-Panel Scales**: In a Small Multiples Grid, every panel must share the exact same Y-axis domain and pixel height so slopes and heights compare directly across panels.
  4. **Explicit Context**: Every `<figure>` must state (a) what is measured and its unit, (b) exact time window, and (c) source attribution in `<figcaption>`.

## 2. Data-Ink Subtraction Checklist

Run this deletion pass on every SVG before finalizing:

1. **Erase the enclosing rectangle**: Never wrap the plot region in a 4-sided `<rect stroke="...">`.
2. **Erase background fill on the plot area**: Keep the SVG transparent over the white/off-white editorial paper canvas (`#FFFFFF` / `#FAFAF9`).
3. **Erase vertical gridlines**: Time ticks along the bottom axis already anchor X positions.
4. **Minimize or invert horizontal gridlines**: Either omit gridlines when direct endpoint labels suffice, use at most 3-4 whisper-thin rules (`stroke="#E8E8E4"`, `stroke-width="1"`), or cut crisp white hairlines (`stroke="#FFFFFF"`) *across* dark bars (Tufte white grid).
5. **Convert axes to Range-Frames**: Draw the axis line strictly from the minimum data coordinate to the maximum data coordinate (not from `0` to the edge of the SVG canvas when showing line trends), turning the axis itself into a data-encoding range indicator.
6. **Delete the legend**: Move every series title to the right endpoint of its line (or left/right margins in a slopegraph), adjusting label Y coordinates by at least `14px` when endpoints cluster.
7. **Cap colors to Monochrome + 1 Highlight**: Use `#111111` (primary data), `#57534E` / `#78716C` (neutral warm grays for context and secondary series), `#E5E3DC` (hairline axes/rules), and at most **one** muted editorial accent (`#B91C1C` crimson or `#0B3D91` cobalt) to isolate the single series or outlier that carries the argument.

## 3. High-Resolution Single-Spread Broadsheet Layout

Tufte's *Envisioning Information* emphasizes parallel visual comparison within a single eye span rather than forcing readers to scroll back and forth between stacked narrow panels.

- **Canvas & Viewport Target**: Use a wide `max-width: 1180px` editorial sheet (`#FFFFFF` surface resting on `#FAF9F6` warm archival paper) sized cleanly for a `1280px` desktop viewport (`~700px` first-fold vertical budget).
- **Compact Masthead + Inline 3-Stat Synthesis Band**: Combine the title, period/context line, and 3 headline figures separated by `1px` vertical hairlines in one compact top band (`~72px` tall). Never wrap KPI figures in rounded cards, shaded boxes, or colored left accent bars.
- **Above-the-Fold 58% / 42% Primary Spread**: Place two complementary primary graphics side-by-side in the upper half of the first viewport separated by a subtle `1px` vertical rule:
  - **Left (58%)**: Direct-Labeled Range-Frame Multi-Series Line Chart showing longitudinal divergence and inflection points.
  - **Right (42%)**: Zero-Baseline Horizontal Bar Chart with Tufte white grid cuts and a subtle dashed threshold/mean reference line (or a Slopegraph when before/after shift is the primary contrast).
  - Match both SVGs to the exact same rendered height so horizontal eye scans stay effortless.
- **Integrated Inline Sparkline Table in the Same Fold**: Place a compact 4-to-6-row Inline Sparkline Scorecard Table directly beneath the side-by-side charts with shared-scale sparklines, shaded normal/interquartile bands, dashed mean hairlines, and right-aligned `tabular-nums` columns so trend, magnitude, and exact operational numbers read together in one sweep.
- **Below-the-Fold Expansion (Optional Section 2)**: Place an aligned **4-Panel Small Multiples Grid** (`grid-template-columns: repeat(4, minmax(0, 1fr))` on desktop, collapsing cleanly on narrow screens) sharing identical Y-scales, a common target floor, and a faint peer-average ghost curve.

## 4. SVG Construction Specifications for 5 Core Tufte Forms

### Form A: Direct-Labeled Multi-Series Line Chart
- **Best for**: 2 to 4 continuous series over time where slope and final divergence matter.
- **Geometry**:
  - `viewBox="0 0 630 228"` (in a 58% broadsheet column) or `viewBox="0 0 760 280"` (standalone), with a generous right margin (`~165px` to `180px`) dedicated to direct series labels + final values.
  - Line strokes: `fill="none"`, `stroke-linejoin="round"`, `stroke-linecap="round"`. Focal series `stroke-width="2.2"` (`#B91C1C` or `#0B3D91`), comparison series `stroke-width="1.5"` (`#111111`, `#78716C`).
  - Data dots: Omit markers at every single timestamp (redundant ink); place crisp `r="2.8"` dots only at endpoints or 1 annotated inflection point.
  - Range-frame axis: Draw Y-axis `<line>` only between `y(maxVal)` and `y(minVal)` with subtle outward ticks (`4px`).

### Form B: Slopegraph (Before vs After Comparison)
- **Best for**: Comparing 4 to 10 categories across exactly 2 periods (e.g., `2024` vs `2026`, Before vs After rollout).
- **Geometry**:
  - Two vertical reference rails (either invisible or `stroke="#E5E5E0"`, `stroke-width="1"`) separated by `220px` to `280px` horizontally.
  - Direct text on both sides: Left rail uses `text-anchor="end"` (`Label  Value`), Right rail uses `text-anchor="start"` (`Value  Label`).
  - Maintain `>= 16px` vertical separation between adjacent labels; highlight the single strongest mover or anomaly in `#B91C1C`, keeping all others in `#555555` or `#888888`.

### Form C: Minimal Bar / Dot Plot (Zero Baseline)
- **Best for**: Comparing discrete magnitudes across 4 to 12 categories sorted from highest to lowest.
- **Geometry**:
  - Prefer **horizontal bars** (`viewBox="0 0 456 228"` in a 42% broadsheet column) so category names sit cleanly left-aligned (`text-anchor="end"`) without rotated diagonal text.
  - Zero baseline at `x = leftMargin` with a single `1px` hairline rule (`#78716C`) so `Lie Factor = 1.00`.
  - Place exact values directly at the right tip of each bar (`x = barEnd + 8`, `tabular-nums`, with white knockout halo if crossing a subtle threshold line).
  - **Tufte White Grid Cuts**: Draw `1.2px` white lines (`stroke="#FFFFFF"`) vertically at round interval ticks strictly across the bars that span them to enable magnitude reading with zero added ink outside the bars.
  - **Threshold / Mean Reference Line**: Optionally add a single whisper-light vertical dashed rule (`stroke="#9C968E"`, `stroke-dasharray="2 3"`) labeled directly at top (`Target` or `Mean`) to anchor above/below-threshold scanning.
  - Use a **Cleveland Dot Plot** (open hairline track + solid dot) when values cluster tightly far from zero and bar length would obscure subtle differences.

### Form D: Inline Sparkline Table
- **Best for**: High-density operational or financial reporting where 5 to 15 KPIs need 12-to-52-period trend context in a single glance.
- **Geometry**:
  - Embed a word-sized `<svg viewBox="0 0 180 24" width="180" height="24">` inside a compact borderless-column HTML table (`border-bottom: 1px solid #E5E3DC` per row).
  - Include a whisper-light `<rect>` normal/interquartile band (`fill="#ECEAE4"`), a subtle dashed mean ghost line (`stroke="#B8B3AA"`), a `1.4px` `#111111` polyline, and a single `r="2.6"` `#B91C1C` dot marking a threshold-breaching latest observation.
  - Pair each sparkline with right-aligned `tabular-nums` columns: `Latest`, `Mean`, `Period Range (Min - Max)`, and `Delta`.

### Form E: Small Multiples Grid
- **Best for**: Comparing 4 to 12 parallel cohorts, regions, or products where plotting all lines on one chart creates unreadable spaghetti.
- **Geometry**:
  - Arrange compact equal-sized `<svg>` panels in a responsive CSS grid (`repeat(4, 1fr)` on a `1180px` broadsheet, collapsing to `repeat(2, 1fr)` and `1fr` on narrower viewports).
  - Lock **identical Y-domain** and **identical X-domain** across every panel.
  - Draw a single shared benchmark hairline (`stroke-dasharray="2 3"`, `stroke="#B8B3AA"`) and a faint background ghost curve of the peer average (`#DDD9D0`) so each panel compares against both the target floor and the peer group at a glance.
  - Label each panel directly in the top-left corner with its cohort name and top-right with its latest value.

## 5. Accessibility & Print Hygiene for Inline SVG

Every generated `<svg>` must satisfy:
1. Explicit `viewBox="0 0 W H"` and `role="img"` so the graphic scales cleanly on retina screens and PDF exports.
2. Accessible title via `<title>Descriptive chart title with key takeaway</title>` inside the `<svg>` (or `aria-label` on `<svg>`).
3. Crisp system typography (`font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`) with `font-variant-numeric: tabular-nums` on every numeric label.
4. No external CDN fonts, JavaScript charting bundles, or remote images required to render accurately offline.
