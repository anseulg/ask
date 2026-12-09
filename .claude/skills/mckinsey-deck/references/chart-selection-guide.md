# Consulting Chart Selection & Exhibit Annotation Guide

Never pick a chart for visual variety. Choose the exact exhibit form dictated by the analytical relationship you are proving, then strip every pixel that does not carry data.

---

## 1. Message-to-Exhibit Mapping Matrix

| Analytical Message | Best Exhibit Type | Visual Rule | Never Use Instead |
| :--- | :--- | :--- | :--- |
| **Bridge from Baseline to Target** (`Start + Drivers = End`) | **Waterfall (Bridge) Chart** | Anchor Start and End bars in deep charcoal (`#111827`), positive steps in consulting navy (`#0B3D91`), negative drags in muted slate (`#9CA3AF`) with thin dotted connector lines. | Pie chart or disconnected grouped bars |
| **Magnitude Ranking** (`A > B > C`) | **Sorted Horizontal Bar Chart** | Sort strictly descending (or ascending). Highlight the single focal bar in `#0B3D91` and mute all peers in `#D1D5DB`. Put labels directly at bar ends. | Unsorted vertical bars with rotated X-axis text |
| **Trend Over Time** (`Trajectory / Inflection`) | **Line Chart (or Vertical Column for <= 6 periods)** | Label the line directly at the right endpoint; avoid separate color legends whenever <= 3 series. Annotate the inflection point with a concise callout. | 3D area chart or dual-axis spaghetti chart |
| **Part-to-Whole Across Groups** (`Mix Shift`) | **100% Stacked Bar Chart** | Keep to <= 4 segments per bar; anchor the focal segment at the bottom baseline so executives can compare height cleanly. | Multiple side-by-side pie or donut charts |
| **Two-Factor Trade-Off** (`Impact vs. Feasibility`) | **2x2 Prioritization Matrix (Scatter)** | Label all four quadrants concisely, plot actual scaled X/Y values, and spotlight the top-right "Act Now" quadrant with subtle shading. | Unscaled bullet lists claiming "High/Medium/Low" |
| **Multi-Attribute Lever Comparison** (`Impact, Cost, Owner, Date`) | **Structured MECE Exhibit Table** | Use thin `1px` horizontal rules only (zero heavy vertical grid cages), right-align all numbers with `tabular-nums`, and bold the Total row. | Dense multi-paragraph text blocks |
| **Execution Sequencing** (`Phases, Owners, Gates`) | **Quarterly Gantt / Phased Roadmap** | Group rows by MECE workstream; show crisp bars per quarter with diamond milestone gates (`Q1` to `Q4`) and explicit deliverable text. | Generic horizontal arrow chevrons with no dates |

---

## 2. Consulting Visual Restraint Rules

1. **Navy-vs-Gray Focus Hierarchy**:
   - Canvas: pure crisp white (`#FFFFFF`).
   - Context / historical / peer data: neutral light gray (`#D1D5DB`) or medium slate (`#9CA3AF`).
   - Focal insight / recommended lever / target: **one** restrained consulting navy (`#0B3D91`).
   - Deep ink (`#111827`) for Action Titles, baseline anchors, and key totals.
   - Never assign 5 different bright rainbow colors to 5 bars of the same variable.

2. **Direct Labeling Over Legends and Gridlines**:
   - Place numeric values directly above or beside bars (`+$2.0M`, `69.2%`, `76.0%`).
   - Delete heavy horizontal gridlines and Y-axis tick boxes when every bar is directly labeled; keep only a clean `1px` zero baseline.
   - Eliminate separate legend boxes by labeling series or bars inline.

3. **Executive Annotation Layer (The "So What" Overlay)**:
   - **CAGR / Delta Arrow**: Draw a clean spanning bracket or arrow between Start and End bars showing total delta (e.g., `+680 bps / +$4.6M`).
   - **Callout Takeaway Box**: Reserve a clean right-hand synthesis column (25% to 30% of the exhibit width) with 2 to 3 tight analytical takeaways separated by thin `1px` top hairlines (never thick `border-left` strips).
   - **Exhibit Header**: Always include an explicit exhibit title and units above the chart (e.g., `Gross profit bridge, FY25 actual to FY26 target ($M)`).

4. **Mandatory Source & Scope Footer**:
   - Every slide containing quantitative data, charts, or tables must close with a `12px` muted gray footer (`<footer class="slide-source">`) specifying:
     - Primary data source (e.g., `Audited FY25 P&L`, `CRM cohort ledger`)
     - Date or sample size (`n = 410 accounts`, `as of Dec 2025`)
     - Key modeling assumptions or currency basis (`Constant USD`, `Excludes one-time severance`).

---

## 3. Inline SVG Sizing & Legibility Checklist

When authoring exhibits inside 16:9 HTML decks (`1280px x 720px`):
- Keep minimum SVG chart label font size at **`12px` to `14px`** (never sub-`10px` unreadable text).
- Reserve explicit top and bottom padding inside `viewBox` so value labels above the tallest bar never clip.
- Align numeric columns with `text-anchor="end"` or `font-variant-numeric: tabular-nums`.
- Keep line strokes crisp (`1px` for baselines and dashed connectors, `2px` to `2.5px` for primary trend lines).
